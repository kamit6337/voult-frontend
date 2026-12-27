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
import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { forgotPasswordForm, type ForgotPasswordFormType } from "./ZodSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { postReq } from "@/config/api";
import { toast } from "sonner";

const Forgot_Password = () => {
  const navigate = useNavigate();

  const {
    handleSubmit,
    register,
    formState: { isSubmitting, errors },
  } = useForm<ForgotPasswordFormType>({
    resolver: zodResolver(forgotPasswordForm),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: ForgotPasswordFormType) => {
    try {
      await postReq("/auth/forgot", {
        email: data.email,
      });

      toast.success("Reset Password Link Send to Email Successfully");
      navigate("/signin", { replace: true });
    } catch (error) {
      const msg = error instanceof Error ? error.message : "Issue in login";
      toast.error(msg);
    }
  };

  return (
    <>
      <Metadata
        title="Voult : Forgot Password"
        description="Forgot password page of voult"
      />
      <div className="flex flex-col gap-6 w-full max-w-sm">
        <Card>
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-xl">Welcome back</CardTitle>
            <CardDescription>Forgot Password page of Voult</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)}>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    {...register("email", {
                      required: true,
                    })}
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                  />
                  {errors.email?.message && (
                    <p className="pl-2 text-xs text-red-500">
                      {errors.email.message}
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

export default Forgot_Password;
