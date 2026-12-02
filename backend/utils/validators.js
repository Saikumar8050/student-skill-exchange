

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MOBILE_REGEX = /^[6-9]\d{9}$/;

const STRONG_PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_\-+=])[A-Za-z\d@$!%*?&#^()_\-+=]{8,}$/;

function isValidEmail(email) {
  return typeof email === 'string' && EMAIL_REGEX.test(email.trim());
}

function isValidMobile(mobile) {
  return typeof mobile === 'string' && MOBILE_REGEX.test(mobile.trim());
}

function isStrongPassword(password) {
  return typeof password === 'string' && STRONG_PASSWORD_REGEX.test(password);
}

function passwordStrengthReport(password = '') {
  const rules = {
    length: password.length >= 8,
    lowercase: /[a-z]/.test(password),
    uppercase: /[A-Z]/.test(password),
    number: /\d/.test(password),
    special: /[@$!%*?&#^()_\-+=]/.test(password)
  };
  const passedCount = Object.values(rules).filter(Boolean).length;
  const label = passedCount <= 2 ? 'Weak' : passedCount <= 4 ? 'Medium' : 'Strong';
  return { rules, passedCount, label, isStrong: passedCount === 5 };
}

module.exports = { isValidEmail, isValidMobile, isStrongPassword, passwordStrengthReport };
