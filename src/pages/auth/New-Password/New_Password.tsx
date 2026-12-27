import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import Metadata from "@/lib/Metadata";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

import { zodResolver } from "@hookform/resolvers/zod";
import { postReq } from "@/config/api";
import { toast } from "sonner";
import { type NewPasswordFormType, newPasswordForm } from "./ZodSchema";
import { Eye, EyeOff } from "lucide-react";

const New_Password = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const userEmail = useSearchParams()[0].get("email");
  const userToken = useSearchParams()[0].get("token");

  const {
    handleSubmit,
    register,
    formState: { isSubmitting, errors },
  } = useForm<NewPasswordFormType>({
    resolver: zodResolver(newPasswordForm),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: NewPasswordFormType) => {
    try {
      if (!userEmail || !userToken) {
        toast.error(
          "Issue in New Password creation. Please click link again or try later",
        );
        return;
      }

      await postReq("/auth/new-password", {
        email: userEmail,
        password: data.password,
        token: userToken,
      });

      toast.success("Password Update Successfully");

      navigate("/signin", { replace: true });
    } catch (error) {
      const msg = error instanceof Error ? error.message : "Issue in login";
      toast.error(msg);
    }
  };

  return (
    <>
      <Metadata
        title="Voult : New Password"
        description="New password page of voult"
      />
      <div className="flex flex-col gap-6 w-full max-w-sm">
        <Card>
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-xl">Welcome back</CardTitle>
            <CardDescription>Create New Password page of Voult</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)}>
              <FieldGroup>
                {/* PASSWORD */}
                <Field>
                  <FieldLabel htmlFor="password">Password</FieldLabel>

                  <div className="flex items-center gap-2">
                    <Input
                      {...register("password", {
                        required: true,
                      })}
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="xxxxxxx"
                    />
                    <Button
                      type="button"
                      variant={"outline"}
                      onClick={() => setShowPassword((prev) => !prev)}
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </Button>
                  </div>
                  {errors.password?.message && (
                    <p className="pl-2 text-xs text-red-500">
                      {errors.password.message}
                    </p>
                  )}
                </Field>

                {/* CONFIRM PASSWORD */}
                <Field>
                  <FieldLabel htmlFor="confirmPassword">
                    Confirm Password
                  </FieldLabel>

                  <div className="flex items-center gap-2">
                    <Input
                      {...register("confirmPassword", {
                        required: true,
                      })}
                      id="password"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="xxxxxxx"
                    />
                    <Button
                      type="button"
                      variant={"outline"}
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={20} />
                      ) : (
                        <Eye size={20} />
                      )}
                    </Button>
                  </div>
                  {errors.confirmPassword?.message && (
                    <p className="pl-2 text-xs text-red-500">
                      {errors.confirmPassword.message}
                    </p>
                  )}
                </Field>

                <Field>
                  <Button disabled={isSubmitting} type="submit">
                    Submit
                  </Button>
                  <FieldDescription className="text-center">
                    Back to account? <Link to="/signin">Sign In</Link>
                  </FieldDescription>
                </Field>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>
        <FieldDescription className="px-6 text-center">
          By clicking continue, you agree to our{" "}
          <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
        </FieldDescription>
      </div>
    </>
  );
};

export default New_Password;
