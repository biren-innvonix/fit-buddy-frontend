import { Link, Navigate, useNavigate } from "react-router";
import { ChevronLeftIcon } from "../../icons";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import Button from "@/components/ui/button/Button";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import { forgotPassword } from "@/services/auth.service";
import { ForgotPasswordValues } from "@/interfaces/auth.interface";
import { forgotPasswordSchema } from "@/schemas/auth.schema";
import Cookies from "js-cookie";

export default function ForgotPasswordForm() {
  const navigate = useNavigate();
  const mutation = useMutation({
    mutationFn: forgotPassword,
    onSuccess: (data) => {
      toast.success("Verification email sent successfully.");
      Cookies.set("rid", data.reset_token);
      navigate("/verify-otp");
    },
    onError: (err: any) => {
      toast.error(err.message || "Failed to send verification email");
    },
  });

  const onSubmit = (data: ForgotPasswordValues) => {
    mutation.mutate(data);
  };

  const { control, handleSubmit } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  return (
    <div className="flex flex-col flex-1 items-center">
      <div className="w-full max-w-md pt-10 mx-auto">
        <Link
          to="/signin"
          className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
        >
          <ChevronLeftIcon className="size-5" />
          Back to sign in
        </Link>
      </div>

      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <div className="mb-6">
          <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90">
            Forgot Password
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Enter your registered email to receive a verification link.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-6">
            <div>
              <Label>
                Email <span className="text-error-500">*</span>
              </Label>
              <Controller
                name="email"
                control={control}
                render={({ field, fieldState }) => (
                  <Input
                    {...field}
                    error={!!fieldState.error}
                    hint={fieldState.error?.message}
                    placeholder="Enter your email"
                  />
                )}
              />
            </div>

            <Button className="w-full" size="sm" disabled={mutation.isPending}>
              Send Verification
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
