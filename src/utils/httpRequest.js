import axios from "axios";

const httpRequest = axios.create({
  baseURL: import.meta.env.VITE_BASE_API,
});

// interceptors request (chặn trước gửi đi)
httpRequest.interceptors.request.use((config) => {
  const accessToken = localStorage.getItem("accessToken");

  if (accessToken) {
    // đính accesstoken vào authorization của headers trong config gửi đi
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

/**
 * GIẢI QUYẾT VẤN ĐỀ: REFRESH TOKEN ĐỒNG THỜI
 *
 * CASE 1 - VẤN ĐỀ KHI KHÔNG CÓ QUEUE:
 * Tình huống: 2 API "me" và "devices" gọi cùng lúc khi access token hết hạn
 *
 * Bước 1: Cả 2 đều nhận lỗi 401 (Unauthorized)
 * Bước 2: Cả 2 đều gọi API /auth/refresh-token với cùng refresh_token
 * Bước 3: Request đầu tiên => Thành công, nhận token mới
 *         Request thứ hai => Thất bại 401 (vì refresh_token cũ đã dùng rồi)
 *
 * KẾT QUẢ: 1 request thành công, 1 request thất bại ❌
 *
 * CASE 2 - GIẢI PHÁP VỚI QUEUE:
 * Bước 1: Cả 2 đều nhận lỗi 401
 * Bước 2: Request đầu tiên gọi /auth/refresh-token
 *         Request thứ hai được đưa vào QUEUE (hàng đợi)
 * Bước 3: Request đầu tiên thành công => Lưu token mới
 *         Thông báo cho request trong queue
 * Bước 4: Request trong queue dùng token mới để thử lại
 *
 * KẾT QUẢ: Cả 2 request đều thành công ✅
 */

// BIẾN QUẢN LÝ TRẠNG THÁI REFRESH TOKEN
// isRefreshing: Cờ đánh dấu có đang refresh token không
// - true: Đang gọi API refresh, các request khác phải đợi
// - false: Không refresh, request có thể gọi refresh mới
let isRefreshing = false;

// queueJobs: Mảng chứa các request đang đợi refresh token hoàn thành
// - Mỗi phần tử là object { resolve, reject }
// - resolve: Function gọi khi refresh thành công
// - reject: Function gọi khi refresh thất bại
let queueJobs = [];

/**
 * GIẢI PHÓNG HÀNG ĐỢI
 * - Nếu refresh thành công → resolve tất cả job
 * - Nếu refresh thất bại → reject tất cả job
 * - SAU ĐÓ: clear queue để tránh request cũ bị gọi lại
 */
function clearQueue(error = null) {
  queueJobs.forEach((job) => {
    if (error) {
      job.reject(error);
    } else {
      job.resolve();
    }
  });

  // 🔥 BẮT BUỘC: xóa hàng đợi sau mỗi lần refresh
  queueJobs = [];
}

/**
 * HÀM GỬI REQUEST REFRESH TOKEN
 *
 * NHIỆM VỤ:
 * - Gọi API /auth/refresh-token để lấy token mới
 * - Lưu access_token và refresh_token mới vào localStorage
 * - Đánh dấu đang refresh (isRefreshing = true)
 *
 * THAM SỐ:
 * @param {Object} config - Cấu hình axios (chứa baseURL)
 * @param {String} refreshToken - Refresh token hiện tại
 *
 * CÁCH HOẠT ĐỘNG:
 * 1. Đánh dấu đang refresh
 * 2. Gọi API refresh với refresh_token cũ
 * 3. Nhận access_token và refresh_token mới
 * 4. Lưu vào localStorage để dùng cho các request sau
 */

async function sendRefreshToken(config, refreshToken) {
  // Đánh dấu đang refresh để các request khác biết phải đợi
  isRefreshing = true;

  // Gọi API refresh token bằng axios thuần (không dùng httpRequest để tránh loop)
  // API này không cần access token, chỉ cần refresh token
  const response = await axios.post(`${config.baseURL}/auth/refresh-token`, {
    refresh_token: refreshToken,
  });

  // Lấy token mới từ response
  const { access_token, refresh_token } = response.data;

  // Lưu token mới vào localStorage
  // Các request sau sẽ tự động dùng token mới nhờ request interceptor
  localStorage.setItem("accessToken", access_token);
  localStorage.setItem("refreshToken", refresh_token);
}

/**
 * RESPONSE INTERCEPTOR CHÍNH - XỬ LÝ LỖI 401 VÀ REFRESH TOKEN
 *
 * INTERCEPTOR CÓ 2 FUNCTION:
 * 1. Function đầu tiên: Xử lý khi response thành công
 * 2. Function thứ hai: Xử lý khi response lỗi
 *
 * CÁCH HOẠT ĐỘNG:
 *
 * TRƯỜNG HỢP 1 - RESPONSE THÀNH CÔNG:
 * - Trả về response.data để unwrap data
 * - Code chỉ cần viết response.data thay vì response.data.data
 *
 * TRƯỜNG HỢP 2 - RESPONSE LỖI 401 (Unauthorized):
 * Step 1: Kiểm tra có lỗi 401 và có refresh token không
 * Step 2a: Nếu ĐANG refresh (isRefreshing = true)
 *          => Đưa request vào queue, đợi refresh xong
 * Step 2b: Nếu CHƯA refresh (isRefreshing = false)
 *          => Gọi sendRefreshToken(), thông báo cho queue
 * Step 3: Sau khi có token mới, retry request ban đầu
 * Step 4: Nếu refresh thất bại => Reject tất cả request trong queue
 *
 * FLOW CHI TIẾT:
 * ┌─────────────────────────────────────────────────────────┐
 * │ Request A gặp lỗi 401                                   │
 * │ isRefreshing = false                                    │
 * │ => Gọi sendRefreshToken()                               │
 * │ => isRefreshing = true                                  │
 * └─────────────────────────────────────────────────────────┘
 *                      ↓
 * ┌─────────────────────────────────────────────────────────┐
 * │ Request B gặp lỗi 401 (cùng lúc với A)                 │
 * │ isRefreshing = true                                     │
 * │ => Tạo Promise đưa vào queueJobs                        │
 * │ => Đợi...                                               │
 * └─────────────────────────────────────────────────────────┘
 *                      ↓
 * ┌─────────────────────────────────────────────────────────┐
 * │ Request A refresh thành công                            │
 * │ => Gọi resolve() cho tất cả job trong queue             │
 * │ => Request B được "đánh thức"                           │
 * │ => Request B retry với token mới                        │
 * └─────────────────────────────────────────────────────────┘
 */

axios.interceptors.response.use((response) => {
  return response.data;
});

// interceptor response (chặn sau phản hồi từ server)
httpRequest.interceptors.response.use(
  // FUNCTION 1: Xử lý response thành công
  (response) => response.data,
  // FUNCTION 2: Xử lý response lỗi
  async (error) => {
    // Lấy refresh token từ localStorage
    const refreshToken = localStorage.getItem("refreshToken");

    // Chỉ xử lý nếu:
    // - Lỗi 401 (Unauthorized - token hết hạn)
    // - Có refresh token (user đã đăng nhập)
    if (error.status === 401 && refreshToken) {
      // Lưu lại config của request bị lỗi để retry sau
      const original = error.config;

      try {
        // TRƯỜNG HỢP 1: CHƯA CÓ AI REFRESH, REQUEST NÀY SẼ REFRESH
        if (!isRefreshing) {
          // // Gọi API refresh token
          // await sendRefreshToken(original, refreshToken);
          // console.log(123);

          // // Refresh thành công => "Đánh thức" tất cả request đang đợi
          // // Gọi resolve() cho từng job trong queue
          // queueJobs.forEach((job) => job.resolve());

          try {
            await sendRefreshToken(original, refreshToken);
            console.log(123);

            // refresh thành công → đánh thức + clear queue
            clearQueue();
          } catch (error) {
            // refresh thất bại → reject + clear queue
            clearQueue(error);
            throw error;
          } finally {
            // BẮT BUỘC reset
            isRefreshing = false;
          }
        }
        // TRƯỜNG HỢP 2: ĐANG CÓ REQUEST KHÁC REFRESH TOKEN
        else {
          // Tạo Promise mới và đưa vào queue
          // Promise này sẽ đợi cho đến khi refresh xong
          await new Promise((resolve, reject) => {
            // Đưa resolve và reject vào queue
            // Khi refresh xong, sẽ gọi resolve() để "đánh thức" Promise này
            queueJobs.push({ resolve, reject });
          });
          // Khi thoát khỏi Promise => refresh đã xong => có token mới
        }

        // Sau khi có token mới (dù đợi hay tự refresh)
        // Retry request ban đầu với token mới
        // httpRequest.request() sẽ tự động thêm token mới vào header
        const retryRequest = await httpRequest.request(original);

        // Nếu retry thất bại (vẫn bị lỗi 401), reject ngay
        if (retryRequest.status === 401) {
          return Promise.reject(error);
        }

        return retryRequest;
      } catch (error) {
        // Nếu refresh thất bại (refresh token cũng hết hạn)
        // Reject tất cả request đang đợi trong queue
        queueJobs.forEach((job) => job.reject());

        // Trả về lỗi để code gọi API xử lý (thường là redirect về trang login)
        return Promise.reject(error);
      }
    }
    // Nếu không phải lỗi 401 hoặc không có refresh token
    // Trả về lỗi như bình thường

    return Promise.reject(error);
  }
);

export default httpRequest;
