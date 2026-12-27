import z from "zod";

export const forgotPasswordForm = z.object({
  email: z.email(),
});

export type ForgotPasswordFormType = z.infer<typeof forgotPasswordForm>;
