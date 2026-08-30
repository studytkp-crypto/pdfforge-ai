/**
 * StudyPdfAI — Master Elevated Platform Hub & Multi-Page View
 * Tagline: "Study once. Remember forever."
 * Themes: Deep Navy (#0A0F1E) with Electric Purple (#7C3AED) & Sky Cyan (#0284C7), and Premium Light
 */

import { Icons } from '../core/icons.js';
import { store } from '../core/state.js';

// Global Multi-Language Translation Dictionary
const I18N = {
  en: {
    tagline: 'Study once. Remember forever.',
    navHome: 'Home',
    navFeatures: 'Features',
    navHowItWorks: 'How It Works',
    navPricing: 'Pricing',
    navLibrary: 'Study Library',
    navBlog: 'Blog',
    navAbout: 'About',
    navUpload: '⚡ Upload PDF',
    navSignIn: 'Sign In',
    heroHeadline: 'Turn Any PDF Into Notes, Flashcards & Exams —',
    heroSub: 'Upload once. Get Cornell notes, 3D flashcards, mock exams, slide decks, mind maps, and audio lectures — powered by AI. Free to start.',
    dropTitle: 'Drag & Drop your document here',
    dropSub: 'or browse from your computer',
    trust1: '100% Free to Start',
    trust2: 'No Credit Card',
    trust3: '6 Output Formats',
    trust4: 'Works With Any Subject'
  },
  hi: {
    tagline: 'एक बार पढ़ें। हमेशा याद रखें।',
    navHome: 'होम',
    navFeatures: 'विशेषताएं',
    navHowItWorks: 'यह कैसे काम करता है',
    navPricing: 'मूल्य निर्धारण',
    navLibrary: 'अध्ययन लाइब्रेरी',
    navBlog: 'ब्लॉग',
    navAbout: 'हमारे बारे में',
    navUpload: '⚡ पीडीएफ अपलोड करें',
    navSignIn: 'लॉग इन करें',
    heroHeadline: 'किसी भी पीडीएफ को नोट्स, फ्लैशकार्ड और परीक्षा में बदलें —',
    heroSub: 'एक बार अपलोड करें। कॉर्नेल नोट्स, 3D फ्लैशकार्ड, मॉक टेस्ट, माइंड मैप और ऑडियो व्याख्यान तुरंत प्राप्त करें।',
    dropTitle: 'अपना दस्तावेज़ यहां खींचें और छोड़ें',
    dropSub: 'या अपने कंप्यूटर से चुनें',
    trust1: '100% मुफ़्त शुरुआत',
    trust2: 'क्रेडिट कार्ड की आवश्यकता नहीं',
    trust3: '6 अध्ययन प्रारूप',
    trust4: 'सभी विषयों के लिए उपयुक्त'
  },
  es: {
    tagline: 'Estudia una vez. Recuerda para siempre.',
    navHome: 'Inicio',
    navFeatures: 'Características',
    navHowItWorks: 'Cómo Funciona',
    navPricing: 'Precios',
    navLibrary: 'Biblioteca',
    navBlog: 'Blog',
    navAbout: 'Nosotros',
    navUpload: '⚡ Subir PDF',
    navSignIn: 'Iniciar Sesión',
    heroHeadline: 'Convierte cualquier PDF en notas, tarjetas y exámenes —',
    heroSub: 'Sube una vez. Obtén notas Cornell, tarjetas 3D, exámenes simulados, mapas conceptuales y audio clases con IA.',
    dropTitle: 'Arrastra y suelta tu documento aquí',
    dropSub: 'o explora desde tu ordenador',
    trust1: '100% Gratis para empezar',
    trust2: 'Sin tarjeta de crédito',
    trust3: '6 Formatos de salida',
    trust4: 'Compatible con cualquier materia'
  },
  fr: {
    tagline: 'Étudiez une fois. Retenez pour toujours.',
    navHome: 'Accueil',
    navFeatures: 'Fonctionnalités',
    navHowItWorks: 'Comment ça marche',
    navPricing: 'Tarifs',
    navLibrary: 'Bibliothèque',
    navBlog: 'Blog',
    navAbout: 'À propos',
    navUpload: '⚡ Téléverser PDF',
    navSignIn: 'Connexion',
    heroHeadline: 'Transformez tout PDF en fiches, notes et examens —',
    heroSub: 'Téléversez une fois. Obtenez des notes Cornell, des flashcards 3D, des examens blancs et des cours audio IA.',
    dropTitle: 'Glissez-déposez votre document ici',
    dropSub: 'ou parcourez vos fichiers',
    trust1: '100% Gratuit pour débuter',
    trust2: 'Aucune carte requise',
    trust3: '6 Formats de révision',
    trust4: 'Pour toutes les matières'
  },
  de: {
    tagline: 'Einmal lernen. Für immer behalten.',
    navHome: 'Startseite',
    navFeatures: 'Funktionen',
    navHowItWorks: 'So funktioniert es',
    navPricing: 'Preise',
    navLibrary: 'Bibliothek',
    navBlog: 'Blog',
    navAbout: 'Über uns',
    navUpload: '⚡ PDF Hochladen',
    navSignIn: 'Anmelden',
    heroHeadline: 'Verwandeln Sie jedes PDF in Notizen, Karteikarten & Tests —',
    heroSub: 'Einmal hochladen. Erhalten Sie Cornell-Notizen, 3D-Karteikarten, Probeprüfungen und Audio-Vorlesungen mit KI.',
    dropTitle: 'Dokument hierher ziehen',
    dropSub: 'oder Datei auswählen',
    trust1: '100% Kostenlos starten',
    trust2: 'Keine Kreditkarte nötig',
    trust3: '6 Ausgabeformate',
    trust4: 'Für jedes Fachgebiet'
  },
  ar: {
    tagline: 'ادرس مرة واحدة. تذكر إلى الأبد.',
    navHome: 'الرئيسية',
    navFeatures: 'المميزات',
    navHowItWorks: 'كيف يعمل',
    navPricing: 'الأسعار',
    navLibrary: 'المكتبة',
    navBlog: 'المدونة',
    navAbout: 'عن المنصة',
    navUpload: '⚡ رفع ملف PDF',
    navSignIn: 'تسجيل الدخول',
    heroHeadline: 'حوّل أي ملف PDF إلى ملخصات وبطاقات واختبارات —',
    heroSub: 'ارفع ملفك مرة واحدة لتحصل على ملخصات كورنيل وبطاقات ثلاثية الأبعاد واختبارات تجريبية ومحاضرات صوتية بالذكاء الاصطناعي.',
    dropTitle: 'اسحب وأفلت المستند هنا',
    dropSub: 'أو استعرض من جهازك',
    trust1: 'مجاني 100% للبدء',
    trust2: 'بدون بطاقة ائتمان',
    trust3: '6 صيغ دراسية',
    trust4: 'يدعم جميع المواد'
  },
  pt: {
    tagline: 'Estude uma vez. Lembre-se para sempre.',
    navHome: 'Início',
    navFeatures: 'Recursos',
    navHowItWorks: 'Como Funciona',
    navPricing: 'Preços',
    navLibrary: 'Biblioteca',
    navBlog: 'Blog',
    navAbout: 'Sobre',
    navUpload: '⚡ Enviar PDF',
    navSignIn: 'Entrar',
    heroHeadline: 'Transforme qualquer PDF em notas, flashcards e provas —',
    heroSub: 'Envie uma vez. Obtenha notas Cornell, flashcards 3D, simulados, mapas mentais e aulas em áudio com IA.',
    dropTitle: 'Arraste e solte seu documento aqui',
    dropSub: 'ou procure no seu dispositivo',
    trust1: '100% Gratuito para começar',
    trust2: 'Sem cartão de crédito',
    trust3: '6 Formatos de estudo',
    trust4: 'Funciona para qualquer matéria'
  },
  zh: {
    tagline: '一次学习，终生牢记。',
    navHome: '首页',
    navFeatures: '核心功能',
    navHowItWorks: '工作原理',
    navPricing: '价格方案',
    navLibrary: '学习文库',
    navBlog: '学术博客',
    navAbout: '关于我们',
    navUpload: '⚡ 上传PDF文档',
    navSignIn: '登录',
    heroHeadline: '将任何PDF瞬间转化为笔记、闪卡与模拟考题 —',
    heroSub: '只需上传一次，即可获得康奈尔笔记、3D抽认卡、全真模考、思维导图和AI语音讲解课。',
    dropTitle: '拖拽文档至此处上传',
    dropSub: '或从电脑中浏览选择',
    trust1: '100%免费体验',
    trust2: '无需绑定信用卡',
    trust3: '6大学习输出格式',
    trust4: '适配全学科专业'
  },
  ja: {
    tagline: '一度学べば、ずっと忘れない。',
    navHome: 'ホーム',
    navFeatures: '機能一覧',
    navHowItWorks: '仕組み',
    navPricing: '料金プラン',
    navLibrary: '学習ライブラリ',
    navBlog: 'ブログ',
    navAbout: '運営情報',
    navUpload: '⚡ PDFをアップロード',
    navSignIn: 'ログイン',
    heroHeadline: 'あらゆるPDFをノート・暗記カード・模試に瞬間変換 —',
    heroSub: '一度のアップロードで、コーネル式ノート、3D単語カード、模試、マインドマップ、AI音声講義を瞬時に生成。',
    dropTitle: 'ここにドキュメントをドラッグ＆ドロップ',
    dropSub: 'またはファイルを選択',
    trust1: '100% 無料でスタート',
    trust2: 'クレカ登録不要',
    trust3: '6つの学習フォーマット',
    trust4: '全学問・試験に対応'
  },
  ru: {
    tagline: 'Учись один раз. Помни всегда.',
    navHome: 'Главная',
    navFeatures: 'Возможности',
    navHowItWorks: 'Как это работает',
    navPricing: 'Тарифы',
    navLibrary: 'Библиотека',
    navBlog: 'Блог',
    navAbout: 'О нас',
    navUpload: '⚡ Загрузить PDF',
    navSignIn: 'Войти',
    heroHeadline: 'Превратите любой PDF в конспекты, карточки и тесты —',
    heroSub: 'Загрузите документ и получите конспекты Корнелла, 3D-карточки, пробные экзамены и аудиолекции с помощью ИИ.',
    dropTitle: 'Перетащите документ сюда',
    dropSub: 'или выберите на компьютере',
    trust1: '100% Бесплатный старт',
    trust2: 'Без кредитной карты',
    trust3: '6 Форматов обучения',
    trust4: 'Для любых предметов'
  }
};

export class LandingView {
  constructor(container) {
    this.container = container;
    this.activeTab = 'home'; // 'home' | 'features' | 'how_it_works' | 'pricing' | 'library' | 'blog' | 'about'
    this.lang = localStorage.getItem('studypdf_lang') || 'en';
    this.hasAnimatedStats = false;
    this.selectedFormatPill = 'notes';
    this.isPasteMode = false;
    this.pricingBillingCycle = 'yearly'; // 'monthly' | 'yearly'
    this.librarySearchQuery = '';
    this.librarySubjectFilter = 'all';
    this.libraryFormatFilter = 'all';
    this.librarySortBy = 'popular';
    this.libraryVisibleCount = 12;
    this.activeBlogArticle = null;
    this.liveActivityTimer = null;
  }

  t(key) {
    const dict = I18N[this.lang] || I18N.en;
    return dict[key] || I18N.en[key] || key;
  }

  render() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';

    this.container.innerHTML = `
      <div class="landing-page-root">
        
        <!-- 1. STICKY FROSTED GLASS NAVBAR -->
        <nav class="landing-nav-wrapper" id="landingNavbar">
          <div class="landing-header">
            
            <!-- Brand Logo -->
            <a href="#" class="brand-logo" id="brandLogoLink" title="StudyPdfAI Home">
              <div class="brand-logo-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                  <path d="M9 7h6m-6 4h4" stroke-linecap="round"/>
                </svg>
              </div>
              <span class="brand-title">StudyPdf<span class="brand-gradient-text">AI</span></span>
            </a>

            <!-- Center Navigation Links -->
            <div class="landing-nav-links" id="landingNavLinks">
              <button type="button" class="nav-link-btn ${this.activeTab === 'home' ? 'active' : ''}" data-tab="home">${this.t('navHome')}</button>
              <button type="button" class="nav-link-btn ${this.activeTab === 'features' ? 'active' : ''}" data-tab="features">${this.t('navFeatures')}</button>
              <button type="button" class="nav-link-btn ${this.activeTab === 'how_it_works' ? 'active' : ''}" data-tab="how_it_works">${this.t('navHowItWorks')}</button>
              <button type="button" class="nav-link-btn ${this.activeTab === 'pricing' ? 'active' : ''}" data-tab="pricing">${this.t('navPricing')}</button>
              <button type="button" class="nav-link-btn ${this.activeTab === 'library' ? 'active' : ''}" data-tab="library">${this.t('navLibrary')}</button>
              <button type="button" class="nav-link-btn ${this.activeTab === 'blog' ? 'active' : ''}" data-tab="blog">${this.t('navBlog')}</button>
              <button type="button" class="nav-link-btn ${this.activeTab === 'about' ? 'active' : ''}" data-tab="about">${this.t('navAbout')}</button>
            </div>

            <!-- Right Action Bar -->
            <div class="landing-nav-actions">
              
              <!-- 1. Connect Free Google AI Studio API Key -->
              <button type="button" class="btn btn-ghost btn-nav-icon btn-nav-api-key" id="btnNavApiKey" title="Connect Google Gemini API Key (100% Free Lifetime)">
                <span>🔑</span>
                <span class="hide-on-mobile font-bold" style="font-size: 11.5px; color: var(--accent-cyan);">API Key</span>
              </button>

              <!-- 2. My Library Shortcut -->
              <button type="button" class="btn btn-ghost btn-nav-icon" id="btnNavMyLibrary" title="Open My Study Library">
                <span>📚</span>
                <span class="hide-on-mobile" style="font-size: 11.5px; font-weight: 600;">Library</span>
              </button>

              <!-- 3. Language Selector with Real Flags -->
              <div class="nav-lang-dropdown">
                <select id="navLangSelector" title="Select Interface Language" class="nav-select-clean">
                  <option value="en" ${this.lang === 'en' ? 'selected' : ''}>🇺🇸 English (US)</option>
                  <option value="hi" ${this.lang === 'hi' ? 'selected' : ''}>🇮🇳 हिन्दी (Hindi)</option>
                  <option value="es" ${this.lang === 'es' ? 'selected' : ''}>🇪🇸 Español (Spanish)</option>
                  <option value="fr" ${this.lang === 'fr' ? 'selected' : ''}>🇫🇷 Français (French)</option>
                  <option value="de" ${this.lang === 'de' ? 'selected' : ''}>🇩🇪 Deutsch (German)</option>
                  <option value="ar" ${this.lang === 'ar' ? 'selected' : ''}>🇸🇦 العربية (Arabic)</option>
                  <option value="pt" ${this.lang === 'pt' ? 'selected' : ''}>🇧🇷 Português (Portuguese)</option>
                  <option value="zh" ${this.lang === 'zh' ? 'selected' : ''}>🇨🇳 中文 (Chinese)</option>
                  <option value="ja" ${this.lang === 'ja' ? 'selected' : ''}>🇯🇵 日本語 (Japanese)</option>
                  <option value="ru" ${this.lang === 'ru' ? 'selected' : ''}>🇷🇺 Русский (Russian)</option>
                </select>
              </div>

              <!-- 4. Prominent Theme Changer (Dark / Light) -->
              <button type="button" class="btn btn-ghost btn-theme-toggle" id="btnThemeToggle" title="Switch Theme (Dark / Light)">
                <span id="themeToggleIcon">${currentTheme === 'light' ? '☀️' : '🌙'}</span>
                <span class="theme-toggle-label hide-on-mobile font-bold" id="themeToggleLabel" style="font-size: 11px;">${currentTheme === 'light' ? 'Light' : 'Dark'}</span>
              </button>

              <!-- 5. Primary Upload CTA -->
              <button type="button" class="btn btn-primary btn-gradient-cta" id="btnNavUpload">
                <span>${this.t('navUpload')}</span>
              </button>

              <!-- 6. Sign In Trigger -->
              <button type="button" class="btn btn-ghost" id="btnLandingLogin" style="font-size: 12px; padding: 6px 12px;">${this.t('navSignIn')}</button>
            </div>

          </div>
        </nav>

        <!-- 2. DYNAMIC CONTENT VIEWPORT -->
        <main class="landing-content-viewport" id="landingMainViewport">
          ${this.renderTabContent()}
        </main>

        <!-- 3. TRUST & SECURITY BAR -->
        <section class="trust-security-section reveal-on-scroll">
          <div class="landing-container">
            <div class="trust-badges-grid">
              <div class="trust-badge-item">
                <span class="trust-badge-icon">🔒</span>
                <div>
                  <div class="trust-badge-title">Your Files Are Never Shared</div>
                  <div class="trust-badge-desc">Strict student privacy — zero training on user documents.</div>
                </div>
              </div>
              <div class="trust-badge-item">
                <span class="trust-badge-icon">⏳</span>
                <div>
                  <div class="trust-badge-title">Auto-Deleted After 30 Days</div>
                  <div class="trust-badge-desc">Zero permanent retention without your explicit authorization.</div>
                </div>
              </div>
              <div class="trust-badge-item">
                <span class="trust-badge-icon">🛡️</span>
                <div>
                  <div class="trust-badge-title">GDPR & FERPA Friendly</div>
                  <div class="trust-badge-desc">End-to-end encrypted storage & secure session hashing.</div>
                </div>
              </div>
              <div class="trust-badge-item">
                <span class="trust-badge-icon">⚡</span>
                <div>
                  <div class="trust-badge-title">Built With Google AI Studio</div>
                  <div class="trust-badge-desc">Gemini 2.0 grounded RAG with exact page citations.</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 4. ENHANCED 4-COLUMN FOOTER -->
        <footer class="landing-footer reveal-on-scroll">
          <div class="landing-container">
            
            <div class="footer-columns-grid">
              
              <!-- Column 1: Brand -->
              <div class="footer-col-brand">
                <a href="#" class="brand-logo" style="margin-bottom: 12px; display: inline-flex;">
                  <div class="brand-logo-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                    </svg>
                  </div>
                  <span class="brand-title" style="font-size: 18px;">StudyPdf<span class="brand-gradient-text">AI</span></span>
                </a>
                <p class="footer-tagline">“${this.t('tagline')}”</p>
                <p class="footer-desc">
                  The zero-hallucination cognitive study operating system that turns any document into verified notes, 3D flashcards, and mock exams.
                </p>
                <div class="footer-social-row">
                  <a href="https://twitter.com" target="_blank" class="footer-social-btn" title="X / Twitter">𝕏</a>
                  <a href="https://youtube.com" target="_blank" class="footer-social-btn" title="YouTube">📺</a>
                  <a href="https://tiktok.com" target="_blank" class="footer-social-btn" title="TikTok">🎵</a>
                  <a href="https://instagram.com" target="_blank" class="footer-social-btn" title="Instagram">📸</a>
                  <a href="https://github.com" target="_blank" class="footer-social-btn" title="GitHub">🐙</a>
                </div>
              </div>

              <!-- Column 2: Product -->
              <div class="footer-col">
                <div class="footer-heading">Product</div>
                <ul class="footer-links-list">
                  <li><a href="#" data-tab="features" data-feature="notes" class="footer-link">Cornell Notes Generator</a></li>
                  <li><a href="#" data-tab="features" data-feature="flashcards" class="footer-link">3D Spaced Flashcards</a></li>
                  <li><a href="#" data-tab="features" data-feature="exam" class="footer-link">Timed Mock Exam Studio</a></li>
                  <li><a href="#" data-tab="features" data-feature="presentation" class="footer-link">Slide Deck Builder</a></li>
                  <li><a href="#" data-tab="features" data-feature="mindmap" class="footer-link">Retention Mind Maps</a></li>
                  <li><a href="#" data-tab="features" data-feature="audio" class="footer-link">Audio Lecture Podcasts</a></li>
                  <li><a href="#" data-tab="pricing" class="footer-link">Pricing & Plans</a></li>
                </ul>
              </div>

              <!-- Column 3: Resources -->
              <div class="footer-col">
                <div class="footer-heading">Resources</div>
                <ul class="footer-links-list">
                  <li><a href="#" data-tab="how_it_works" class="footer-link">How It Works</a></li>
                  <li><a href="#" data-tab="library" class="footer-link">Study Library Directory</a></li>
                  <li><a href="#" data-tab="blog" class="footer-link">Cognitive Science Blog</a></li>
                  <li><a href="#" data-tab="how_it_works" class="footer-link">Ebbinghaus Retention Guide</a></li>
                  <li><a href="#" data-tab="pricing" class="footer-link">Bring-Your-Own-Key (BYOK)</a></li>
                  <li><a href="#" class="footer-link" id="btnFooterFaq">System FAQ</a></li>
                </ul>
              </div>

              <!-- Column 4: Company -->
              <div class="footer-col">
                <div class="footer-heading">Company</div>
                <ul class="footer-links-list">
                  <li><a href="#" data-tab="about" class="footer-link">About StudyPdfAI</a></li>
                  <li><a href="#" class="footer-link" id="btnFooterContact">Contact Support</a></li>
                  <li><a href="#" class="footer-link" id="btnFooterCareers">Careers <span class="badge badge-purple" style="font-size: 9px; padding: 2px 6px;">Hiring</span></a></li>
                  <li><a href="#" class="footer-link" id="btnFooterPress">Press Kit</a></li>
                  <li><a href="#" class="footer-link" id="btnFooterPrivacy">Privacy Policy</a></li>
                  <li><a href="#" class="footer-link" id="btnFooterTerms">Terms of Service</a></li>
                  <li><a href="#" class="footer-link" id="btnFooterCookies">Cookie Preferences</a></li>
                </ul>
              </div>

            </div>

            <!-- Bottom Legal Bar -->
            <div class="footer-bottom-bar">
              <div class="footer-copyright">
                © 2026 StudyPdfAI. All rights reserved. Made for students, everywhere.
              </div>
              <div class="footer-legal-links">
                <a href="#" class="footer-sublink" id="sublinkPrivacy">Privacy Policy</a>
                <span>•</span>
                <a href="#" class="footer-sublink" id="sublinkTerms">Terms of Service</a>
                <span>•</span>
                <a href="#" class="footer-sublink" id="sublinkSecurity">Security Whitepaper</a>
              </div>
            </div>

          </div>
        </footer>

        <!-- 5. FLOATING LIVE ACTIVITY TICKER (Bottom Left) -->
        <div class="live-activity-ticker" id="liveActivityTicker" aria-live="polite">
          <span class="ticker-pulse"></span>
          <span class="ticker-text" id="tickerText">📄 A student in Brazil just generated 3D flashcards</span>
        </div>

        <!-- 6. PERSISTENT PROGRESS & STREAK WIDGET (Bottom Right) -->
        <div class="study-streak-widget" id="studyStreakWidget">
          <div class="streak-header" id="btnToggleStreakWidget">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 16px;">🔥</span>
              <span class="font-display font-bold" style="font-size: 12.5px; color: var(--text-white);">4-Day Streak</span>
            </div>
            <span style="font-size: 10px; color: var(--accent-cyan);">▲</span>
          </div>
          <div class="streak-body" id="streakBodyContent">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
              <span style="font-size: 11px; color: var(--text-muted);">Weekly Mastery</span>
              <span class="font-mono font-bold" style="font-size: 11px; color: var(--mastery-strong);">92.4%</span>
            </div>
            <div class="streak-progress-bar">
              <div class="streak-progress-fill" style="width: 92.4%;"></div>
            </div>
            <div style="font-size: 10px; color: var(--text-tertiary); margin-top: 6px; text-align: center;">
              14 cards due for review today
            </div>
          </div>
        </div>

        <!-- 7. SCROLL-TRIGGERED STUDENT PRO UPGRADE MODAL -->
        <div class="upgrade-popup-backdrop" id="upgradePopupModal" style="display: none;">
          <div class="upgrade-popup-dialog">
            <button class="btn btn-ghost btn-icon btn-close-upgrade" id="btnCloseUpgradePopup">✕</button>
            <div class="badge badge-purple" style="margin-bottom: 10px;">⚡ STUDENT PRO UPGRADE</div>
            <h3 class="font-display font-bold" style="font-size: 20px; color: var(--text-white); margin-bottom: 6px;">
              Unlock Unlimited 6-Studio Processing
            </h3>
            <p style="font-size: 12.5px; color: var(--text-muted); line-height: 1.6; margin-bottom: 18px;">
              Get priority AI processing, slide deck exports, high-definition audio podcasts, and collaborative study sets with <strong>Student Pro</strong>.
            </p>
            <div style="display: flex; gap: 10px;">
              <button class="btn btn-primary btn-gradient-cta" id="btnUpgradeExplorePricing" style="flex: 1;">
                View Student Plans ($8/mo) →
              </button>
              <button class="btn btn-ghost" id="btnDismissUpgrade" style="font-size: 12px;">Maybe Later</button>
            </div>
          </div>
        </div>

        <!-- 8. GOOGLE AI STUDIO API KEY MODAL (BYOK) -->
        <div class="api-key-modal-backdrop" id="apiKeyModal" style="display: none;">
          <div class="api-key-modal-dialog">
            <div class="api-modal-header">
              <div style="display: flex; align-items: center; gap: 10px;">
                <span style="font-size: 24px;">🔑</span>
                <div>
                  <div class="badge badge-cyan" style="font-size: 9.5px; margin-bottom: 2px;">100% FREE LIFETIME ACCESS</div>
                  <h3 class="font-display font-bold" style="font-size: 18px; color: var(--text-white); margin: 0;">
                    Connect Google AI Studio API Key
                  </h3>
                </div>
              </div>
              <button type="button" class="btn btn-ghost btn-icon" id="btnCloseApiKeyModal">✕</button>
            </div>

            <div class="api-modal-body">
              <p style="font-size: 12.5px; color: var(--text-muted); line-height: 1.6; margin-bottom: 16px;">
                StudyPdfAI uses <strong>Google Gemini 2.0 Flash</strong> for lightning-fast, zero-hallucination document synthesis. Connect your personal Google AI Studio key to get <strong>unlimited lifetime access</strong> across all 6 study studios without subscription fees.
              </p>

              <div class="api-key-step-box">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                  <div>
                    <div style="font-size: 12.5px; font-weight: 700; color: var(--text-white);">1. Get Free Key from Google AI Studio</div>
                    <div style="font-size: 11px; color: var(--text-muted);">Takes 30 seconds • No credit card required</div>
                  </div>
                  <a href="https://aistudio.google.com/app/apikey" target="_blank" class="btn btn-primary" style="padding: 6px 14px; font-size: 11.5px; text-decoration: none; white-space: nowrap;">
                    🔑 Get Key ↗
                  </a>
                </div>
              </div>

              <div style="margin: 16px 0 6px 0;">
                <label class="font-label" style="font-size: 11px; margin-bottom: 6px; display: block; color: var(--accent-purple);">
                  2. PASTE YOUR GOOGLE GEMINI KEY
                </label>
                <div style="position: relative;">
                  <input type="password" class="input" id="inputUserGeminiKey" placeholder="Paste key starting with AIzaSy..." style="width: 100%; font-family: var(--font-mono); font-size: 13px; padding-right: 70px;" value="${store.getState().geminiApiKey || ''}">
                  <button type="button" class="btn btn-ghost btn-toggle-show-key" id="btnToggleShowKey" style="position: absolute; right: 6px; top: 50%; transform: translateY(-50%); font-size: 11px; padding: 4px 8px;">Show</button>
                </div>
              </div>

              <div id="apiKeyFeedbackMsg" style="display: none; padding: 8px 12px; border-radius: var(--radius-xs); font-size: 12px; margin-top: 10px;"></div>

              <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 22px;">
                <button type="button" class="btn btn-ghost" id="btnRemoveApiKey" style="color: var(--mastery-weak); font-size: 12px;">
                  Clear Key
                </button>
                <button type="button" class="btn btn-primary btn-gradient-cta" id="btnSaveApiKey" style="font-size: 13px; padding: 8px 22px;">
                  ⚡ Save & Activate 6 Studios
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    `;

    this.bindEvents();
    this.initScrollReveal();
    this.initLiveActivityTicker();
    this.initScrollExitUpgradeModal();

    if (this.activeTab === 'home') {
      this.initStatsCountUp();
      this.initHeroUploadDropzone();
    } else if (this.activeTab === 'features') {
      this.initFeaturesInteractions();
    } else if (this.activeTab === 'pricing') {
      this.initPricingInteractions();
    } else if (this.activeTab === 'library') {
      this.initLibraryInteractions();
    } else if (this.activeTab === 'blog') {
      this.initBlogInteractions();
    }
  }

  renderTabContent() {
    switch (this.activeTab) {
      case 'features':
        return this.renderFeaturesTab();
      case 'how_it_works':
        return this.renderHowItWorksTab();
      case 'pricing':
        return this.renderPricingTab();
      case 'library':
        return this.renderLibraryTab();
      case 'blog':
        return this.renderBlogTab();
      case 'about':
        return this.renderAboutTab();
      case 'home':
      default:
        return this.renderHomeTab();
    }
  }

  // ==========================================================================
  // TAB 1: HOME PAGE
  // ==========================================================================
  renderHomeTab() {
    return `
      <!-- 1. HERO SECTION -->
      <section class="landing-hero-section reveal-on-scroll">
        <div class="hero-mesh-background" aria-hidden="true">
          <div class="mesh-orb mesh-orb-purple"></div>
          <div class="mesh-orb mesh-orb-cyan"></div>
          <div class="mesh-orb mesh-orb-emerald"></div>
          <div class="hero-particle-grid"></div>
          <!-- Floating Shapes for Added Depth -->
          <div class="floating-shape shape-doc-1">📄</div>
          <div class="floating-shape shape-card-2">🎴</div>
          <div class="floating-shape shape-brain-3">🧠</div>
        </div>

        <div class="landing-container hero-inner-content">
          
          <div class="hero-badge">
            <span class="pulse-sparkle">✦</span>
            <span class="hero-badge-text font-mono">100% FREE TO START · BYOK POWERED · ZERO HALLUCINATIONS</span>
          </div>

          <h1 class="hero-headline font-display">
            ${this.t('heroHeadline')} <br>
            <span class="hero-gradient-text">Instantly.</span>
          </h1>

          <p class="hero-subtext">
            ${this.t('heroSub')}
          </p>

          <!-- HERO API KEY QUICK-CONNECT BOX -->
          <div class="hero-api-key-card" id="heroApiKeyCard">
            <div class="api-key-card-left">
              <div class="api-key-icon-bubble">🔑</div>
              <div style="text-align: left;">
                <div class="api-key-card-title">
                  BYOK Mode: Free Lifetime Access with Google AI Studio
                  <span class="badge badge-emerald" style="margin-left: 6px; font-size: 10px;">Zero Cost</span>
                </div>
                <div class="api-key-card-desc">
                  ${store.getState().geminiApiKey ? '✅ Active Key Connected: ' + store.getState().geminiApiKey.substring(0, 8) + '••••••••' : 'Add your free Google Gemini API key to unlock unlimited, zero-delay generations across all 6 study studios.'}
                </div>
              </div>
            </div>
            <div class="api-key-card-right">
              <button type="button" class="btn btn-primary" id="btnHeroOpenApiKeyModal" style="font-size: 12px; padding: 7px 16px; font-weight: 700;">
                ${store.getState().geminiApiKey ? '⚙️ Manage API Key' : '🔑 Connect API Key →'}
              </button>
              <a href="https://aistudio.google.com/app/apikey" target="_blank" class="btn-get-key-link" style="font-size: 11px; color: var(--accent-cyan); text-decoration: underline; font-weight: 600;">
                Get Free Key (30s) ↗
              </a>
            </div>
          </div>

          <!-- HERO UPLOAD ZONE -->
          <div class="hero-upload-container">
            <div class="hero-upload-card" id="heroDropZone">
              
              <!-- Tab Switcher: File Upload vs Paste Text -->
              <div class="hero-dropzone-header">
                <button type="button" class="drop-tab-btn ${!this.isPasteMode ? 'active' : ''}" id="btnDropTabFile">
                  📄 Upload Document
                </button>
                <button type="button" class="drop-tab-btn ${this.isPasteMode ? 'active' : ''}" id="btnDropTabPaste">
                  ✏️ Paste Text or Topic
                </button>
              </div>

              <!-- File Upload Drop Box -->
              <div id="dropBoxFileArea" style="display: ${!this.isPasteMode ? 'block' : 'none'};">
                <input type="file" id="heroFileInput" accept=".pdf,.docx,.doc,.pptx,.txt,image/*" style="display: none;">
                
                <div class="dropzone-drag-target idle-pulse" id="heroDragTrigger">
                  <div class="drop-icon-aura">
                    <span style="font-size: 34px;">📥</span>
                  </div>
                  <h3 class="font-display drop-headline">${this.t('dropTitle')}</h3>
                  <p class="drop-subline">${this.t('dropSub')}</p>
                  
                  <div class="drop-format-tags">
                    <span class="format-tag">PDF</span>
                    <span class="format-tag">DOCX</span>
                    <span class="format-tag">PPTX</span>
                    <span class="format-tag">Images</span>
                    <span class="format-tag">TXT</span>
                    <span class="format-tag-limit">Up to 100MB</span>
                  </div>
                </div>

                <!-- Attached File Preview Chip -->
                <div class="attached-file-chip" id="attachedFileChip" style="display: none;">
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <span style="color: var(--mastery-strong); font-size: 16px;">✓</span>
                    <span id="attachedFileName" class="font-mono font-bold" style="color: var(--text-white); font-size: 12.5px;">chapter4.pdf</span>
                    <span id="attachedFileSize" style="color: var(--text-muted); font-size: 11px;">(2.4 MB)</span>
                  </div>
                  <button type="button" class="btn btn-primary" id="btnHeroStartProcess" style="padding: 6px 14px; font-size: 12px;">
                    ⚡ Start AI Extraction →
                  </button>
                </div>

                <!-- Live Upload Progress -->
                <div class="upload-progress-box" id="uploadProgressBox" style="display: none;">
                  <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 6px;">
                    <span id="uploadFileNameLabel" class="font-mono font-bold" style="color: var(--accent-cyan);">Document.pdf</span>
                    <span id="uploadPercentLabel" class="font-mono font-bold">45%</span>
                  </div>
                  <div class="linear-progress-track">
                    <div class="linear-progress-fill" id="uploadProgressBar" style="width: 45%;"></div>
                  </div>
                  <div style="font-size: 11px; color: var(--text-muted); margin-top: 6px;" id="uploadStatusText">Extracting concepts and verifying structure...</div>
                </div>
              </div>

              <!-- Paste Text Fallback Area -->
              <div id="dropBoxPasteArea" style="display: ${this.isPasteMode ? 'block' : 'none'}; padding: 16px 0;">
                <textarea class="hero-paste-textarea" id="heroPasteInput" placeholder="Paste textbook chapter text, lecture transcription, or study notes here..." rows="4"></textarea>
                <div style="display: flex; justify-content: flex-end; margin-top: 10px;">
                  <button type="button" class="btn btn-primary" id="btnGenerateFromPaste" style="font-size: 12.5px; padding: 8px 18px;">
                    ⚡ Generate Study Material →
                  </button>
                </div>
              </div>

            </div>

            <!-- Output-Type Pills Selection -->
            <div class="hero-output-pills-row">
              <span class="pills-label font-label">TARGET STUDIO:</span>
              <div class="pills-grid">
                <button type="button" class="output-pill ${this.selectedFormatPill === 'notes' ? 'active' : ''}" data-format="notes">📝 Cornell Notes</button>
                <button type="button" class="output-pill ${this.selectedFormatPill === 'flashcards' ? 'active' : ''}" data-format="flashcards">🎴 3D Flashcards</button>
                <button type="button" class="output-pill ${this.selectedFormatPill === 'exam' ? 'active' : ''}" data-format="exam">⏱️ Mock Exam</button>
                <button type="button" class="output-pill ${this.selectedFormatPill === 'presentation' ? 'active' : ''}" data-format="presentation">📊 Slide Deck</button>
                <button type="button" class="output-pill ${this.selectedFormatPill === 'mindmap' ? 'active' : ''}" data-format="mindmap">🧠 Mind Map</button>
                <button type="button" class="output-pill ${this.selectedFormatPill === 'audio_lesson' ? 'active' : ''}" data-format="audio_lesson">🎙️ Audio Lecture</button>
              </div>
            </div>

          </div>

          <!-- Trust Line -->
          <div class="hero-trust-strip font-mono">
            <span>🛡️ ${this.t('trust1')}</span>
            <span class="trust-dot">•</span>
            <span>💳 ${this.t('trust2')}</span>
            <span class="trust-dot">•</span>
            <span>⚡ ${this.t('trust3')}</span>
            <span class="trust-dot">•</span>
            <span>📚 ${this.t('trust4')}</span>
          </div>

        </div>
      </section>

      <!-- 2. HOW IT WORKS STRIP (3 VISUAL STEPS) -->
      <section class="how-it-works-strip reveal-on-scroll">
        <div class="landing-container">
          <div class="steps-flow-grid">
            
            <div class="step-card">
              <div class="step-badge-num">1</div>
              <div class="step-icon-wrap">📤</div>
              <div class="step-title">Upload your document</div>
              <div class="step-desc">Drag & drop any textbook, research paper, lecture slide, or paste raw notes.</div>
            </div>

            <div class="step-connector-line"></div>

            <div class="step-card">
              <div class="step-badge-num">2</div>
              <div class="step-icon-wrap">🎛️</div>
              <div class="step-title">Choose your output format</div>
              <div class="step-desc">Select Cornell notes, active recall flashcards, mock exams, slide decks, or podcasts.</div>
            </div>

            <div class="step-connector-line"></div>

            <div class="step-card">
              <div class="step-badge-num">3</div>
              <div class="step-icon-wrap">🚀</div>
              <div class="step-title">Get instant AI study material</div>
              <div class="step-desc">Zero-hallucination verified study aids ready to review, export to PDF, or recite.</div>
            </div>

          </div>
        </div>
      </section>

      <!-- 3. FEATURED OUTPUT FORMATS SECTION (6 WAYS TO STUDY SMARTER) -->
      <section class="landing-section section-studios reveal-on-scroll" id="sectionStudios">
        <div class="landing-container">
          
          <div class="section-header-wrap">
            <div class="font-label section-tag">SIX WAYS TO STUDY SMARTER</div>
            <h2 class="section-title font-display">One document, endless ways to learn it.</h2>
            <p class="section-subtitle">
              Transform passive reading into high-retention mastery using grounded cognitive study structures.
            </p>
          </div>

          <div class="studios-showcase-grid">
            
            <!-- Card 1: Cornell Notes -->
            <div class="studio-feature-card">
              <div class="studio-card-top">
                <div class="studio-icon-box" style="background: rgba(124, 58, 237, 0.15); color: var(--accent-purple);">📝</div>
                <span class="badge badge-purple">Structured Matrix</span>
              </div>
              <h3 class="font-display studio-card-title">Cornell Notes</h3>
              <p class="studio-card-desc">
                Clean 3-zone cue column, chronological main study notes, and executive synthesis summary for active review.
              </p>
              <div class="studio-mockup-preview">
                <div class="mockup-header-bar">
                  <span class="mock-dot red"></span><span class="mock-dot yellow"></span><span class="mock-dot green"></span>
                  <span class="mock-title">Cornell Matrix Preview</span>
                </div>
                <div class="mock-cornell-body">
                  <div class="mock-cues">📌 Key Cues & Concepts</div>
                  <div class="mock-notes">📝 Chronological Source Notes with Grounded Evidence</div>
                </div>
              </div>
              <button type="button" class="btn btn-ghost btn-try-format" data-target-format="notes">Try Cornell Notes Free →</button>
            </div>

            <!-- Card 2: 3D Flashcards -->
            <div class="studio-feature-card">
              <div class="studio-card-top">
                <div class="studio-icon-box" style="background: rgba(2, 132, 199, 0.15); color: var(--accent-cyan);">🎴</div>
                <span class="badge badge-cyan">Spaced Repetition</span>
              </div>
              <h3 class="font-display studio-card-title">3D Active Recall Flashcards</h3>
              <p class="studio-card-desc">
                Interactive 3D flip cards with Ebbinghaus spaced repetition intervals (Known, Fading, Forgotten) to lock facts in long-term memory.
              </p>
              <div class="studio-mockup-preview">
                <div class="mockup-header-bar">
                  <span class="mock-dot red"></span><span class="mock-dot yellow"></span><span class="mock-dot green"></span>
                  <span class="mock-title">Active Recall Card</span>
                </div>
                <div class="mock-card-body">
                  <div style="font-size: 11px; font-weight: 700; color: var(--accent-purple); margin-bottom: 4px;">PROMPT (CLICK TO FLIP)</div>
                  <div style="font-size: 12px; color: var(--text-white);">What is the rate-limiting enzyme of glycolysis?</div>
                </div>
              </div>
              <button type="button" class="btn btn-ghost btn-try-format" data-target-format="flashcards">Try 3D Flashcards Free →</button>
            </div>

            <!-- Card 3: Mock Exam Generator -->
            <div class="studio-feature-card">
              <div class="studio-card-top">
                <div class="studio-icon-box" style="background: rgba(232, 93, 93, 0.15); color: #E85D5D;">⏱️</div>
                <span class="badge badge-rose">Instant Grading</span>
              </div>
              <h3 class="font-display studio-card-title">Timed Mock Exam Generator</h3>
              <p class="studio-card-desc">
                Auto-generates calibrated multiple-choice and short-answer questions with instant automated grading and source page citations.
              </p>
              <div class="studio-mockup-preview">
                <div class="mockup-header-bar">
                  <span class="mock-dot red"></span><span class="mock-dot yellow"></span><span class="mock-dot green"></span>
                  <span class="mock-title">Mock Exam Diagnostic</span>
                </div>
                <div class="mock-exam-body">
                  <div class="mock-mcq-option correct">✓ Option A: Phosphofructokinase-1 (PFK-1)</div>
                  <div class="mock-mcq-option">Option B: Hexokinase (Incorrect)</div>
                </div>
              </div>
              <button type="button" class="btn btn-ghost btn-try-format" data-target-format="exam">Try Mock Exam Free →</button>
            </div>

            <!-- Card 4: Slide Deck Export -->
            <div class="studio-feature-card">
              <div class="studio-card-top">
                <div class="studio-icon-box" style="background: rgba(232, 163, 61, 0.15); color: #E8A33D;">📊</div>
                <span class="badge badge-amber">Presentation</span>
              </div>
              <h3 class="font-display studio-card-title">Slide Deck Builder</h3>
              <p class="studio-card-desc">
                Auto-builds presentation slides with structured bullet points and speaker notes directly from your syllabus documents.
              </p>
              <div class="studio-mockup-preview">
                <div class="mockup-header-bar">
                  <span class="mock-dot red"></span><span class="mock-dot yellow"></span><span class="mock-dot green"></span>
                  <span class="mock-title">Slide Deck View</span>
                </div>
                <div class="mock-slide-body">
                  <div style="font-weight: 700; color: var(--accent-cyan); font-size: 11.5px; margin-bottom: 2px;">Slide 1: Core Principles</div>
                  <div style="font-size: 10.5px; color: var(--text-muted);">• Key Axiom 1 & Empirical Derivations</div>
                </div>
              </div>
              <button type="button" class="btn btn-ghost btn-try-format" data-target-format="presentation">Try Slide Decks Free →</button>
            </div>

            <!-- Card 5: Mind Map Visualizer -->
            <div class="studio-feature-card">
              <div class="studio-card-top">
                <div class="studio-icon-box" style="background: rgba(74, 222, 128, 0.15); color: #4ADE80;">🧠</div>
                <span class="badge badge-emerald">Interactive Nodes</span>
              </div>
              <h3 class="font-display studio-card-title">Retention Mind Map</h3>
              <p class="studio-card-desc">
                Interactive node-based concept graph color-graded by memory status (Strong, Fading, Weak) for visual retention.
              </p>
              <div class="studio-mockup-preview">
                <div class="mockup-header-bar">
                  <span class="mock-dot red"></span><span class="mock-dot yellow"></span><span class="mock-dot green"></span>
                  <span class="mock-title">Hierarchical Mind Graph</span>
                </div>
                <div class="mock-mindmap-body">
                  <div class="mock-node node-center">Topic Central</div>
                  <div class="mock-node node-sub">Subconcept A</div>
                  <div class="mock-node node-sub">Subconcept B</div>
                </div>
              </div>
              <button type="button" class="btn btn-ghost btn-try-format" data-target-format="mindmap">Try Mind Maps Free →</button>
            </div>

            <!-- Card 6: Audio Lecture Podcast -->
            <div class="studio-feature-card">
              <div class="studio-card-top">
                <div class="studio-icon-box" style="background: rgba(168, 85, 247, 0.15); color: #A855F7;">🎙️</div>
                <span class="badge badge-violet">Podcast Audio</span>
              </div>
              <h3 class="font-display studio-card-title">Audio Lecture Podcast</h3>
              <p class="studio-card-desc">
                AI-narrated audio lecture summary with natural pauses and conversational explanations so you can study while commuting.
              </p>
              <div class="studio-mockup-preview">
                <div class="mockup-header-bar">
                  <span class="mock-dot red"></span><span class="mock-dot yellow"></span><span class="mock-dot green"></span>
                  <span class="mock-title">Audio Recitation</span>
                </div>
                <div class="mock-audio-body">
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <span>▶️</span>
                    <div style="flex: 1; height: 4px; background: var(--accent-purple); border-radius: 2px;"></div>
                    <span style="font-size: 10px; font-family: var(--font-mono);">12:45</span>
                  </div>
                </div>
              </div>
              <button type="button" class="btn btn-ghost btn-try-format" data-target-format="audio_lesson">Try Audio Lectures Free →</button>
            </div>

          </div>

        </div>
      </section>

      <!-- 4. SOCIAL PROOF / STATS COUNT-UP SECTION -->
      <section class="landing-stats-strip reveal-on-scroll" id="landingStatsSection">
        <div class="landing-container">
          <div class="stats-grid">
            
            <div class="stat-card">
              <div class="stat-number-wrap font-display">
                <span class="stat-count" data-target="50000" data-suffix="+">0</span>
              </div>
              <div class="stat-title">Documents Processed</div>
              <div class="stat-desc">Textbooks, Slides & Notes</div>
            </div>

            <div class="stat-card">
              <div class="stat-number-wrap font-display">
                <span class="stat-count" data-target="6" data-suffix=" Formats">0</span>
              </div>
              <div class="stat-title">Dedicated Output Formats</div>
              <div class="stat-desc">Zero Hallucinations</div>
            </div>

            <div class="stat-card">
              <div class="stat-number-wrap font-display">
                <span class="stat-count" data-target="120" data-suffix="+">0</span>
              </div>
              <div class="stat-title">Global Countries</div>
              <div class="stat-desc">Students & Aspirants Worldwide</div>
            </div>

            <div class="stat-card">
              <div class="stat-number-wrap font-display">
                <span class="stat-count" data-target="100" data-suffix="%">0%</span>
              </div>
              <div class="stat-title">Free to Start</div>
              <div class="stat-desc">Google AI Studio BYOK Key</div>
            </div>

          </div>
        </div>
      </section>

      <!-- 5. TESTIMONIALS SECTION -->
      <section class="landing-section section-testimonials reveal-on-scroll">
        <div class="landing-container">
          
          <div class="section-header-wrap">
            <div class="font-label section-tag">PROVEN IMPACT</div>
            <h2 class="section-title font-display">Loved By Students Worldwide</h2>
            <p class="section-subtitle">See how self-learners, competitive exam takers, and university students save hours weekly.</p>
          </div>

          <div class="testimonials-grid">
            
            <div class="testimonial-card">
              <div class="test-rating">★★★★★</div>
              <p class="test-quote">
                “StudyPdfAI turned a 600-page biology book into 3D flashcards and mock exams. Boosted my mock score by 28% in 3 weeks.”
              </p>
              <div class="test-user-row">
                <div class="test-avatar">AS</div>
                <div>
                  <div class="test-name">Aarav Sharma</div>
                  <div class="test-role">NEET Medical Aspirant (India)</div>
                </div>
              </div>
            </div>

            <div class="testimonial-card">
              <div class="test-rating">★★★★★</div>
              <p class="test-quote">
                “The Cornell notes and node-based mind maps help me master distributed systems papers in minutes without hallucination.”
              </p>
              <div class="test-user-row">
                <div class="test-avatar">ER</div>
                <div>
                  <div class="test-name">Elena Rostova</div>
                  <div class="test-role">CS Undergrad (ETH Zurich)</div>
                </div>
              </div>
            </div>

            <div class="testimonial-card">
              <div class="test-rating">★★★★★</div>
              <p class="test-quote">
                “Converting 50-page legal briefs into audio lectures lets me study while commuting. Absolute game changer.”
              </p>
              <div class="test-user-row">
                <div class="test-avatar">MC</div>
                <div>
                  <div class="test-name">Marcus Chen</div>
                  <div class="test-role">Bar Exam Candidate (US)</div>
                </div>
              </div>
            </div>

            <div class="testimonial-card">
              <div class="test-rating">★★★★★</div>
              <p class="test-quote">
                “The timed mock exam generator creates calibrated clinical vignettes with exact page citations from First Aid.”
              </p>
              <div class="test-user-row">
                <div class="test-avatar">PN</div>
                <div>
                  <div class="test-name">Dr. Priya Nair</div>
                  <div class="test-role">USMLE Resident (UK)</div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      <!-- 6. NEWSLETTER SUBSCRIPTION SECTION -->
      <section class="landing-section section-newsletter reveal-on-scroll">
        <div class="landing-container">
          <div class="newsletter-card-box">
            
            <div class="newsletter-content">
              <div class="font-label" style="color: var(--accent-cyan); margin-bottom: 6px;">EVIDENCE-BASED LEARNING</div>
              <h2 class="font-display" style="font-size: 26px; font-weight: 800; color: var(--text-white); margin-bottom: 8px;">
                Never Miss a Study Hack
              </h2>
              <p style="font-size: 13.5px; color: var(--text-muted); max-width: 480px; line-height: 1.6;">
                Weekly evidence-based tips on studying smarter, active recall hacks, and memory retention science.
              </p>
            </div>

            <form class="newsletter-form" id="newsletterForm">
              <input type="email" class="input newsletter-input" id="newsletterEmailInput" placeholder="Enter your student email..." required>
              <button type="submit" class="btn btn-primary newsletter-submit-btn" id="btnSubscribeNewsletter">
                Subscribe Free →
              </button>
            </form>

          </div>
        </div>
      </section>
    `;
  }

  // ==========================================================================
  // TAB 2: FULL FEATURES PAGE WITH LIVE INTERACTIVE PREVIEWS & SUB-NAV
  // ==========================================================================
  renderFeaturesTab() {
    return `
      <section class="landing-section reveal-on-scroll">
        <div class="landing-container">
          
          <div class="section-header-wrap">
            <div class="font-label section-tag">ALL-IN-ONE COGNITIVE PLATFORM</div>
            <h1 class="section-title font-display">Everything You Need To Study Smarter</h1>
            <p class="section-subtitle">Six AI-powered formats, one upload. Pick the study modality that matches your learning curve.</p>
          </div>

          <!-- Sticky In-Page Sub-Nav Pills -->
          <div class="features-subnav-sticky">
            <a href="#feat-cornell" class="subnav-pill active">📝 Cornell Notes</a>
            <a href="#feat-flashcards" class="subnav-pill">🎴 3D Flashcards</a>
            <a href="#feat-exams" class="subnav-pill">⏱️ Mock Exams</a>
            <a href="#feat-slides" class="subnav-pill">📊 Slide Decks</a>
            <a href="#feat-mindmaps" class="subnav-pill">🧠 Mind Maps</a>
            <a href="#feat-audio" class="subnav-pill">🎙️ Audio Lectures</a>
          </div>

          <!-- 1. CORNELL NOTES SECTION -->
          <div class="feature-format-row" id="feat-cornell">
            <div class="format-info-col">
              <div class="badge badge-purple" style="margin-bottom: 8px;">STUDIO 01</div>
              <h2 class="font-display format-heading">Cornell Notes Matrix</h2>
              <p class="format-desc">
                Automatically partitions complex textbook chapters into recall cues, core notes, and executive synthesis summaries. Perfect for structured review.
              </p>
              <div class="format-tags-row">
                <span class="ftag">Med Students</span>
                <span class="ftag">Competitive Exams</span>
                <span class="ftag">Textbook Readers</span>
              </div>
              <ul class="format-bullets-list">
                <li>✓ 3-Zone structured partitioning (Cue column, Notes, Summary)</li>
                <li>✓ 100% zero-hallucination source page citations</li>
                <li>✓ Formatted equations, chemical structures, and code blocks</li>
                <li>✓ One-click export to printable PDF and Markdown</li>
              </ul>
            </div>
            
            <div class="format-preview-col">
              <div class="interactive-preview-card">
                <div class="preview-header-bar">
                  <span>📝 Cornell Matrix Interactive Preview</span>
                  <span class="badge badge-cyan" style="font-size: 10px;">Live Demo</span>
                </div>
                <div class="interactive-cornell-box">
                  <div class="ic-cue-side">
                    <div class="ic-label">RECALL CUES</div>
                    <div class="ic-item">• PFK-1 Regulation</div>
                    <div class="ic-item">• ATP/AMP Ratio</div>
                    <div class="ic-item">• Hexokinase vs Glucokinase</div>
                  </div>
                  <div class="ic-notes-side">
                    <div class="ic-label">CORE NOTES</div>
                    <p style="font-size: 12px; line-height: 1.5; color: var(--text-white);">
                      Phosphofructokinase-1 (PFK-1) serves as the primary rate-limiting and committed step in glycolysis. It is allosterically inhibited by high levels of ATP.
                    </p>
                    <div class="ic-summary-box">
                      <strong>Executive Summary:</strong> PFK-1 coordinates cellular energy homeostasis through allosteric modulation.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 2. 3D FLASHCARDS SECTION (Alternating Layout) -->
          <div class="feature-format-row reverse-row" id="feat-flashcards">
            <div class="format-info-col">
              <div class="badge badge-cyan" style="margin-bottom: 8px;">STUDIO 02</div>
              <h2 class="font-display format-heading">3D Active Recall Flashcards</h2>
              <p class="format-desc">
                Interactive 3D flip-cards with automated Ebbinghaus Spaced Repetition scheduling. Click to flip and test your memory retrieval.
              </p>
              <div class="format-tags-row">
                <span class="ftag">Active Recall</span>
                <span class="ftag">Language Learners</span>
                <span class="ftag">USMLE / NEET</span>
              </div>
              <ul class="format-bullets-list">
                <li>✓ Spaced Repetition Intervals (Known, Fading, Weak)</li>
                <li>✓ Interactive 3D flip card animations with touch/keyboard gestures</li>
                <li>✓ Keyboard shortcuts (Space to flip, 1-3 to rate memory strength)</li>
                <li>✓ One-click export to Anki (.apkg) format</li>
              </ul>
            </div>
            
            <div class="format-preview-col">
              <div class="interactive-preview-card">
                <div class="preview-header-bar">
                  <span>🎴 3D Flashcard Simulator (Click card to flip)</span>
                  <span class="badge badge-purple" style="font-size: 10px;">Interactive</span>
                </div>
                <div class="interactive-flashcard-box" id="demoFlipCard">
                  <div class="demo-card-inner" id="demoCardInner">
                    <div class="demo-card-front">
                      <div class="fc-prompt-tag">PROMPT (CLICK TO FLIP)</div>
                      <div class="fc-question-text">What is the central dogma of molecular biology?</div>
                      <div style="font-size: 11px; color: var(--accent-cyan); margin-top: 12px;">👆 Click to reveal verified answer</div>
                    </div>
                    <div class="demo-card-back">
                      <div class="fc-answer-tag">VERIFIED DEFINITION</div>
                      <div class="fc-answer-text">DNA is transcribed into RNA, and RNA is translated into functional proteins (DNA → RNA → Protein).</div>
                    </div>
                  </div>
                </div>
                <div class="demo-rating-row">
                  <button type="button" class="btn btn-ghost btn-rate-demo" style="color: var(--mastery-weak);">❌ Forgot</button>
                  <button type="button" class="btn btn-ghost btn-rate-demo" style="color: var(--mastery-fading);">⚠️ Hard</button>
                  <button type="button" class="btn btn-primary btn-rate-demo">✓ Mastered</button>
                </div>
              </div>
            </div>
          </div>

          <!-- 3. MOCK EXAM SECTION -->
          <div class="feature-format-row" id="feat-exams">
            <div class="format-info-col">
              <div class="badge badge-rose" style="margin-bottom: 8px;">STUDIO 03</div>
              <h2 class="font-display format-heading">Timed Mock Exam Generator</h2>
              <p class="format-desc">
                Generates calibrated multiple-choice questions (MCQs) and short-answer questions directly from your syllabus with automated scoring and diagnostics.
              </p>
              <div class="format-tags-row">
                <span class="ftag">Exam Crammers</span>
                <span class="ftag">Bar Exam</span>
                <span class="ftag">Self-Assessment</span>
              </div>
              <ul class="format-bullets-list">
                <li>✓ Calibrated question difficulty based on cognitive taxonomy</li>
                <li>✓ Instant automated grading with detailed explanation feedback</li>
                <li>✓ Automatic mistake logging into your Mistake Notebook</li>
                <li>✓ Timed exam simulation mode with realistic question limits</li>
              </ul>
            </div>
            
            <div class="format-preview-col">
              <div class="interactive-preview-card">
                <div class="preview-header-bar">
                  <span>⏱️ Live Mock MCQ Diagnostic (Select an option)</span>
                  <span class="badge badge-cyan" style="font-size: 10px;">Interactive Quiz</span>
                </div>
                <div class="interactive-exam-box">
                  <div class="exam-q-title">Q1: Which organelle is primarily responsible for ATP synthesis via oxidative phosphorylation?</div>
                  <div class="exam-options-list">
                    <label class="exam-option-item" data-correct="false">
                      <input type="radio" name="demo_mcq">
                      <span>A) Endoplasmic Reticulum</span>
                    </label>
                    <label class="exam-option-item" data-correct="true">
                      <input type="radio" name="demo_mcq">
                      <span>B) Mitochondria (Correct)</span>
                    </label>
                    <label class="exam-option-item" data-correct="false">
                      <input type="radio" name="demo_mcq">
                      <span>C) Golgi Apparatus</span>
                    </label>
                  </div>
                  <div class="exam-feedback-msg" id="demoExamFeedback" style="display: none;"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- 4. SLIDE DECKS SECTION -->
          <div class="feature-format-row reverse-row" id="feat-slides">
            <div class="format-info-col">
              <div class="badge badge-amber" style="margin-bottom: 8px;">STUDIO 04</div>
              <h2 class="font-display format-heading">Slide Deck Builder</h2>
              <p class="format-desc">
                Transforms long-form notes into structured presenter slide decks with bulleted takeaways and comprehensive speaker notes.
              </p>
              <div class="format-tags-row">
                <span class="ftag">Presenters</span>
                <span class="ftag">Educators</span>
                <span class="ftag">Quick Overview</span>
              </div>
              <ul class="format-bullets-list">
                <li>✓ Clean slide layouts optimized for lecture presentation</li>
                <li>✓ Integrated speaker notes explaining every bullet point</li>
                <li>✓ One-click export to PowerPoint (.pptx) & PDF</li>
              </ul>
            </div>
            
            <div class="format-preview-col">
              <div class="interactive-preview-card">
                <div class="preview-header-bar">
                  <span>📊 Slide Deck Carousel</span>
                  <div style="display: flex; gap: 6px;">
                    <button type="button" class="btn btn-ghost btn-icon" id="btnPrevSlide" style="padding: 2px 8px; font-size: 11px;">◀</button>
                    <span id="slideIndicatorLabel" class="font-mono" style="font-size: 11px; align-self: center;">Slide 1/3</span>
                    <button type="button" class="btn btn-ghost btn-icon" id="btnNextSlide" style="padding: 2px 8px; font-size: 11px;">▶</button>
                  </div>
                </div>
                <div class="interactive-slide-box" id="demoSlideDisplay">
                  <div class="slide-content-wrap">
                    <h4 style="color: var(--accent-cyan); font-size: 16px; margin-bottom: 8px;">Slide 1: Foundations of Machine Learning</h4>
                    <ul style="font-size: 12px; color: var(--text-white); padding-left: 18px; line-height: 1.6;">
                      <li>Supervised vs Unsupervised vs Reinforcement Paradigms</li>
                      <li>Cost Functions and Gradient Descent Optimization</li>
                      <li>Bias-Variance Tradeoff and Model Regularization</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 5. MIND MAP VISUALIZER SECTION -->
          <div class="feature-format-row" id="feat-mindmaps">
            <div class="format-info-col">
              <div class="badge badge-emerald" style="margin-bottom: 8px;">STUDIO 05</div>
              <h2 class="font-display format-heading">Retention Mind Maps</h2>
              <p class="format-desc">
                Interactive node-based concept map color-graded by memory status (Mastered, Fading, Weak) for visual retention.
              </p>
              <div class="format-tags-row">
                <span class="ftag">Visual Learners</span>
                <span class="ftag">Complex Systems</span>
                <span class="ftag">Synthesizers</span>
              </div>
              <ul class="format-bullets-list">
                <li>✓ Interactive clickable & draggable concept nodes</li>
                <li>✓ Real-time retention status color coding</li>
                <li>✓ Hierarchical zoom for multi-chapter textbooks</li>
              </ul>
            </div>
            
            <div class="format-preview-col">
              <div class="interactive-preview-card">
                <div class="preview-header-bar">
                  <span>🧠 Interactive Node Graph</span>
                  <span class="badge badge-emerald" style="font-size: 10px;">Visual Map</span>
                </div>
                <div class="interactive-mindmap-canvas">
                  <div class="mm-node-root">Neuroscience</div>
                  <div class="mm-branches-row">
                    <div class="mm-node-child green">Central Nervous (Mastered)</div>
                    <div class="mm-node-child yellow">Peripheral Nervous (Fading)</div>
                    <div class="mm-node-child red">Autonomic (Review Due)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 6. AUDIO LECTURE PODCAST SECTION -->
          <div class="feature-format-row reverse-row" id="feat-audio">
            <div class="format-info-col">
              <div class="badge badge-violet" style="margin-bottom: 8px;">STUDIO 06</div>
              <h2 class="font-display format-heading">Grounded Audio Lectures</h2>
              <p class="format-desc">
                AI-narrated audio lecture summary with conversational explanations so you can study on commutes, gym workouts, or walks.
              </p>
              <div class="format-tags-row">
                <span class="ftag">Auditory Learners</span>
                <span class="ftag">Commuters</span>
                <span class="ftag">Multitaskers</span>
              </div>
              <ul class="format-bullets-list">
                <li>✓ Conversational podcast-style narration with natural pacing</li>
                <li>✓ 1x, 1.25x, 1.5x, and 2x playback speed controls</li>
                <li>✓ Synchronized interactive transcript scrolling</li>
              </ul>
            </div>
            
            <div class="format-preview-col">
              <div class="interactive-preview-card">
                <div class="preview-header-bar">
                  <span>🎙️ Audio Lesson Player</span>
                  <span class="badge badge-purple" style="font-size: 10px;">Interactive Audio</span>
                </div>
                <div class="interactive-audio-player">
                  <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
                    <button type="button" class="btn btn-primary btn-icon" id="btnDemoPlayAudio" style="width: 36px; height: 36px; border-radius: 50%; font-size: 14px;">▶</button>
                    <div>
                      <div style="font-size: 13px; font-weight: 700; color: var(--text-white);">Cellular Respiration Overview.mp3</div>
                      <div style="font-size: 11px; color: var(--accent-cyan);" id="audioPlayStatus">Paused • Click play to preview</div>
                    </div>
                  </div>
                  <div class="audio-scrub-track">
                    <div class="audio-scrub-fill" id="audioScrubFill" style="width: 35%;"></div>
                  </div>
                  <div style="display: flex; justify-content: space-between; font-size: 11px; color: var(--text-tertiary); margin-top: 6px;">
                    <span>04:15</span>
                    <span style="font-family: var(--font-mono);">Speed: 1.5x</span>
                    <span>12:30</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- COMPARISON TABLE SECTION -->
          <div class="landing-section" style="padding-top: 60px;">
            <div class="section-header-wrap">
              <div class="font-label section-tag">FORMAT COMPARISON</div>
              <h2 class="section-title font-display">Pick the Right Studio for Your Goals</h2>
            </div>

            <div class="comparison-table-wrapper">
              <table class="comparison-table">
                <thead>
                  <tr>
                    <th>Format</th>
                    <th>Best For</th>
                    <th>Study Modality</th>
                    <th>Avg. Generation Time</th>
                    <th>Export Formats</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>📝 Cornell Notes</strong></td>
                    <td>Textbook chapters & lecture transcripts</td>
                    <td>Deep analytical reading</td>
                    <td>~3 seconds</td>
                    <td>PDF, Markdown</td>
                  </tr>
                  <tr>
                    <td><strong>🎴 3D Flashcards</strong></td>
                    <td>Definitions, formulas & vocabulary</td>
                    <td>Active recall retrieval</td>
                    <td>~4 seconds</td>
                    <td>Anki (.apkg), CSV</td>
                  </tr>
                  <tr>
                    <td><strong>⏱️ Mock Exams</strong></td>
                    <td>Pre-exam self-assessment & diagnostic</td>
                    <td>Testing effect & error analysis</td>
                    <td>~5 seconds</td>
                    <td>Interactive, PDF</td>
                  </tr>
                  <tr>
                    <td><strong>📊 Slide Decks</strong></td>
                    <td>Teaching concepts & group review</td>
                    <td>Visual synthesis</td>
                    <td>~4 seconds</td>
                    <td>PPTX, PDF</td>
                  </tr>
                  <tr>
                    <td><strong>🧠 Mind Maps</strong></td>
                    <td>Complex interconnected systems</td>
                    <td>Spatial concept retention</td>
                    <td>~3 seconds</td>
                    <td>PNG, SVG, JSON</td>
                  </tr>
                  <tr>
                    <td><strong>🎙️ Audio Lectures</strong></td>
                    <td>Commuters & auditory retention</td>
                    <td>Spoken recitation</td>
                    <td>~6 seconds</td>
                    <td>MP3, Audio Web</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- FAQ ACCORDION -->
          <div class="landing-section" style="padding-top: 40px;">
            <div class="section-header-wrap">
              <div class="font-label section-tag">FREQUENTLY ASKED QUESTIONS</div>
              <h2 class="section-title font-display">Common Questions About StudyPdfAI</h2>
            </div>

            <div class="faq-accordion-list">
              <div class="faq-item">
                <button type="button" class="faq-question-btn">
                  <span>What file types and sizes are supported?</span>
                  <span class="faq-chevron">+</span>
                </button>
                <div class="faq-answer-content">
                  <p>StudyPdfAI supports PDF, Microsoft Word (.docx, .doc), PowerPoint (.pptx), plain text (.txt), and image formats (JPG, PNG). Files up to 100MB and 1,000 pages are supported per ingestion.</p>
                </div>
              </div>

              <div class="faq-item">
                <button type="button" class="faq-question-btn">
                  <span>How does StudyPdfAI prevent AI hallucinations?</span>
                  <span class="faq-chevron">+</span>
                </button>
                <div class="faq-answer-content">
                  <p>We enforce strict Grounded Retrieval-Augmented Generation (RAG). The model is forbidden from introducing outside facts not present in your uploaded source text, and every generation includes verified source citations.</p>
                </div>
              </div>

              <div class="faq-item">
                <button type="button" class="faq-question-btn">
                  <span>What languages are supported?</span>
                  <span class="faq-chevron">+</span>
                </button>
                <div class="faq-answer-content">
                  <p>StudyPdfAI works with over 15 global languages including English, Hindi, Spanish, French, German, Arabic, Portuguese, Chinese, Japanese, and Russian. The generated study material preserves the exact technical terminology of your original document.</p>
                </div>
              </div>

              <div class="faq-item">
                <button type="button" class="faq-question-btn">
                  <span>Can I export generated cards to Anki?</span>
                  <span class="faq-chevron">+</span>
                </button>
                <div class="faq-answer-content">
                  <p>Yes! Every flashcard deck can be exported as an Anki-compatible package (.apkg) or CSV with a single click.</p>
                </div>
              </div>
            </div>
          </div>

          <!-- BOTTOM CTA BANNER -->
          <div class="bottom-gradient-cta-banner">
            <h2 class="font-display font-bold" style="font-size: 28px; color: #FFF; margin-bottom: 8px;">
              Ready To Study Smarter?
            </h2>
            <p style="color: rgba(255,255,255,0.85); font-size: 14px; margin-bottom: 22px;">
              Upload your textbook, notes, or slides and generate verified study materials in seconds.
            </p>
            <button type="button" class="btn btn-primary" id="btnFeaturesBottomUpload" style="background: #FFF; color: #0F172A; font-weight: 800; padding: 12px 28px; font-size: 14px;">
              ⚡ Upload Your First Document Free →
            </button>
          </div>

        </div>
      </section>
    `;
  }

  // ==========================================================================
  // TAB 3: HOW IT WORKS PAGE
  // ==========================================================================
  renderHowItWorksTab() {
    return `
      <section class="landing-section reveal-on-scroll">
        <div class="landing-container">
          
          <div class="section-header-wrap">
            <div class="font-label section-tag">SYSTEM ARCHITECTURE</div>
            <h1 class="section-title font-display">From PDF To Mastery In Minutes</h1>
            <p class="section-subtitle">How our closed-loop telemetry engine prevents the 80% memory decay that happens within 48 hours.</p>
          </div>

          <!-- Animated Vertical Roadmap / Timeline -->
          <div class="vertical-timeline-container">
            
            <div class="timeline-step-row">
              <div class="timeline-node-badge">1</div>
              <div class="timeline-card">
                <div class="badge badge-purple" style="margin-bottom: 6px;">STEP 1: INGESTION</div>
                <h3 class="font-display timeline-step-title">Upload or Paste Any Material</h3>
                <p class="timeline-step-desc">
                  Drag and drop textbooks, research papers, clinical manuals, lecture slides, or paste raw classroom transcripts. Our multi-threaded OCR extracts text, formulas, and diagrams seamlessly.
                </p>
                <div class="pro-tip-callout">
                  💡 <strong>Pro Tip:</strong> Upload your lecture slides alongside your textbook chapter for richer cross-referenced notes.
                </div>
              </div>
            </div>

            <div class="timeline-step-row">
              <div class="timeline-node-badge">2</div>
              <div class="timeline-card">
                <div class="badge badge-cyan" style="margin-bottom: 6px;">STEP 2: RAG ANALYSIS</div>
                <h3 class="font-display timeline-step-title">AI Indexes & Verifies Ground Truth</h3>
                <p class="timeline-step-desc">
                  Google Gemini 2.0 partitions your document into vector semantic chunks, generating structural outlines with zero hallucinations and verified source page bindings.
                </p>
                <div class="radar-scan-animation">
                  <div class="radar-beam"></div>
                  <span style="font-family: var(--font-mono); font-size: 11px; color: var(--accent-cyan);">⚡ Scanning 142 semantic concept vectors...</span>
                </div>
              </div>
            </div>

            <div class="timeline-step-row">
              <div class="timeline-node-badge">3</div>
              <div class="timeline-card">
                <div class="badge badge-emerald" style="margin-bottom: 6px;">STEP 3: MULTI-FORMAT SYNTHESIS</div>
                <h3 class="font-display timeline-step-title">Choose Your Output Studio(s)</h3>
                <p class="timeline-step-desc">
                  Generate Cornell notes for deep reading, 3D flashcards for active recall, mock exams for diagnostic testing, slide decks for presenting, mind maps for spatial memory, and audio podcasts for commuting.
                </p>
                <div class="pro-tip-callout">
                  💡 <strong>Pro Tip:</strong> You can generate all 6 formats simultaneously from a single document upload!
                </div>
              </div>
            </div>

            <div class="timeline-step-row">
              <div class="timeline-node-badge">4</div>
              <div class="timeline-card">
                <div class="badge badge-amber" style="margin-bottom: 6px;">STEP 4: RETENTION TRACKING</div>
                <h3 class="font-display timeline-step-title">Study, Export & Track Progress</h3>
                <p class="timeline-step-desc">
                  The Ebbinghaus spaced repetition scheduler surfaces fading cards right before memory decay sets in. Log mistakes automatically to your Mistake Notebook and track your streak.
                </p>
              </div>
            </div>

          </div>

          <!-- Product Demo Video Placeholder -->
          <div class="video-placeholder-section" style="margin-top: 60px;">
            <div class="video-demo-box">
              <div class="video-play-btn-overlay">
                <div class="pulse-play-ring"></div>
                <button type="button" class="btn-play-trigger" id="btnPlayDemoVideo">▶</button>
              </div>
              <div class="video-caption-overlay">
                <span class="font-display font-bold">Watch 90-Second Platform Walkthrough</span>
                <span style="font-size: 11px; color: var(--text-muted);">See how StudyPdfAI turns a 40-page neurology PDF into flashcards and mock exams</span>
              </div>
            </div>
          </div>

          <div style="text-align: center; margin-top: 48px;">
            <button class="btn btn-primary btn-gradient-cta" id="btnHowItWorksStartNow" style="padding: 12px 32px; font-size: 14px;">
              ⚡ Start Retaining Material Free →
            </button>
          </div>

        </div>
      </section>
    `;
  }

  // ==========================================================================
  // TAB 4: PRICING PAGE
  // ==========================================================================
  renderPricingTab() {
    const isYearly = this.pricingBillingCycle === 'yearly';
    const proPrice = isYearly ? '$6.40' : '$8';
    const teamPrice = isYearly ? '$15.20' : '$19';

    return `
      <section class="landing-section reveal-on-scroll">
        <div class="landing-container">
          
          <div class="section-header-wrap">
            <div class="font-label section-tag">TRANSPARENT PRICING</div>
            <h1 class="section-title font-display">Simple, Student-Friendly Pricing</h1>
            <p class="section-subtitle">Start free with your Google AI Studio key. Upgrade only when you need priority processing and team collaboration.</p>
          </div>

          <!-- Monthly / Yearly Switch -->
          <div class="pricing-toggle-container">
            <span class="toggle-label ${!isYearly ? 'active' : ''}">Monthly Billing</span>
            <button type="button" class="cycle-switch-btn ${isYearly ? 'yearly-active' : ''}" id="btnToggleBillingCycle" aria-label="Toggle Billing Cycle">
              <span class="cycle-switch-knob"></span>
            </button>
            <span class="toggle-label ${isYearly ? 'active' : ''}">
              Annual Billing <span class="badge badge-purple" style="font-size: 10px; margin-left: 4px;">Save 20%</span>
            </span>
          </div>

          <!-- 3 Pricing Tier Cards Grid -->
          <div class="pricing-tiers-3grid">
            
            <!-- Tier 1: Free -->
            <div class="tier-card">
              <div class="tier-badge-line">
                <span class="badge badge-cyan">FREE LIFETIME</span>
              </div>
              <h3 class="font-display tier-title">Scholar Free</h3>
              <p class="tier-desc">Perfect for students studying with their own Google AI Studio key.</p>
              <div class="tier-price-row">
                <span class="tier-price-num">$0</span>
                <span class="tier-price-period">/ forever</span>
              </div>
              <ul class="tier-checklist">
                <li>✓ Unlimited PDF & document ingestion (BYOK)</li>
                <li>✓ Cornell Notes & 3D Flashcards</li>
                <li>✓ Basic Spaced Repetition Queue</li>
                <li>✓ 15+ Language Study Translations</li>
                <li>✓ Pomodoro Focus Soundscapes</li>
                <li class="disabled">✕ Slide deck PowerPoint export</li>
                <li class="disabled">✕ Grounded audio lecture narration</li>
              </ul>
              <button type="button" class="btn btn-ghost tier-cta-btn" id="btnTierStartFree">Start Free Study OS →</button>
            </div>

            <!-- Tier 2: Student Pro (Highlighted) -->
            <div class="tier-card tier-pro-highlight">
              <div class="tier-badge-line">
                <span class="badge badge-purple">MOST POPULAR</span>
              </div>
              <h3 class="font-display tier-title">Student Pro</h3>
              <p class="tier-desc">For competitive exam aspirants and university students who want everything.</p>
              <div class="tier-price-row">
                <span class="tier-price-num">${proPrice}</span>
                <span class="tier-price-period">/ month ${isYearly ? '(billed annually)' : ''}</span>
              </div>
              <ul class="tier-checklist">
                <li>✓ <strong>All 6 AI Studios Activated</strong> (Notes, Cards, Exams, Slides, Mindmaps, Audio)</li>
                <li>✓ Priority High-Speed AI Processing Queue</li>
                <li>✓ Unwatermarked PPTX & Anki (.apkg) Exports</li>
                <li>✓ Mistake Notebook with Automated Remediation</li>
                <li>✓ High-Quality Conversational Audio Podcasts</li>
                <li>✓ Up to 1,000-page bulk document parsing</li>
              </ul>
              <button type="button" class="btn btn-primary btn-gradient-cta tier-cta-btn" id="btnTierUpgradePro">
                ⚡ Upgrade to Student Pro →
              </button>
            </div>

            <!-- Tier 3: Team / Institution -->
            <div class="tier-card">
              <div class="tier-badge-line">
                <span class="badge badge-amber">INSTITUTION</span>
              </div>
              <h3 class="font-display tier-title">Campus & Team</h3>
              <p class="tier-desc">For study groups, research labs, medical schools, and departments.</p>
              <div class="tier-price-row">
                <span class="tier-price-num">${teamPrice}</span>
                <span class="tier-price-period">/ seat / month</span>
              </div>
              <ul class="tier-checklist">
                <li>✓ Everything included in Student Pro</li>
                <li>✓ Shared Team Study Libraries & Decks</li>
                <li>✓ Central Admin Billing & Member Controls</li>
                <li>✓ Custom Institution Branding & Watermarks</li>
                <li>✓ Dedicated SLA & Enterprise Support</li>
              </ul>
              <button type="button" class="btn btn-ghost tier-cta-btn" id="btnTierContactSales">Contact Sales →</button>
            </div>

          </div>

          <!-- Detailed Tier Comparison Table -->
          <div class="landing-section" style="padding-top: 60px;">
            <div class="section-header-wrap">
              <h2 class="section-title font-display">Complete Feature Matrix</h2>
            </div>
            <div class="comparison-table-wrapper">
              <table class="comparison-table">
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th>Scholar Free</th>
                    <th>Student Pro</th>
                    <th>Campus / Team</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Cornell Notes & 3D Flashcards</td>
                    <td>✓ Unlimited</td>
                    <td>✓ Unlimited</td>
                    <td>✓ Unlimited</td>
                  </tr>
                  <tr>
                    <td>Mock Exams & Diagnostics</td>
                    <td>✓ Basic</td>
                    <td>✓ Calibrated & Unlimited</td>
                    <td>✓ Calibrated & Unlimited</td>
                  </tr>
                  <tr>
                    <td>Slide Deck Exports (.pptx)</td>
                    <td>✕</td>
                    <td>✓ Unlimited</td>
                    <td>✓ Unlimited</td>
                  </tr>
                  <tr>
                    <td>Audio Lecture Podcasts</td>
                    <td>✕</td>
                    <td>✓ Unlimited</td>
                    <td>✓ Unlimited</td>
                  </tr>
                  <tr>
                    <td>Anki (.apkg) Export</td>
                    <td>✓</td>
                    <td>✓ Priority</td>
                    <td>✓ Priority</td>
                  </tr>
                  <tr>
                    <td>Shared Study Libraries</td>
                    <td>✕</td>
                    <td>✕</td>
                    <td>✓ Unlimited</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </section>
    `;
  }

  // ==========================================================================
  // TAB 5: STUDY LIBRARY PAGE
  // ==========================================================================
  renderLibraryTab() {
    const studySets = [
      { id: 1, subject: 'Medicine', format: 'flashcards', title: 'Cellular Biochemistry & Glycolysis Pathways', creator: 'AS', count: '1.2k studies', stars: '4.9', desc: 'Complete 3-zone notes, 32 recall flashcards, and 12 diagnostic MCQs for NEET & USMLE.' },
      { id: 2, subject: 'Computer Science', format: 'mindmap', title: 'Distributed Systems & Raft Consensus Protocol', creator: 'ER', count: '890 studies', stars: '4.8', desc: 'Node-based state machine replication, leader election, and log consensus visual maps.' },
      { id: 3, subject: 'Law', format: 'notes', title: 'Constitutional Jurisprudence & Judicial Review', creator: 'MC', count: '640 studies', stars: '4.9', desc: 'Landmark constitutional case briefs formatted in Cornell structured cues with citations.' },
      { id: 4, subject: 'Engineering', format: 'exam', title: 'Thermodynamics & Heat Transfer Cycles (Carnot & Rankine)', creator: 'KL', count: '1.5k studies', stars: '4.7', desc: '18 calibrated numerical questions with step-by-step formula derivations and grading.' },
      { id: 5, subject: 'Medicine', format: 'audio', title: 'Cardiovascular Pharmacology & Beta Blockers', creator: 'PN', count: '2.1k studies', stars: '5.0', desc: '14-minute audio podcast lecture reviewing mechanism of action and clinical contraindications.' },
      { id: 6, subject: 'Competitive Exams', format: 'flashcards', title: 'Organic Chemistry Reaction Mechanisms (SN1, SN2, E1, E2)', creator: 'VK', count: '3.4k studies', stars: '4.9', desc: 'Nucleophilic substitution and elimination pathways with 3D stereochemistry prompts.' },
      { id: 7, subject: 'Business', format: 'presentation', title: 'Corporate Valuation & DCF Financial Modeling', creator: 'DH', count: '520 studies', stars: '4.8', desc: '16-slide presentation deck with WACC calculations and terminal value formulas.' },
      { id: 8, subject: 'Computer Science', format: 'exam', title: 'Data Structures & Dynamic Programming Patterns', creator: 'TY', count: '2.8k studies', stars: '4.9', desc: 'Knapsack, memoization, and tree traversal diagnostic test questions.' },
      { id: 9, subject: 'High School', format: 'notes', title: 'AP European History & The Industrial Revolution', creator: 'SJ', count: '410 studies', stars: '4.6', desc: 'Chronological socioeconomic impact notes with primary document analysis cues.' },
      { id: 10, subject: 'Languages', format: 'flashcards', title: 'JLPT N3 Kanji & Core Grammar Flashcard Set', creator: 'KT', count: '1.9k studies', stars: '4.9', desc: '400 essential kanji cards with on-yomi, kun-yomi, and sentence context.' },
      { id: 11, subject: 'Engineering', format: 'mindmap', title: 'Electromagnetic Field Theory & Maxwell Equations', creator: 'RD', count: '780 studies', stars: '4.7', desc: 'Vector calculus, Gauss law, Faraday induction, and displacement current hierarchy.' },
      { id: 12, subject: 'Medicine', format: 'exam', title: 'Clinical Microbiology & Antibiotic Susceptibility', creator: 'AL', count: '1.6k studies', stars: '4.8', desc: 'Gram-positive vs Gram-negative bacteriology clinical vignettes with automated grading.' }
    ];

    // Filter Logic
    let filtered = studySets.filter(s => {
      const matchSearch = !this.librarySearchQuery || s.title.toLowerCase().includes(this.librarySearchQuery.toLowerCase()) || s.desc.toLowerCase().includes(this.librarySearchQuery.toLowerCase());
      const matchSubj = this.librarySubjectFilter === 'all' || s.subject.toLowerCase() === this.librarySubjectFilter.toLowerCase();
      const matchFmt = this.libraryFormatFilter === 'all' || s.format.toLowerCase() === this.libraryFormatFilter.toLowerCase();
      return matchSearch && matchSubj && matchFmt;
    });

    const displaySets = filtered.slice(0, this.libraryVisibleCount);

    return `
      <section class="landing-section reveal-on-scroll">
        <div class="landing-container">
          
          <div class="section-header-wrap">
            <div class="font-label section-tag">COMMUNITY STUDY SETS</div>
            <h1 class="section-title font-display">Explore Verified Study Library</h1>
            <p class="section-subtitle">Browse notes, flashcards, and mock exams created by students and top scorers worldwide.</p>
          </div>

          <!-- Search Bar -->
          <div class="library-search-container">
            <input type="text" class="input library-search-input" id="libSearchInput" placeholder="Search by topic, book title, or exam (e.g. Glycolysis, USMLE, Data Structures)..." value="${this.librarySearchQuery}">
          </div>

          <!-- Subject Filter Pills -->
          <div class="library-filter-pills-row">
            <span class="font-label" style="align-self: center; font-size: 11px;">SUBJECT:</span>
            <button class="lib-sub-pill ${this.librarySubjectFilter === 'all' ? 'active' : ''}" data-subj="all">All Subjects</button>
            <button class="lib-sub-pill ${this.librarySubjectFilter === 'Medicine' ? 'active' : ''}" data-subj="Medicine">Medicine</button>
            <button class="lib-sub-pill ${this.librarySubjectFilter === 'Computer Science' ? 'active' : ''}" data-subj="Computer Science">Computer Science</button>
            <button class="lib-sub-pill ${this.librarySubjectFilter === 'Engineering' ? 'active' : ''}" data-subj="Engineering">Engineering</button>
            <button class="lib-sub-pill ${this.librarySubjectFilter === 'Law' ? 'active' : ''}" data-subj="Law">Law</button>
            <button class="lib-sub-pill ${this.librarySubjectFilter === 'Competitive Exams' ? 'active' : ''}" data-subj="Competitive Exams">Competitive Exams</button>
            <button class="lib-sub-pill ${this.librarySubjectFilter === 'Business' ? 'active' : ''}" data-subj="Business">Business</button>
            <button class="lib-sub-pill ${this.librarySubjectFilter === 'Languages' ? 'active' : ''}" data-subj="Languages">Languages</button>
            <button class="lib-sub-pill ${this.librarySubjectFilter === 'High School' ? 'active' : ''}" data-subj="High School">High School</button>
          </div>

          <!-- Format Filter Pills -->
          <div class="library-filter-pills-row" style="margin-bottom: 32px;">
            <span class="font-label" style="align-self: center; font-size: 11px;">FORMAT:</span>
            <button class="lib-fmt-pill ${this.libraryFormatFilter === 'all' ? 'active' : ''}" data-fmt="all">All Formats</button>
            <button class="lib-fmt-pill ${this.libraryFormatFilter === 'notes' ? 'active' : ''}" data-fmt="notes">📝 Notes</button>
            <button class="lib-fmt-pill ${this.libraryFormatFilter === 'flashcards' ? 'active' : ''}" data-fmt="flashcards">🎴 Flashcards</button>
            <button class="lib-fmt-pill ${this.libraryFormatFilter === 'exam' ? 'active' : ''}" data-fmt="exam">⏱️ Mock Exams</button>
            <button class="lib-fmt-pill ${this.libraryFormatFilter === 'presentation' ? 'active' : ''}" data-fmt="presentation">📊 Slide Decks</button>
            <button class="lib-fmt-pill ${this.libraryFormatFilter === 'mindmap' ? 'active' : ''}" data-fmt="mindmap">🧠 Mind Maps</button>
            <button class="lib-fmt-pill ${this.libraryFormatFilter === 'audio' ? 'active' : ''}" data-fmt="audio">🎙️ Audio</button>
          </div>

          <!-- Study Sets Grid -->
          <div class="library-sets-grid">
            ${displaySets.map(set => `
              <div class="study-set-card">
                <div class="study-set-top">
                  <span class="badge badge-purple">${set.subject}</span>
                  <span style="font-size: 11px; font-family: var(--font-mono); color: var(--accent-cyan);">${set.format.toUpperCase()}</span>
                </div>
                <h3 class="font-display study-set-title">${set.title}</h3>
                <p class="study-set-desc">${set.desc}</p>
                
                <div class="study-set-meta-row">
                  <div class="creator-badge">${set.creator}</div>
                  <div style="font-size: 11px; color: var(--text-tertiary);">
                    <span>${set.count}</span> • <span style="color: #F59E0B;">★ ${set.stars}</span>
                  </div>
                </div>

                <button type="button" class="btn btn-ghost btn-study-this-set" data-set-id="${set.id}" style="width: 100%; margin-top: 14px; font-size: 12px;">
                  Study This Set →
                </button>
              </div>
            `).join('')}
          </div>

          ${filtered.length > this.libraryVisibleCount ? `
            <div style="text-align: center; margin-top: 36px;">
              <button type="button" class="btn btn-ghost" id="btnLoadMoreLibrary" style="padding: 10px 24px; font-size: 13px;">
                Load More Sets (${filtered.length - this.libraryVisibleCount} remaining) ↓
              </button>
            </div>
          ` : ''}

        </div>
      </section>
    `;
  }

  // ==========================================================================
  // TAB 6: BLOG PAGE (SEO Traffic Hub)
  // ==========================================================================
  renderBlogTab() {
    const articles = [
      { id: 'art-1', tag: 'Study Techniques', title: 'Why Active Recall Beats Highlighting & Re-reading by 300%', readTime: '5 min read', date: 'August 2026', snippet: 'A deep dive into Karpicke & Roediger retrieval practice studies showing how memory consolidation occurs during retrieval, not passive consumption.' },
      { id: 'art-2', tag: 'Spaced Repetition', title: 'The Math Behind the Ebbinghaus Retention Curve', readTime: '7 min read', date: 'August 2026', snippet: 'How spacing review intervals exponentially flattens the forgetting curve to guarantee 90%+ long-term retention before exam day.' },
      { id: 'art-3', tag: 'AI Tools', title: 'How To Turn 1,000-Page Medical Textbooks Into 3D Flashcards in Under 2 Minutes', readTime: '4 min read', date: 'August 2026', snippet: 'A step-by-step workflow for USMLE and NEET aspirants using OCR vectorization and grounded AI prompting.' },
      { id: 'art-4', tag: 'Exam Prep', title: 'How To Build Calibrated Mock Exams From Any Textbook Chapter', readTime: '6 min read', date: 'August 2026', snippet: 'Why self-testing with calibrated multiple-choice questions exposes conceptual blind spots faster than any summary sheet.' },
      { id: 'art-5', tag: 'Productivity', title: 'The Cornell Note-Taking Method Explained (With AI Templates)', readTime: '5 min read', date: 'August 2026', snippet: 'How Walter Pauk 3-zone system forces analytical chunking during lectures and creates instant self-test cue sheets.' },
      { id: 'art-6', tag: 'Student Life', title: 'Studying With Audio: Does Listening To Notes Actually Work?', readTime: '4 min read', date: 'August 2026', snippet: 'Examining dual-coding theory and how conversational spoken lectures boost recall during commutes and workouts.' }
    ];

    if (this.activeBlogArticle) {
      return this.renderBlogArticleDetail(this.activeBlogArticle);
    }

    return `
      <section class="landing-section reveal-on-scroll">
        <div class="landing-container">
          
          <div class="section-header-wrap">
            <div class="font-label section-tag">COGNITIVE SCIENCE & HACKS</div>
            <h1 class="section-title font-display">Study Smarter — Tips, Guides & AI Hacks</h1>
            <p class="section-subtitle">Evidence-based learning strategies, spaced repetition algorithms, and memory mastery.</p>
          </div>

          <!-- Featured Top Article -->
          <div class="featured-blog-card" id="featuredArticleCard" data-article-id="art-1">
            <div class="badge badge-purple" style="margin-bottom: 8px;">FEATURED ARTICLE</div>
            <h2 class="font-display featured-article-title">Why Active Recall Beats Re-reading by 300% (The Science of Memory)</h2>
            <p class="featured-article-excerpt">
              For decades, students have relied on highlighter pens and repetitive re-reading. We examine groundbreaking neuro-cognitive research proving that active retrieval practice reorganizes synaptic connectivity 3x faster than passive study.
            </p>
            <div class="blog-meta-row">
              <span class="font-mono">By Dr. Julian Vance • August 2026 • 5 min read</span>
              <button class="btn btn-ghost" style="font-size: 12px;">Read Full Article →</button>
            </div>
          </div>

          <!-- Grid of Articles -->
          <div class="blog-articles-grid">
            ${articles.map(art => `
              <article class="blog-post-card" data-article-id="${art.id}">
                <div class="badge badge-cyan" style="margin-bottom: 8px; font-size: 10px;">${art.tag}</div>
                <h3 class="font-display blog-post-title">${art.title}</h3>
                <p class="blog-post-snippet">${art.snippet}</p>
                <div class="blog-card-footer">
                  <span class="font-mono" style="font-size: 11px; color: var(--text-tertiary);">${art.date} • ${art.readTime}</span>
                  <span style="color: var(--accent-cyan); font-size: 12px; font-weight: 700;">Read →</span>
                </div>
              </article>
            `).join('')}
          </div>

          <!-- Mid-Page Newsletter Block -->
          <div class="blog-newsletter-strip">
            <div style="max-width: 540px;">
              <h3 class="font-display font-bold" style="font-size: 20px; color: var(--text-white); margin-bottom: 6px;">
                Get 1 Evidence-Based Study Tip Every Week
              </h3>
              <p style="font-size: 12.5px; color: var(--text-muted); line-height: 1.5;">
                Join 45,000+ medical, law, and engineering scholars receiving our weekly cognitive retention breakdown.
              </p>
            </div>
            <form class="newsletter-form" id="blogMidNewsletterForm">
              <input type="email" class="input newsletter-input" placeholder="Your student email..." required>
              <button type="submit" class="btn btn-primary" style="font-size: 12px; padding: 8px 18px;">Join Free</button>
            </form>
          </div>

        </div>
      </section>
    `;
  }

  renderBlogArticleDetail(articleId) {
    return `
      <section class="landing-section reveal-on-scroll">
        <div class="landing-container" style="max-width: 780px;">
          
          <button type="button" class="btn btn-ghost" id="btnBackToBlog" style="margin-bottom: 20px; font-size: 12px;">
            ← Back to All Articles
          </button>

          <div class="badge badge-purple" style="margin-bottom: 8px;">COGNITIVE RETENTION RESEARCH</div>
          <h1 class="font-display article-detail-title">Why Active Recall Beats Re-reading by 300% (The Science of Memory)</h1>
          <div class="article-meta-header">
            <span>Published by <strong>StudyPdfAI Research Team</strong></span>
            <span>•</span>
            <span>August 2026</span>
            <span>•</span>
            <span>5 min read</span>
          </div>

          <div class="article-rich-body">
            <p>
              When students sit down to study for an exam, over 84% instinctively open their textbook, grab a yellow highlighter, and begin re-reading chapters. Yet cognitive psychologists have demonstrated that passive re-reading produces the <em>illusion of competence</em> — you recognize the words on the page, leading your brain to mistakenly assume you have encoded the knowledge into long-term memory.
            </p>

            <h3>The Retrieval Practice Effect (Karpicke & Roediger)</h3>
            <p>
              In a landmark 2008 study published in <em>Science</em>, researchers divided learners into four experimental conditions. The group that practiced active retrieval (closing the book and testing themselves on flashcards) retained over <strong>80% of the material one week later</strong>, compared to less than <strong>25% for the repeated study group</strong>.
            </p>

            <div class="article-quote-callout">
              “Memory is not a bucket you fill by pouring in facts; it is a muscle that only grows stronger when you force it to retrieve and lift the weight.”
            </div>

            <h3>How StudyPdfAI Automates Active Recall</h3>
            <p>
              Creating flashcards, mock quizzes, and cue sheets manually takes hours of tedious typing. StudyPdfAI eliminates that friction by instantly converting any raw PDF into 3D flashcards, Cornell matrices, and diagnostic mock exams so you can spend 100% of your time on retrieval practice.
            </p>
          </div>

          <div style="border-top: 1px solid var(--line-hairline); padding-top: 24px; margin-top: 40px; display: flex; justify-content: space-between; align-items: center;">
            <span class="font-display font-bold" style="color: var(--text-white);">Enjoyed this research?</span>
            <button class="btn btn-primary btn-gradient-cta" id="btnArticleCtaUpload" style="font-size: 12px; padding: 8px 20px;">
              ⚡ Try Active Recall on Your Notes →
            </button>
          </div>

        </div>
      </section>
    `;
  }

  // ==========================================================================
  // TAB 7: ABOUT PAGE
  // ==========================================================================
  renderAboutTab() {
    return `
      <section class="landing-section reveal-on-scroll">
        <div class="landing-container" style="max-width: 820px;">
          
          <div class="section-header-wrap">
            <div class="font-label section-tag">OUR MISSION</div>
            <h1 class="section-title font-display">Why We Built StudyPdfAI</h1>
            <p class="section-subtitle">“Study once. Remember forever.”</p>
          </div>

          <div class="about-content-body">
            <p>
              StudyPdfAI was founded on a simple observation: students spend 80% of their study time creating notes and only 20% actually retrieving information from memory. Yet cognitive science proves that retention only occurs during active retrieval, not passive transcription.
            </p>
            <p>
              Our mission is to invert that ratio. By turning any textbook, syllabus, or lecture deck into verified Cornell notes, 3D flashcards, mock exams, and mind maps in under 5 seconds, StudyPdfAI lets students focus 100% of their energy on long-term mastery.
            </p>

            <!-- Team & Founders Section -->
            <h3 class="font-display" style="font-size: 20px; color: var(--text-white); margin: 36px 0 16px 0;">
              Built by Cognitive Scientists & Engineers
            </h3>
            <div class="team-grid">
              <div class="team-card">
                <div class="team-avatar">JV</div>
                <div class="team-name">Dr. Julian Vance</div>
                <div class="team-role">Cognitive Science & RAG Lead</div>
              </div>
              <div class="team-card">
                <div class="team-avatar">SK</div>
                <div class="team-name">Siddharth Kumar</div>
                <div class="team-role">Lead Platform Architect</div>
              </div>
              <div class="team-card">
                <div class="team-avatar">ML</div>
                <div class="team-name">Maya Lin</div>
                <div class="team-role">Spaced Repetition & UX Lead</div>
              </div>
            </div>

            <!-- Product Milestone Timeline -->
            <h3 class="font-display" style="font-size: 20px; color: var(--text-white); margin: 36px 0 16px 0;">
              Platform Milestones
            </h3>
            <div class="milestones-timeline">
              <div class="milestone-item">
                <div class="milestone-year font-mono">Q1 2026</div>
                <div class="milestone-title">Platform Launch & Cornell Engine</div>
                <div class="milestone-desc">Launched initial zero-hallucination RAG vector engine for students.</div>
              </div>
              <div class="milestone-item">
                <div class="milestone-year font-mono">Q2 2026</div>
                <div class="milestone-title">10,000 Documents & 3D Flashcards</div>
                <div class="milestone-desc">Added automated Ebbinghaus spaced repetition scheduler and Anki exports.</div>
              </div>
              <div class="milestone-item">
                <div class="milestone-year font-mono">Q3 2026</div>
                <div class="milestone-title">All 6 Studios & Audio Podcasts</div>
                <div class="milestone-desc">Expanded to 120+ countries with Google AI Studio BYOK integration.</div>
              </div>
            </div>

            <div style="text-align: center; margin-top: 40px;">
              <button class="btn btn-primary btn-gradient-cta" id="btnAboutStartNow" style="padding: 12px 30px; font-size: 14px;">
                ⚡ Join 50,000+ Scholars Free →
              </button>
            </div>

          </div>

        </div>
      </section>
    `;
  }

  // ==========================================================================
  // EVENT BINDINGS & LIVE INTERACTIVITY
  // ==========================================================================
  bindEvents() {
    const triggerAuth = (mode) => {
      if (window.pdfForgeApp && window.pdfForgeApp.authModal) {
        window.pdfForgeApp.authModal.open(mode);
      } else {
        store.emit('modal:auth', mode);
      }
    };

    const triggerUpload = () => {
      if (store.getState().isAuthenticated) {
        store.setView('dashboard');
        if (window.pdfForgeApp && window.pdfForgeApp.uploadModal) {
          window.pdfForgeApp.uploadModal.open();
        }
      } else {
        triggerAuth('register');
      }
    };

    // Navigation Tab Buttons
    this.container.querySelectorAll('[data-tab]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const tab = btn.dataset.tab;
        this.activeTab = tab;
        this.activeBlogArticle = null;
        this.render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Brand Logo
    this.container.querySelector('#brandLogoLink')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.activeTab = 'home';
      this.activeBlogArticle = null;
      this.render();
    });

    // Language Selector with Real Translation
    this.container.querySelector('#navLangSelector')?.addEventListener('change', (e) => {
      this.lang = e.target.value;
      localStorage.setItem('studypdf_lang', this.lang);
      this.render();
    });

    // Theme Toggle (Dark / Light)
    this.container.querySelector('#btnThemeToggle')?.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const nextTheme = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', nextTheme);
      localStorage.setItem('studypdf_theme', nextTheme);
      localStorage.setItem('pdfforge_theme', nextTheme);
      store.state.theme = nextTheme;

      const icon = this.container.querySelector('#themeToggleIcon');
      const label = this.container.querySelector('#themeToggleLabel');
      if (icon) icon.textContent = nextTheme === 'light' ? '☀️' : '🌙';
      if (label) label.textContent = nextTheme === 'light' ? 'Light' : 'Dark';
    });

    // API Key Modal Handlers
    const apiKeyModal = this.container.querySelector('#apiKeyModal');
    const openApiKeyModal = () => {
      if (apiKeyModal) {
        apiKeyModal.style.display = 'flex';
        const input = this.container.querySelector('#inputUserGeminiKey');
        if (input) {
          input.value = store.getState().geminiApiKey || '';
          input.focus();
        }
      }
    };

    this.container.querySelector('#btnNavApiKey')?.addEventListener('click', openApiKeyModal);
    this.container.querySelector('#btnHeroOpenApiKeyModal')?.addEventListener('click', openApiKeyModal);
    this.container.querySelector('#btnCloseApiKeyModal')?.addEventListener('click', () => {
      if (apiKeyModal) apiKeyModal.style.display = 'none';
    });

    // Toggle Show/Hide Password
    this.container.querySelector('#btnToggleShowKey')?.addEventListener('click', () => {
      const input = this.container.querySelector('#inputUserGeminiKey');
      const btn = this.container.querySelector('#btnToggleShowKey');
      if (!input || !btn) return;
      if (input.type === 'password') {
        input.type = 'text';
        btn.textContent = 'Hide';
      } else {
        input.type = 'password';
        btn.textContent = 'Show';
      }
    });

    // Save API Key
    this.container.querySelector('#btnSaveApiKey')?.addEventListener('click', async () => {
      const input = this.container.querySelector('#inputUserGeminiKey');
      const feedback = this.container.querySelector('#apiKeyFeedbackMsg');
      const key = input ? input.value.trim() : '';

      if (!key) {
        if (feedback) {
          feedback.style.display = 'block';
          feedback.className = 'exam-feedback-msg feedback-wrong';
          feedback.textContent = 'Please paste a valid Google AI Studio Gemini key (starts with AIzaSy...).';
        }
        return;
      }

      store.setGeminiApiKey(key);
      localStorage.setItem('studypdf_gemini_api_key', key);
      localStorage.setItem('pdfforge_gemini_key', key);

      if (feedback) {
        feedback.style.display = 'block';
        feedback.className = 'exam-feedback-msg feedback-correct';
        feedback.textContent = '✓ Key Connected! All 6 AI Studios are now active with unlimited lifetime access.';
      }

      setTimeout(() => {
        if (apiKeyModal) apiKeyModal.style.display = 'none';
        this.render();
      }, 1000);
    });

    // Remove API Key
    this.container.querySelector('#btnRemoveApiKey')?.addEventListener('click', () => {
      store.setGeminiApiKey('');
      localStorage.removeItem('studypdf_gemini_api_key');
      localStorage.removeItem('pdfforge_gemini_key');
      const input = this.container.querySelector('#inputUserGeminiKey');
      if (input) input.value = '';
      const feedback = this.container.querySelector('#apiKeyFeedbackMsg');
      if (feedback) {
        feedback.style.display = 'block';
        feedback.className = 'exam-feedback-msg feedback-wrong';
        feedback.textContent = 'API Key cleared. Reconnect anytime for unlimited access.';
      }
      setTimeout(() => {
        if (apiKeyModal) apiKeyModal.style.display = 'none';
        this.render();
      }, 1000);
    });

    // Auth & Navigation Actions
    this.container.querySelector('#btnLandingLogin')?.addEventListener('click', () => triggerAuth('login'));
    this.container.querySelector('#btnNavUpload')?.addEventListener('click', triggerUpload);
    this.container.querySelector('#btnNavMyLibrary')?.addEventListener('click', () => {
      if (store.getState().isAuthenticated) {
        store.setView('dashboard');
      } else {
        triggerAuth('login');
      }
    });

    // Output Pills on Home
    this.container.querySelectorAll('.output-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        this.selectedFormatPill = pill.dataset.format;
        this.container.querySelectorAll('.output-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        store.state.activeGenerationType = this.selectedFormatPill;
      });
    });

    // Try It Free Buttons in Home Showcase
    this.container.querySelectorAll('.btn-try-format').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const format = btn.dataset.targetFormat;
        this.selectedFormatPill = format;
        store.state.activeGenerationType = format;
        triggerUpload();
      });
    });

    // Dropzone File vs Paste Tabs
    this.container.querySelector('#btnDropTabFile')?.addEventListener('click', () => {
      this.isPasteMode = false;
      const fileArea = this.container.querySelector('#dropBoxFileArea');
      const pasteArea = this.container.querySelector('#dropBoxPasteArea');
      if (fileArea) fileArea.style.display = 'block';
      if (pasteArea) pasteArea.style.display = 'none';
      this.container.querySelector('#btnDropTabFile')?.classList.add('active');
      this.container.querySelector('#btnDropTabPaste')?.classList.remove('active');
    });

    this.container.querySelector('#btnDropTabPaste')?.addEventListener('click', () => {
      this.isPasteMode = true;
      const fileArea = this.container.querySelector('#dropBoxFileArea');
      const pasteArea = this.container.querySelector('#dropBoxPasteArea');
      if (fileArea) fileArea.style.display = 'none';
      if (pasteArea) pasteArea.style.display = 'block';
      this.container.querySelector('#btnDropTabFile')?.classList.remove('active');
      this.container.querySelector('#btnDropTabPaste')?.classList.add('active');
    });

    // Pasted Text Generation
    this.container.querySelector('#btnGenerateFromPaste')?.addEventListener('click', () => {
      const text = this.container.querySelector('#heroPasteInput')?.value.trim();
      if (!text) {
        alert('Please paste textbook notes or chapter text first!');
        return;
      }
      triggerUpload();
    });

    // Newsletter Submission
    this.container.querySelector('#newsletterForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = this.container.querySelector('#newsletterEmailInput')?.value.trim();
      if (email) {
        alert(`🎉 Subscribed! Weekly cognitive retention tips will be sent to: ${email}`);
        this.container.querySelector('#newsletterEmailInput').value = '';
      }
    });

    // Study Streak Widget Toggle
    this.container.querySelector('#btnToggleStreakWidget')?.addEventListener('click', () => {
      const body = this.container.querySelector('#streakBodyContent');
      if (body) {
        body.style.display = body.style.display === 'none' ? 'block' : 'none';
      }
    });

    // Global CTA Triggers
    this.container.querySelector('#btnFeaturesBottomUpload')?.addEventListener('click', triggerUpload);
    this.container.querySelector('#btnHowItWorksStartNow')?.addEventListener('click', triggerUpload);
    this.container.querySelector('#btnAboutStartNow')?.addEventListener('click', triggerUpload);
    this.container.querySelector('#btnArticleCtaUpload')?.addEventListener('click', triggerUpload);

    // Footer Modals
    this.container.querySelector('#btnFooterContact')?.addEventListener('click', (e) => {
      e.preventDefault();
      alert('Support Desk: support@pdfforge.ai — 24/7 Scholar Assistance.');
    });
    this.container.querySelector('#btnFooterCareers')?.addEventListener('click', (e) => {
      e.preventDefault();
      alert('We are hiring RAG Research Engineers & Full-Stack Developers! Send resumes to careers@pdfforge.ai.');
    });
    this.container.querySelector('#btnFooterPress')?.addEventListener('click', (e) => {
      e.preventDefault();
      alert('Press inquiries: press@pdfforge.ai — Download media brand kit.');
    });
    this.container.querySelector('#btnFooterFaq')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.activeTab = 'features';
      this.render();
    });
    this.container.querySelector('#btnFooterPrivacy')?.addEventListener('click', (e) => {
      e.preventDefault();
      alert('Privacy Assurance: Documents are processed in isolated memory and never used to train global AI models.');
    });
    this.container.querySelector('#btnFooterTerms')?.addEventListener('click', (e) => {
      e.preventDefault();
      alert('Terms of Service: Free educational use for students and researchers.');
    });
    this.container.querySelector('#btnFooterCookies')?.addEventListener('click', (e) => {
      e.preventDefault();
      alert('Cookie Preferences: Only functional authentication tokens are stored locally.');
    });
  }

  // ==========================================================================
  // HERO UPLOAD MICRO-INTERACTIONS
  // ==========================================================================
  initHeroUploadDropzone() {
    const trigger = this.container.querySelector('#heroDragTrigger');
    const fileInput = this.container.querySelector('#heroFileInput');
    const attachedChip = this.container.querySelector('#attachedFileChip');
    const attachedName = this.container.querySelector('#attachedFileName');
    const attachedSize = this.container.querySelector('#attachedFileSize');
    const btnStart = this.container.querySelector('#btnHeroStartProcess');

    if (!trigger || !fileInput) return;

    trigger.addEventListener('click', () => fileInput.click());

    // Drag-Over Glow State
    trigger.addEventListener('dragover', (e) => {
      e.preventDefault();
      trigger.classList.add('drag-active');
      trigger.classList.remove('idle-pulse');
    });

    trigger.addEventListener('dragleave', () => {
      trigger.classList.remove('drag-active');
      trigger.classList.add('idle-pulse');
    });

    trigger.addEventListener('drop', (e) => {
      e.preventDefault();
      trigger.classList.remove('drag-active');
      trigger.classList.add('idle-pulse');
      const files = e.dataTransfer.files;
      if (files && files.length > 0) {
        this.handleFileSelected(files[0]);
      }
    });

    fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files.length > 0) {
        this.handleFileSelected(e.target.files[0]);
      }
    });

    btnStart?.addEventListener('click', () => {
      if (fileInput.files && fileInput.files.length > 0) {
        this.simulateHeroUpload(fileInput.files[0]);
      }
    });
  }

  handleFileSelected(file) {
    const trigger = this.container.querySelector('#heroDragTrigger');
    const attachedChip = this.container.querySelector('#attachedFileChip');
    const attachedName = this.container.querySelector('#attachedFileName');
    const attachedSize = this.container.querySelector('#attachedFileSize');

    if (trigger) trigger.style.display = 'none';
    if (attachedChip) {
      attachedChip.style.display = 'flex';
      if (attachedName) attachedName.textContent = file.name;
      if (attachedSize) attachedSize.textContent = `(${(file.size / (1024 * 1024)).toFixed(1)} MB)`;
    }
  }

  simulateHeroUpload(file) {
    const progressBox = this.container.querySelector('#uploadProgressBox');
    const attachedChip = this.container.querySelector('#attachedFileChip');
    const fileNameLabel = this.container.querySelector('#uploadFileNameLabel');
    const progressBar = this.container.querySelector('#uploadProgressBar');
    const percentLabel = this.container.querySelector('#uploadPercentLabel');

    if (!progressBox) return;

    if (attachedChip) attachedChip.style.display = 'none';
    progressBox.style.display = 'block';
    if (fileNameLabel) fileNameLabel.textContent = file.name;

    let p = 0;
    const interval = setInterval(() => {
      p += 15;
      if (progressBar) progressBar.style.width = `${p}%`;
      if (percentLabel) percentLabel.textContent = `${p}%`;

      if (p >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          if (store.getState().isAuthenticated) {
            store.setView('dashboard');
            if (window.pdfForgeApp && window.pdfForgeApp.uploadModal) {
              window.pdfForgeApp.uploadModal.open();
            }
          } else {
            if (window.pdfForgeApp && window.pdfForgeApp.authModal) {
              window.pdfForgeApp.authModal.open('register');
            } else {
              store.emit('modal:auth', 'register');
            }
          }
        }, 500);
      }
    }, 120);
  }

  // ==========================================================================
  // FEATURES PAGE LIVE INTERACTIVE PREVIEWS & FAQ ACCORDION
  // ==========================================================================
  initFeaturesInteractions() {
    // 3D Flip Card Interactive Click
    const flipCard = this.container.querySelector('#demoFlipCard');
    const cardInner = this.container.querySelector('#demoCardInner');
    flipCard?.addEventListener('click', () => {
      cardInner?.classList.toggle('flipped');
    });

    // Mock Exam MCQ Select Option
    const mcqOptions = this.container.querySelectorAll('.exam-option-item');
    const feedbackMsg = this.container.querySelector('#demoExamFeedback');
    mcqOptions.forEach(opt => {
      opt.addEventListener('click', () => {
        mcqOptions.forEach(o => o.classList.remove('selected-correct', 'selected-wrong'));
        const isCorrect = opt.dataset.correct === 'true';
        if (isCorrect) {
          opt.classList.add('selected-correct');
          if (feedbackMsg) {
            feedbackMsg.style.display = 'block';
            feedbackMsg.className = 'exam-feedback-msg feedback-correct';
            feedbackMsg.textContent = '✓ Correct! Mitochondria generate ATP via chemiosmotic oxidative phosphorylation across the inner membrane.';
          }
        } else {
          opt.classList.add('selected-wrong');
          if (feedbackMsg) {
            feedbackMsg.style.display = 'block';
            feedbackMsg.className = 'exam-feedback-msg feedback-wrong';
            feedbackMsg.textContent = '✕ Incorrect. Mitochondria (Option B) are the powerhouses responsible for oxidative phosphorylation.';
          }
        }
      });
    });

    // Slide Deck Carousel Controls
    const slidesData = [
      { title: 'Slide 1: Foundations of Machine Learning', bullets: ['Supervised vs Unsupervised vs Reinforcement Paradigms', 'Cost Functions & Gradient Descent Optimization', 'Bias-Variance Tradeoff and Model Regularization'] },
      { title: 'Slide 2: Neural Networks & Backpropagation', bullets: ['Multi-Layer Perceptrons & Activation Functions (ReLU, GELU)', 'Chain Rule Derivation for Error Gradient Flow', 'Vanishing Gradient Mitigation and Batch Normalization'] },
      { title: 'Slide 3: Transformer Architecture & Attention', bullets: ['Self-Attention Mechanisms & Scaled Dot-Product', 'Multi-Head Projections and Positional Encodings', 'Decoder-Only vs Encoder-Decoder Foundational Models'] }
    ];
    let curSlide = 0;
    const slideDisplay = this.container.querySelector('#demoSlideDisplay');
    const slideLabel = this.container.querySelector('#slideIndicatorLabel');

    const updateSlide = () => {
      const s = slidesData[curSlide];
      if (slideDisplay && s) {
        slideDisplay.innerHTML = `
          <div class="slide-content-wrap">
            <h4 style="color: var(--accent-cyan); font-size: 16px; margin-bottom: 8px;">${s.title}</h4>
            <ul style="font-size: 12px; color: var(--text-white); padding-left: 18px; line-height: 1.6;">
              ${s.bullets.map(b => `<li>${b}</li>`).join('')}
            </ul>
          </div>
        `;
      }
      if (slideLabel) slideLabel.textContent = `Slide ${curSlide + 1}/${slidesData.length}`;
    };

    this.container.querySelector('#btnPrevSlide')?.addEventListener('click', () => {
      if (curSlide > 0) curSlide--;
      updateSlide();
    });
    this.container.querySelector('#btnNextSlide')?.addEventListener('click', () => {
      if (curSlide < slidesData.length - 1) curSlide++;
      updateSlide();
    });

    // Audio Player Preview
    const btnPlayAudio = this.container.querySelector('#btnDemoPlayAudio');
    const audioStatus = this.container.querySelector('#audioPlayStatus');
    const scrubFill = this.container.querySelector('#audioScrubFill');
    let isPlayingAudio = false;
    let audioTimer = null;
    let progress = 35;

    btnPlayAudio?.addEventListener('click', () => {
      isPlayingAudio = !isPlayingAudio;
      if (isPlayingAudio) {
        btnPlayAudio.textContent = '⏸';
        if (audioStatus) audioStatus.textContent = 'Playing • 1.5x Speed active narration';
        audioTimer = setInterval(() => {
          progress = (progress + 2) % 100;
          if (scrubFill) scrubFill.style.width = `${progress}%`;
        }, 300);
      } else {
        btnPlayAudio.textContent = '▶';
        if (audioStatus) audioStatus.textContent = 'Paused • Click play to preview';
        clearInterval(audioTimer);
      }
    });

    // FAQ Accordion Toggle
    this.container.querySelectorAll('.faq-question-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.parentElement;
        item.classList.toggle('active');
      });
    });
  }

  // ==========================================================================
  // PRICING PAGE INTERACTIVITY
  // ==========================================================================
  initPricingInteractions() {
    this.container.querySelector('#btnToggleBillingCycle')?.addEventListener('click', () => {
      this.pricingBillingCycle = this.pricingBillingCycle === 'yearly' ? 'monthly' : 'yearly';
      this.render();
    });

    this.container.querySelector('#btnTierStartFree')?.addEventListener('click', () => {
      if (store.getState().isAuthenticated) store.setView('dashboard');
      else if (window.pdfForgeApp && window.pdfForgeApp.authModal) window.pdfForgeApp.authModal.open('register');
    });

    this.container.querySelector('#btnTierUpgradePro')?.addEventListener('click', () => {
      alert('🎉 Starting Student Pro checkout! 14-day free trial activated.');
    });

    this.container.querySelector('#btnTierContactSales')?.addEventListener('click', () => {
      alert('Institutional Sales: campus@pdfforge.ai — We provide university-wide student licenses.');
    });
  }

  // ==========================================================================
  // STUDY LIBRARY INTERACTIVITY
  // ==========================================================================
  initLibraryInteractions() {
    const searchInput = this.container.querySelector('#libSearchInput');
    searchInput?.addEventListener('input', (e) => {
      this.librarySearchQuery = e.target.value;
      this.render();
      const updatedInput = this.container.querySelector('#libSearchInput');
      if (updatedInput) {
        updatedInput.focus();
        updatedInput.setSelectionRange(updatedInput.value.length, updatedInput.value.length);
      }
    });

    this.container.querySelectorAll('.lib-sub-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        this.librarySubjectFilter = pill.dataset.subj;
        this.render();
      });
    });

    this.container.querySelectorAll('.lib-fmt-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        this.libraryFormatFilter = pill.dataset.fmt;
        this.render();
      });
    });

    this.container.querySelectorAll('.btn-study-this-set').forEach(btn => {
      btn.addEventListener('click', () => {
        alert('📚 Study set loaded into your active workspace!');
        if (store.getState().isAuthenticated) store.setView('dashboard');
        else if (window.pdfForgeApp && window.pdfForgeApp.authModal) window.pdfForgeApp.authModal.open('register');
      });
    });

    this.container.querySelector('#btnLoadMoreLibrary')?.addEventListener('click', () => {
      this.libraryVisibleCount += 6;
      this.render();
    });
  }

  // ==========================================================================
  // BLOG PAGE INTERACTIVITY
  // ==========================================================================
  initBlogInteractions() {
    this.container.querySelectorAll('[data-article-id]').forEach(card => {
      card.addEventListener('click', () => {
        this.activeBlogArticle = card.dataset.articleId;
        this.render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    this.container.querySelector('#btnBackToBlog')?.addEventListener('click', () => {
      this.activeBlogArticle = null;
      this.render();
    });

    this.container.querySelector('#blogMidNewsletterForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('🎉 You are subscribed to weekly cognitive learning breakdowns!');
    });
  }

  // ==========================================================================
  // STATS & LIVE TICKER ANIMATIONS
  // ==========================================================================
  initScrollReveal() {
    const revealElements = this.container.querySelectorAll('.reveal-on-scroll');
    if (!revealElements.length) return;

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => observer.observe(el));
  }

  initStatsCountUp() {
    const statsSection = this.container.querySelector('#landingStatsSection');
    if (!statsSection) return;

    const countElements = this.container.querySelectorAll('.stat-count');

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.hasAnimatedStats) {
          this.hasAnimatedStats = true;
          this.animateNumbers(countElements);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    observer.observe(statsSection);
  }

  animateNumbers(elements) {
    elements.forEach(el => {
      const target = parseInt(el.dataset.target, 10) || 0;
      const suffix = el.dataset.suffix || '';
      if (target === 0) {
        el.textContent = `0${suffix}`;
        return;
      }

      const duration = 2000;
      const startTime = performance.now();

      const updateCount = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const currentVal = Math.floor(easeOut * target);

        el.textContent = `${currentVal.toLocaleString()}${suffix}`;

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          el.textContent = `${target.toLocaleString()}${suffix}`;
        }
      };

      requestAnimationFrame(updateCount);
    });
  }

  initLiveActivityTicker() {
    const ticker = this.container.querySelector('#liveActivityTicker');
    const tickerText = this.container.querySelector('#tickerText');
    if (!ticker || !tickerText) return;

    const activities = [
      '📄 A student in Brazil just generated 3D flashcards',
      '🎧 A student in India just created an audio lecture',
      '🧠 A student in Germany just built a mind map',
      '⏱️ A medical student in Japan completed a mock exam',
      '📝 A law student in the US just generated Cornell notes',
      '📊 An engineering scholar in France exported a slide deck',
      '🎴 A student in Spain mastered 24 spaced repetition cards'
    ];

    let idx = 0;
    if (this.liveActivityTimer) clearInterval(this.liveActivityTimer);

    this.liveActivityTimer = setInterval(() => {
      ticker.classList.add('fade-out');
      setTimeout(() => {
        idx = (idx + 1) % activities.length;
        tickerText.textContent = activities[idx];
        ticker.classList.remove('fade-out');
      }, 400);
    }, 5500);
  }

  initScrollExitUpgradeModal() {
    let hasShownPopup = sessionStorage.getItem('studypdf_upgrade_shown') === 'true';
    const popup = this.container.querySelector('#upgradePopupModal');
    if (!popup) return;

    const onScroll = () => {
      if (hasShownPopup) return;
      const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      if (scrollPercent > 55) {
        hasShownPopup = true;
        sessionStorage.setItem('studypdf_upgrade_shown', 'true');
        popup.style.display = 'flex';
        window.removeEventListener('scroll', onScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    this.container.querySelector('#btnCloseUpgradePopup')?.addEventListener('click', () => {
      popup.style.display = 'none';
    });
    this.container.querySelector('#btnDismissUpgrade')?.addEventListener('click', () => {
      popup.style.display = 'none';
    });
    this.container.querySelector('#btnUpgradeExplorePricing')?.addEventListener('click', () => {
      popup.style.display = 'none';
      this.activeTab = 'pricing';
      this.render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}
