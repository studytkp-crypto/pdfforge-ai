/**
 * StudyPdfAI — Universal 'Any File to PDF' Converter Platform
 * Remake: Streamlined, dedicated document-to-PDF conversion engine.
 */

import { store } from './core/state.js';
import { ConverterView } from './views/converterView.js';

class StudyPdfApp {
  constructor() {
    window.studyPdfApp = this;
    this.appRoot = document.getElementById('appRoot');
    this.init();
  }

  init() {
    // Theme setup
    const savedTheme = localStorage.getItem('studypdf_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);

    // Mount Any File to PDF Converter View directly
    const converter = new ConverterView(this.appRoot);
    converter.render();
  }
}

// Bootstrap on DOM Ready
window.addEventListener('DOMContentLoaded', () => {
  new StudyPdfApp();
});

