import { EMAIL_REGEX } from "@utils/constants";

export function validateEmail(email) {
  return EMAIL_REGEX.test(email);
}
