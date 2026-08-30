/**
 * StudyPdfAI — Reactive Central State Store
 */

class StateStore {
  constructor() {
    this.state = {
      token: localStorage.getItem('pdfforge_token') || null,
      user: JSON.parse(localStorage.getItem('pdfforge_user') || 'null'),
      theme: localStorage.getItem('pdfforge_theme') || 'dark',
      geminiApiKey: localStorage.getItem('pdfforge_gemini_key') || '',
      
      activeView: 'landing', // 'landing' | 'dashboard' | 'viewer' | 'admin'
      documents: [],
      activeDocument: null,
      activeGeneration: null,
      activeGenerationType: 'notes',

      usage: null,
      subscription: null,
      projects: []
    };

    this.listeners = {};
  }

  getState() {
    return this.state;
  }

  on(event, callback) {
    if (!this.listeners[event]) this.listeners[event] = [];
    this.listeners[event].push(callback);
  }

  emit(event, payload) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(cb => cb(payload, this.state));
    }
  }

  setAuth(user, token) {
    this.state.user = user;
    this.state.token = token;
    if (token) localStorage.setItem('pdfforge_token', token);
    else localStorage.removeItem('pdfforge_token');

    if (user) localStorage.setItem('pdfforge_user', JSON.stringify(user));
    else localStorage.removeItem('pdfforge_user');

    this.emit('auth:changed', user);
  }

  logout() {
    this.setAuth(null, null);
    this.state.documents = [];
    this.state.activeDocument = null;
    this.setView('landing');
  }

  setGeminiApiKey(key) {
    this.state.geminiApiKey = key ? key.trim() : '';
    if (this.state.geminiApiKey) {
      localStorage.setItem('pdfforge_gemini_key', this.state.geminiApiKey);
    } else {
      localStorage.removeItem('pdfforge_gemini_key');
    }
    this.emit('geminiKey:updated', this.state.geminiApiKey);
  }

  setView(viewName) {
    this.state.activeView = viewName;
    this.emit('view:changed', viewName);
  }

  setDocuments(docs) {
    this.state.documents = docs || [];
    this.emit('documents:updated', this.state.documents);
  }

  addDocument(doc) {
    if (!this.state.documents) this.state.documents = [];
    this.state.documents.unshift(doc);
    this.emit('documents:updated', this.state.documents);
  }

  setActiveDocument(doc) {
    this.state.activeDocument = doc;
    this.emit('document:selected', doc);
  }

  setActiveGeneration(gen) {
    this.state.activeGeneration = gen;
    this.emit('generation:selected', gen);
  }

  toggleTheme() {
    this.state.theme = this.state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('pdfforge_theme', this.state.theme);
    document.documentElement.setAttribute('data-theme', this.state.theme);
    this.emit('theme:changed', this.state.theme);
  }
}

export const store = new StateStore();
