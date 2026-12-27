import z from "zod";

export const newPasswordForm = z
  .object({
    password: z.string().min(8, "Pasword must be atleast 8 character"),
    confirmPassword: z.string().min(8),
  })
  .refine((data) => data.confirmPassword === data.password, {
    error: "Password do not match",
    path: ["confirmPassword"],
  });

export type NewPasswordFormType = z.infer<typeof newPasswordForm>;
