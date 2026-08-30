/**
 * StudyPdfAI — Strict Password Complexity Validator
 * Rules: Minimum 8 characters, at least 1 uppercase letter, at least 1 number.
 */

export class PasswordValidator {
  static validate(password) {
    if (!password || typeof password !== 'string') {
      return {
        valid: false,
        error: 'Password is required.'
      };
    }

    if (password.length < 8) {
      return {
        valid: false,
        error: 'Password must be at least 8 characters long.'
      };
    }

    if (!/[A-Z]/.test(password)) {
      return {
        valid: false,
        error: 'Password must contain at least one uppercase letter (A-Z).'
      };
    }

    if (!/[0-9]/.test(password)) {
      return {
        valid: false,
        error: 'Password must contain at least one number (0-9).'
      };
    }

    return { valid: true };
  }
}
