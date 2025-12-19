import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import registerSchema from "@/schemas/registerSchema";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router";
import { useMeQuery, useRegisterMutation } from "@/services/auth";
import { useEffect } from "react";

function AuthRegister() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({ resolver: zodResolver(registerSchema) });

  //
  const [registerAccount, response] = useRegisterMutation();

  const { isSuccess } = useMeQuery();

  // khi vào trang kiểm tra xem có đang được đăng nhập không?
  // nếu đăng nhập thì quay trở lại home
  useEffect(() => {
    if (isSuccess) {
      navigate("/");
    }
  }, [isSuccess, navigate]);

  // xử lý nếu tạo tài khoản thành công
  useEffect(() => {
    if (response.isSuccess) {
      const { access_token, refresh_token } = response.data;
      localStorage.setItem("accessToken", access_token);
      localStorage.setItem("refreshToken", refresh_token);
      navigate("/");
    }
  });

  const registerHandler = async (credentials) => {
    console.log(credentials);
    try {
      await registerAccount(credentials).unwrap();
    } catch (error) {
      console.log(error?.response?.data);
      const serverErrors = error?.response?.data?.message;
      // nếu có lỗi và lỗi trả về là 1 object
      if (serverErrors && typeof serverErrors === "object") {
        Object.entries(serverErrors).forEach(([field, message]) => {
          console.log("object");
          setError(field, {
            type: "server",
            message: message[0],
          });
        });
      } else {
        // nếu không phải object
        console.log("server");
        setError("root", {
          type: "server",
          message: serverErrors || "Register was failed",
        });
      }
    }
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="max-w-md border shadow-sm rounded-2xl p-6">
        <h1 className="font-bold text-2xl text-center mb-6">
          Register new account
        </h1>
        <form
          action=""
          className="w-sm grid grid-cols-1 gap-2"
          onSubmit={handleSubmit(registerHandler)}
        >
          {/* firstName */}
          <div>
            <Label htmlFor="firstName" className="mb-1">
              First Name
            </Label>
            <Input
              type="firstName"
              id="firstName"
              className={errors.firstName ? "border-red-500" : ""}
              placeholder="Your firstName"
              {...register("firstName")}
            />
            {errors.firstName && (
              <p className="text-red-500 mt-1">{errors.firstName.message}</p>
            )}
          </div>
          {/* lastName */}
          <div>
            <Label htmlFor="lastName" className="mb-1">
              Last Name
            </Label>
            <Input
              type="lastName"
              id="lastName"
              className={errors.lastName ? "border-red-500" : ""}
              placeholder="Your lastName"
              {...register("lastName")}
            />
            {errors.lastName && (
              <p className="text-red-500 mt-1">{errors.lastName.message}</p>
            )}
          </div>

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
              placeholder=""
              {...register("password")}
            />
            {errors.password && (
              <p className="text-red-500 mt-1">{errors.password.message}</p>
            )}
          </div>

          {/* confirmPassword */}
          <div>
            <Label htmlFor="confirmPassword" className="mb-1">
              ConfirmPassword
            </Label>
            <Input
              type="password"
              id="confirmPassword"
              className={errors.confirmPassword ? "border-red-500" : ""}
              placeholder=""
              {...register("password_confirmation")}
            />
            {errors.confirmPassword && (
              <p className="text-red-500 mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
            {errors?.root && (
              <p className="text-red-500 mt-1">{errors?.root?.message}</p>
            )}
          </div>

          {/* submit btn */}
          <Button className="mt-10" disabled={response.isLoading} type="submit">
            {response.isLoading ? "Registering" : "Register"}
          </Button>

          <p className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link to="/login" className="font-medium underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default AuthRegister;
