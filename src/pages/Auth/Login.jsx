import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import loginSchema from "@/schemas/loginSchema";

import { useLoginMutation, useMeQuery } from "@/services/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";

function AuthLogin() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({ resolver: zodResolver(loginSchema) });

  console.log(errors);

  //
  const [loginAccount, response] = useLoginMutation();

  const { isSuccess } = useMeQuery();

  // khi vào trang kiểm tra xem có đang được đăng nhập không?
  // nếu đăng nhập thì quay trở lại home
  useEffect(() => {
    if (isSuccess) {
      navigate("/");
    }
  }, [isSuccess, navigate]);

  // xử lý nếu đăng nhập thành công
  useEffect(() => {
    if (response.isSuccess) {
      const { access_token, refresh_token } = response.data;
      localStorage.setItem("accessToken", access_token);
      localStorage.setItem("refreshToken", refresh_token);
      navigate("/");
    }
  }, [response, navigate]);

  const loginHandler = async (credentials) => {
    try {
      await loginAccount(credentials).unwrap();
    } catch (error) {
      setError("root", {
        type: "server",
        message: error?.response?.data?.message || "Login was failed",
      });

      // const message =
      //   error?.data?.message || "Email đã tồn tại hoặc dữ liệu không hợp lệ";
      // alert(message);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="max-w-md border shadow-sm rounded-2xl p-6">
        <h1 className="font-bold text-2xl text-center mb-6">Log in</h1>
        <form
          action=""
          className="w-sm grid grid-cols-1 gap-2"
          onSubmit={handleSubmit(loginHandler)}
        >
          {/* email */}
          <div>
            <Label htmlFor="email" className="mb-1">
              Email
            </Label>
            <Input
              type="email"
              id="email"
              className={errors.email ? "border-red-500" : ""}
              placeholder="Example@email.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-red-500 mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* password */}
          <div>
            <Label htmlFor="password" className="mb-1">
              Password
            </Label>
            <Input
              type="password"
              id="password"
              className={errors.password ? "border-red-500" : ""}
              placeholder="Password"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-red-500 mt-1">{errors.password.message}</p>
            )}
            {errors.root && (
              <p className="text-red-500 mt-1">{errors.root.message}</p>
            )}
          </div>

          {/* submit btn */}
          <Button className="mt-10" disabled={response.isLoading} type="submit">
            {response.isLoading ? "Logging in" : "Log in"}
          </Button>

          <p className="mt-4 text-center text-sm">
            Don't have an account?{" "}
            <Link to="/register" className="font-medium underline">
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default AuthLogin;
