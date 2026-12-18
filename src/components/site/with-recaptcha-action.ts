"use client";

import type { RecaptchaAction } from "@/lib/recaptcha";
import {
  executeRecaptcha,
  isRecaptchaReady,
} from "@/components/site/recaptcha-client";

/**
 * Wrap a server action so the browser attaches an invisible reCAPTCHA v3 token
 * before the action runs. No visual UI change.
 */
export function withRecaptchaAction(
  action: (formData: FormData) => void | Promise<void>,
  recaptchaAction: RecaptchaAction,
) {
  return async (formData: FormData) => {
    if (await isRecaptchaReady()) {
      const token = await executeRecaptcha(recaptchaAction);
      formData.set("recaptchaToken", token || "");
    }
    return action(formData);
  };
}
