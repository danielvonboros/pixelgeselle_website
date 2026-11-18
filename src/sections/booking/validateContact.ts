import type { Errors, Values } from "./contactFields";

export interface ValidationMessages {
  required: string;
  email: string;
  phone: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+()/\-. ]{4,40}$/;

export const validateContact = (input: Values, messages: ValidationMessages): Errors => {
  const errors: Errors = {};
  if (!input.name.trim()) errors.name = messages.required;
  if (!input.email.trim()) errors.email = messages.required;
  else if (!EMAIL_PATTERN.test(input.email.trim())) errors.email = messages.email;
  if (input.phone.trim() && !PHONE_PATTERN.test(input.phone.trim())) errors.phone = messages.phone;
  if (!input.message.trim()) errors.message = messages.required;
  if (!input.captcha.trim()) errors.captcha = messages.required;
  return errors;
};
