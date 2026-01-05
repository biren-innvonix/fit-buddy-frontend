import { useState } from "react";
import { Link } from "react-router";
import { ChevronLeftIcon, EyeCloseIcon, EyeIcon } from "../../icons";
import Label from "../form/Label";
import Input from "../form/input/InputField";
import Checkbox from "../form/input/Checkbox";
import { Controller, useForm } from "react-hook-form";
import { registerValues } from "../../interfaces/auth.interface";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../../schemas/auth.schema";
import { useMutation } from "@tanstack/react-query";
import { register } from "@/services/auth.service";
import { toast } from "react-toastify";
import Cookies from "js-cookie";
import { STORAGE_KEYS } from "@/lib/constants";

export default function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false);

  const mutation = useMutation({
    mutationFn: register,
    onSuccess: (data) => {
      Cookies.set(STORAGE_KEYS.ACCESS_TOKEN, data.token);
      toast.success("User registered successfully!");
    },
    onError: (err) => {
      toast.error(err.message || "Failed to register the user");
    },
  });

  const onSubmit = (data: registerValues) => {
    mutation.mutate(data);
  };

  const { control, handleSubmit } = useForm<registerValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      terms: false,
    },
  });

  return (
    <div className="flex flex-col flex-1 w-full overflow-y-auto lg:w-1/2 no-scrollbar">
      <div className="w-full max-w-md mx-auto mb-5 sm:pt-10">
        <Link
          to="/"
          className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
        >
          <ChevronLeftIcon className="size-5" />
          Back to dashboard
        </Link>
      </div>
      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <div>
          <div className="mb-5 sm:mb-8">
            <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
              Sign Up
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Enter your email and password to sign up!
            </p>
          </div>
          <div>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="space-y-5">
                <div>
                  {/* <!-- Username --> */}
                  <div className="sm:col-span-1">
                    <Label>
                      Username<span className="text-error-500">*</span>
                    </Label>
                    <Controller
                      name="name"
                      control={control}
                      render={({ field, fieldState }) => (
                        <Input
                          {...field}
                          error={!!fieldState.error}
                          placeholder="Enter username"
                          hint={fieldState.error?.message}
                        />
                      )}
                    />
                  </div>
                </div>
                {/* <!-- Email --> */}
                <div>
                  <Label>
                    Email<span className="text-error-500">*</span>
                  </Label>
                  <Controller
                    name="email"
                    control={control}
                    render={({ field, fieldState }) => (
                      <Input
                        {...field}
                        error={!!fieldState.error}
                        hint={fieldState.error?.message}
                        placeholder="Enter email"
                      />
                    )}
                  />
                </div>
                {/* <!-- Password --> */}
                <div>
                  <Label>
                    Password<span className="text-error-500">*</span>
                  </Label>
                  <div className="relative w-full">
                    <Controller
                      name="password"
                      control={control}
                      render={({ field, fieldState }) => (
                        <div className="relative w-full">
                          <Input
                            {...field}
                            error={!!fieldState.error}
                            hint={fieldState.error?.message}
                            placeholder="Enter your password"
                            type={showPassword ? "text" : "password"}
                            className="w-full pr-10" // leave space for the icon
                          />
                        </div>
                      )}
                    />
                    <span
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer z-10"
                    >
                      {showPassword ? (
                        <EyeIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
                      ) : (
                        <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
                      )}
                    </span>
                  </div>
                </div>
                {/* <!-- Checkbox --> */}
                <div className="flex items-center gap-3">
                  <Controller
                    name="terms"
                    control={control}
                    render={({ field, fieldState }) => (
                      <Checkbox
                        {...field}
                        checked={field.value}
                        onChange={field.onChange}
                        error={!!fieldState.error}
                        className="w-5 h-5"
                        hint={fieldState.error?.message}
                      />
                    )}
                  />

                  <p className="inline-block font-normal text-gray-500 dark:text-gray-400">
                    By creating an account means you agree to the{" "}
                    <span className="text-gray-800 dark:text-white/90">
                      Terms and Conditions,
                    </span>{" "}
                    and our{" "}
                    <span className="text-gray-800 dark:text-white">
                      Privacy Policy
                    </span>
                  </p>
                </div>
                {/* <!-- Button --> */}
                <div>
                  <button
                    type="submit"
                    className="flex items-center justify-center w-full px-4 py-3 text-sm font-medium text-white transition rounded-lg bg-brand-500 shadow-theme-xs hover:bg-brand-600"
                  >
                    Sign Up
                  </button>
                </div>
              </div>
            </form>

            <div className="mt-5">
              <p className="text-sm font-normal text-center text-gray-700 dark:text-gray-400 sm:text-start">
                Already have an account? {""}
                <Link
                  to="/signin"
                  className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
                >
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
