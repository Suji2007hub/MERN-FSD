export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validateRegister(values) {
  const errors = [];
  if (!values.name.trim()) errors.push("Name is required.");
  if (!values.email.trim()) errors.push("Email is required.");
  else if (!validateEmail(values.email)) errors.push("Enter a valid email address.");

  if (!values.password) errors.push("Password is required.");
  else {
    if (values.password.length < 8) errors.push("Password must be at least 8 characters.");
    if (!/[A-Z]/.test(values.password)) errors.push("Password must contain an uppercase letter.");
    if (!/[a-z]/.test(values.password)) errors.push("Password must contain a lowercase letter.");
    if (!/[^A-Za-z0-9]/.test(values.password)) errors.push("Password must contain a special character.");
  }

  const age = Number(values.age);
  if (values.age === "" || !Number.isInteger(age) || age < 18) {
    errors.push("Age must be a whole number of 18 or above.");
  }
  return errors;
}

export function validateLogin(values) {
  const errors = [];
  if (!values.email.trim()) errors.push("Email is required.");
  else if (!validateEmail(values.email)) errors.push("Enter a valid email address.");
  if (!values.password) errors.push("Password is required.");
  return errors;
}