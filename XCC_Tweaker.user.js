// ==UserScript==
// @name         XCC Tweaker
// @namespace    https://coding.xmuer.online/
// @version      0.1.0
// @description  XCC多功能插件
// @author       Toushou
// @match        https://coding.xmuer.online/*
// @exclude      https://coding.xmuer.online/editor
// @exclude      https://coding.xmuer.online/editor/*
// @icon         https://coding.xmuer.online/favicon.ico
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_registerMenuCommand
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';

    const XCC_ICON = 'https://coding.xmuer.online/favicon.ico';
    const VERSION = '0.1.0';
    const AUTHOR = 'Toushou';
    const AUTHOR_URL = 'https://github.com/Toushou-114514';
    const REPO_URL = 'https://github.com/Toushou-114514/XCC-Tweaker';
    const STYLE_ID = 'xcc-tweaker-m3-style';

    /* ============================================================
     *  Material Design 3 — 完整样式
     *  严格遵循 M3 规范：Color roles / Typography / Shape /
     *  Elevation / State layer / Motion / Components
     * ============================================================ */
    const M3_CSS = String.raw`
/* ============ 1. M3 System Tokens (Baseline, Light) ============ */
html.m3-ui {
  /* -- Color roles -- */
  --md-sys-color-primary:#6750A4;
  --md-sys-color-on-primary:#FFFFFF;
  --md-sys-color-primary-container:#EADDFF;
  --md-sys-color-on-primary-container:#21005D;
  --md-sys-color-secondary:#625B71;
  --md-sys-color-on-secondary:#FFFFFF;
  --md-sys-color-secondary-container:#E8DEF8;
  --md-sys-color-on-secondary-container:#1D192B;
  --md-sys-color-tertiary:#7D5260;
  --md-sys-color-on-tertiary:#FFFFFF;
  --md-sys-color-tertiary-container:#FFD8E4;
  --md-sys-color-on-tertiary-container:#31111D;
  --md-sys-color-error:#B3261E;
  --md-sys-color-on-error:#FFFFFF;
  --md-sys-color-error-container:#F9DEDC;
  --md-sys-color-on-error-container:#410E0B;
  --md-sys-color-background:#FFFBFE;
  --md-sys-color-on-background:#1D1B20;
  --md-sys-color-surface:#FFFBFE;
  --md-sys-color-surface-dim:#DED8E1;
  --md-sys-color-surface-bright:#FFFBFE;
  --md-sys-color-surface-container-lowest:#FFFFFF;
  --md-sys-color-surface-container-low:#F7F2FA;
  --md-sys-color-surface-container:#F3EDF7;
  --md-sys-color-surface-container-high:#ECE6F0;
  --md-sys-color-surface-container-highest:#E6E0E9;
  --md-sys-color-on-surface:#1D1B20;
  --md-sys-color-on-surface-variant:#49454F;
  --md-sys-color-inverse-surface:#322F35;
  --md-sys-color-inverse-on-surface:#F5EFF7;
  --md-sys-color-inverse-primary:#D0BCFF;
  --md-sys-color-outline:#79747E;
  --md-sys-color-outline-variant:#CAC4D0;
  --md-sys-color-shadow:#000000;
  --md-sys-color-scrim:#000000;

  /* -- Shape scale -- */
  --md-sys-shape-none:0px;
  --md-sys-shape-xs:4px;
  --md-sys-shape-sm:8px;
  --md-sys-shape-md:12px;
  --md-sys-shape-lg:16px;
  --md-sys-shape-xl:28px;
  --md-sys-shape-full:9999px;

  /* -- Elevation (tonal shadows) -- */
  --md-sys-elev-0:none;
  --md-sys-elev-1:0 1px 2px 0 rgba(0,0,0,.30),0 1px 3px 1px rgba(0,0,0,.15);
  --md-sys-elev-2:0 2px 6px 2px rgba(0,0,0,.15),0 1px 2px 0 rgba(0,0,0,.30);
  --md-sys-elev-3:0 4px 8px 3px rgba(0,0,0,.15),0 1px 3px 0 rgba(0,0,0,.30);
  --md-sys-elev-4:0 6px 10px 4px rgba(0,0,0,.15),0 2px 3px 0 rgba(0,0,0,.30);
  --md-sys-elev-5:0 8px 12px 6px rgba(0,0,0,.15),0 4px 4px 0 rgba(0,0,0,.30);

  /* -- Motion -- */
  --md-sys-easing-standard:cubic-bezier(.2,0,0,1);
  --md-sys-easing-emphasized:cubic-bezier(.2,0,0,1);
  --md-sys-dur-short:150ms;
  --md-sys-dur-medium:250ms;
  --md-sys-dur-long:400ms;

  /* -- Map XCC legacy tokens -> M3 roles -- */
  --primary:var(--md-sys-color-primary);
  --primary-hover:var(--md-sys-color-on-primary-container);
  --primary-light:var(--md-sys-color-primary-container);
  --primary-bg:var(--md-sys-color-primary-container);
  --secondary:var(--md-sys-color-secondary);
  --accent:var(--md-sys-color-tertiary);
  --success:#1B8A5A;
  --success-bg:#C8EACD;
  --danger:var(--md-sys-color-error);
  --danger-bg:var(--md-sys-color-error-container);
  --warning:#9A6700;
  --warning-bg:#FFE9A8;
  --info:#00639B;
  --info-bg:#C9E6FF;
  --bg:var(--md-sys-color-background);
  --bg-white:var(--md-sys-color-surface);
  --bg-elevated:var(--md-sys-color-surface-container-low);
  --bg-dark:var(--md-sys-color-surface);
  --header-bg:var(--md-sys-color-surface);
  --text:var(--md-sys-color-on-surface);
  --text-secondary:var(--md-sys-color-on-surface-variant);
  --text-muted:var(--md-sys-color-on-surface-variant);
  --text-light:var(--md-sys-color-outline);
  --border:var(--md-sys-color-outline-variant);
  --border-light:var(--md-sys-color-outline-variant);
  --border-dark:var(--md-sys-color-outline);
  --border-focus:var(--md-sys-color-primary);
  --radius:var(--md-sys-shape-sm);
  --radius-lg:var(--md-sys-shape-md);
  --radius-xl:var(--md-sys-shape-lg);
  --radius-2xl:var(--md-sys-shape-xl);
  --radius-full:var(--md-sys-shape-full);
  --shadow-xs:var(--md-sys-elev-0);
  --shadow-sm:var(--md-sys-elev-1);
  --shadow:var(--md-sys-elev-1);
  --shadow-md:var(--md-sys-elev-2);
  --shadow-lg:var(--md-sys-elev-3);
  --transition:all var(--md-sys-dur-short) var(--md-sys-easing-standard);
  --transition-slow:all var(--md-sys-dur-medium) var(--md-sys-easing-emphasized);
  --ease-spring:var(--md-sys-easing-emphasized);
}

/* ============ 2. Dark scheme ============ */
html.m3-ui[data-theme="dark"],
html.m3-ui[data-theme="深色"],
html.m3-ui[data-theme*="dark" i] {
  --md-sys-color-primary:#D0BCFF;
  --md-sys-color-on-primary:#381E72;
  --md-sys-color-primary-container:#4F378B;
  --md-sys-color-on-primary-container:#EADDFF;
  --md-sys-color-secondary:#CCC2DC;
  --md-sys-color-on-secondary:#332D41;
  --md-sys-color-secondary-container:#4A4458;
  --md-sys-color-on-secondary-container:#E8DEF8;
  --md-sys-color-tertiary:#EFB8C8;
  --md-sys-color-on-tertiary:#492532;
  --md-sys-color-tertiary-container:#633B48;
  --md-sys-color-on-tertiary-container:#FFD8E4;
  --md-sys-color-error:#F2B8B5;
  --md-sys-color-on-error:#601410;
  --md-sys-color-error-container:#8C1D18;
  --md-sys-color-on-error-container:#F9DEDC;
  --md-sys-color-background:#141218;
  --md-sys-color-on-background:#E6E0E9;
  --md-sys-color-surface:#141218;
  --md-sys-color-surface-dim:#141218;
  --md-sys-color-surface-bright:#3B383E;
  --md-sys-color-surface-container-lowest:#0F0D13;
  --md-sys-color-surface-container-low:#1D1B20;
  --md-sys-color-surface-container:#211F26;
  --md-sys-color-surface-container-high:#2B2930;
  --md-sys-color-surface-container-highest:#36343B;
  --md-sys-color-on-surface:#E6E0E9;
  --md-sys-color-on-surface-variant:#CAC4D0;
  --md-sys-color-inverse-surface:#E6E0E9;
  --md-sys-color-inverse-on-surface:#322F35;
  --md-sys-color-inverse-primary:#6750A4;
  --md-sys-color-outline:#938F99;
  --md-sys-color-outline-variant:#49454F;
  --success:#6DD58C;
  --success-bg:#1B3A2A;
  --warning:#F5C26B;
  --warning-bg:#3B2E14;
  --info:#8CCBFF;
  --info-bg:#17303F;
}
@media (prefers-color-scheme:dark) {
  html.m3-ui:not([data-theme="light"]):not([data-theme="浅色"]):not([data-theme="tech"]) {
    --md-sys-color-primary:#D0BCFF;
    --md-sys-color-on-primary:#381E72;
    --md-sys-color-primary-container:#4F378B;
    --md-sys-color-on-primary-container:#EADDFF;
    --md-sys-color-secondary:#CCC2DC;
    --md-sys-color-on-secondary:#332D41;
    --md-sys-color-secondary-container:#4A4458;
    --md-sys-color-on-secondary-container:#E8DEF8;
    --md-sys-color-tertiary:#EFB8C8;
    --md-sys-color-on-tertiary:#492532;
    --md-sys-color-tertiary-container:#633B48;
    --md-sys-color-on-tertiary-container:#FFD8E4;
    --md-sys-color-error:#F2B8B5;
    --md-sys-color-on-error:#601410;
    --md-sys-color-error-container:#8C1D18;
    --md-sys-color-on-error-container:#F9DEDC;
    --md-sys-color-background:#141218;
    --md-sys-color-on-background:#E6E0E9;
    --md-sys-color-surface:#141218;
    --md-sys-color-surface-dim:#141218;
    --md-sys-color-surface-bright:#3B383E;
    --md-sys-color-surface-container-lowest:#0F0D13;
    --md-sys-color-surface-container-low:#1D1B20;
    --md-sys-color-surface-container:#211F26;
    --md-sys-color-surface-container-high:#2B2930;
    --md-sys-color-surface-container-highest:#36343B;
    --md-sys-color-on-surface:#E6E0E9;
    --md-sys-color-on-surface-variant:#CAC4D0;
    --md-sys-color-inverse-surface:#E6E0E9;
    --md-sys-color-inverse-on-surface:#322F35;
    --md-sys-color-inverse-primary:#6750A4;
    --md-sys-color-outline:#938F99;
    --md-sys-color-outline-variant:#49454F;
  }
}

/* ============ 3. Global typography & surfaces ============ */
html.m3-ui {
  font-family:Roboto,"Roboto Flex","Noto Sans SC","Microsoft YaHei",system-ui,sans-serif !important;
  background:var(--md-sys-color-background) !important;
  color:var(--md-sys-color-on-surface) !important;
  -webkit-font-smoothing:antialiased;
}
html.m3-ui body,
html.m3-ui #app {
  background:var(--md-sys-color-background) !important;
  color:var(--md-sys-color-on-surface) !important;
}
html.m3-ui a { color:var(--md-sys-color-primary) !important; }

/* M3 Typography scale */
html.m3-ui .hero-title,
html.m3-ui h1 { font-family:inherit; font-weight:400; font-size:57px; line-height:64px; letter-spacing:-.25px; }
html.m3-ui h2,
html.m3-ui .section-title { font-family:inherit; font-weight:400; font-size:32px; line-height:40px; letter-spacing:0; }
html.m3-ui h3 { font-family:inherit; font-weight:500; font-size:24px; line-height:32px; }
html.m3-ui h4 { font-family:inherit; font-weight:500; font-size:22px; line-height:28px; }
html.m3-ui .card-title,
html.m3-ui .project-card .title,
html.m3-ui .topic-card-title { font-family:inherit; font-weight:500; font-size:16px; line-height:24px; letter-spacing:.15px; }
html.m3-ui p,
html.m3-ui .hero-desc,
html.m3-ui .project-card .desc,
html.m3-ui .topic-card-excerpt { font-family:inherit; font-weight:400; font-size:16px; line-height:24px; letter-spacing:.5px; }
html.m3-ui small,
html.m3-ui .meta,
html.m3-ui .project-card .meta,
html.m3-ui .topic-card-meta { font-family:inherit; font-weight:400; font-size:12px; line-height:16px; letter-spacing:.4px; }

/* ============ 4. State layer (M3 interaction states) ============ */
html.m3-ui .btn,
html.m3-ui .hero-btn,
html.m3-ui .xcc-tweaker-toggle,
html.m3-ui .xcc-tweaker-tab,
html.m3-ui .xcc-tweaker-close {
  position:relative;
  overflow:hidden;
}
html.m3-ui .btn::after,
html.m3-ui .hero-btn::after,
html.m3-ui .xcc-tweaker-toggle::after,
html.m3-ui .xcc-tweaker-tab::after,
html.m3-ui .xcc-tweaker-close::after {
  content:"";
  position:absolute;
  inset:0;
  background:currentColor;
  opacity:0;
  pointer-events:none;
  transition:opacity var(--md-sys-dur-short) var(--md-sys-easing-standard);
}
html.m3-ui .btn:hover::after,
html.m3-ui .hero-btn:hover::after,
html.m3-ui .xcc-tweaker-toggle:hover::after,
html.m3-ui .xcc-tweaker-tab:hover::after,
html.m3-ui .xcc-tweaker-close:hover::after { opacity:.08; }
html.m3-ui .btn:focus-visible::after,
html.m3-ui .hero-btn:focus-visible::after { opacity:.10; }
html.m3-ui .btn:active::after,
html.m3-ui .hero-btn:active::after { opacity:.10; }

/* ============ 5. Top app bar (small, 64dp) ============ */
html.m3-ui header,
html.m3-ui .site-header,
html.m3-ui .app-bar,
html.m3-ui banner {
  background:var(--md-sys-color-surface) !important;
  color:var(--md-sys-color-on-surface) !important;
  height:64px !important;
  min-height:64px !important;
  box-shadow:var(--md-sys-elev-0) !important;
  border-bottom:1px solid var(--md-sys-color-surface-container-highest) !important;
  backdrop-filter:none !important;
  padding:0 16px !important;
}
html.m3-ui header img[alt="XCC"],
html.m3-ui banner img[alt="XCC"] { border-radius:var(--md-sys-shape-sm) !important; }

/* ============ 6. Search bar (M3 search, 56dp, full shape) ============ */
html.m3-ui input[type="search"],
html.m3-ui input[placeholder="站内搜索"],
html.m3-ui .search-box,
html.m3-ui search {
  background:var(--md-sys-color-surface-container-highest) !important;
  color:var(--md-sys-color-on-surface) !important;
  border:none !important;
  border-radius:var(--md-sys-shape-full) !important;
  height:56px !important;
  padding:0 20px !important;
  font-family:inherit !important;
  font-size:16px !important;
  outline:none !important;
}
html.m3-ui input[type="search"]:focus,
html.m3-ui input[placeholder="站内搜索"]:focus {
  background:var(--md-sys-color-surface-container-high) !important;
  border-bottom:2px solid var(--md-sys-color-primary) !important;
}

/* ============ 7. Buttons (M3: filled / tonal / outlined / text) ============ */
html.m3-ui .btn,
html.m3-ui .hero-btn,
html.m3-ui .hero-btn-primary,
html.m3-ui .hero-btn-ghost {
  font-family:inherit !important;
  font-size:14px !important;
  line-height:20px !important;
  font-weight:500 !important;
  letter-spacing:.1px !important;
  text-transform:none !important;
  border-radius:var(--md-sys-shape-full) !important;
  min-height:40px !important;
  padding:0 24px !important;
  cursor:pointer;
  transition:background var(--md-sys-dur-short) var(--md-sys-easing-standard),
             box-shadow var(--md-sys-dur-short) var(--md-sys-easing-standard) !important;
}
html.m3-ui .btn { border:none !important; }
html.m3-ui .btn-primary,
html.m3-ui .hero-btn-primary {
  background:var(--md-sys-color-primary) !important;
  color:var(--md-sys-color-on-primary) !important;
}
html.m3-ui .btn-secondary,
html.m3-ui .hero-btn-ghost {
  background:var(--md-sys-color-secondary-container) !important;
  color:var(--md-sys-color-on-secondary-container) !important;
}
html.m3-ui .btn-outline,
html.m3-ui .btn-ghost {
  background:transparent !important;
  color:var(--md-sys-color-primary) !important;
  border:1px solid var(--md-sys-color-outline) !important;
}
html.m3-ui .btn-danger-outline {
  background:transparent !important;
  color:var(--md-sys-color-error) !important;
  border:1px solid var(--md-sys-color-error) !important;
}

/* M3 icon buttons：保持绝对定位与小尺寸（卡片右上角 ⋯ / 不感兴趣） */
html.m3-ui .dislike-btn,
html.m3-ui .card-menu-btn,
html.m3-ui .profile-menu-btn {
  position:absolute !important;
  top:.375rem !important;
  right:.375rem !important;
  width:30px !important;
  height:30px !important;
  min-height:0 !important;
  padding:0 !important;
  display:flex !important;
  align-items:center !important;
  justify-content:center !important;
  border-radius:var(--md-sys-shape-full) !important;
  background:var(--md-sys-color-surface-container-highest) !important;
  color:var(--md-sys-color-on-surface-variant) !important;
  border:none !important;
  box-shadow:var(--md-sys-elev-0) !important;
  cursor:pointer;
}
html.m3-ui .dislike-btn:hover,
html.m3-ui .card-menu-btn:hover,
html.m3-ui .profile-menu-btn:hover {
  background:var(--md-sys-color-surface-container-high) !important;
}

/* ============ 8. Cards (M3: filled/outlined/elevated, shape medium) ============ */
/* 注意：不样式化 .feed-card-wrapper（它是定位/下拉菜单容器，overflow:hidden 会裁剪菜单） */
html.m3-ui .project-card,
html.m3-ui .topic-card,
html.m3-ui .user-card-feed,
html.m3-ui .team-card-feed,
html.m3-ui .comment-card-feed,
html.m3-ui .repost-card {
  background:var(--md-sys-color-surface-container-low) !important;
  color:var(--md-sys-color-on-surface) !important;
  border:1px solid var(--md-sys-color-outline-variant) !important;
  border-radius:var(--md-sys-shape-md) !important;
  box-shadow:var(--md-sys-elev-1) !important;
  transition:box-shadow var(--md-sys-dur-medium) var(--md-sys-easing-emphasized),
             background var(--md-sys-dur-medium) var(--md-sys-easing-emphasized) !important;
}
html.m3-ui .project-card:hover,
html.m3-ui .topic-card:hover,
html.m3-ui .user-card-feed:hover,
html.m3-ui .team-card-feed:hover,
html.m3-ui .comment-card-feed:hover {
  box-shadow:var(--md-sys-elev-2) !important;
}
/* 作品卡片：使用更清晰可见的 M3 outline 边框 */
html.m3-ui .project-card {
  border:1px solid var(--md-sys-color-outline) !important;
}

/* ============ 9. Chips, badges, avatars ============ */
html.m3-ui .chip,
html.m3-ui .badge,
html.m3-ui .tag {
  border-radius:var(--md-sys-shape-sm) !important;
  font-size:12px !important;
  line-height:16px !important;
  font-weight:500 !important;
  padding:4px 12px !important;
}
html.m3-ui .avatar,
html.m3-ui img.avatar { border-radius:var(--md-sys-shape-full) !important; }

/* ============ 10. Divider ============ */
html.m3-ui hr,
html.m3-ui .divider {
  border:none !important;
  height:1px !important;
  background:var(--md-sys-color-outline-variant) !important;
}

/* ============ 11. Hero -> M3 surface container ============ */
html.m3-ui .hero {
  background:var(--md-sys-color-surface-container) !important;
  border-radius:var(--md-sys-shape-xl) !important;
  box-shadow:var(--md-sys-elev-1) !important;
  border:1px solid var(--md-sys-color-outline-variant) !important;
}
html.m3-ui .hero:before,
html.m3-ui .hero:after { display:none !important; }
html.m3-ui .hero-title {
  color:var(--md-sys-color-on-surface) !important;
  background:none !important;
  -webkit-text-fill-color:var(--md-sys-color-on-surface) !important;
  font-size:45px !important;
  line-height:52px !important;
}
html.m3-ui .hero-desc { color:var(--md-sys-color-on-surface-variant) !important; }

/* ============ 12. Section header ============ */
html.m3-ui .section-title { color:var(--md-sys-color-on-surface) !important; font-size:24px !important; line-height:32px !important; }
html.m3-ui .section-title:before { background:var(--md-sys-color-primary) !important; border-radius:var(--md-sys-shape-full) !important; }
html.m3-ui .section-hint { color:var(--md-sys-color-on-surface-variant) !important; }

/* ============ 13. Navigation bar (M3, 80dp) ============ */
html.m3-ui .m-tabs,
html.m3-ui nav[class*="nav"] {
  background:var(--md-sys-color-surface-container) !important;
  box-shadow:var(--md-sys-elev-1) !important;
}

/* ============ 14. Footer ============ */
html.m3-ui footer,
html.m3-ui [role="contentinfo"] {
  background:var(--md-sys-color-surface-container-low) !important;
  color:var(--md-sys-color-on-surface-variant) !important;
}

/* ============ 15. Plugin FAB (M3 Floating Action Button, 56dp) ============ */
html.m3-ui .xcc-tweaker-fab {
  width:56px !important;
  height:56px !important;
  border-radius:var(--md-sys-shape-full) !important;
  background:var(--md-sys-color-primary-container) !important;
  box-shadow:var(--md-sys-elev-3) !important;
  border:none !important;
  transition:box-shadow var(--md-sys-dur-short) var(--md-sys-easing-standard),
             transform var(--md-sys-dur-short) var(--md-sys-easing-standard) !important;
}
html.m3-ui .xcc-tweaker-fab img { width:32px !important; height:32px !important; }
html.m3-ui .xcc-tweaker-fab:hover { box-shadow:var(--md-sys-elev-4) !important; transform:scale(1.05) !important; }
html.m3-ui .xcc-tweaker-fab:active { box-shadow:var(--md-sys-elev-3) !important; transform:scale(.96) !important; }

/* ============ 16. Focus indicator (M3 focus ring) ============ */
html.m3-ui :focus-visible {
  outline:3px solid var(--md-sys-color-primary) !important;
  outline-offset:2px !important;
}
`;

    /* 注入样式（用原生 style 元素，最可靠） */
    function injectStyle() {
        let style = document.getElementById(STYLE_ID);
        if (!style) {
            style = document.createElement('style');
            style.id = STYLE_ID;
            style.textContent = M3_CSS;
            (document.head || document.documentElement).appendChild(style);
        }
    }

    /* ============================================================
     *  功能：UI 重写（全站 M3 风格）
     * ============================================================ */
    function applyM3(enabled) {
        document.documentElement.classList.toggle('m3-ui', enabled);
        if (enabled) injectStyle();
        // 动态同步 XCC 主题属性到 M3
        syncThemeAttribute();
    }

    // XCC 通过 data-theme 切换主题，这里保持一致
    function syncThemeAttribute() {
        const root = document.documentElement;
        const theme = root.getAttribute('data-theme');
        // data-theme 已由站点设置，M3 的 CSS 直接响应 data-theme，无需改动
        void theme;
    }

    /* ============================================================
     *  功能：重新排版（主页卡片按类型分栏）
     *  不移动 Vue 管理的原始节点（避免无限滚动/列表更新时报错），
     *  而是隐藏原卡片，克隆一份到对应栏目的网格里。
     * ============================================================ */
    const SPLIT_SECTIONS = [
        { key: 'project', title: '作品推荐', unit: '个作品', types: ['project'] },
        { key: 'user', title: '用户推荐', unit: '位用户', types: ['user'] },
        { key: 'topic', title: '帖子', unit: '条帖子', types: ['topic', 'comment', 'repost'] },
        { key: 'team', title: '工作室', unit: '个工作室', types: ['team'] },
    ];

    const SPLIT_PAGE_SIZE = 8;

    const splitState = {
        enabled: false,
        host: null,
        feed: null,
        sections: [],
        grids: {},
        hints: {},
        pages: {},
        cloneMap: new WeakMap(),
        timer: null,
        sentinel: null,
        feedEnd: null,
    };

    function splitIsHome() {
        const p = location.pathname;
        return p === '/' || p === '';
    }

    function splitCardType(wrapper) {
        const t = wrapper.getAttribute('data-type');
        if (t) return t;
        if (wrapper.querySelector('.project-card')) return 'project';
        if (wrapper.querySelector('.team-card-feed')) return 'team';
        if (wrapper.querySelector('.topic-card')) return 'topic';
        if (wrapper.querySelector('.comment-card-feed')) return 'comment';
        if (wrapper.querySelector('.repost-card')) return 'repost';
        if (wrapper.querySelector('.user-card-feed')) return 'user';
        return '';
    }

    function splitEnsureLayout() {
        if (!splitIsHome()) return null;
        const feed = document.querySelector('.feed-grid.is-masonry') || document.querySelector('.feed-grid');
        if (!feed) return null;
        const host = feed.closest('section');
        if (!host) return null;
        // 结构未变且栏目仍在 → 复用
        if (splitState.host === host && splitState.sections.length &&
            splitState.sections.every(s => s.isConnected)) {
            return splitState;
        }
        splitState.sections.forEach(s => s.remove());
        splitState.host = host;
        splitState.feed = feed;
        splitState.sections = [];
        splitState.grids = {};
        splitState.hints = {};
        splitState.pages = {};
        splitState.cloneMap = new WeakMap();

        let anchor = host;
        SPLIT_SECTIONS.forEach(def => {
            const sec = document.createElement('section');
            sec.className = 'home-section xcc-tweaker-split-section';
            sec.setAttribute('data-xcc-split', def.key);
            const header = document.createElement('div');
            header.className = 'section-header';
            const h2 = document.createElement('h2');
            h2.className = 'section-title';
            h2.textContent = def.title;
            const actions = document.createElement('div');
            actions.className = 'xcc-tweaker-section-actions';
            const hint = document.createElement('span');
            hint.className = 'section-hint';
            const refresh = document.createElement('button');
            refresh.type = 'button';
            refresh.className = 'xcc-tweaker-refresh';
            refresh.textContent = '换一换';
            refresh.title = '换一换';
            refresh.addEventListener('click', () => splitRefresh(def.key));
            actions.append(hint, refresh);
            header.append(h2, actions);
            const grid = document.createElement('div');
            grid.className = 'xcc-tweaker-split-grid';
            sec.append(header, grid);
            anchor.after(sec);
            anchor = sec;
            splitState.sections.push(sec);
            splitState.grids[def.key] = grid;
            splitState.hints[def.key] = hint;
            splitState.pages[def.key] = 0;
        });
        // 记住原页面的加载哨兵与「已经滑到底啦」提示，稍后移到最底部
        splitState.sentinel = document.querySelector('.feed-sentinel');
        splitState.feedEnd = document.querySelector('.feed-end');
        return splitState;
    }

    // 把加载哨兵和「已经滑到底啦」提示移到最后一个栏目之后
    function splitPlaceTail(st) {
        const last = st.sections[st.sections.length - 1];
        if (!last) return;
        const sentinel = (st.sentinel && st.sentinel.isConnected) ? st.sentinel : document.querySelector('.feed-sentinel');
        const feedEnd = (st.feedEnd && st.feedEnd.isConnected) ? st.feedEnd : document.querySelector('.feed-end');
        if (sentinel) st.sentinel = sentinel;
        if (feedEnd) st.feedEnd = feedEnd;
        if (sentinel && sentinel.previousElementSibling !== last) last.after(sentinel);
        if (sentinel && feedEnd && feedEnd.previousElementSibling !== sentinel) sentinel.after(feedEnd);
        else if (!sentinel && feedEnd && feedEnd.previousElementSibling !== last) last.after(feedEnd);
    }

    function splitTeardown() {
        const st = splitState;
        // 把加载哨兵与末尾提示放回原推荐区
        if (st.host && st.host.isConnected) {
            const grid = st.host.querySelector('.feed-grid');
            const sentinel = (st.sentinel && st.sentinel.isConnected) ? st.sentinel : document.querySelector('.feed-sentinel');
            const feedEnd = (st.feedEnd && st.feedEnd.isConnected) ? st.feedEnd : document.querySelector('.feed-end');
            if (grid && sentinel) grid.after(sentinel);
            if (sentinel && feedEnd) sentinel.after(feedEnd);
            else if (grid && feedEnd) grid.after(feedEnd);
        }
        document.querySelectorAll('.xcc-tweaker-split-section').forEach(s => s.remove());
        document.querySelectorAll('[data-xcc-split-hidden]').forEach(w => {
            w.removeAttribute('data-xcc-split-hidden');
            w.style.removeProperty('display');
        });
        document.querySelectorAll('.xcc-tweaker-host-collapsed').forEach(h => h.classList.remove('xcc-tweaker-host-collapsed'));
        splitState.host = null;
        splitState.feed = null;
        splitState.sections = [];
        splitState.grids = {};
        splitState.hints = {};
        splitState.pages = {};
        splitState.cloneMap = new WeakMap();
        splitState.sentinel = null;
        splitState.feedEnd = null;
    }

    function syncSplit() {
        if (!splitState.enabled) return;
        if (!splitIsHome()) { splitTeardown(); applyDetailLayout(); return; }
        const st = splitEnsureLayout();
        if (!st) { applyDetailLayout(); return; }

        const wrappers = Array.from(st.feed.querySelectorAll('.feed-card-wrapper'));
        const seen = new Set();
        let remaining = 0;
        const counts = { project: 0, user: 0, topic: 0, team: 0 };

        wrappers.forEach(w => {
            seen.add(w);
            const type = splitCardType(w);
            const def = SPLIT_SECTIONS.find(d => d.types.includes(type));
            if (!def) {
                remaining++;
                if (w.hasAttribute('data-xcc-split-hidden')) {
                    w.removeAttribute('data-xcc-split-hidden');
                    w.style.removeProperty('display');
                }
                const old = st.cloneMap.get(w);
                if (old) old.remove();
                return;
            }
            counts[def.key]++;
            if (!w.hasAttribute('data-xcc-split-hidden')) {
                w.setAttribute('data-xcc-split-hidden', '1');
                w.style.display = 'none';
            }
            let clone = st.cloneMap.get(w);
            if (!clone) {
                clone = w.cloneNode(true);
                clone.removeAttribute('data-xcc-split-hidden');
                clone.style.removeProperty('display');
                clone.setAttribute('data-xcc-split-clone', '1');
                // Vue 事件不会被复制，移除无效的交互控件
                clone.querySelectorAll('.dislike-btn, .card-dropdown, .card-dropdown-item, .card-menu-btn').forEach(el => el.remove());
                clone.__xccOriginal = w;
                st.cloneMap.set(w, clone);
            }
            const grid = st.grids[def.key];
            if (clone.parentElement !== grid) grid.appendChild(clone);
        });

        SPLIT_SECTIONS.forEach(def => {
            const grid = st.grids[def.key];
            if (!grid) return;
            // 清理原卡片已被 Vue 移除的克隆
            Array.from(grid.children).forEach(child => {
                if (child.getAttribute('data-xcc-split-empty') === '1') return;
                const orig = child.__xccOriginal;
                if (!orig || !seen.has(orig)) child.remove();
            });
            const empties = Array.from(grid.querySelectorAll(':scope > .xcc-tweaker-split-empty'));
            const hasCards = grid.querySelectorAll(':scope > .feed-card-wrapper').length > 0;
            if (hasCards) {
                empties.forEach(e => e.remove());
            } else if (!empties.length) {
                const empty = document.createElement('div');
                empty.className = 'xcc-tweaker-split-empty';
                empty.setAttribute('data-xcc-split-empty', '1');
                empty.textContent = '暂无内容';
                grid.appendChild(empty);
            }
            const hint = st.hints[def.key];
            if (hint) hint.textContent = counts[def.key] ? counts[def.key] + ' ' + def.unit : '';
        });

        // 原推荐区还有 user 等卡片则保留；否则折叠标题与网格（保留哨兵继续无限加载）
        if (remaining > 0) st.host.classList.remove('xcc-tweaker-host-collapsed');
        else st.host.classList.add('xcc-tweaker-host-collapsed');

        // 加载哨兵与「已经滑到底啦」提示统一放到最底部（最后一个栏目之后）
        splitPlaceTail(st);
        // 每栏最多显示 8 张，按当前页码显示
        splitApplyPages(st);
        // 非详情页时确保详情排版已清理
        applyDetailLayout();
    }

    // 按页码控制每栏最多显示 8 张卡片（关闭其余）
    function splitApplyPages(st) {
        SPLIT_SECTIONS.forEach(def => {
            const grid = st.grids[def.key];
            if (!grid) return;
            const clones = Array.from(grid.querySelectorAll(':scope > .feed-card-wrapper'));
            const total = clones.length;
            if (total === 0) return;
            if (total <= SPLIT_PAGE_SIZE) {
                clones.forEach(c => { if (c.style.display === 'none') c.style.removeProperty('display'); });
                return;
            }
            const page = st.pages[def.key] || 0;
            const start = ((page * SPLIT_PAGE_SIZE) % total + total) % total;
            const visible = new Set();
            for (let i = 0; i < SPLIT_PAGE_SIZE; i++) visible.add((start + i) % total);
            clones.forEach((c, i) => {
                if (visible.has(i)) {
                    if (c.style.display === 'none') c.style.removeProperty('display');
                } else {
                    c.style.display = 'none';
                }
            });
        });
    }

    // 「换一换」：卡片多于 8 张时切到下一批；不足 8 张时随机打乱顺序
    function splitRefresh(key) {
        const st = splitState;
        if (!st.enabled) return;
        const grid = st.grids[key];
        if (!grid) return;
        const clones = Array.from(grid.querySelectorAll(':scope > .feed-card-wrapper'));
        if (!clones.length) return;
        if (clones.length <= SPLIT_PAGE_SIZE) {
            for (let i = clones.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [clones[i], clones[j]] = [clones[j], clones[i]];
            }
            clones.forEach(c => grid.appendChild(c));
        } else {
            st.pages[key] = (st.pages[key] || 0) + 1;
        }
        splitApplyPages(st);
    }

    function scheduleSplit() {
        if (!splitState.enabled) return;
        if (splitState.timer) return;
        splitState.timer = setTimeout(() => {
            splitState.timer = null;
            syncSplit();
        }, 80);
    }

    /* ============================================================
     *  重新排版：作品详情页（/@用户/作品id）
     * ============================================================ */
    let detailTimer = null;
    let fabRaf = null;

    function detailIsProjectPage() {
        return /^\/@[^/]+\/[^/]+/.test(location.pathname);
    }

    function scheduleDetail() {
        if (detailTimer) return;
        detailTimer = setTimeout(() => {
            detailTimer = null;
            applyDetailLayout();
        }, 120);
    }

    function applyDetailLayout() {
        const layout = document.querySelector('.project-layout');
        const on = splitState.enabled && detailIsProjectPage() && !!layout;
        document.documentElement.classList.toggle('xcc-tweaker-detail', on);
        document.documentElement.classList.toggle('xcc-tweaker-search', splitState.enabled && location.pathname === '/search');
        if (!on) {
            document.querySelectorAll('.project-sidebar > [data-xcc-section]').forEach(el => el.removeAttribute('data-xcc-section'));
            document.querySelectorAll('.xcc-tweaker-fab-hidden').forEach(el => el.classList.remove('xcc-tweaker-fab-hidden'));
            return;
        }
        // 右侧栏目标题打标（CSS 根据 data-xcc-section 排序）
        document.querySelectorAll('.project-sidebar > .sidebar-section').forEach(sec => {
            const t = sec.querySelector(':scope > .sidebar-title');
            const title = t ? t.textContent.trim() : '';
            if (title) sec.setAttribute('data-xcc-section', title);
        });
        enhanceDiscussion();
        scheduleFabOverlap();
    }

    // 讨论区显示逻辑修正：回复按时间排序，并按「回复 @谁」的链接形成嵌套缩进
    function enhanceDiscussion() {
        document.querySelectorAll('.comments-section .comment-thread').forEach(thread => {
            const list = thread.querySelector(':scope > .replies-list');
            if (!list) return;
            const root = thread.querySelector(':scope > article.xcc-post');
            const kids = Array.from(list.children);
            const groups = [];
            let current = null;
            for (const k of kids) {
                if (k.matches('article.xcc-post')) {
                    current = { art: k, extra: [] };
                    groups.push(current);
                } else if (current) {
                    current.extra.push(k);
                }
            }
            if (!groups.length) return;

            const timeOf = (art) => {
                const el = art.querySelector('.xcc-post-time [title]');
                const raw = el && el.getAttribute('title');
                if (!raw) return 0;
                const d = new Date(raw.replace(' ', 'T'));
                return isNaN(d.getTime()) ? 0 : d.getTime();
            };
            const sorted = [...groups].sort((a, b) => timeOf(a.art) - timeOf(b.art));
            const curOrder = groups.map(g => g.art);
            if (sorted.some((g, i) => g.art !== curOrder[i])) {
                sorted.forEach(g => {
                    list.appendChild(g.art);
                    g.extra.forEach(e => list.appendChild(e));
                });
            }

            const depthMap = new Map();
            if (root && root.dataset.commentId) depthMap.set(root.dataset.commentId, 0);
            sorted.forEach(g => {
                const art = g.art;
                const id = art.dataset.commentId || '';
                let depth = 1;
                const link = art.querySelector('.xcc-post-replyto a[href]');
                if (link) {
                    const href = link.getAttribute('href') || '';
                    const parts = href.split('/').filter(Boolean);
                    let pid = parts.length ? parts[parts.length - 1] : '';
                    try { pid = decodeURIComponent(pid); } catch (e) {}
                    if (pid && depthMap.has(pid)) depth = depthMap.get(pid) + 1;
                }
                if (depth > 5) depth = 5;
                if (id) depthMap.set(id, depth);
                art.setAttribute('data-xcc-depth', String(depth));
                art.style.setProperty('--xcc-depth', String(depth));
            });
        });
    }

    // 悬浮窗与作品播放器重叠时自动避让
    function scheduleFabOverlap() {
        if (fabRaf) return;
        fabRaf = requestAnimationFrame(() => {
            fabRaf = null;
            updateFabOverlap();
        });
    }

    function updateFabOverlap() {
        const fab = document.getElementById('xcc-tweaker-fab');
        if (!fab) return;
        if (!splitState.enabled) {
            fab.classList.remove('xcc-tweaker-fab-hidden');
            return;
        }
        const player = document.querySelector('.player-container');
        if (!player) {
            fab.classList.remove('xcc-tweaker-fab-hidden');
            return;
        }
        const f = fab.getBoundingClientRect();
        const p = player.getBoundingClientRect();
        const overlap = f.width > 0 && p.width > 0 &&
            f.bottom > p.top && f.top < p.bottom && f.right > p.left && f.left < p.right;
        fab.classList.toggle('xcc-tweaker-fab-hidden', overlap);
    }

    function applySplit(enabled) {
        splitState.enabled = enabled;
        if (!enabled) {
            if (splitState.timer) { clearTimeout(splitState.timer); splitState.timer = null; }
            splitTeardown();
            applyDetailLayout();
            return;
        }
        syncSplit();
        applyDetailLayout();
        // 卡片异步渲染，多次尝试
        [200, 600, 1200].forEach(ms => setTimeout(syncSplit, ms));
    }

    /* ============================================================
     *  界面：悬浮窗 + 弹窗（三个栏目）
     * ============================================================ */
    const TABS = [
        { id: 'features', label: '功能设置' },
        { id: 'ui', label: '界面UI' },
        { id: 'about', label: '关于' },
    ];

    const UI_FEATURES = [
        { key: 'm3', name: 'UI 重写', desc: '将全站 UI 按照 Material Design 3 规范重新设计' },
        { key: 'split', name: '重新排版', desc: '主页卡片分栏（作品推荐/用户推荐/帖子/工作室）；同时重新排版作品详情页左栏（标题+作者→作品→讨论区）与右栏栏目顺序，并修正讨论区回复嵌套显示' },
    ];

    function getIconUrl() {
        const logo = document.querySelector('header img[alt="XCC"], img[alt="XCC"]');
        return (logo && logo.src) || XCC_ICON;
    }

    function buildUiFeature(f) {
        const card = document.createElement('div');
        card.className = 'xcc-tweaker-feature';

        const info = document.createElement('div');
        info.className = 'xcc-tweaker-feature-info';
        const name = document.createElement('div');
        name.className = 'xcc-tweaker-feature-name';
        name.textContent = f.name;
        const desc = document.createElement('div');
        desc.className = 'xcc-tweaker-feature-desc';
        desc.textContent = f.desc;
        info.append(name, desc);

        const on = GM_getValue('ui_' + f.key, true);
        const sw = document.createElement('button');
        sw.type = 'button';
        sw.className = 'xcc-tweaker-switch';
        sw.setAttribute('role', 'switch');
        sw.setAttribute('aria-checked', String(on));
        sw.setAttribute('aria-label', f.name);
        sw.title = f.name;
        const track = document.createElement('span');
        track.className = 'xcc-tweaker-switch-track';
        const thumb = document.createElement('span');
        thumb.className = 'xcc-tweaker-switch-thumb';
        track.appendChild(thumb);
        sw.appendChild(track);
        sw.addEventListener('click', () => {
            const next = !GM_getValue('ui_' + f.key, true);
            GM_setValue('ui_' + f.key, next);
            sw.setAttribute('aria-checked', String(next));
            if (f.key === 'm3') applyM3(next);
            if (f.key === 'split') applySplit(next);
        });

        card.append(info, sw);
        return card;
    }

    function aboutItem(key, value, link) {
        const row = document.createElement('a');
        row.className = 'xcc-tweaker-about-item';
        row.href = link;
        row.target = '_blank';
        row.rel = 'noopener noreferrer';
        const k = document.createElement('span');
        k.className = 'xcc-tweaker-about-key';
        k.textContent = key;
        const v = document.createElement('span');
        v.className = 'xcc-tweaker-about-val';
        v.textContent = value;
        const chev = document.createElement('span');
        chev.className = 'xcc-tweaker-about-chevron';
        chev.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
        row.append(k, v, chev);
        return row;
    }

    function emptyHint(text) {
        const div = document.createElement('div');
        div.className = 'xcc-tweaker-empty';
        div.textContent = text;
        return div;
    }

    function buildPanel() {
        const overlay = document.createElement('div');
        overlay.className = 'xcc-tweaker-overlay';
        overlay.id = 'xcc-tweaker-overlay';

        const panel = document.createElement('div');
        panel.className = 'xcc-tweaker-panel';
        const theme = document.documentElement.getAttribute('data-theme');
        const isDark = theme === 'dark' || theme === '深色' ||
            (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches);
        if (isDark) panel.classList.add('dark');

        // 顶部标题区：图标 + 标题/副标题 + 关闭按钮
        const header = document.createElement('div');
        header.className = 'xcc-tweaker-header';
        const logo = document.createElement('img');
        logo.src = getIconUrl();
        logo.onerror = () => { logo.onerror = null; logo.src = XCC_ICON; };
        const heading = document.createElement('div');
        heading.className = 'xcc-tweaker-heading';
        const title = document.createElement('h2');
        title.textContent = 'XCC Tweaker';
        heading.append(title);
        const close = document.createElement('button');
        close.type = 'button';
        close.className = 'xcc-tweaker-close';
        close.title = '关闭';
        close.setAttribute('aria-label', '关闭');
        close.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
        close.addEventListener('click', closePanel);
        header.append(logo, heading, close);

        // 标签栏（M3 主标签 + 底部指示条）
        const tabBar = document.createElement('div');
        tabBar.className = 'xcc-tweaker-tabs';
        tabBar.setAttribute('role', 'tablist');
        const contents = {};
        TABS.forEach((tab, index) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'xcc-tweaker-tab' + (index === TABS.length - 1 ? ' active' : '');
            btn.textContent = tab.label;
            btn.setAttribute('role', 'tab');
            btn.setAttribute('aria-selected', index === TABS.length - 1 ? 'true' : 'false');
            const section = document.createElement('div');
            section.className = 'xcc-tweaker-section' + (index === TABS.length - 1 ? ' active' : '');
            section.setAttribute('role', 'tabpanel');
            contents[tab.id] = section;
            btn.addEventListener('click', () => {
                tabBar.querySelectorAll('.xcc-tweaker-tab').forEach(t => {
                    t.classList.remove('active');
                    t.setAttribute('aria-selected', 'false');
                });
                panel.querySelectorAll('.xcc-tweaker-section').forEach(s => s.classList.remove('active'));
                btn.classList.add('active');
                btn.setAttribute('aria-selected', 'true');
                section.classList.add('active');
            });
            tabBar.appendChild(btn);
        });

        // 功能设置页（暂无）
        contents.features.appendChild(emptyHint('暂无功能设置'));

        // 界面UI 页：功能卡片 + 开关
        UI_FEATURES.forEach(f => contents.ui.appendChild(buildUiFeature(f)));

        // 关于页：品牌区（名称 + 版本号）+ 作者/仓库链接
        const aboutHero = document.createElement('div');
        aboutHero.className = 'xcc-tweaker-about-hero';
        const aboutLogo = document.createElement('img');
        aboutLogo.src = getIconUrl();
        aboutLogo.onerror = () => { aboutLogo.onerror = null; aboutLogo.src = XCC_ICON; };
        const aboutName = document.createElement('div');
        aboutName.className = 'xcc-tweaker-about-name';
        aboutName.textContent = 'XCC Tweaker';
        const aboutVersion = document.createElement('span');
        aboutVersion.className = 'xcc-tweaker-about-version';
        aboutVersion.textContent = '版本 ' + VERSION;
        aboutHero.append(aboutLogo, aboutName, aboutVersion);
        contents.about.appendChild(aboutHero);

        const aboutList = document.createElement('div');
        aboutList.className = 'xcc-tweaker-about-list';
        aboutList.appendChild(aboutItem('作者', AUTHOR, AUTHOR_URL));
        aboutList.appendChild(aboutItem('仓库', 'XCC-Tweaker', REPO_URL));
        contents.about.appendChild(aboutList);

        const body = document.createElement('div');
        body.className = 'xcc-tweaker-body';
        Object.values(contents).forEach(s => body.appendChild(s));

        const footer = document.createElement('div');
        footer.className = 'xcc-tweaker-footer';
        footer.textContent = 'XCC Tweaker · ' + VERSION;

        panel.append(header, tabBar, body, footer);
        overlay.appendChild(panel);
        overlay.addEventListener('click', (e) => { if (e.target === overlay) closePanel(); });
        return overlay;
    }

    function openPanel() {
        if (document.getElementById('xcc-tweaker-overlay')) return;
        document.body.appendChild(buildPanel());
    }

    function closePanel() {
        const overlay = document.getElementById('xcc-tweaker-overlay');
        if (overlay) overlay.remove();
    }

    /* ---- 悬浮窗拖动 ---- */
    function clampFabPos(fab, left, top) {
        const w = fab.offsetWidth || 56;
        const h = fab.offsetHeight || 56;
        const maxL = Math.max(0, window.innerWidth - w);
        const maxT = Math.max(0, window.innerHeight - h);
        return {
            left: Math.min(Math.max(0, left), maxL),
            top: Math.min(Math.max(0, top), maxT),
        };
    }

    function setFabPos(fab, left, top) {
        const p = clampFabPos(fab, left, top);
        fab.style.left = p.left + 'px';
        fab.style.top = p.top + 'px';
        fab.style.right = 'auto';
        fab.style.bottom = 'auto';
    }

    function restoreFabPos(fab) {
        const saved = GM_getValue('ui_fabPos', null);
        if (saved && Number.isFinite(saved.left) && Number.isFinite(saved.top)) {
            fab.style.right = 'auto';
            fab.style.bottom = 'auto';
            setFabPos(fab, saved.left, saved.top);
        }
    }

    function makeFabDraggable(fab) {
        let dragging = false;
        let moved = false;
        let startX = 0, startY = 0, originLeft = 0, originTop = 0;

        fab.addEventListener('pointerdown', (e) => {
            if (e.button !== undefined && e.button !== 0) return;
            e.preventDefault();
            dragging = true;
            moved = false;
            startX = e.clientX;
            startY = e.clientY;
            const cs = getComputedStyle(fab);
            const l = parseFloat(cs.left);
            const t = parseFloat(cs.top);
            if (Number.isFinite(l) && Number.isFinite(t)) {
                originLeft = l;
                originTop = t;
            } else {
                const r = fab.getBoundingClientRect();
                originLeft = r.left;
                originTop = r.top;
            }
            try { fab.setPointerCapture(e.pointerId); } catch (err) {}
            fab.classList.add('is-dragging');
        });

        fab.addEventListener('pointermove', (e) => {
            if (!dragging) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            if (!moved && Math.hypot(dx, dy) < 5) return;
            moved = true;
            setFabPos(fab, originLeft + dx, originTop + dy);
        });

        const endDrag = (e) => {
            if (!dragging) return;
            dragging = false;
            fab.classList.remove('is-dragging');
            try { fab.releasePointerCapture(e.pointerId); } catch (err) {}
            if (moved) {
                fab.__xccLastDrag = Date.now();
                const r = fab.getBoundingClientRect();
                GM_setValue('ui_fabPos', { left: r.left, top: r.top });
                scheduleFabOverlap();
            }
        };
        fab.addEventListener('pointerup', endDrag);
        fab.addEventListener('pointercancel', endDrag);
    }

    function createFab() {
        if (document.getElementById('xcc-tweaker-fab')) return;
        const fab = document.createElement('div');
        fab.id = 'xcc-tweaker-fab';
        fab.className = 'xcc-tweaker-fab';
        fab.title = 'XCC Tweaker';
        const img = document.createElement('img');
        img.src = getIconUrl();
        img.alt = 'XCC Tweaker';
        img.onerror = () => { img.onerror = null; img.src = XCC_ICON; };
        fab.appendChild(img);
        fab.addEventListener('click', (e) => {
            // 拖动结束后不触发打开弹窗
            if (Date.now() - (fab.__xccLastDrag || 0) < 350) {
                e.preventDefault();
                e.stopPropagation();
                return;
            }
            openPanel();
        });
        (document.body || document.documentElement).appendChild(fab);
        restoreFabPos(fab);
        makeFabDraggable(fab);
    }

    /* 面板基础样式（不依赖 M3，始终可用） */
    function injectBaseStyle() {
        if (document.getElementById('xcc-tweaker-base-style')) return;
        const css = String.raw`
.xcc-tweaker-fab{position:fixed;right:24px;bottom:24px;width:56px;height:56px;border-radius:50%;background:#fff;box-shadow:0 4px 16px rgba(0,0,0,.25);z-index:2147483647;cursor:grab;display:flex;align-items:center;justify-content:center;transition:transform .15s,box-shadow .15s;touch-action:none;user-select:none;-webkit-user-select:none}
.xcc-tweaker-fab.is-dragging{cursor:grabbing;transition:none!important}
.xcc-tweaker-fab:hover{transform:scale(1.08);box-shadow:0 6px 22px rgba(0,0,0,.32)}
.xcc-tweaker-fab img{width:72%;height:72%;object-fit:contain;pointer-events:none}
.xcc-tweaker-overlay{position:fixed;inset:0;background:rgba(0,0,0,.42);z-index:2147483646;display:flex;align-items:center;justify-content:center;padding:24px;animation:xt-fade .15s ease}
@keyframes xt-fade{from{opacity:0}to{opacity:1}}
.xcc-tweaker-panel{
  --xt-bg:#F3EDF7;--xt-surface:#FFFFFF;--xt-surface-variant:#ECE6F0;
  --xt-primary:#6750A4;--xt-on-primary:#FFFFFF;
  --xt-primary-container:#EADDFF;--xt-on-primary-container:#21005D;
  --xt-secondary-container:#E8DEF8;--xt-on-secondary-container:#1D192B;
  --xt-on-surface:#1D1B20;--xt-on-surface-variant:#49454F;
  --xt-outline:#79747E;--xt-outline-variant:#CAC4D0;
  width:min(460px,100%);max-height:min(640px,86vh);overflow:hidden;
  background:var(--xt-bg);color:var(--xt-on-surface);
  border-radius:28px;box-shadow:0 12px 40px rgba(0,0,0,.32);
  display:flex;flex-direction:column;
  font-family:Roboto,"Noto Sans SC","Microsoft YaHei",system-ui,sans-serif;
  animation:xt-pop .2s cubic-bezier(.2,0,0,1);
}
@keyframes xt-pop{from{transform:translateY(16px) scale(.96);opacity:0}to{transform:none;opacity:1}}
.xcc-tweaker-panel.dark{
  --xt-bg:#211F26;--xt-surface:#2B2930;--xt-surface-variant:#36343B;
  --xt-primary:#D0BCFF;--xt-on-primary:#381E72;
  --xt-primary-container:#4F378B;--xt-on-primary-container:#EADDFF;
  --xt-secondary-container:#4A4458;--xt-on-secondary-container:#E8DEF8;
  --xt-on-surface:#E6E0E9;--xt-on-surface-variant:#CAC4D0;
  --xt-outline:#938F99;--xt-outline-variant:#49454F;
}
.xcc-tweaker-header{display:flex;align-items:center;gap:12px;padding:20px 16px 8px 24px;flex:none}
.xcc-tweaker-header img{width:36px;height:36px;object-fit:contain;border-radius:10px}
.xcc-tweaker-heading{flex:1;min-width:0}
.xcc-tweaker-header h2{margin:0;font-size:22px;line-height:28px;font-weight:500;color:var(--xt-on-surface)}
.xcc-tweaker-close{flex:none;width:40px;height:40px;border:none;background:transparent;color:var(--xt-on-surface-variant);cursor:pointer;border-radius:50%;display:flex;align-items:center;justify-content:center;transition:background .15s}
.xcc-tweaker-close:hover{background:rgba(127,127,127,.12)}
.xcc-tweaker-tabs{display:flex;gap:4px;padding:4px 16px 0;border-bottom:1px solid var(--xt-outline-variant);flex:none}
.xcc-tweaker-tab{position:relative;flex:1;border:none;background:transparent;color:var(--xt-on-surface-variant);font-family:inherit;font-size:14px;line-height:20px;font-weight:500;padding:12px 8px;cursor:pointer;border-radius:12px 12px 0 0;transition:color .15s,background .15s}
.xcc-tweaker-tab:hover{background:rgba(127,127,127,.08)}
.xcc-tweaker-tab.active{color:var(--xt-primary)}
.xcc-tweaker-tab.active::after{content:"";position:absolute;left:12px;right:12px;bottom:-1px;height:3px;border-radius:3px 3px 0 0;background:var(--xt-primary)}
.xcc-tweaker-body{padding:16px 16px 8px;overflow-y:auto;min-height:180px;flex:1}
.xcc-tweaker-section{display:none}
.xcc-tweaker-section.active{display:block}
.xcc-tweaker-footer{flex:none;text-align:center;font-size:11px;line-height:16px;color:var(--xt-on-surface-variant);padding:8px 0 14px;opacity:.75}
.xcc-tweaker-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:40px 0 48px;color:var(--xt-on-surface-variant);font-size:14px;line-height:20px}
.xcc-tweaker-empty::before{content:"";width:40px;height:40px;border-radius:50%;background:var(--xt-secondary-container)}
.xcc-tweaker-feature{display:flex;align-items:center;gap:16px;padding:16px;margin-bottom:10px;background:var(--xt-surface);border:1px solid var(--xt-outline-variant);border-radius:16px}
.xcc-tweaker-feature-info{flex:1;min-width:0}
.xcc-tweaker-feature-name{font-size:15px;line-height:22px;font-weight:500;color:var(--xt-on-surface);margin-bottom:2px}
.xcc-tweaker-feature-desc{font-size:13px;line-height:18px;color:var(--xt-on-surface-variant)}
.xcc-tweaker-switch{flex:none;position:relative;width:52px;height:32px;border:none;background:transparent;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.xcc-tweaker-switch-track{position:absolute;inset:0;border-radius:16px;background:var(--xt-surface-variant);border:2px solid var(--xt-outline);box-sizing:border-box;transition:background .2s,border-color .2s}
.xcc-tweaker-switch-thumb{position:absolute;top:50%;left:6px;width:16px;height:16px;margin-top:-8px;border-radius:50%;background:var(--xt-outline);transition:left .2s cubic-bezier(.2,0,0,1),width .2s,height .2s,margin .2s,background .2s}
.xcc-tweaker-switch[aria-checked="true"] .xcc-tweaker-switch-track{background:var(--xt-primary);border-color:var(--xt-primary)}
.xcc-tweaker-switch[aria-checked="true"] .xcc-tweaker-switch-thumb{left:22px;width:24px;height:24px;margin-top:-12px;background:var(--xt-on-primary)}
.xcc-tweaker-about-hero{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px 0 20px}
.xcc-tweaker-about-hero img{width:64px;height:64px;object-fit:contain;border-radius:16px}
.xcc-tweaker-about-name{font-size:22px;line-height:28px;font-weight:500;color:var(--xt-on-surface)}
.xcc-tweaker-about-version{display:inline-flex;align-items:center;gap:4px;padding:3px 12px;border-radius:8px;background:var(--xt-primary-container);color:var(--xt-on-primary-container);font-size:12px;line-height:16px;font-weight:500}
.xcc-tweaker-about-list{display:flex;flex-direction:column;gap:8px}
.xcc-tweaker-about-item{display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:16px;background:var(--xt-surface);text-decoration:none;color:var(--xt-on-surface);transition:background .15s}
.xcc-tweaker-about-item:hover{background:var(--xt-surface-variant)}
.xcc-tweaker-about-key{flex:none;width:56px;font-size:12px;line-height:16px;color:var(--xt-on-surface-variant)}
.xcc-tweaker-about-val{flex:1;min-width:0;font-size:14px;line-height:20px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--xt-on-surface)}
a.xcc-tweaker-about-item .xcc-tweaker-about-val{color:var(--xt-primary)}
.xcc-tweaker-about-chevron{flex:none;display:flex;color:var(--xt-on-surface-variant);opacity:.8}
/* 右上角搜索：改为放大镜图标按钮，点击跳转 /search */
form.header-search.xcc-tweaker-search-btn{display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 40px!important;width:40px!important;height:40px!important;min-width:0!important;padding:0!important;margin:0!important;gap:0!important;border-radius:50%!important;border:none!important;background:transparent!important;cursor:pointer;transition:background .15s}
form.header-search.xcc-tweaker-search-btn:hover{background:rgba(127,127,127,.14)!important}
form.header-search.xcc-tweaker-search-btn input{display:none!important}
form.header-search.xcc-tweaker-search-btn .header-search-icon{width:22px!important;height:22px!important;color:var(--text-muted);cursor:pointer}
/* 重新排版：新栏目的网格与「换一换」按钮 */
.xcc-tweaker-section-actions{display:flex;align-items:center;gap:12px}
.xcc-tweaker-refresh{border:1px solid var(--border,#CAC4D0);background:transparent;color:var(--primary,#6750A4);font-family:inherit;font-size:13px;line-height:18px;font-weight:500;padding:5px 14px;border-radius:9999px;cursor:pointer;transition:background .15s}
.xcc-tweaker-refresh:hover{background:rgba(127,127,127,.12)}
.xcc-tweaker-split-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px;align-items:start}
.xcc-tweaker-split-grid>.feed-card-wrapper{margin:0!important;width:auto!important}
.xcc-tweaker-split-grid .project-card{display:block}
.xcc-tweaker-split-empty{grid-column:1/-1;text-align:center;opacity:.6;padding:24px 0;font-size:14px}
.xcc-tweaker-host-collapsed>.section-header,
.xcc-tweaker-host-collapsed>.feed-grid{display:none!important}
.xcc-tweaker-host-collapsed{margin-bottom:0!important}
.xcc-tweaker-host-collapsed>.feed-sentinel{padding:.25rem 0!important}
/* ===== 作品详情页：重新排版 ===== */
/* 悬浮窗若与作品播放器重叠则自动避让（隐藏） */
.xcc-tweaker-fab.xcc-tweaker-fab-hidden{visibility:hidden!important;opacity:0!important;pointer-events:none!important}
/* 详情页重新排版时隐藏悬浮窗 */
html.xcc-tweaker-detail .xcc-tweaker-fab{display:none!important}
/* 左栏：主标题(名称+meta) → 作者 → 作品 → 点赞收藏行 → 讨论区 */
html.xcc-tweaker-detail .project-main{display:flex!important;flex-direction:column!important;gap:1.25rem}
html.xcc-tweaker-detail .project-info{display:contents!important}
html.xcc-tweaker-detail .project-main>*,
html.xcc-tweaker-detail .project-info>*{margin-top:0!important;margin-bottom:0!important}
html.xcc-tweaker-detail .project-info>*{order:3}
html.xcc-tweaker-detail .project-title-row{order:1}
html.xcc-tweaker-detail .project-meta{order:2}
html.xcc-tweaker-detail .author-card{order:4}
html.xcc-tweaker-detail .player-container{order:5}
html.xcc-tweaker-detail .project-actions{order:6}
html.xcc-tweaker-detail .project-actions-secondary{order:7}
html.xcc-tweaker-detail .comments-section{order:8}
/* 右栏顺序：作品说明 / 操作说明 / 更新日志 / 许可证 / 源码 / Fork 树 / 翻开下一作 */
html.xcc-tweaker-detail .project-sidebar{display:flex!important;flex-direction:column!important}
html.xcc-tweaker-detail .project-sidebar>*{order:9}
html.xcc-tweaker-detail .project-sidebar>[data-xcc-section="作品说明"]{order:1}
html.xcc-tweaker-detail .project-sidebar>[data-xcc-section="操作说明"]{order:2}
html.xcc-tweaker-detail .project-sidebar>[data-xcc-section="更新日志"]{order:3}
html.xcc-tweaker-detail .project-sidebar>[data-xcc-section="许可证"]{order:4}
html.xcc-tweaker-detail .project-sidebar>[data-xcc-section="源码"]{order:5}
html.xcc-tweaker-detail .project-sidebar>[data-xcc-section="Fork 树"]{order:6}
html.xcc-tweaker-detail .project-sidebar>[data-xcc-section="翻开下一作"]{order:7}
html.xcc-tweaker-detail .project-sidebar>.pure-experience-card{order:8}
html.xcc-tweaker-detail .project-sidebar>.sidebar-section{border-top:1px solid var(--border-light)!important}
html.xcc-tweaker-detail .project-sidebar>[data-xcc-section="作品说明"]{border-top:none!important}
/* 搜索页：搜索框水平居中 */
html.xcc-tweaker-search .search-box{margin-left:auto!important;margin-right:auto!important}
/* 讨论区：回复按回复链深度缩进（替代原版平坦铺开） */
html.xcc-tweaker-detail .replies-list>article.xcc-post.is-reply{margin-left:calc(var(--xcc-depth,1) * 24px);position:relative}
html.xcc-tweaker-detail .replies-list>article.xcc-post.is-reply::before{content:"";position:absolute;left:-13px;top:12px;bottom:12px;width:2px;border-radius:2px;background:var(--border);opacity:.7}
`;
        const s = document.createElement('style');
        s.id = 'xcc-tweaker-base-style';
        s.textContent = css;
        (document.head || document.documentElement).appendChild(s);
    }

    /* ============================================================
     *  右上角搜索：改为放大镜图标按钮，点击跳转 /search
     * ============================================================ */
    function enhanceHeaderSearch() {
        const form = document.querySelector('header form.header-search');
        if (!form) return;
        if (form.dataset.xccSearchBtn === '1') return;
        form.dataset.xccSearchBtn = '1';
        form.classList.add('xcc-tweaker-search-btn');
        form.setAttribute('role', 'link');
        form.setAttribute('tabindex', '0');
        form.setAttribute('aria-label', '搜索');
        form.title = '搜索';
        const go = (e) => {
            if (e) e.preventDefault();
            if (location.pathname !== '/search') location.assign('/search');
        };
        form.addEventListener('click', go);
        form.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
        });
    }

    /* ============================================================
     *  顶栏图标重写：theme-toggle 的 4 个主题图标改为内联 SVG；
     *  notify-bell 改为铃铛图标。启用插件后自动生效。
     * ============================================================ */
    const XCC_CUSTOM_ICONS = {
        auto: '<path d="M20 11a8 8 0 0 0-14.9-3"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.9 3"/><path d="M20 20v-4h-4"/>',
        light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
        dark: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
        tech: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
        bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    };

    function setSvgIcon(svg, inner) {
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.innerHTML = inner;
    }

    function enhanceHeaderIcons() {
        // theme-toggle：按 data-icon-* 重写 4 个图标
        document.querySelectorAll('.theme-toggle .theme-toggle-icon').forEach(svg => {
            const already = svg.dataset.xccCustomIcon === '1' && !svg.querySelector('use');
            if (already) return;
            let inner = null;
            if (svg.hasAttribute('data-icon-auto')) inner = XCC_CUSTOM_ICONS.auto;
            else if (svg.hasAttribute('data-icon-light')) inner = XCC_CUSTOM_ICONS.light;
            else if (svg.hasAttribute('data-icon-dark')) inner = XCC_CUSTOM_ICONS.dark;
            else if (svg.hasAttribute('data-icon-tech')) inner = XCC_CUSTOM_ICONS.tech;
            if (!inner) return;
            setSvgIcon(svg, inner);
            svg.dataset.xccCustomIcon = '1';
        });

        // notify-bell：改为铃铛图标（保留角标）
        const bell = document.querySelector('.notify-bell .icon');
        if (bell && !(bell.dataset.xccCustomIcon === '1' && !bell.querySelector('use'))) {
            setSvgIcon(bell, XCC_CUSTOM_ICONS.bell);
            bell.dataset.xccCustomIcon = '1';
        }
    }

    /* ============================================================
     *  菜单与初始化
     * ============================================================ */
    function setupMenu() {
        if (typeof GM_registerMenuCommand !== 'function') return;
        GM_registerMenuCommand('切换 UI 重写', () => {
            const next = !GM_getValue('ui_m3', true);
            GM_setValue('ui_m3', next);
            applyM3(next);
        });
        GM_registerMenuCommand('切换重新排版', () => {
            const next = !GM_getValue('ui_split', true);
            GM_setValue('ui_split', next);
            applySplit(next);
        });
    }

    /* ============================================================
     *  编辑器页面（/editor、/editor/*）完全停用插件
     * ============================================================ */
    let editorGuard = false;

    function isEditorPath() {
        const p = location.pathname;
        return p === '/editor' || p.startsWith('/editor/');
    }

    function disableOnEditor() {
        document.documentElement.classList.remove('m3-ui', 'xcc-tweaker-detail', 'xcc-tweaker-search');
        if (splitState.timer) { clearTimeout(splitState.timer); splitState.timer = null; }
        try { splitTeardown(); } catch (e) {}
        closePanel();
        const fab = document.getElementById('xcc-tweaker-fab');
        if (fab) fab.style.display = 'none';
        const m3 = document.getElementById(STYLE_ID);
        if (m3) m3.disabled = true;
        const base = document.getElementById('xcc-tweaker-base-style');
        if (base) base.disabled = true;
    }

    function enableAfterEditor() {
        const m3 = document.getElementById(STYLE_ID);
        if (m3) m3.disabled = false;
        const base = document.getElementById('xcc-tweaker-base-style');
        if (base) base.disabled = false;
        const fab = document.getElementById('xcc-tweaker-fab');
        if (fab) fab.style.display = '';
        applyM3(GM_getValue('ui_m3', true));
        applySplit(GM_getValue('ui_split', true));
        enhanceHeaderSearch();
        enhanceHeaderIcons();
    }

    function init() {
        if (isEditorPath()) return;
        injectBaseStyle();

        // 恢复 UI 重写开关（默认开启）
        const m3On = GM_getValue('ui_m3', true);
        applyM3(m3On);
        // 恢复重新排版开关（默认开启）
        if (GM_getValue('ui_split', true)) applySplit(true);

        createFab();
        setupMenu();
        enhanceHeaderSearch();
        enhanceHeaderIcons();

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closePanel();
        });

        // 窗口缩放时把悬浮窗收回到可视范围内，并重新判断避让
        window.addEventListener('resize', () => {
            const fab = document.getElementById('xcc-tweaker-fab');
            if (fab && fab.style.left) {
                const l = parseFloat(fab.style.left);
                const t = parseFloat(fab.style.top);
                if (Number.isFinite(l) && Number.isFinite(t)) setFabPos(fab, l, t);
            }
            scheduleFabOverlap();
        });
        // 滚动时重新判断悬浮窗是否与作品播放器重叠
        window.addEventListener('scroll', scheduleFabOverlap, { passive: true });
        scheduleFabOverlap();

        // 浏览器前进/后退时也检查是否进入编辑器
        window.addEventListener('popstate', () => {
            if (isEditorPath()) {
                if (!editorGuard) { editorGuard = true; disableOnEditor(); }
            } else if (editorGuard) {
                editorGuard = false;
                enableAfterEditor();
            }
        });

        // SPA 路由切换后：悬浮窗若被移除则重建；样式节点若被移除则重新注入；卡片变化时同步分栏
        const observer = new MutationObserver(() => {
            if (isEditorPath()) {
                if (!editorGuard) { editorGuard = true; disableOnEditor(); }
                return;
            }
            if (editorGuard) { editorGuard = false; enableAfterEditor(); }
            if (!document.getElementById('xcc-tweaker-fab')) createFab();
            if (GM_getValue('ui_m3', true) && !document.getElementById(STYLE_ID)) injectStyle();
            enhanceHeaderSearch();
            enhanceHeaderIcons();
            if (splitState.enabled) scheduleSplit();
        });
        observer.observe(document.documentElement, { childList: true, subtree: true });
    }

    init();
})();
