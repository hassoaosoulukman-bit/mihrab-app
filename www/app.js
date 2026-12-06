/* =========================================================
   مِحْرَاب V5.0 — الهوية البصرية، العرض الأفقي الكامل، والمسجدان
   ========================================================= */

/* الثيم الافتراضي 1: الأخضر الزمردي الملكي */
:root,
html[data-app-theme="emerald"] {
  --bg-deep: #031913;
  --bg-radial: #08392c;
  --bg-emerald: #05261e;
  --bg-card: rgba(8, 45, 35, 0.88);
  --bg-card-solid: #082d23;
  --bg-elevated: #0c3d30;
  --bg-header: rgba(3, 25, 19, 0.94);
  --bg-nav: rgba(3, 22, 17, 0.96);
  --gold-primary: #d4af37;
  --gold-light: #f3d98b;
  --gold-dark: #9e7c1c;
  --gold-glow: rgba(212, 175, 55, 0.35);
  --emerald-bright: #10b981;
  --text-main: #f7f4eb;
  --text-muted: #b7cbc4;
  --border-gold: rgba(212, 175, 55, 0.28);
  --border-gold-strong: rgba(212, 175, 55, 0.65);
}

/* الثيم 2: الكحلي الليلي */
html[data-app-theme="navy"] {
  --bg-deep: #060f22;
  --bg-radial: #0f2550;
  --bg-emerald: #0a1836;
  --bg-card: rgba(11, 26, 56, 0.88);
  --bg-card-solid: #0b1a38;
  --bg-elevated: #122a57;
  --bg-header: rgba(6, 15, 34, 0.95);
  --bg-nav: rgba(5, 13, 30, 0.97);
  --gold-primary: #e0be58;
  --gold-light: #f6e19b;
  --gold-dark: #a68523;
  --text-main: #f3f6fc;
  --text-muted: #b4c4de;
  --border-gold: rgba(224, 190, 88, 0.28);
  --border-gold-strong: rgba(224, 190, 88, 0.65);
}

/* الثيم 3: البني التراثي الدافئ */
html[data-app-theme="brown"] {
  --bg-deep: #180f0a;
  --bg-radial: #362116;
  --bg-emerald: #261710;
  --bg-card: rgba(42, 26, 18, 0.9);
  --bg-card-solid: #2a1a12;
  --bg-elevated: #3d261b;
  --bg-header: rgba(24, 15, 10, 0.95);
  --bg-nav: rgba(21, 13, 9, 0.97);
  --gold-primary: #e2b56c;
  --gold-light: #f7dcae;
  --gold-dark: #a87b35;
  --text-main: #faf3ea;
  --text-muted: #d5c1b2;
  --border-gold: rgba(226, 181, 108, 0.3);
  --border-gold-strong: rgba(226, 181, 108, 0.68);
}

/* الثيم 4: البنفسجي الملكي */
html[data-app-theme="purple"] {
  --bg-deep: #140921;
  --bg-radial: #2c1545;
  --bg-emerald: #1f0e32;
  --bg-card: rgba(34, 16, 54, 0.88);
  --bg-card-solid: #221036;
  --bg-elevated: #331952;
  --bg-header: rgba(20, 9, 33, 0.95);
  --bg-nav: rgba(17, 7, 29, 0.97);
  --gold-primary: #e5c36d;
  --gold-light: #f8e4a8;
  --gold-dark: #aa872f;
  --text-main: #f8f4fc;
  --text-muted: #cdc0de;
  --border-gold: rgba(229, 195, 109, 0.28);
  --border-gold-strong: rgba(229, 195, 109, 0.65);
}

/* الثيم 5: الفيروزي الهادئ */
html[data-app-theme="teal"] {
  --bg-deep: #041d22;
  --bg-radial: #0c414b;
  --bg-emerald: #072c34;
  --bg-card: rgba(9, 44, 52, 0.88);
  --bg-card-solid: #092c34;
  --bg-elevated: #0f4652;
  --bg-header: rgba(4, 29, 34, 0.95);
  --bg-nav: rgba(3, 24, 29, 0.97);
  --gold-primary: #7cd8ca;
  --gold-light: #c3f5ed;
  --gold-dark: #439b8e;
  --text-main: #f1fbfb;
  --text-muted: #b4d5da;
  --border-gold: rgba(124, 216, 202, 0.3);
  --border-gold-strong: rgba(124, 216, 202, 0.65);
}

/* الثيم 6: الأسود الفحمي لشاشات AMOLED */
html[data-app-theme="amoled"] {
  --bg-deep: #000000;
  --bg-radial: #0a0a0a;
  --bg-emerald: #050505;
  --bg-card: rgba(12, 12, 12, 0.96);
  --bg-card-solid: #0c0c0c;
  --bg-elevated: #181818;
  --bg-header: rgba(0, 0, 0, 0.97);
  --bg-nav: rgba(0, 0, 0, 0.98);
  --gold-primary: #d4af37;
  --gold-light: #f3d98b;
  --gold-dark: #9e7c1c;
  --text-main: #f5f2ea;
  --text-muted: #b0b0b0;
  --border-gold: rgba(212, 175, 55, 0.28);
  --border-gold-strong: rgba(212, 175, 55, 0.65);
}

:root {
  --radius-lg: 20px;
  --radius-md: 14px;
  --radius-sm: 10px;
  --shadow-card: 0 10px 28px rgba(0, 0, 0, 0.42);
  --quran-font-size: 26px;
  --safe-top: env(safe-area-inset-top, 0px);
  --safe-bottom: env(safe-area-inset-bottom, 0px);
}

*,
*::before,
*::after {
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}

html,
body {
  margin: 0;
  padding: 0;
  min-height: 100%;
  background: radial-gradient(circle at top center, var(--bg-radial) 0%, var(--bg-deep) 68%);
  color: var(--text-main);
  font-family: 'Cairo', system-ui, -apple-system, sans-serif;
  direction: rtl;
  overflow-x: hidden;
  line-height: 1.6;
}

.hidden {
  display: none !important;
}

.icon-sm {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.icon-md {
  width: 21px;
  height: 21px;
  flex-shrink: 0;
}

.icon-lg {
  width: 26px;
  height: 26px;
  flex-shrink: 0;
}

.gold-text {
  color: var(--gold-light);
}

.small-muted {
  color: var(--text-muted);
  font-size: 0.84rem;
  margin: 0;
}

.islamic-bg-pattern {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  opacity: 0.05;
  background-image:
    radial-gradient(circle at 25px 25px, var(--gold-primary) 1.5px, transparent 1.5px),
    radial-gradient(circle at 75px 75px, var(--gold-primary) 1.5px, transparent 1.5px);
  background-size: 100px 100px;
}

/* خط مصحف المدينة الرسمي بدون دوائر منقطة مكان الألف الصغيرة */
.uthmani-text {
  font-family: 'Amiri Quran', 'Scheherazade New', 'Amiri', serif;
  direction: rtl;
  unicode-bidi: isolate;
  font-feature-settings: "kern" 1, "liga" 1, "calt" 1;
}

/* ==================== الشريط العلوي والتاريخان ==================== */
.app-header {
  position: sticky;
  top: 0;
  z-index: 40;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: calc(10px + var(--safe-top)) 12px 9px;
  background: var(--bg-header);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--border-gold);
}

.header-top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.brand-area {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.brand-logo {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  color: var(--gold-primary);
}

.brand-logo svg {
  width: 100%;
  height: 100%;
}

.brand-title {
  margin: 0;
  font-family: 'Amiri', serif;
  font-size: 1.4rem;
  line-height: 1.1;
  font-weight: 700;
  background: linear-gradient(135deg, var(--gold-light), var(--gold-primary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.location-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  max-width: 112px;
  padding: 5px 9px;
  border-radius: 999px;
  border: 1px solid var(--border-gold);
  background: var(--bg-elevated);
  color: var(--gold-light);
  font-family: inherit;
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
}

.location-pill span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.icon-header-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--border-gold);
  background: var(--bg-elevated);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.92rem;
  cursor: pointer;
}

.mom-header-btn {
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid var(--gold-primary);
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.22), rgba(212, 175, 55, 0.08));
  color: var(--gold-light);
  font-family: inherit;
  font-size: 0.73rem;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
}

.header-dates-row {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-top: 4px;
  border-top: 1px solid rgba(212, 175, 55, 0.14);
}

.full-date-line {
  font-size: 0.76rem;
  line-height: 1.35;
  white-space: normal;
  word-break: break-word;
}

.hijri-line {
  color: var(--gold-light);
  font-weight: 700;
  text-align: right;
}

.gregorian-line {
  color: var(--text-muted);
  font-weight: 600;
  text-align: right;
  font-size: 0.73rem;
}

/* ==================== المحتوى الرئيسي ==================== */
.app-main {
  position: relative;
  z-index: 1;
  max-width: 740px;
  margin: 0 auto;
  padding: 14px 14px calc(128px + var(--safe-bottom));
}

.tab-view {
  display: none;
  flex-direction: column;
  gap: 14px;
  animation: fadeSlideUp 0.25s ease-out;
}

.tab-view.active {
  display: flex;
}

#view-home,
#view-adhan {
  padding-bottom: 28px;
}

@keyframes fadeSlideUp {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* وضع القراءة الخالص داخل السورة: إخفاء الترويسة وشريط التنقل السفلي تماماً */
body.reading-surah-active .app-header,
body.reading-surah-active .bottom-nav {
  display: none !important;
}

body.reading-surah-active .app-main {
  padding: calc(10px + var(--safe-top)) 10px calc(24px + var(--safe-bottom));
  max-width: 780px;
}

/* ==================== البطاقات والأزرار ==================== */
.card {
  background: var(--bg-card);
  border: 1px solid var(--border-gold);
  border-radius: var(--radius-lg);
  padding: 16px;
  box-shadow: var(--shadow-card);
  backdrop-filter: blur(10px);
}

.card-title {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text-main);
}

.card-title-gold {
  margin: 0 0 4px;
  font-size: 1.08rem;
  font-weight: 700;
  color: var(--gold-light);
}

.badge-gold,
.badge-emerald {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
}

.badge-gold {
  background: rgba(212, 175, 55, 0.16);
  color: var(--gold-light);
  border: 1px solid var(--border-gold-strong);
}

.badge-emerald {
  background: rgba(16, 185, 129, 0.16);
  color: #6ee7b7;
  border: 1px solid rgba(16, 185, 129, 0.45);
}

.btn-royal-gold {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 18px;
  border: none;
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, var(--gold-light) 0%, var(--gold-primary) 55%, var(--gold-dark) 100%);
  color: #041f18;
  font-family: inherit;
  font-size: 0.95rem;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
}

.btn-royal-gold:active {
  transform: scale(0.97);
}

.btn-xl {
  width: 100%;
  padding: 15px 20px;
  font-size: 1.05rem;
  border-radius: 16px;
}

.btn-sm {
  padding: 7px 12px;
  font-size: 0.82rem;
  border-radius: 10px;
}

.btn-outline-gold {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 9px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-gold-strong);
  background: rgba(212, 175, 55, 0.08);
  color: var(--gold-light);
  font-family: inherit;
  font-size: 0.86rem;
  font-weight: 700;
  cursor: pointer;
}

.select-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
  flex: 1;
  min-width: 0;
}

.select-group label {
  font-size: 0.76rem;
  color: var(--gold-light);
  font-weight: 600;
}

.luxury-select,
.luxury-input {
  width: 100%;
  padding: 9px 11px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-gold);
  background: var(--bg-card-solid);
  color: var(--text-main);
  font-family: inherit;
  font-size: 0.88rem;
  font-weight: 600;
  outline: none;
}

.luxury-input::placeholder {
  color: var(--text-muted);
  opacity: 0.75;
  font-weight: 400;
}

.luxury-select:focus,
.luxury-input:focus {
  border-color: var(--gold-primary);
}

.input-with-clear {
  position: relative;
  display: flex;
  align-items: center;
}

.input-with-clear .luxury-input {
  padding-left: 32px;
}

.clear-input-btn {
  position: absolute;
  left: 7px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: none;
  background: rgba(212, 175, 55, 0.2);
  color: var(--gold-light);
  font-size: 0.75rem;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* ==================== 1. الشاشة الرئيسية وشريط الصلوات الست ==================== */
.hero-prayer-card {
  background: linear-gradient(135deg, var(--bg-elevated), var(--bg-card-solid));
  border-color: var(--border-gold-strong);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.hero-prayer-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.hero-prayer-name {
  margin: 6px 0 0;
  font-family: 'Amiri', serif;
  font-size: 1.7rem;
  color: var(--text-main);
}

.hero-prayer-time-box {
  text-align: left;
}

.hero-prayer-time {
  font-size: 1.65rem;
  font-weight: 800;
  color: var(--gold-light);
  line-height: 1.1;
}

.hero-countdown {
  margin-top: 4px;
  font-size: 0.8rem;
  color: #8ce5c3;
  font-weight: 600;
}

.home-prayers-strip {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 5px;
  padding-top: 10px;
  border-top: 1px solid var(--border-gold);
}

.home-prayer-chip {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  padding: 7px 3px;
  border-radius: 10px;
  background: rgba(0, 0, 0, 0.24);
  border: 1px solid rgba(212, 175, 55, 0.18);
  text-align: center;
}

.home-prayer-chip .p-label {
  font-size: 0.67rem;
  color: var(--text-muted);
  font-weight: 700;
  white-space: nowrap;
}

.home-prayer-chip .p-time {
  font-size: 0.76rem;
  color: var(--text-main);
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.home-prayer-chip.next {
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.28), rgba(212, 175, 55, 0.12));
  border-color: var(--gold-primary);
  box-shadow: 0 0 12px rgba(212, 175, 55, 0.22);
}

.home-prayer-chip.next .p-label,
.home-prayer-chip.next .p-time {
  color: var(--gold-light);
}

.mom-hero-card {
  background: linear-gradient(150deg, var(--bg-elevated), var(--bg-deep));
  border: 1.5px solid var(--gold-primary);
}

.mom-hero-header {
  margin-bottom: 14px;
}

.mom-badge-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.mom-resume-text {
  margin: 4px 0 0;
  color: var(--text-main);
  font-size: 0.94rem;
  font-weight: 600;
}

.daily-ayah-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 14px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--border-gold);
}

.daily-title-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.gold-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--gold-primary);
  box-shadow: 0 0 8px var(--gold-primary);
}

.daily-controls-group {
  display: flex;
  align-items: center;
  gap: 6px;
}

.pill-toggle-btn,
.pill-action-btn {
  padding: 5px 11px;
  border-radius: 999px;
  font-family: inherit;
  font-size: 0.76rem;
  font-weight: 700;
  cursor: pointer;
}

.pill-toggle-btn {
  border: 1px solid rgba(16, 185, 129, 0.5);
  background: rgba(16, 185, 129, 0.14);
  color: #6ee7b7;
}

.pill-toggle-btn.pinned {
  border-color: var(--gold-primary);
  background: rgba(212, 175, 55, 0.2);
  color: var(--gold-light);
}

.pill-action-btn {
  border: 1px solid var(--border-gold);
  background: rgba(255, 255, 255, 0.06);
  color: var(--text-main);
}

.daily-ayah-text {
  margin: 0 0 14px;
  font-size: 1.54rem;
  line-height: 2.15;
  text-align: center;
  color: var(--text-main);
}

.daily-ayah-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.ayah-meta-badge {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--gold-light);
}

.quick-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.quick-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  padding: 14px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-gold);
  background: var(--bg-card);
  color: var(--text-main);
  font-family: inherit;
  text-align: right;
  cursor: pointer;
}

.quick-card:active {
  transform: scale(0.97);
  border-color: var(--gold-primary);
}

.quick-icon {
  font-size: 1.55rem;
}

.quick-label {
  font-size: 0.96rem;
  font-weight: 700;
  color: var(--gold-light);
}

.quick-sub {
  font-size: 0.76rem;
  color: var(--text-muted);
}

/* ==================== 2. فهرس السور وشاشة القراءة الخالصة ==================== */
.quran-index-panel {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.quran-toolbar-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.quran-search-row,
.quran-selectors-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.reciter-search-results {
  max-height: 185px;
  overflow-y: auto;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-gold-strong);
  background: var(--bg-card-solid);
  display: flex;
  flex-direction: column;
}

.reciter-result-item {
  padding: 9px 12px;
  border: none;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  background: transparent;
  color: var(--text-main);
  font-family: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  text-align: right;
  cursor: pointer;
}

.reciter-result-item:last-child {
  border-bottom: none;
}

.reciter-result-item.active {
  background: rgba(212, 175, 55, 0.18);
  color: var(--gold-light);
}

.quran-resume-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 12px;
  border-radius: var(--radius-sm);
  background: rgba(212, 175, 55, 0.1);
  border: 1px dashed var(--border-gold-strong);
}

.resume-info {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.79rem;
  color: var(--gold-light);
  font-weight: 600;
}

.resume-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--emerald-bright);
  box-shadow: 0 0 8px var(--emerald-bright);
  flex-shrink: 0;
}

.surah-index-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 9px;
}

.surah-index-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 11px 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-gold);
  background: var(--bg-card);
  color: var(--text-main);
  font-family: inherit;
  text-align: right;
  cursor: pointer;
  transition: border-color 0.18s ease, transform 0.12s ease;
}

.surah-index-card:active {
  transform: scale(0.97);
  border-color: var(--gold-primary);
}

.surah-index-num {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: rgba(212, 175, 55, 0.14);
  border: 1px solid var(--border-gold-strong);
  color: var(--gold-light);
  font-size: 0.78rem;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.surah-index-info {
  flex: 1;
  min-width: 0;
}

.surah-index-name {
  font-family: 'Amiri', serif;
  font-size: 1.12rem;
  font-weight: 700;
  color: var(--text-main);
  line-height: 1.2;
}

.surah-index-meta {
  font-size: 0.7rem;
  color: var(--text-muted);
}

/* ==================== الشريط العلوي المنبثق باللمس داخل شاشة القراءة ==================== */
.quran-reading-view {
  position: relative;
}

.reading-top-bar {
  position: fixed;
  top: calc(8px + var(--safe-top));
  left: 50%;
  transform: translateX(-50%);
  width: calc(100% - 16px);
  max-width: 720px;
  z-index: 9950;
  padding: 9px 11px;
  border-radius: 16px;
  background: var(--bg-header);
  border: 1.5px solid var(--gold-primary);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(14px);
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: transform 0.28s ease, opacity 0.28s ease;
}

.reading-top-bar.bar-hidden {
  transform: translate(-50%, -145%);
  opacity: 0;
  pointer-events: none;
}

.reading-bar-row1,
.reading-bar-row2,
.reading-bar-row3 {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  flex-wrap: wrap;
}

.reading-bar-row3 {
  padding-top: 4px;
  border-top: 1px solid rgba(212, 175, 55, 0.14);
}

.reading-bar-surah {
  margin: 0;
  font-family: 'Amiri', serif;
  font-size: 1.18rem;
  color: var(--gold-light);
  white-space: nowrap;
}

.reading-bar-right-tools {
  display: flex;
  align-items: center;
  gap: 5px;
}

.reading-bar-btn {
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid var(--border-gold);
  background: var(--bg-elevated);
  color: var(--gold-light);
  font-family: inherit;
  font-size: 0.76rem;
  font-weight: 800;
  cursor: pointer;
}

.reading-bar-btn.landscape-btn {
  border-color: rgba(16, 185, 129, 0.55);
  color: #6ee7b7;
}

.reading-circle-btn {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid var(--border-gold);
  background: var(--bg-elevated);
  color: var(--gold-light);
  font-family: inherit;
  font-size: 0.76rem;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.reading-circle-btn.active {
  background: #111417;
  color: #f3ebd8;
  border-color: var(--gold-primary);
}

.mushaf-bg-options.compact {
  display: flex;
  align-items: center;
  gap: 4px;
}

.mushaf-bg-btn {
  padding: 4px 8px;
  border-radius: 999px;
  border: 1px solid var(--border-gold);
  background: var(--bg-card-solid);
  color: var(--text-main);
  font-family: inherit;
  font-size: 0.71rem;
  font-weight: 700;
  cursor: pointer;
}

.mushaf-bg-btn.active {
  background: var(--gold-primary);
  color: #041f18;
  border-color: var(--gold-light);
}

.reading-page-nav {
  display: flex;
  align-items: center;
  gap: 5px;
}

.reading-page-btn {
  padding: 4px 8px;
  border-radius: 8px;
  border: 1px solid var(--border-gold);
  background: var(--bg-elevated);
  color: var(--text-main);
  font-family: inherit;
  font-size: 0.72rem;
  font-weight: 700;
  cursor: pointer;
}

.reading-page-btn:disabled {
  opacity: 0.4;
  cursor: default;
}

.reading-page-label {
  font-size: 0.73rem;
  font-weight: 700;
  color: var(--gold-light);
  white-space: nowrap;
}

.mom-mode-toggle {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid var(--border-gold);
  background: var(--bg-card-solid);
  color: var(--text-main);
  font-family: inherit;
  font-size: 0.74rem;
  font-weight: 700;
  cursor: pointer;
}

.mom-mode-toggle.active {
  background: linear-gradient(135deg, var(--gold-light), var(--gold-primary));
  color: #041f18;
  border-color: var(--gold-light);
}

.autoscroll-check {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.75rem;
  color: var(--text-muted);
  cursor: pointer;
}

.autoscroll-check input {
  accent-color: var(--gold-primary);
  width: 15px;
  height: 15px;
}

/* ==================== 1. إصلاح وضع ملء الشاشة بالعرض 100% (Landscape Mode) ==================== */
.quran-landscape-stage {
  position: relative;
}

html:has(body.quran-landscape-active),
body.quran-landscape-active {
  overflow: hidden !important;
  width: 100% !important;
  height: 100% !important;
  max-height: 100vh !important;
  max-height: 100dvh !important;
  margin: 0 !important;
  padding: 0 !important;
}

body.quran-landscape-active .app-header,
body.quran-landscape-active .bottom-nav {
  display: none !important;
}

body.quran-landscape-active .app-main {
  padding: 0 !important;
  margin: 0 !important;
  max-width: none !important;
  width: 100% !important;
  height: 100% !important;
}

body.quran-landscape-active #view-quran,
body.quran-landscape-active #quranReadingView {
  animation: none !important;
  transform: none !important;
  width: 100% !important;
  height: 100% !important;
  margin: 0 !important;
  padding: 0 !important;
}

.quran-landscape-stage.landscape-active {
  position: fixed;
  top: 0;
  left: 0;
  right: auto !important;
  bottom: auto !important;
  width: 100vh !important;
  width: 100dvh !important;
  height: 100vw !important;
  height: 100dvw !important;
  max-width: none !important;
  max-height: none !important;
  margin: 0 !important;
  padding: 0 !important;
  transform-origin: top left;
  transform: rotate(90deg) translateY(-100%);
  z-index: 9990;
  background: transparent;
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
  display: flex;
  flex-direction: column;
}

.quran-landscape-stage.landscape-active .mushaf-paper {
  width: 100% !important;
  min-height: 100% !important;
  min-height: 100dvw !important;
  height: auto !important;
  margin: 0 !important;
  border-radius: 0 !important;
  padding: 14px max(20px, env(safe-area-inset-top, 20px)) 24px max(20px, env(safe-area-inset-bottom, 20px)) !important;
  flex: 1 0 auto;
  display: flex;
  flex-direction: column;
}

.quran-landscape-stage.landscape-active .mushaf-flow-container {
  width: 100%;
  flex: 1 0 auto;
}

/* الشريط العائم في وضع ملء الشاشة بالعرض */
.landscape-hud-bar {
  position: fixed;
  top: 8px;
  left: 14px;
  right: 14px;
  z-index: 9995;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 6px 10px;
  border-radius: 999px;
  background: rgba(4, 25, 19, 0.93);
  border: 1.5px solid var(--gold-primary);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(12px);
  transition: opacity 0.28s ease, transform 0.28s ease;
}

.landscape-hud-bar.hud-hidden {
  opacity: 0;
  transform: translateY(-135%);
  pointer-events: none;
}

.hud-title {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--gold-light);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hud-font-group,
.hud-page-group,
.hud-audio-group {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.hud-icon-btn,
.hud-mini-btn {
  padding: 4px 8px;
  border-radius: 999px;
  border: 1px solid var(--border-gold);
  background: var(--bg-elevated);
  color: var(--text-main);
  font-family: inherit;
  font-size: 0.74rem;
  font-weight: 800;
  cursor: pointer;
}

.hud-play-btn {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  background: linear-gradient(135deg, var(--gold-light), var(--gold-primary));
  color: #041f18;
  font-size: 0.85rem;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* أشرطة التحكم العلوية والسفلية عند اللمس في وضع ملء الشاشة بالعرض */
body.quran-landscape-active .reading-top-bar {
  position: fixed;
  top: 50%;
  left: 0;
  right: auto;
  bottom: auto;
  width: min(720px, calc(100vh - 24px));
  width: min(720px, calc(100dvh - 24px));
  max-width: none;
  max-height: calc(100vw - 84px);
  max-height: calc(100dvw - 84px);
  overflow-y: auto;
  transform-origin: 0 0;
  transform: translateX(100vw) rotate(90deg) translate(-50%, 8px);
  transform: translateX(100dvw) rotate(90deg) translate(-50%, 8px);
  z-index: 9996;
  pointer-events: auto;
}

body.quran-landscape-active .reading-top-bar.bar-hidden {
  transform: translateX(100vw) rotate(90deg) translate(-50%, -145%);
  transform: translateX(100dvw) rotate(90deg) translate(-50%, -145%);
  opacity: 0;
  pointer-events: none;
}

body.quran-landscape-active .quran-player-bar.slim {
  position: fixed;
  top: 50%;
  left: 0;
  right: auto;
  bottom: auto;
  width: min(720px, calc(100vh - 24px));
  width: min(720px, calc(100dvh - 24px));
  max-width: none;
  transform-origin: 0 0;
  transform: rotate(90deg) translate(-50%, calc(-100% - 8px));
  z-index: 9996;
  pointer-events: auto;
}

body.quran-landscape-active .quran-player-bar.slim.bar-hidden {
  transform: rotate(90deg) translate(-50%, 55%);
  opacity: 0;
  pointer-events: none;
}

/* إذا كانت أشرطة التحكم داخل حاوية الدوران .quran-landscape-stage */
.quran-landscape-stage.landscape-active .reading-top-bar {
  top: 8px;
  left: 50%;
  right: auto;
  bottom: auto;
  width: calc(100% - 24px);
  max-width: 720px;
  max-height: calc(100dvw - 84px);
  overflow-y: auto;
  transform-origin: center top;
  transform: translateX(-50%);
  z-index: 9996;
}

.quran-landscape-stage.landscape-active .reading-top-bar.bar-hidden {
  transform: translate(-50%, -145%);
  opacity: 0;
  pointer-events: none;
}

.quran-landscape-stage.landscape-active .quran-player-bar.slim {
  top: auto;
  bottom: 8px;
  left: 50%;
  right: auto;
  width: calc(100% - 24px);
  max-width: 720px;
  transform-origin: center bottom;
  transform: translateX(-50%);
  z-index: 9996;
}

.quran-landscape-stage.landscape-active .quran-player-bar.slim.bar-hidden {
  transform: translate(-50%, 155%);
  opacity: 0;
  pointer-events: none;
}

/* دعم الاتجاه الأفقي الفعلي للشاشة بدون أي فراغ أسود في الأسفل */
@media (orientation: landscape) {
  body.reading-surah-active .app-main {
    max-width: 100%;
    width: 100%;
    padding: 0;
    margin: 0;
  }

  body.reading-surah-active .mushaf-paper {
    width: 100%;
    min-height: 100vh;
    min-height: 100dvh;
    margin: 0;
    border-radius: 0;
    padding: 14px max(20px, env(safe-area-inset-right, 20px)) 24px max(20px, env(safe-area-inset-left, 20px));
    display: flex;
    flex-direction: column;
  }

  body.reading-surah-active .mushaf-flow-container {
    flex: 1 0 auto;
  }

  body.reading-surah-active .reading-top-bar {
    max-height: calc(100dvh - 84px);
    overflow-y: auto;
  }
}

@media (orientation: landscape) and (hover: none) and (pointer: coarse) {
  .quran-landscape-stage.landscape-active {
    inset: 0 !important;
    width: 100vw !important;
    width: 100dvw !important;
    height: 100vh !important;
    height: 100dvh !important;
    transform: none !important;
  }

  .quran-landscape-stage.landscape-active .mushaf-paper {
    min-height: 100vh !important;
    min-height: 100dvh !important;
    padding: 14px max(20px, env(safe-area-inset-right, 20px)) 24px max(20px, env(safe-area-inset-left, 20px)) !important;
  }

  body.quran-landscape-active .reading-top-bar,
  .quran-landscape-stage.landscape-active .reading-top-bar {
    top: calc(8px + var(--safe-top));
    left: 50%;
    right: auto;
    bottom: auto;
    width: calc(100% - 24px);
    max-width: 720px;
    max-height: calc(100dvh - 84px);
    transform-origin: center top;
    transform: translateX(-50%);
  }

  body.quran-landscape-active .reading-top-bar.bar-hidden,
  .quran-landscape-stage.landscape-active .reading-top-bar.bar-hidden {
    transform: translate(-50%, -145%);
  }

  body.quran-landscape-active .quran-player-bar.slim,
  .quran-landscape-stage.landscape-active .quran-player-bar.slim {
    top: auto;
    bottom: calc(8px + var(--safe-bottom));
    left: 50%;
    right: auto;
    width: calc(100% - 24px);
    max-width: 720px;
    transform-origin: center bottom;
    transform: translateX(-50%);
  }

  body.quran-landscape-active .quran-player-bar.slim.bar-hidden,
  .quran-landscape-stage.landscape-active .quran-player-bar.slim.bar-hidden {
    transform: translate(-50%, 155%);
  }
}

/* ==================== صفحة المصحف الورقي الخالصة ==================== */
.mushaf-paper {
  --paper-bg: #f6eedb;
  --paper-ink: #221a0f;
  --paper-border: #c9a75c;
  --paper-ornament-bg: rgba(185, 145, 65, 0.14);
  --paper-active-bg: rgba(212, 175, 55, 0.28);
  --paper-saved-underline: #10b981;
  --paper-muted: #6e5a3a;

  width: 100%;
  background: var(--paper-bg);
  color: var(--paper-ink);
  border: 2px solid var(--paper-border);
  border-radius: 18px;
  padding: 16px 14px 20px;
  margin-bottom: 18px;
  min-height: calc(100vh - 30px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45), inset 0 0 0 4px var(--paper-bg), inset 0 0 0 5.5px rgba(185, 145, 65, 0.38);
  transition: background-color 0.25s ease, color 0.25s ease;
}

.mushaf-paper[data-paper="white"] {
  --paper-bg: #ffffff;
  --paper-ink: #111827;
  --paper-border: #cbd5e1;
  --paper-ornament-bg: rgba(16, 185, 129, 0.08);
  --paper-active-bg: rgba(16, 185, 129, 0.18);
  --paper-muted: #475569;
}

.mushaf-paper[data-paper="sage"] {
  --paper-bg: #e5f2ea;
  --paper-ink: #0b2b1e;
  --paper-border: #7cb697;
  --paper-ornament-bg: rgba(16, 185, 129, 0.12);
  --paper-active-bg: rgba(16, 185, 129, 0.25);
  --paper-muted: #2d5c48;
}

.mushaf-paper[data-paper="dark"] {
  --paper-bg: #0b0d0e;
  --paper-ink: #f3ebd8;
  --paper-border: rgba(212, 175, 55, 0.45);
  --paper-ornament-bg: rgba(212, 175, 55, 0.14);
  --paper-active-bg: rgba(212, 175, 55, 0.24);
  --paper-muted: #c2b59b;
}

.mushaf-surah-frame {
  text-align: center;
  padding: 11px 10px;
  margin-bottom: 14px;
  border-radius: 12px;
  border: 1.5px solid var(--paper-border);
  background: var(--paper-ornament-bg);
}

.mushaf-surah-title {
  margin: 0;
  font-family: 'Amiri', serif;
  font-size: 1.6rem;
  color: var(--paper-ink);
}

.mushaf-surah-meta {
  margin: 2px 0 0;
  font-size: 0.78rem;
  color: var(--paper-muted);
  font-weight: 700;
}

.mushaf-basmala {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid rgba(185, 145, 65, 0.3);
  font-size: 1.55rem;
  color: var(--paper-ink);
}

.mushaf-flow-container {
  font-size: var(--quran-font-size);
  line-height: 2.3;
  text-align: justify;
  text-align-last: center;
  word-spacing: 2px;
  color: var(--paper-ink);
}

.mushaf-ayah {
  display: inline;
  cursor: pointer;
  border-radius: 8px;
  padding: 2px 3px;
  transition: background-color 0.22s ease;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
  user-select: none;
  -webkit-user-select: none;
}

.mushaf-ayah.saved-ayah {
  text-decoration: underline;
  text-decoration-color: var(--paper-saved-underline);
  text-decoration-thickness: 2px;
  text-underline-offset: 6px;
}

.mushaf-ayah.active-ayah {
  background-color: var(--paper-active-bg);
}

.mushaf-ayah-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 0 5px;
  padding: 0 7px;
  min-width: 30px;
  height: 28px;
  border-radius: 999px;
  border: 1.5px solid var(--paper-border);
  background: var(--paper-ornament-bg);
  color: var(--paper-ink);
  font-family: 'Amiri', serif;
  font-size: 0.94rem;
  font-weight: 700;
  vertical-align: middle;
  box-shadow: inset 0 0 0 2px var(--paper-bg);
}

.mushaf-page-footer-nav {
  margin-top: 18px;
  padding-top: 10px;
  border-top: 1px solid rgba(185, 145, 65, 0.28);
  text-align: center;
}

.mushaf-page-bottom-info {
  font-size: 0.76rem;
  color: var(--paper-muted);
  font-weight: 700;
}

.loading-state {
  padding: 28px 16px;
  text-align: center;
  font-family: 'Cairo', sans-serif;
  font-size: 0.95rem;
  color: var(--paper-muted);
  font-weight: 700;
}

body.mom-mode-active .mushaf-flow-container {
  font-size: calc(var(--quran-font-size) + 6px);
  line-height: 2.5;
}

/* ==================== المشغل الصوتي السفلي الرفيع والمضغوط (سطر واحد) ==================== */
.quran-player-bar.slim {
  position: fixed;
  left: 50%;
  transform: translateX(-50%);
  bottom: calc(10px + var(--safe-bottom));
  width: calc(100% - 16px);
  max-width: 720px;
  z-index: 9950;
  padding: 5px 10px 7px;
  border-radius: 14px;
  background: var(--bg-header);
  border: 1.5px solid var(--gold-primary);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(14px);
  transition: transform 0.28s ease, opacity 0.28s ease;
}

.quran-player-bar.slim.bar-hidden {
  transform: translate(-50%, 155%);
  opacity: 0;
  pointer-events: none;
}

.player-seek-bar.slim {
  width: 100%;
  accent-color: var(--gold-primary);
  height: 3px;
  margin: 0 0 5px;
  display: block;
  cursor: pointer;
}

.slim-player-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.slim-tafsir-btn {
  padding: 5px 9px;
  border-radius: 999px;
  border: 1px solid var(--border-gold-strong);
  background: rgba(212, 175, 55, 0.14);
  color: var(--gold-light);
  font-family: inherit;
  font-size: 0.74rem;
  font-weight: 800;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
}

.slim-player-meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
  text-align: center;
}

.player-now-playing {
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--gold-light);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.2;
}

.player-time-readout {
  font-size: 0.66rem;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
  line-height: 1.1;
}

.slim-player-controls {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.slim-nav-btn,
.slim-save-btn {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid var(--border-gold);
  background: var(--bg-elevated);
  color: var(--text-main);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.72rem;
  cursor: pointer;
}

.slim-play-btn {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: none;
  background: linear-gradient(135deg, var(--gold-light), var(--gold-primary));
  color: #041f18;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

/* ==================== بطاقة التفسير المختصر فوق كل العناصر (z-index: 99999) ==================== */
.tafsir-backdrop {
  position: fixed;
  inset: 0;
  z-index: 99998;
  background: rgba(0, 0, 0, 0.72);
  backdrop-filter: blur(4px);
}

.tafsir-bottom-sheet {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 99999;
  max-height: 78vh;
  max-height: 78dvh;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  background: var(--bg-card-solid);
  color: var(--text-main);
  border-top: 2px solid var(--gold-primary);
  border-radius: 22px 22px 0 0;
  padding: 12px 16px calc(38px + var(--safe-bottom));
  box-shadow: 0 -14px 44px rgba(0, 0, 0, 0.8);
  display: flex;
  flex-direction: column;
  gap: 12px;
  animation: fadeSlideUp 0.22s ease-out;
}

.quran-landscape-stage.landscape-active .tafsir-bottom-sheet {
  max-height: 86%;
  padding-bottom: 34px;
}

.tafsir-sheet-handle {
  width: 44px;
  height: 4px;
  border-radius: 99px;
  background: var(--border-gold-strong);
  margin: 0 auto 2px;
  flex-shrink: 0;
}

.tafsir-sheet-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.tafsir-sheet-title {
  margin: 5px 0 0;
  font-size: 1.05rem;
  color: var(--gold-light);
}

.tafsir-ayah-snippet {
  padding: 10px 12px;
  border-radius: 12px;
  background: rgba(0, 0, 0, 0.28);
  border: 1px solid var(--border-gold);
  font-size: 1.25rem;
  line-height: 1.95;
  text-align: center;
  color: #fffef7;
}

.btn-asmari {
  width: 100%;
  font-size: 0.9rem;
}

.tafsir-body-text {
  font-size: 0.97rem;
  line-height: 1.9;
  color: var(--text-main);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(212, 175, 55, 0.16);
  border-radius: 12px;
  padding: 13px 14px;
  text-align: justify;
  margin-bottom: 10px;
}

/* ==================== 3. استوديو الأذان + 2. بطاقة المسجدين المثبتين بدون قص ==================== */
.adhan-hero-card {
  background: linear-gradient(140deg, var(--bg-elevated), var(--bg-card-solid));
}

.adhan-hero-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.adhan-city-title {
  margin: 6px 0 2px;
  font-size: 1.25rem;
  color: var(--text-main);
}

.adhan-dates-sub {
  margin: 0;
  font-size: 0.8rem;
  color: var(--text-muted);
}

.adhan-next-box {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
  flex-shrink: 0;
}

.countdown-pill {
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(16, 185, 129, 0.18);
  border: 1px solid rgba(16, 185, 129, 0.45);
  color: #6ee7b7;
  font-size: 0.84rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.adhan-settings-strip {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 12px;
  border-top: 1px solid var(--border-gold);
}

.adhan-alert-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.prayers-studio-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.prayer-studio-card {
  background: var(--bg-card);
  border: 1px solid var(--border-gold);
  border-radius: var(--radius-md);
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.prayer-studio-card.next-prayer {
  border-color: var(--gold-primary);
  background: linear-gradient(135deg, var(--bg-elevated), var(--bg-card-solid));
}

.prayer-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.prayer-name-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
}

.prayer-ar-name {
  font-size: 1.12rem;
  font-weight: 800;
  color: var(--text-main);
}

.prayer-time-display {
  font-size: 1.18rem;
  font-weight: 800;
  color: var(--gold-light);
  font-variant-numeric: tabular-nums;
}

.prayer-controls-grid {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
}

.prayer-upload-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}

.file-upload-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  border: 1px dashed var(--gold-primary);
  background: rgba(212, 175, 55, 0.08);
  color: var(--gold-light);
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;
}

.custom-file-badge {
  font-size: 0.76rem;
  color: #6ee7b7;
}

.prayer-preview-btn {
  padding: 7px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-gold);
  background: var(--bg-elevated);
  color: var(--gold-light);
  font-family: inherit;
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;
}

.prayer-preview-btn.playing {
  background: var(--gold-primary);
  color: #041f18;
}

/* بطاقة المسجدين المثبتين في شاشة الأذان والرئيسية */
.adhan-mosques-card {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
  border-color: var(--border-gold-strong);
  overflow: visible;
  margin-bottom: 10px;
}

.adhan-mosques-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
}

.adhan-nearest-mosques-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
}

.adhan-mosque-row {
  width: 100%;
  padding: 13px 14px;
  border-radius: var(--radius-md);
  background: rgba(0, 0, 0, 0.28);
  border: 1px solid var(--border-gold);
  display: flex;
  flex-direction: column;
  gap: 6px;
  overflow: visible;
}

.adhan-mosque-row-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}

.adhan-mosque-title {
  margin: 0;
  font-family: 'Amiri', serif;
  font-size: 1.2rem;
  line-height: 1.45;
  color: var(--gold-light);
  white-space: normal;
  word-break: break-word;
}

.adhan-mosque-meta {
  font-size: 0.82rem;
  line-height: 1.5;
  color: var(--text-muted);
  white-space: normal;
  word-break: break-word;
}

.switch {
  position: relative;
  display: inline-block;
  width: 46px;
  height: 26px;
  flex-shrink: 0;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  inset: 0;
  background-color: var(--bg-elevated);
  border: 1px solid var(--border-gold);
  transition: 0.25s;
  border-radius: 999px;
}

.slider::before {
  position: absolute;
  content: "";
  height: 18px;
  width: 18px;
  left: 3px;
  bottom: 3px;
  background-color: var(--text-muted);
  transition: 0.25s;
  border-radius: 50%;
}

.switch input:checked + .slider {
  background-color: var(--gold-primary);
}

.switch input:checked + .slider::before {
  transform: translateX(20px);
  background-color: #041f18;
}

/* ==================== 4. مكتشف واختيار المساجد ==================== */
.mosques-top-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.selected-mosques-counter {
  margin-top: 10px;
  padding: 6px 12px;
  border-radius: 10px;
  background: rgba(16, 185, 129, 0.14);
  border: 1px solid rgba(16, 185, 129, 0.4);
  color: #a7f3d0;
  font-size: 0.8rem;
  font-weight: 700;
  text-align: center;
}

.status-card {
  text-align: center;
  font-size: 0.9rem;
  color: var(--gold-light);
}

.mosques-result-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.mosque-card {
  background: linear-gradient(145deg, var(--bg-elevated), var(--bg-card-solid));
  border: 1.5px solid var(--border-gold-strong);
  border-radius: var(--radius-lg);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: var(--shadow-card);
}

.mosque-card
