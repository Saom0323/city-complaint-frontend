/** The same rules as the backend. Each check returns a message or undefined. */

export function checkLength(label, value, min, max) {
  const length = value.trim().length;
  if (length === 0 && min > 0) return `Enter the ${label}`;
  if (length < min) return `The ${label} needs at least ${min} characters`;
  if (length > max) return `The ${label} can have at most ${max} characters`;
}

export function checkEmail(value) {
  if (!value.trim()) return "Enter your email";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()))
    return "Enter a full email, like name@example.com";
}

export function checkUsername(value) {
  if (!/^[A-Za-z0-9_.-]{3,50}$/.test(value.trim()))
    return "Use 3 to 50 letters, numbers, dots, dashes or underscores";
}

export function checkPassword(value) {
  if (value.length < 6) return "Use at least 6 characters";
  if (new TextEncoder().encode(value).length > 72) return "This password is too long";
}

export function checkRepeat(password, repeat) {
  if (password !== repeat) return "The passwords do not match";
}

/** Remove the fields without a message. */
export function collect(errors) {
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message));
}
