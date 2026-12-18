"use client";

import type { ComponentProps, ReactNode } from "react";
import type { RecaptchaAction } from "@/lib/recaptcha";
import { withRecaptchaAction } from "@/components/site/with-recaptcha-action";

type Props = Omit<ComponentProps<"form">, "action"> & {
  action: (formData: FormData) => void | Promise<void>;
  recaptchaAction: RecaptchaAction;
  children: ReactNode;
};

/** Drop-in <form> that injects invisible reCAPTCHA before the server action. */
export function RecaptchaForm({
  action,
  recaptchaAction,
  children,
  ...rest
}: Props) {
  const wrapped = withRecaptchaAction(action, recaptchaAction);
  return (
    <form action={wrapped} {...rest}>
      {children}
    </form>
  );
}
