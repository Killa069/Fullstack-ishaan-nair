const nameMin = 20;
const nameMax = 60;
const addressMax = 400;
const passwordRegex = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateSignup(data) {
  const errors = [];
  if (!data.name) errors.push('Name is required');
  else if (data.name.length < nameMin) errors.push(`Name must be at least ${nameMin} chars`);
  else if (data.name.length > nameMax) errors.push(`Name must be at most ${nameMax} chars`);

  if (!data.email) errors.push('Email is required');
  else if (!emailRegex.test(data.email)) errors.push('Invalid email');

  if (data.address && data.address.length > addressMax) errors.push('Address too long');

  if (!data.password) errors.push('Password is required');
  else if (!passwordRegex.test(data.password))
    errors.push('Password must be 8-16 chars, include at least one uppercase and one special char');

  return errors;
}

module.exports = { validateSignup, passwordRegex, nameMin, nameMax, addressMax };
