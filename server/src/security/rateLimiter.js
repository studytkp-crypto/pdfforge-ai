/**
 * StudyPdfAI — Security Rate Limiter
 * Enforces: Maximum 5 attempts per 15 minutes per (IP + Email) combination.
 */

export class AuthRateLimiter {
  constructor(maxAttempts = 5, windowMs = 15 * 60 * 1000) {
    this.maxAttempts = maxAttempts;
    this.windowMs = windowMs;
    this.records = new Map(); // key -> { attempts: count, firstAttempt: timestamp }
  }

  getKey(ip, email = '') {
    const cleanIp = (ip || '127.0.0.1').trim();
    const cleanEmail = (email || '').toLowerCase().trim();
    return `${cleanIp}:${cleanEmail}`;
  }

  isRateLimited(ip, email = '') {
    const key = this.getKey(ip, email);
    const now = Date.now();
    const entry = this.records.get(key);

    if (!entry) return false;

    // Reset if window has passed
    if (now - entry.firstAttempt > this.windowMs) {
      this.records.delete(key);
      return false;
    }

    return entry.attempts >= this.maxAttempts;
  }

  recordAttempt(ip, email = '') {
    const key = this.getKey(ip, email);
    const now = Date.now();
    const entry = this.records.get(key);

    if (!entry || now - entry.firstAttempt > this.windowMs) {
      this.records.set(key, { attempts: 1, firstAttempt: now });
    } else {
      entry.attempts += 1;
    }
  }

  reset(ip, email = '') {
    const key = this.getKey(ip, email);
    this.records.delete(key);
  }

  middleware(type = 'auth') {
    return (req, res, next) => {
      const forwarded = req.headers['x-forwarded-for'];
      const ip = forwarded ? forwarded.split(',')[0].trim() : (req.socket.remoteAddress || req.ip || '127.0.0.1');
      const email = (req.body && req.body.email) ? req.body.email : '';

      if (this.isRateLimited(ip, email)) {
        return res.status(429).json({
          success: false,
          error: 'Too many authentication attempts. Please try again after 15 minutes.',
          code: 'RATE_LIMITED'
        });
      }

      next();
    };
  }
}

export const loginRateLimiter = new AuthRateLimiter(5, 15 * 60 * 1000);
export const passwordResetRateLimiter = new AuthRateLimiter(5, 15 * 60 * 1000);
