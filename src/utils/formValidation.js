/** Shared client-side validation helpers. Does not change API payloads. */

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function digitsOnly(value, max = 10) {
  return String(value || "")
    .replace(/\D/g, "")
    .slice(0, max);
}

export function isValidEmail(value) {
  return EMAIL_PATTERN.test(String(value || "").trim());
}

export function isValidPhone10(value) {
  return /^\d{10}$/.test(digitsOnly(value, 10));
}

/**
 * Validate common inquiry fields.
 * Returns { fieldName: message } map (empty when valid).
 */
export function validateInquiryFields(fields, { requireCourse, requireService, requireInternship } = {}) {
  const errors = {};

  if (!String(fields.name || "").trim()) {
    errors.name = "Full name is required.";
  }

  if (!String(fields.email || "").trim()) {
    errors.email = "Email address is required.";
  } else if (!isValidEmail(fields.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!String(fields.phone || "").trim()) {
    errors.phone = "Phone number is required.";
  } else if (!isValidPhone10(fields.phone)) {
    errors.phone = "Enter a valid 10-digit mobile number.";
  }

  if (requireCourse && !String(fields.course || "").trim()) {
    errors.course = "Please select a course.";
  }

  if (requireService && !String(fields.service || "").trim()) {
    errors.service = "Please select a service.";
  }

  if (requireInternship && !String(fields.internship || "").trim()) {
    errors.internship = "Please select an internship program.";
  }

  return errors;
}

export function firstErrorMessage(errors) {
  const keys = Object.keys(errors || {});
  return keys.length ? errors[keys[0]] : "";
}
