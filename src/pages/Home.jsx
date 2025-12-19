import { Button } from "@/components/ui/button";
import paths from "@/configs/paths";
import { NavLink } from "react-router";

function Home() {
  // kiểm tra xem đã có thông tin người dùng chưa thì hiển thị nút đăng ký
  // và đăng nhập

  return (
    <div>
      <h1 className="font-bold text-3xl mt-3 text-center">Home page</h1>
      <div className="border rounded-xl p-5 mt-3 mb-3">
        <h2 className="font-bold text-xl mt-3 text-center">Bài tập day 44</h2>
        <div className="mt-5 mb-5 flex gap-5 flex-col">
          <NavLink to={paths.propKey}>
            <Button variant="outline" className="w-full">
              Bài 1: Sử dụng prop "key" đúng đắn
            </Button>
          </NavLink>
          <NavLink to={paths.counter}>
            <Button className="w-full">Bài 2: Counter</Button>
          </NavLink>
          <NavLink to={paths.testError}>
            <Button variant="outline" className="w-full">
              Bài 3: Test Error
            </Button>
          </NavLink>
          <NavLink to={paths.sentry}>
            <Button className="w-full">Bài 4: Cấu hình Sentry</Button>
          </NavLink>
        </div>
      </div>
    </div>
  );
}

export default Home;
