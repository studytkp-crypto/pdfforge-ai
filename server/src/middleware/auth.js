/**
 * StudyPdfAI — Strict Production-Grade Authentication & Session Middleware
 * Non-negotiable security requirements:
 * - Server-side verification on all protected endpoints
 * - httpOnly secure cookie extraction (with Bearer header fallback)
 * - Strict CSRF state protection on OAuth
 * - Zero token or sensitive leak in logs/responses
 */

import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { db } from '../database.js';

/**
 * Parses a specific cookie by name from the request headers
 */
export function getCookie(req, name) {
  if (!req.headers.cookie) return null;
  const match = req.headers.cookie.match(new RegExp('(^|;\\s*)(' + name + ')=([^;]*)'));
  return match ? decodeURIComponent(match[3]) : null;
}

/**
 * Sets the httpOnly session cookie with strict production flags
 */
export function setSessionCookie(res, token) {
  const isSecure = config.isProduction || config.appUrl.startsWith('https://');
  const cookieFlags = [
    `auth_token=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=604800', // 7 days
    ...(isSecure ? ['Secure'] : [])
  ].join('; ');

  res.setHeader('Set-Cookie', cookieFlags);
}

/**
 * Clears the session cookie from the browser on logout
 */
export function clearSessionCookie(res) {
  const isSecure = config.isProduction || config.appUrl.startsWith('https://');
  const cookieFlags = [
    'auth_token=',
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=0',
    'Expires=Thu, 01 Jan 1970 00:00:00 GMT',
    ...(isSecure ? ['Secure'] : [])
  ].join('; ');

  res.setHeader('Set-Cookie', cookieFlags);
}

/**
 * Sets CSRF OAuth State Cookie (15 min single-use)
 */
export function setOAuthStateCookie(res, state) {
  const isSecure = config.isProduction || config.appUrl.startsWith('https://');
  const cookieFlags = [
    `oauth_state=${encodeURIComponent(state)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=900', // 15 min
    ...(isSecure ? ['Secure'] : [])
  ].join('; ');

  res.setHeader('Set-Cookie', cookieFlags);
}

/**
 * Extracts Client IP Address
 */
export function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || req.ip || '127.0.0.1';
}

/**
 * Strict Server-Side Session Verification Middleware
 * Authenticates user from httpOnly cookie or Authorization Bearer header.
 */
export function authenticate(req, res, next) {
  // 1. Extract Token from httpOnly cookie or Authorization Header
  let token = getCookie(req, 'auth_token');

  if (!token && req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      error: 'Authentication required. Please log in to access this protected area.',
      code: 'UNAUTHENTICATED'
    });
  }

  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    const user = db.findUserById(decoded.userId) || (decoded.email ? db.findUserByEmail(decoded.email) : null);

    if (!user) {
      clearSessionCookie(res);
      return res.status(401).json({
        success: false,
        error: 'Invalid or expired session. Please log in again.',
        code: 'INVALID_SESSION'
      });
    }

    if (user.status === 'suspended') {
      clearSessionCookie(res);
      return res.status(403).json({
        success: false,
        error: 'Your account has been suspended by administration.',
        code: 'ACCOUNT_SUSPENDED'
      });
    }

    // Refresh last active timestamp
    user.lastActiveAt = new Date().toISOString();
    user.lastIp = getClientIp(req);
    db.saveData();

    req.user = user;
    req.token = token;
    next();
  } catch (err) {
    clearSessionCookie(res);
    return res.status(401).json({
      success: false,
      error: 'Invalid or expired session token.',
      code: 'TOKEN_EXPIRED'
    });
  }
}

/**
 * Strict Server-Side Route Guard for HTML Dashboard / App Pages
 */
export function requireServerSideSession(req, res, next) {
  const token = getCookie(req, 'auth_token');
  if (!token) {
    return res.redirect('/#auth=login');
  }

  try {
    jwt.verify(token, config.jwtSecret);
    next();
  } catch (e) {
    clearSessionCookie(res);
    return res.redirect('/#auth=login');
  }
}

/**
 * Strict Administrator Access Guard
 */
export function requireAdmin(req, res, next) {
  const clientIp = getClientIp(req);

  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      error: 'Access denied. Administrator privileges required.',
      code: 'FORBIDDEN'
    });
  }

  // Register admin IP in whitelist
  if (!db.data.admin_ips) db.data.admin_ips = [];
  if (!db.data.admin_ips.includes(clientIp)) {
    db.data.admin_ips.push(clientIp);
    db.saveData();
  }

  req.clientIp = clientIp;
  next();
}

/**
 * Upload Limits Check Middleware (100% Free Platform - Unlimited)
 */
export function checkUploadLimit(req, res, next) {
  next();
}

export function checkCredits(type = 'default') {
  return (req, res, next) => {
    // 100% Free platform - Unlimited credits
    next();
  };
}

export function deductCredits(type = 'default') {
  return (req, res, next) => {
    next();
  };
}

export function requirePlan(planLevel) {
  return (req, res, next) => {
    next();
  };
}

export function getCreditCostForType(type) {
  return 0; // Free platform
}
