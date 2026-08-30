/**
 * StudyPdfAI — REST API Client with Safe JSON & Error Handling
 */

import { store } from './state.js';

export class APIClient {
  static async request(endpoint, options = {}) {
    const state = store.getState();
    const headers = options.headers || {};

    if (state.token) {
      headers['Authorization'] = `Bearer ${state.token}`;
    }
    if (state.geminiApiKey) {
      headers['x-gemini-key'] = state.geminiApiKey;
    }

    if (!(options.body instanceof FormData) && !headers['Content-Type']) {
      headers['Content-Type'] = 'application/json';
    }

    try {
      const res = await fetch(`/api${endpoint}`, {
        ...options,
        headers
      });

      const contentType = res.headers.get('content-type') || '';
      let data;

      if (contentType.includes('application/json')) {
        data = await res.json();
      } else {
        const rawText = await res.text();
        throw new Error(`Server returned non-JSON response (${res.status}): ${rawText.substring(0, 100)}`);
      }

      if (!res.ok) {
        throw new Error(data.error || `HTTP ${res.status} Request failed`);
      }
      return data;
    } catch (err) {
      console.error(`[API] Error on ${endpoint}:`, err.message);
      throw err;
    }
  }

  // Auth Endpoints
  static checkIpAutoLogin() {
    return this.request('/auth/ip-auto-login', {
      method: 'POST'
    });
  }

  static login(email, password) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
  }

  static register(email, password, name) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, name })
    });
  }

  static loginWithGoogle(googleData) {
    return this.request('/auth/google', {
      method: 'POST',
      body: JSON.stringify(googleData)
    });
  }

  static getGoogleOAuthUrl() {
    return this.request('/auth/google/url');
  }

  static forgotPassword(email) {
    return this.request('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email })
    });
  }

  static resetPassword(token, newPassword) {
    return this.request('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, newPassword })
    });
  }

  static logout() {
    return this.request('/auth/logout', {
      method: 'POST'
    });
  }

  static claimAdmin() {
    return this.request('/auth/claim-admin', {
      method: 'POST'
    });
  }

  static getProfile() {
    return this.request('/auth/me');
  }

  static updateProfile(profileData) {
    return this.request('/auth/profile', {
      method: 'POST',
      body: JSON.stringify(profileData)
    });
  }

  // Document Endpoints
  static uploadDocument(formData) {
    return this.request('/documents/upload', {
      method: 'POST',
      body: formData
    });
  }

  static getDocuments() {
    return this.request('/documents');
  }

  static getDocument(id) {
    return this.request(`/documents/${id}`);
  }

  static deleteDocument(id) {
    return this.request(`/documents/${id}`, { method: 'DELETE' });
  }

  static toggleFavorite(id) {
    return this.request(`/documents/${id}/favorite`, { method: 'POST' });
  }

  // Chat Endpoints
  static askQuestion(documentId, question) {
    return this.request('/chat', {
      method: 'POST',
      body: JSON.stringify({ documentId, question })
    });
  }

  static getChatHistory(documentId) {
    return this.request(`/chat/${documentId}`);
  }

  // Generation Endpoints (12 Modes)
  static generateContent(documentId, type, parameters = {}, secondaryDocumentId = null) {
    return this.request('/generate', {
      method: 'POST',
      body: JSON.stringify({ documentId, type, parameters, secondaryDocumentId })
    });
  }

  static generateOutput(documentId, type, parameters = {}, secondaryDocumentId = null) {
    return this.generateContent(documentId, type, parameters, secondaryDocumentId);
  }

  static generate(documentId, type, parameters = {}, secondaryDocumentId = null) {
    return this.generateContent(documentId, type, parameters, secondaryDocumentId);
  }

  static sendChatMessage(documentId, question) {
    return this.askQuestion(documentId, question);
  }

  static getGenerations(documentId = null) {
    const qs = documentId ? `?documentId=${documentId}` : '';
    return this.request(`/generations${qs}`);
  }

  static getGeneration(id) {
    return this.request(`/generations/${id}`);
  }

  static updateGeneration(id, content, title) {
    return this.request(`/generations/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ content, title })
    });
  }

  static deleteGeneration(id) {
    return this.request(`/generations/${id}`, { method: 'DELETE' });
  }

  // Usage & Billing
  static getUsage() {
    return this.request('/usage');
  }

  static getPlans() {
    return this.request('/billing/plans');
  }

  static upgradePlan(planId) {
    return this.request('/billing/upgrade', {
      method: 'POST',
      body: JSON.stringify({ planId })
    });
  }

  // Admin
  static getAdminStats() {
    return this.request('/admin/stats');
  }

  static getAdminUsers() {
    return this.request('/admin/users');
  }

  // Study OS & Analytics
  static getStudyOsStats() {
    return this.request('/study-os/stats');
  }

  static resetStudyStats() {
    return this.request('/study-os/reset', { method: 'POST' });
  }

  static recordCardReview(cardId, status) {
    return this.request('/study-os/review-card', {
      method: 'POST',
      body: JSON.stringify({ cardId, status })
    });
  }

  static toggleStudyTask(taskId, done) {
    return this.request('/study-os/task-toggle', {
      method: 'POST',
      body: JSON.stringify({ taskId, done })
    });
  }

  static logMistake(mistakeData) {
    return this.request('/study-os/mistake', {
      method: 'POST',
      body: JSON.stringify(mistakeData)
    });
  }

  static getMistakes() {
    return this.request('/study-os/mistakes');
  }

  static updateExamCountdown(examName, targetDate) {
    return this.request('/study-os/countdown', {
      method: 'POST',
      body: JSON.stringify({ examName, targetDate })
    });
  }

  // AI Tutor Mode
  static getTutorLesson(documentId, topicIndex, level, language) {
    return this.request('/tutor/teach', {
      method: 'POST',
      body: JSON.stringify({ documentId, topicIndex, level, language })
    });
  }

  static getTutorReteach(question, userAnswer, correctAnswer, level, language) {
    return this.request('/tutor/reteach', {
      method: 'POST',
      body: JSON.stringify({ question, userAnswer, correctAnswer, level, language })
    });
  }

  // Exam Planner & Formula Sheet
  static generateStudyPlan(examName, subjects, durationDays, dailyHours) {
    return this.request('/planner/generate', {
      method: 'POST',
      body: JSON.stringify({ examName, subjects, durationDays, dailyHours })
    });
  }

  static generateFormulaSheet(documentId) {
    return this.request('/planner/formula-sheet', {
      method: 'POST',
      body: JSON.stringify({ documentId })
    });
  }
}

