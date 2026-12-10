<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>YanaMiku — Katalog Expert Advisor & Algorithmic Trading</title>
  <meta name="description" content="Katalog resmi Expert Advisor (EA) trading otomatis dari YanaMiku untuk MetaTrader 4 & 5. Eksekusi presisi rendah latensi dengan arsitektur algoritma modern." />
  <meta name="keywords" content="YanaMiku, Expert Advisor, EA Trading, Robot Trading, MetaTrader 4, MetaTrader 5, Algorithmic Trading, Shopee EA" />
  <meta name="theme-color" content="#FFFFFF" />

  <!-- Google Fonts: Plus Jakarta Sans, Space Grotesk & JetBrains Mono -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet" />

  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['"Plus Jakarta Sans"', 'sans-serif'],
            display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace'],
          },
          colors: {
            pureWhite: '#FFFFFF',
            iceWhite: '#F5F8FF',
            tintBlue: '#EDF2FF',
            cobaltBlue: '#1736F5',
            deepRoyal: '#0B1D6E',
            slateBlue: '#3B5599',
            skyBorder: '#DBEAFE',
            vibrantGold: '#FFC709',
            hoverGold: '#E5B000',
            softGold: '#FFFBEB',
          },
        },
      },
    };
  </script>

  <!-- Lenis Smooth Scroll -->
  <link rel="stylesheet" href="https://unpkg.com/lenis@1.1.18/dist/lenis.css" />
  <script src="https://unpkg.com/lenis@1.1.18/dist/lenis.min.js"></script>

  <style>
    /* Global Tap Highlight Removal & Overflow Protection */
    *,
    *::before,
    *::after {
      -webkit-tap-highlight-color: transparent;
      -webkit-touch-callout: none;
      box-sizing: border-box;
    }

    html,
    body {
      background-color: #FFFFFF;
      color: #0B1D6E;
      overflow-x: hidden;
      width: 100%;
      -webkit-tap-highlight-color: transparent;
      -webkit-touch-callout: none;
    }

    a,
    button,
    input,
    select,
    canvas,
    .product-card,
    .category-pill,
    .sort-option-btn {
      -webkit-tap-highlight-color: transparent;
      -webkit-touch-callout: none;
    }

    /* Subtle Geometric Blue Grid on Pure White */
    .bg-cyber-grid {
      background-image:
        linear-gradient(to right, rgba(23, 54, 245, 0.04) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(23, 54, 245, 0.04) 1px, transparent 1px);
      background-size: 48px 48px;
    }

    /* Header Docked vs Floating Popup-on-Scroll */
    .site-header {
      position: relative;
      z-index: 50;
      width: 100%;
      background: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-bottom: 1.5px solid #DBEAFE;
      transition: box-shadow 0.28s ease, background-color 0.28s ease;
    }

    @keyframes headerPopupSlide {
      0% {
        opacity: 0;
        transform: translateY(-20px) scale(0.98);
      }
      100% {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    .site-header.is-popup {
      position: fixed;
      top: 12px;
      left: 16px;
      right: 16px;
      width: auto;
      max-width: 1280px;
      margin: 0 auto;
      border-radius: 18px;
      background: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1.5px solid #DBEAFE;
      box-shadow: 0 14px 36px -8px rgba(23, 54, 245, 0.14);
      animation: headerPopupSlide 0.3s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    /* Futuristic Light Glassmorphic Panels & Cards */
    .glass-panel {
      background: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1.5px solid #DBEAFE;
      box-shadow: 0 14px 34px -12px rgba(23, 54, 245, 0.08);
    }

    .glass-dropdown {
      background: #FFFFFF;
      border: 1.5px solid #DBEAFE;
      box-shadow: 0 20px 44px -10px rgba(23, 54, 245, 0.16), 0 6px 18px -4px rgba(255, 199, 9, 0.18);
    }

    .glass-card {
      background: linear-gradient(180deg, #FFFFFF 0%, #F5F8FF 100%);
      border: 1.5px solid #DBEAFE;
      box-shadow: 0 10px 26px -10px rgba(23, 54, 245, 0.08);
      transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1),
                  border-color 0.26s ease,
                  box-shadow 0.26s ease;
    }

    .glass-card:hover {
      transform: translateY(-4px);
      border-color: #1736F5;
      box-shadow: 0 20px 38px -12px rgba(23, 54, 245, 0.16), 0 8px 20px -6px rgba(255, 199, 9, 0.24);
    }

    /* Liquid Cursor Gradient Layer (Blue & Golden Yellow on Pure White) */
    #liquid-bg {
      position: fixed;
      inset: 0;
      z-index: 0;
      pointer-events: none;
      overflow: hidden;
      background: linear-gradient(180deg, #FFFFFF 0%, #F5F8FF 52%, #FFFFFF 100%);
    }

    .liquid-orb {
      position: absolute;
      border-radius: 9999px;
      filter: blur(92px);
      will-change: transform;
    }

    #orb-primary {
      width: 500px;
      height: 500px;
      background: radial-gradient(circle, rgba(23, 54, 245, 0.08) 0%, rgba(96, 165, 250, 0.04) 55%, transparent 75%);
      top: -250px;
      left: -250px;
    }

    #orb-secondary {
      width: 540px;
      height: 540px;
      background: radial-gradient(circle, rgba(255, 199, 9, 0.14) 0%, rgba(229, 176, 0, 0.06) 55%, transparent 75%);
      top: -270px;
      left: -270px;
    }

    #orb-ambient {
      width: 520px;
      height: 520px;
      right: -120px;
      bottom: -140px;
      background: radial-gradient(circle, rgba(23, 54, 245, 0.06) 0%, rgba(255, 199, 9, 0.08) 55%, transparent 75%);
    }

    /* Hide Horizontal Scrollbar on Category Pills */
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }

    /* Smooth Typewriter Effect Styles */
    @keyframes typewriterCharIn {
      0% {
        opacity: 0;
        transform: translateY(4px) scale(0.96);
      }
      100% {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    @keyframes typewriterCaretBlink {
      0%, 100% {
        opacity: 1;
        transform: scaleY(1);
      }
      50% {
        opacity: 0.25;
        transform: scaleY(0.88);
      }
    }

    .tw-char {
      display: inline;
      animation: typewriterCharIn 0.24s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    .tw-gradient-text {
      background: linear-gradient(135deg, #1736F5 0%, #0E28B8 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      color: #1736F5;
    }

    .tw-caret {
      display: inline-block;
      width: 3px;
      height: 0.92em;
      margin-left: 3px;
      vertical-align: -0.08em;
      border-radius: 9999px;
      background-color: #1736F5;
      box-shadow: 0 0 10px rgba(23, 54, 245, 0.42);
      transition: opacity 0.2s ease;
    }

    .tw-caret.is-idle {
      animation: typewriterCaretBlink 1.35s ease-in-out infinite;
    }

    /* Reduce Motion Accessibility */
    @media (prefers-reduced-motion: reduce) {
      .liquid-orb,
      .site-header.is-popup,
      .glass-card,
      .tw-char,
      .tw-caret {
        transition: none !important;
        animation: none !important;
      }
      #orb-primary {
        transform: translate3d(25vw, 22vh, 0) !important;
      }
      #orb-secondary {
        transform: translate3d(68vw, 45vh, 0) !important;
      }
    }

    /* Light White & Blue Custom Scrollbar */
    ::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }
    ::-webkit-scrollbar-track {
      background: #F5F8FF;
    }
    ::-webkit-scrollbar-thumb {
      background: #DBEAFE;
      border-radius: 9999px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #1736F5;
    }
  </style>
</head>
<body class="font-sans antialiased selection:bg-[#FFC709]/40 selection:text-[#0B1D6E] relative min-h-screen flex flex-col bg-[#FFFFFF] text-[#0B1D6E]">

  <!-- 1. LIQUID CURSOR GRADIENT BACKGROUND -->
  <div id="liquid-bg" aria-hidden="true">
    <div id="orb-secondary" class="liquid-orb"></div>
    <div id="orb-primary" class="liquid-orb"></div>
    <div id="orb-ambient" class="liquid-orb"></div>
    <div class="absolute inset-0 bg-cyber-grid"></div>
  </div>

  <!-- Spacer to Prevent Layout Jump When Header Floats on Scroll -->
  <div id="header-spacer" class="w-full h-0" aria-hidden="true"></div>

  <!-- 2. HEADER / NAVBAR (CLEAN NAVIGATION + POPUP-ON-SCROLL) -->
  <header id="site-header" class="site-header">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 sm:h-[70px] gap-3">
        <!-- Brand Logo -->
        <a href="#home" class="flex items-center gap-2.5 group min-h-[44px] shrink-0 focus:outline-none" aria-label="Beranda YanaMiku">
          <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1736F5] to-[#0B1D6E] border border-[#1736F5] flex items-center justify-center shadow-[0_6px_16px_rgba(23,54,245,0.22)] group-hover:shadow-[0_6px_20px_rgba(255,199,9,0.4)] transition-all">
            <svg class="w-5 h-5" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M5 6L14 15L23 6" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M14 15V23" stroke="#FFC709" stroke-width="2.6" stroke-linecap="round"/>
              <path d="M8 21L11.5 17.5M20 21L16.5 17.5" stroke="#FFC709" stroke-width="2.2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="flex flex-col">
            <span class="font-display font-extrabold text-lg sm:text-xl tracking-tight text-[#0B1D6E] group-hover:text-[#1736F5] transition-colors">
              Yana<span class="text-[#1736F5]">Miku</span>
            </span>
            <span class="text-[10px] font-mono font-semibold uppercase tracking-widest text-[#3B5599] -mt-0.5 hidden sm:block">
              JAGONYA AUTOMATION
            </span>
          </div>
        </a>

        <!-- Desktop Navigation Links -->
        <nav class="hidden md:flex items-center gap-8" aria-label="Navigasi Utama">
          <a href="#home" class="text-sm font-semibold text-[#0B1D6E] hover:text-[#1736F5] transition-colors py-2">Home</a>
          <a href="#katalog" class="text-sm font-semibold text-[#0B1D6E] hover:text-[#1736F5] transition-colors py-2">Katalog EA</a>
          <a href="#tentang-kami" class="text-sm font-semibold text-[#0B1D6E] hover:text-[#1736F5] transition-colors py-2">Tentang Kami</a>
        </nav>

        <!-- Right Header Controls: Search Trigger & Mobile Menu Button -->
        <div class="flex items-center gap-2">
          <button
            id="nav-search-btn"
            type="button"
            aria-label="Cari produk Expert Advisor"
            class="min-w-[42px] min-h-[42px] px-3.5 rounded-xl bg-[#F5F8FF] hover:bg-[#EDF2FF] border border-[#DBEAFE] hover:border-[#1736F5] text-[#0B1D6E] flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <svg class="w-4 h-4 text-[#1736F5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </svg>
            <span class="hidden sm:inline text-xs font-bold text-[#0B1D6E]">Cari EA</span>
          </button>

          <button
            id="mobile-menu-btn"
            type="button"
            aria-expanded="false"
            aria-controls="mobile-menu"
            aria-label="Buka menu navigasi"
            class="md:hidden min-w-[42px] min-h-[42px] rounded-xl bg-[#F5F8FF] hover:bg-[#EDF2FF] border border-[#DBEAFE] text-[#0B1D6E] flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg id="menu-icon-open" class="w-5 h-5 text-[#1736F5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="4" x2="20" y1="6" y2="6"></line>
              <line x1="4" x2="20" y1="12" y2="12"></line>
              <line x1="4" x2="20" y1="18" y2="18"></line>
            </svg>
            <svg id="menu-icon-close" class="w-5 h-5 text-[#1736F5] hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M18 6 6 18"></path>
              <path d="m6 6 12 12"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Slide-Down Navigation Menu -->
    <div id="mobile-menu" class="hidden md:hidden border-t border-[#DBEAFE] bg-[#FFFFFF] rounded-b-[18px]">
      <div class="px-4 pt-2.5 pb-4 space-y-1.5">
        <a href="#home" class="mobile-nav-link flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#0B1D6E] hover:bg-[#F5F8FF] hover:text-[#1736F5] transition-colors min-h-[44px]">
          <span>Home</span>
          <svg class="w-4 h-4 text-[#1736F5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6"></path>
          </svg>
        </a>
        <a href="#katalog" class="mobile-nav-link flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#0B1D6E] hover:bg-[#F5F8FF] hover:text-[#1736F5] transition-colors min-h-[44px]">
          <span>Katalog EA</span>
          <svg class="w-4 h-4 text-[#1736F5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6"></path>
          </svg>
        </a>
        <a href="#tentang-kami" class="mobile-nav-link flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#0B1D6E] hover:bg-[#F5F8FF] hover:text-[#1736F5] transition-colors min-h-[44px]">
          <span>Tentang Kami</span>
          <svg class="w-4 h-4 text-[#1736F5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6"></path>
          </svg>
        </a>
      </div>
    </div>
  </header>

  <main class="relative z-10 flex-grow">
    <!-- 3. HERO SECTION & CTA ROW (SHOPEE & TELEGRAM BESIDE JELAJAHI KATALOG) -->
    <section id="home" class="pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          <!-- Left Column: Badge, Headline, Description, Side-by-Side Action Buttons -->
          <div class="lg:col-span-6 space-y-6">
            <div class="hero-stagger inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDF2FF] border border-[#DBEAFE] text-[#0B1D6E] text-xs font-mono font-bold tracking-wider">
              <span class="w-2.5 h-2.5 rounded-full bg-[#FFC709] ring-2 ring-[#1736F5]/25 animate-pulse"></span>
              <span>ALGORITHMIC TRADING SUITE • MT4 / MT5</span>
            </div>

            <h1
              aria-label="Upgrade Your Trading Experience"
              class="hero-stagger relative font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.12] tracking-tight text-[#0B1D6E]"
            >
              <!-- Zero-Layout-Shift Invisible Ghost Text Spacer -->
              <span aria-hidden="true" class="invisible select-none pointer-events-none block">
                Upgrade Your
                <span class="block">Trading Experience</span>
              </span>

              <!-- Live Animated Typewriter Layer -->
              <span aria-hidden="true" class="absolute inset-0 block">
                <span id="tw-line-1"></span><span id="tw-caret-1" class="tw-caret"></span>
                <span class="block">
                  <span id="tw-line-2" class="tw-gradient-text"></span><span id="tw-caret-2" class="tw-caret hidden"></span>
                </span>
              </span>
            </h1>

            <p class="hero-stagger text-[#3B5599] text-base sm:text-lg leading-relaxed max-w-2xl">
              Koleksi Expert Advisor (EA) presisi tinggi dari <strong class="text-[#0B1D6E] font-bold">YanaMiku</strong> untuk MetaTrader 4 & MetaTrader 5. Dirancang untuk otomatisasi eksekusi tanpa emosi, perlindungan risiko terukur, dan efisiensi maksimal di berbagai kondisi pasar.
            </p>

            <!-- Action Button Group: Jelajahi Katalog + Toko Shopee + Telegram Side-by-Side -->
            <div class="hero-stagger pt-2 flex flex-wrap items-center gap-3">
              <!-- 1. Primary CTA Button -->
              <a
                href="#katalog"
                class="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 sm:px-6 py-3 rounded-xl font-bold text-sm sm:text-[15px] text-[#FFFFFF] bg-[#1736F5] hover:bg-[#0B1D6E] border border-[#1736F5] shadow-[0_10px_24px_rgba(23,54,245,0.24)] transition-all active:scale-[0.98]"
              >
                <span>Jelajahi Katalog</span>
                <svg class="w-4 h-4 text-[#FFC709]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M7 7l10 10"></path>
                  <path d="M17 7v10H7"></path>
                </svg>
              </a>

              <!-- 2. Secondary Button Beside Primary: Toko Shopee -->
              <a
                id="hero-shopee-link"
                href="https://shopee.co.id/yanamiku"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl font-extrabold text-sm sm:text-[15px] text-[#0B1D6E] bg-[#FFC709] hover:bg-[#E5B000] border border-[#E5B000] shadow-[0_10px_24px_rgba(255,199,9,0.28)] transition-all active:scale-[0.98]"
              >
                <svg class="w-4 h-4 text-[#0B1D6E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
                  <path d="M3 6h18"></path>
                  <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
                <span>Toko Shopee</span>
              </a>

              <!-- 3. Tertiary Button Beside Primary: Telegram -->
              <a
                id="hero-telegram-link"
                href="https://t.me/YanaMiku"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl font-bold text-sm sm:text-[15px] text-[#1736F5] bg-[#FFFFFF] hover:bg-[#EDF2FF] border-[1.5px] border-[#1736F5] shadow-[0_8px_20px_rgba(23,54,245,0.08)] transition-all active:scale-[0.98]"
              >
                <svg class="w-4 h-4 text-[#1736F5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="m22 2-7 20-4-9-9-4Z"></path>
                  <path d="M22 2 11 13"></path>
                </svg>
                <span>Telegram</span>
              </a>
            </div>
          </div>

          <!-- Right Column: INTERACTIVE NEURAL NETWORK CORE CANVAS CARD -->
          <div class="lg:col-span-6 hero-hud">
            <div class="glass-panel rounded-2xl p-4 sm:p-6 relative overflow-hidden bg-[#FFFFFF] shadow-[0_22px_50px_rgba(23,54,245,0.1)]">
              <!-- Soft Blue & Yellow Ambient Highlights -->
              <div class="absolute -top-24 -right-20 w-52 h-52 bg-[#1736F5]/10 rounded-full blur-3xl pointer-events-none"></div>
              <div class="absolute -bottom-24 -left-20 w-52 h-52 bg-[#FFC709]/20 rounded-full blur-3xl pointer-events-none"></div>

              <!-- Card Header -->
              <div class="flex items-center justify-between pb-3.5 border-b border-[#DBEAFE]">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-xl bg-[#1736F5] flex items-center justify-center text-[#FFC709] shadow-[0_6px_16px_rgba(23,54,245,0.22)]">
                    <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <circle cx="12" cy="5" r="2.5"></circle>
                      <circle cx="5" cy="19" r="2.5"></circle>
                      <circle cx="19" cy="19" r="2.5"></circle>
                      <path d="M10.8 7.2 6.2 16.8"></path>
                      <path d="M13.2 7.2 17.8 16.8"></path>
                      <path d="M7.5 19h9"></path>
                    </svg>
                  </div>
                  <div>
                    <h2 class="text-xs sm:text-sm font-mono font-bold tracking-wider text-[#0B1D6E] uppercase">
                      NEURAL NETWORK CORE
                    </h2>
                  </div>
                </div>

                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FFC709] border border-[#E5B000] text-[#0B1D6E] text-[11px] font-mono font-extrabold">
                  <span class="w-1.5 h-1.5 rounded-full bg-[#1736F5] animate-pulse"></span>
                  60 FIBERS • ACTIVE
                </span>
              </div>

              <!-- Interactive 3-to-60 Hair-Thin Optical Fiber Canvas Box -->
              <div class="my-4 rounded-xl bg-gradient-to-br from-[#FFFFFF] via-[#F5F8FF] to-[#EEF4FF] border border-[#DBEAFE] relative overflow-hidden shadow-inner">
                <!-- HTML5 HiDPI Canvas -->
                <div id="nn-canvas-container" class="w-full h-[250px] sm:h-[285px] relative">
                  <canvas
                    id="neural-network-canvas"
                    class="w-full h-full block cursor-crosshair"
                    aria-label="Visualisasi animasi 3 sumber jaringan saraf yang menyebar menjadi 60 helai serat bercahaya menuju matriks biner"
                  ></canvas>
                </div>

                <!-- Interactive Footer Signal Bar -->
                <div class="px-3.5 py-2 border-t border-[#DBEAFE] bg-[#FFFFFF]/95 backdrop-blur-sm flex items-center justify-between text-[10px] font-mono">
                  <span class="text-[#3B5599] font-bold tracking-wider uppercase flex items-center gap-1.5">
                    <span class="w-2 h-2 rounded-full bg-[#1736F5]"></span>
                    <span>3 HUBS → 60 OPTICAL FILAMENTS</span>
                  </span>
                  <span id="nn-dominant-signal" class="text-[#0B1D6E] bg-[#FFC709] px-2 py-0.5 rounded font-extrabold">
                    SIGNAL: BUY (98.4%)
                  </span>
                </div>
              </div>

              <!-- Live Telemetry Metrics Bar -->
              <div class="grid grid-cols-3 gap-2.5 text-center">
                <div class="rounded-xl bg-[#F5F8FF] border border-[#DBEAFE] p-2.5">
                  <p class="text-[10px] font-mono text-[#3B5599] font-semibold uppercase">Synaptic Fibers</p>
                  <p id="nn-metric-fibers" class="text-xs sm:text-sm font-mono font-extrabold text-[#1736F5] mt-0.5">
                    60
                  </p>
                </div>
                <div class="rounded-xl bg-[#FFFBEB] border border-[#FFC709] p-2.5">
                  <p class="text-[10px] font-mono text-[#0B1D6E] font-semibold uppercase">Pattern Confidence</p>
                  <p id="nn-metric-confidence" class="text-xs sm:text-sm font-mono font-extrabold text-[#0B1D6E] mt-0.5">
                    98.4%
                  </p>
                </div>
                <div class="rounded-xl bg-[#F5F8FF] border border-[#DBEAFE] p-2.5">
                  <p class="text-[10px] font-mono text-[#3B5599] font-semibold uppercase">Active Pulses</p>
                  <p id="nn-metric-pulses" class="text-xs sm:text-sm font-mono font-extrabold text-[#0284C7] mt-0.5">
                    32
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- 4. PRODUCT CATALOG SECTION (SHOPEE-STYLE E-COMMERCE GRID) -->
    <section id="katalog" class="py-12 sm:py-16 border-t border-[#DBEAFE] bg-[#F5F8FF]/75">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Section Title & Live Counter -->
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <div class="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#1736F5] uppercase tracking-wider mb-1.5">
              <span class="w-2 h-2 rounded-full bg-[#FFC709]"></span>
              <span>Official Product Catalog</span>
            </div>
            <h2 class="font-display font-bold text-2xl sm:text-3xl text-[#0B1D6E] tracking-tight">
              Katalog Expert Advisor
            </h2>
          </div>
          <p id="product-count" class="text-xs sm:text-sm font-mono font-semibold text-[#0B1D6E] bg-[#FFFFFF] border border-[#DBEAFE] px-3.5 py-2 rounded-xl self-start sm:self-auto">
            Menampilkan 9 dari 9 Expert Advisor
          </p>
        </div>

        <!-- Catalog Toolbar: Search, Custom Animated Sort Dropdown, Category Filter Pills -->
        <div class="glass-panel rounded-2xl p-4 sm:p-5 mb-7 space-y-4 relative z-30">
          <div class="grid grid-cols-1 md:grid-cols-12 gap-3.5">
            <!-- Real-Time Search Input -->
            <div class="md:col-span-7 lg:col-span-8 relative">
              <label for="search-input" class="sr-only">Cari nama Expert Advisor</label>
              <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <svg class="w-4 h-4 text-[#1736F5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.3-4.3"></path>
                </svg>
              </div>
              <input
                id="search-input"
                type="text"
                placeholder="Cari nama Expert Advisor (contoh: Gemini, Hydra, News)..."
                autocomplete="off"
                class="w-full min-h-[46px] pl-10 pr-10 py-2.5 rounded-xl bg-[#F5F8FF] focus:bg-[#FFFFFF] border border-[#DBEAFE] focus:border-[#1736F5] focus:ring-2 focus:ring-[#1736F5]/20 text-sm text-[#0B1D6E] placeholder-[#3B5599]/75 outline-none transition-all"
              />
              <button
                id="clear-search-btn"
                type="button"
                aria-label="Hapus kata kunci pencarian"
                class="hidden absolute inset-y-0 right-0 pr-3 flex items-center text-[#3B5599] hover:text-[#1736F5] cursor-pointer min-w-[40px] justify-center"
              >
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="m15 9-6 6"></path>
                  <path d="m9 9 6 6"></path>
                </svg>
              </button>
            </div>

            <!-- Custom Animated Sort Dropdown -->
            <div class="md:col-span-5 lg:col-span-4 relative" id="sort-dropdown-wrapper">
              <button
                id="sort-dropdown-trigger"
                type="button"
                aria-haspopup="listbox"
                aria-expanded="false"
                aria-controls="sort-dropdown-menu"
                class="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#F5F8FF] hover:bg-[#FFFFFF] border border-[#DBEAFE] hover:border-[#1736F5] focus:border-[#1736F5] focus:ring-2 focus:ring-[#1736F5]/20 text-sm text-[#0B1D6E] flex items-center justify-between gap-2 transition-all cursor-pointer"
              >
                <span class="flex items-center gap-2 min-w-0">
                  <svg class="w-4 h-4 text-[#1736F5] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M3 6h18"></path>
                    <path d="M7 12h10"></path>
                    <path d="M10 18h4"></path>
                  </svg>
                  <span class="text-[#3B5599] text-xs sm:text-sm shrink-0">Urutkan:</span>
                  <span id="sort-selected-label" class="font-bold text-[#0B1D6E] truncate">
                    Urutan Unggulan
                  </span>
                </span>
                <svg
                  id="sort-dropdown-chevron"
                  class="w-4 h-4 text-[#1736F5] shrink-0 transition-transform duration-200"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6"></path>
                </svg>
              </button>

              <!-- Dropdown Menu Options -->
              <div
                id="sort-dropdown-menu"
                role="listbox"
                aria-label="Pilihan Urutan Produk"
                class="hidden absolute right-0 left-0 mt-2 rounded-xl glass-dropdown py-1.5 z-50 overflow-hidden"
              >
                <button
                  type="button"
                  role="option"
                  aria-selected="true"
                  data-sort-value="default"
                  data-sort-label="Urutan Unggulan"
                  class="sort-option-btn w-full min-h-[44px] px-4 py-2.5 text-left text-sm font-semibold flex items-center justify-between gap-2 bg-[#EDF2FF] text-[#0B1D6E] hover:bg-[#1736F5] hover:text-[#FFFFFF] transition-colors cursor-pointer group"
                >
                  <span>Urutan Unggulan</span>
                  <span class="sort-check-icon w-5 h-5 rounded-full bg-[#FFC709] text-[#0B1D6E] flex items-center justify-center">
                    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M20 6 9 17l-5-5"></path>
                    </svg>
                  </span>
                </button>

                <button
                  type="button"
                  role="option"
                  aria-selected="false"
                  data-sort-value="price-asc"
                  data-sort-label="Harga: Termurah"
                  class="sort-option-btn w-full min-h-[44px] px-4 py-2.5 text-left text-sm font-semibold flex items-center justify-between gap-2 text-[#0B1D6E] hover:bg-[#1736F5] hover:text-[#FFFFFF] transition-colors cursor-pointer group"
                >
                  <span>Harga: Termurah</span>
                  <span class="sort-check-icon w-5 h-5 rounded-full bg-[#FFC709] text-[#0B1D6E] items-center justify-center hidden">
                    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M20 6 9 17l-5-5"></path>
                    </svg>
                  </span>
                </button>

                <button
                  type="button"
                  role="option"
                  aria-selected="false"
                  data-sort-value="price-desc"
                  data-sort-label="Harga: Termahal"
                  class="sort-option-btn w-full min-h-[44px] px-4 py-2.5 text-left text-sm font-semibold flex items-center justify-between gap-2 text-[#0B1D6E] hover:bg-[#1736F5] hover:text-[#FFFFFF] transition-colors cursor-pointer group"
                >
                  <span>Harga: Termahal</span>
                  <span class="sort-check-icon w-5 h-5 rounded-full bg-[#FFC709] text-[#0B1D6E] items-center justify-center hidden">
                    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M20 6 9 17l-5-5"></path>
                    </svg>
                  </span>
                </button>

                <button
                  type="button"
                  role="option"
                  aria-selected="false"
                  data-sort-value="name-asc"
                  data-sort-label="Nama: A - Z"
                  class="sort-option-btn w-full min-h-[44px] px-4 py-2.5 text-left text-sm font-semibold flex items-center justify-between gap-2 text-[#0B1D6E] hover:bg-[#1736F5] hover:text-[#FFFFFF] transition-colors cursor-pointer group"
                >
                  <span>Nama: A - Z</span>
                  <span class="sort-check-icon w-5 h-5 rounded-full bg-[#FFC709] text-[#0B1D6E] items-center justify-center hidden">
                    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M20 6 9 17l-5-5"></path>
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          </div>

          <!-- Category Filter Pills -->
          <div id="category-filters" class="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar" role="tablist" aria-label="Filter kategori produk">
            <!-- Dynamically rendered via JS -->
          </div>
        </div>

        <!-- Shopee-Style Responsive Product Grid (2 cols mobile, 3 cols tablet, 4 cols desktop) -->
        <div
          id="product-grid"
          class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 relative z-10"
        >
          <!-- Dynamically rendered via JS -->
        </div>

        <!-- Empty Search / Filter State -->
        <div id="empty-state" class="hidden glass-panel rounded-2xl p-10 sm:p-14 text-center max-w-lg mx-auto my-6">
          <div class="w-14 h-14 rounded-2xl bg-[#EDF2FF] border border-[#DBEAFE] flex items-center justify-center mx-auto mb-4 text-[#1736F5]">
            <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </svg>
          </div>
          <h3 class="font-display font-bold text-lg sm:text-xl text-[#0B1D6E] mb-2">
            Produk Tidak Ditemukan
          </h3>
          <p class="text-sm text-[#3B5599] mb-6">
            Tidak ada Expert Advisor yang sesuai dengan kata kunci atau kategori yang dipilih.
          </p>
          <button
            id="reset-filters-btn"
            type="button"
            class="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-xl text-sm font-extrabold text-[#0B1D6E] bg-[#FFC709] hover:bg-[#E5B000] border border-[#E5B000] transition-all active:scale-[0.98] cursor-pointer"
          >
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
              <path d="M3 3v5h5"></path>
            </svg>
            <span>Reset Filter</span>
          </button>
        </div>

      </div>
    </section>

    <!-- 5. MENGAPA MEMILIH KAMI / TENTANG KAMI (3 PILLARS — ZERO DUPLICATE SHOPEE/TELEGRAM BUTTONS) -->
    <section id="tentang-kami" class="py-14 sm:py-20 border-t border-[#DBEAFE] bg-[#FFFFFF] reveal-section">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl mb-10">
          <div class="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#1736F5] uppercase tracking-wider mb-1.5">
            <span class="w-2 h-2 rounded-full bg-[#FFC709]"></span>
            <span>Tentang YanaMiku</span>
          </div>
          <h2 class="font-display font-bold text-2xl sm:text-3xl text-[#0B1D6E] tracking-tight">
            Mengapa Memilih Kami
          </h2>
          <p class="text-sm sm:text-base text-[#3B5599] mt-2.5 leading-relaxed">
            Setiap Expert Advisor dikembangkan dengan standar rekayasa perangkat lunak finansial untuk menjaga kecepatan eksekusi, disiplin manajemen modal, dan kestabilan jangka panjang.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <!-- Pillar 1 -->
          <div class="glass-panel rounded-2xl p-6 sm:p-7 hover:border-[#1736F5] transition-colors">
            <div class="w-12 h-12 rounded-xl bg-[#1736F5] flex items-center justify-center text-[#FFC709] mb-5 shadow-[0_8px_20px_rgba(23,54,245,0.22)]">
              <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
              </svg>
            </div>
            <h3 class="font-display font-bold text-lg text-[#0B1D6E] mb-2.5">
              Eksekusi Presisi Rendah Latensi
            </h3>
            <p class="text-sm text-[#3B5599] leading-relaxed">
              Algoritma teroptimasi yang merespons pergerakan tick harga secara real-time di platform MetaTrader 4 maupun MetaTrader 5 tanpa jeda emosional.
            </p>
          </div>

          <!-- Pillar 2 -->
          <div class="glass-panel rounded-2xl p-6 sm:p-7 hover:border-[#1736F5] transition-colors">
            <div class="w-12 h-12 rounded-xl bg-[#FFC709] border border-[#E5B000] flex items-center justify-center text-[#0B1D6E] mb-5 shadow-[0_8px_20px_rgba(255,199,9,0.28)]">
              <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                <path d="m9 12 2 2 4-4"></path>
              </svg>
            </div>
            <h3 class="font-display font-bold text-lg text-[#0B1D6E] mb-2.5">
              Manajemen Risiko Adaptif
            </h3>
            <p class="text-sm text-[#3B5599] leading-relaxed">
              Dilengkapi filter spread otomatis, pembatasan drawdown ekuitas, serta kalkulasi lot dinamis yang menyesuaikan ketahanan akun trading Anda.
            </p>
          </div>

          <!-- Pillar 3 -->
          <div class="glass-panel rounded-2xl p-6 sm:p-7 hover:border-[#1736F5] transition-colors">
            <div class="w-12 h-12 rounded-xl bg-[#1736F5] flex items-center justify-center text-[#FFC709] mb-5 shadow-[0_8px_20px_rgba(23,54,245,0.22)]">
              <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect width="18" height="18" x="3" y="3" rx="3"></rect>
                <path d="M9 12h6"></path>
                <path d="M12 9v6"></path>
              </svg>
            </div>
            <h3 class="font-display font-bold text-lg text-[#0B1D6E] mb-2.5">
              Lisensi & Dukungan Terstruktur
            </h3>
            <p class="text-sm text-[#3B5599] leading-relaxed">
              Panduan instalasi lengkap, file preset siap pakai, serta pembaruan parameter berkala untuk kompatibilitas VPS 24 jam dan berbagai jenis akun broker.
            </p>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- 6. CLEAN FOOTER (CRISP WHITE & SOFT BLUE — ZERO DUPLICATE SHOPEE/TELEGRAM BUTTONS) -->
  <footer class="relative z-10 bg-[#F5F8FF] border-t border-[#DBEAFE] reveal-section">
    <div class="h-1 w-full bg-gradient-to-r from-[#1736F5] via-[#FFC709] to-[#1736F5]"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-[#DBEAFE]">
        <!-- Brand & Store Summary -->
        <div class="space-y-2.5 max-w-md">
          <a href="#home" class="inline-flex items-center gap-2.5 min-h-[40px]">
            <div class="w-8 h-8 rounded-lg bg-[#1736F5] flex items-center justify-center">
              <svg class="w-4 h-4" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M5 6L14 15L23 6" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M14 15V23" stroke="#FFC709" stroke-width="2.6" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="flex flex-col">
              <span class="font-display font-extrabold text-lg text-[#0B1D6E] leading-tight">
                Yana<span class="text-[#1736F5]">Miku</span>
              </span>
              <span class="text-[10px] font-mono font-semibold uppercase tracking-widest text-[#3B5599]">
                JAGONYA AUTOMATION
              </span>
            </div>
          </a>
          <p class="text-sm text-[#3B5599] leading-relaxed">
            Katalog resmi Expert Advisor (EA) dan utilitas trading algoritmik modern untuk platform MetaTrader 4 & 5. Dirancang untuk presisi, keandalan, dan kemudahan operasional.
          </p>
        </div>

        <!-- Quick Navigation Links -->
        <nav class="flex flex-wrap items-center gap-6 text-sm font-semibold" aria-label="Navigasi Footer">
          <a href="#home" class="text-[#3B5599] hover:text-[#1736F5] transition-colors py-1">Home</a>
          <a href="#katalog" class="text-[#3B5599] hover:text-[#1736F5] transition-colors py-1">Katalog EA</a>
          <a href="#tentang-kami" class="text-[#3B5599] hover:text-[#1736F5] transition-colors py-1">Tentang Kami</a>
        </nav>
      </div>

      <!-- Copyright & Risk Notice -->
      <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#3B5599]">
        <p class="font-semibold text-[#0B1D6E]">© <span id="current-year">2026</span> YanaMiku. Hak Cipta Dilindungi Undang-Undang.</p>
        <p class="text-center sm:text-right max-w-md">
          Trading forex & komoditas memiliki risiko tinggi. Gunakan manajemen risiko yang bijak.
        </p>
      </div>
    </div>
  </footer>

  <!-- APPLICATION SCRIPT (ES MODULE: STORE_CONFIG + DATA.JSON 10S AUTO-POLL + ZERO-FLICKER DIFF + MOTION + LENIS + NEURAL NETWORK) -->
  <script type="module">
    /**
     * =========================================================================
     * 1. KONFIGURASI TOKO & SINKRONISASI DATA PRODUK DARI data.json (10 DETIK)
     * =========================================================================
     */
    const STORE_CONFIG = {
      storeName: 'YanaMiku',
      shopeeStoreUrl: 'https://shopee.co.id/yanamiku',
      telegramUrl: 'https://t.me/YanaMiku',
      dataSourceUrl: 'data.json',
      pollIntervalMs: 10000,
    };

    const BASE_CATEGORIES = [
      'Semua',
      'AI Trading',
      'Grid & Averaging',
      'News & Momentum',
      'Trade Utility',
    ];

    let productsData = [];
    let categoriesList = [...BASE_CATEGORIES];
    let lastProductsSnapshot = '';
    let lastCategoriesSnapshot = JSON.stringify(BASE_CATEGORIES);
    let isFetchingProducts = false;

    function normalizeProductItem(raw, index) {
      return {
        id: String(raw?.id ?? `ea-${String(index + 1).padStart(2, '0')}`),
        name: String(raw?.name ?? 'Expert Advisor'),
        price: Number(raw?.price ?? 0),
        category: String(raw?.category ?? 'Trade Utility'),
        badge: String(raw?.badge ?? 'MT4 / MT5'),
        description: String(raw?.description ?? ''),
        image: String(raw?.image ?? ''),
        shopeeUrl: String(raw?.shopeeUrl ?? STORE_CONFIG.shopeeStoreUrl),
      };
    }

    function computeCategories(items) {
      const merged = [...BASE_CATEGORIES];
      items.forEach((item) => {
        if (item.category && !merged.includes(item.category)) {
          merged.push(item.category);
        }
      });
      return merged;
    }

    async function fetchAndSyncProducts({ isBackgroundPoll = false } = {}) {
      if (isFetchingProducts) return;
      isFetchingProducts = true;

      try {
        const cacheBusterUrl = `${STORE_CONFIG.dataSourceUrl}?t=${Date.now()}`;
        const response = await fetch(cacheBusterUrl, {
          cache: 'no-store',
          headers: {
            'Cache-Control': 'no-cache',
            Pragma: 'no-cache',
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const payload = await response.json();
        const rawList = Array.isArray(payload)
          ? payload
          : Array.isArray(payload?.products)
          ? payload.products
          : null;

        if (!rawList) return;

        const normalizedList = rawList.map((item, idx) => normalizeProductItem(item, idx));
        const nextSnapshot = JSON.stringify(normalizedList);

        // Jika data.json tidak berubah, lewati render sepenuhnya agar 0% berkedip
        if (nextSnapshot === lastProductsSnapshot) {
          return;
        }

        lastProductsSnapshot = nextSnapshot;
        productsData = normalizedList;

        const nextCategories = computeCategories(productsData);
        const nextCategoriesSnapshot = JSON.stringify(nextCategories);
        if (nextCategoriesSnapshot !== lastCategoriesSnapshot) {
          lastCategoriesSnapshot = nextCategoriesSnapshot;
          categoriesList = nextCategories;
          if (!categoriesList.includes(catalogState.selectedCategory)) {
            catalogState.selectedCategory = 'Semua';
          }
          renderCategoryPills();
        }

        renderCatalog({ isBackgroundPoll });
      } catch (error) {
        console.warn('Gagal memuat pembaruan dari data.json:', error);
      } finally {
        isFetchingProducts = false;
      }
    }

    function startAutoDataPolling() {
      window.setInterval(() => {
        fetchAndSyncProducts({ isBackgroundPoll: true });
      }, STORE_CONFIG.pollIntervalMs);
    }

    /**
     * =========================================================================
     * 2. MOTION LIBRARY LOADER (WITH SAFE FALLBACK)
     * =========================================================================
     */
    let motionApi = null;
    try {
      motionApi = await import('https://cdn.jsdelivr.net/npm/motion@11.13.5/+esm');
    } catch (err) {
      console.warn('Motion CDN tidak tersedia, menggunakan transisi CSS standar.', err);
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /**
     * =========================================================================
     * 3. POPUP HEADER ON SCROLL (> 90px) WITH ZERO LAYOUT SHIFT SPACER
     * =========================================================================
     */
    function initPopupHeaderOnScroll() {
      const headerEl = document.getElementById('site-header');
      const spacerEl = document.getElementById('header-spacer');
      if (!headerEl || !spacerEl) return;

      let isPopupActive = false;
      const POPUP_THRESHOLD = 90;

      function updateHeaderMode() {
        const shouldPopup = window.scrollY > POPUP_THRESHOLD;
        if (shouldPopup === isPopupActive) return;

        isPopupActive = shouldPopup;
        if (shouldPopup) {
          spacerEl.style.height = `${headerEl.offsetHeight}px`;
          headerEl.classList.add('is-popup');
        } else {
          headerEl.classList.remove('is-popup');
          spacerEl.style.height = '0px';
        }
      }

      window.addEventListener('scroll', updateHeaderMode, { passive: true });
      window.addEventListener('resize', () => {
        if (isPopupActive) {
          spacerEl.style.height = `${headerEl.offsetHeight}px`;
        }
      });

      updateHeaderMode();
    }

    /**
     * =========================================================================
     * 3B. SMOOTH ZERO-LAYOUT-SHIFT TYPEWRITER EFFECT ON HERO HEADING
     * =========================================================================
     */
    function initSmoothTypewriter() {
      const line1El = document.getElementById('tw-line-1');
      const line2El = document.getElementById('tw-line-2');
      const caret1El = document.getElementById('tw-caret-1');
      const caret2El = document.getElementById('tw-caret-2');

      if (!line1El || !line2El || !caret1El || !caret2El) return;

      const LINE_1_TEXT = 'Upgrade Your';
      const LINE_2_TEXT = 'Trading Experience';

      if (prefersReducedMotion) {
        line1El.textContent = LINE_1_TEXT;
        line2El.textContent = LINE_2_TEXT;
        caret1El.classList.add('hidden');
        caret2El.classList.remove('hidden');
        return;
      }

      line1El.innerHTML = '';
      line2El.innerHTML = '';

      function appendSmoothChar(targetContainer, char) {
        const span = document.createElement('span');
        span.className = 'tw-char';
        span.textContent = char === ' ' ? '\u00A0' : char;
        targetContainer.appendChild(span);
      }

      function typeLine(text, container, onComplete) {
        let index = 0;

        function step() {
          if (index < text.length) {
            const currentChar = text[index];
            appendSmoothChar(container, currentChar);
            index += 1;

            const baseDelay = currentChar === ' ' ? 65 : 44;
            const naturalJitter = Math.random() * 24;
            window.setTimeout(step, baseDelay + naturalJitter);
          } else if (typeof onComplete === 'function') {
            onComplete();
          }
        }

        step();
      }

      window.setTimeout(() => {
        typeLine(LINE_1_TEXT, line1El, () => {
          window.setTimeout(() => {
            caret1El.classList.add('hidden');
            caret2El.classList.remove('hidden');

            typeLine(LINE_2_TEXT, line2El, () => {
              caret2El.classList.add('is-idle');
            });
          }, 140);
        });
      }, 220);
    }

    /**
     * =========================================================================
     * 4. UPGRADED NEURAL NETWORK CORE: 3 SOURCE HUBS -> 60 HAIR-THIN FIBERS
     * =========================================================================
     */
    function initNeuralNetworkCanvas() {
      const canvas = document.getElementById('neural-network-canvas');
      const container = document.getElementById('nn-canvas-container');
      const fibersEl = document.getElementById('nn-metric-fibers');
      const confidenceEl = document.getElementById('nn-metric-confidence');
      const pulsesEl = document.getElementById('nn-metric-pulses');
      const signalEl = document.getElementById('nn-dominant-signal');

      if (!canvas || !container) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // 3 Source Hubs: Electric Cobalt Blue, Azure Sky Blue, Vibrant Golden Yellow
      const SOURCE_STYLES = [
        {
          yRatio: 0.26,
          bits: '001000001101101000',
          strokeRgba: 'rgba(23, 54, 245, 0.28)',
          activeRgba: 'rgba(23, 54, 245, 0.85)',
          coreColor: '#1736F5',
          haloRgba: 'rgba(23, 54, 245, 0.35)',
          sparkTail: 'rgba(23, 54, 245, 0)',
          sparkMid: 'rgba(59, 130, 246, 0.88)',
          sparkHead: '#FFFFFF',
        },
        {
          yRatio: 0.50,
          bits: '100010001100000001',
          strokeRgba: 'rgba(2, 132, 199, 0.28)',
          activeRgba: 'rgba(14, 165, 233, 0.85)',
          coreColor: '#0284C7',
          haloRgba: 'rgba(14, 165, 233, 0.35)',
          sparkTail: 'rgba(2, 132, 199, 0)',
          sparkMid: 'rgba(14, 165, 233, 0.88)',
          sparkHead: '#FFFFFF',
        },
        {
          yRatio: 0.74,
          bits: '101001000010100010',
          strokeRgba: 'rgba(245, 158, 11, 0.34)',
          activeRgba: 'rgba(255, 199, 9, 0.92)',
          coreColor: '#F59E0B',
          haloRgba: 'rgba(255, 199, 9, 0.45)',
          sparkTail: 'rgba(245, 158, 11, 0)',
          sparkMid: 'rgba(255, 199, 9, 0.92)',
          sparkHead: '#FFFFFF',
        },
      ];

      const FILAMENTS_PER_SOURCE = 20; // 3 x 20 = 60 hair-thin filaments
      const TERMINAL_NODE_COUNT = 30;  // 30 right-edge glowing nodes

      let width = 0;
      let height = 0;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);

      let hubs = [];
      let terminalNodes = [];
      let filaments = [];
      let pulses = [];
      let matrixCells = [];
      let matrixCols = 0;
      let matrixRows = 16;

      let pointer = { x: -9999, y: -9999, active: false };
      let lastTelemetryUpdate = 0;
      let lastMatrixFlip = 0;
      let lastAutoSpawn = 0;

      // Helper: Evaluate Cubic Bezier point at t in [0..1]
      function evalCubicBezier(p0, p1, p2, p3, t) {
        const u = 1 - t;
        const tt = t * t;
        const uu = u * u;
        const uuu = uu * u;
        const ttt = tt * t;

        return {
          x: uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x,
          y: uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y,
        };
      }

      function buildFiberTopology() {
        const rect = container.getBoundingClientRect();
        width = Math.max(280, rect.width);
        height = Math.max(220, rect.height);
        dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const isCompact = width < 430;
        const stemStartX = isCompact ? 10 : 14;
        const hubX = isCompact ? width * 0.24 : width * 0.25;
        const terminalX = isCompact ? width * 0.62 : width * 0.60;
        const padY = 18;
        const usableH = height - padY * 2;

        // 1. Build 3 Left Source Hubs
        hubs = SOURCE_STYLES.map((style, idx) => ({
          id: idx,
          stemStartX,
          x: hubX,
          y: padY + usableH * style.yRatio,
          style,
          energy: 0.35,
          bitOffset: idx * 3.7,
        }));

        // 2. Build 30 Right Terminal Nodes
        terminalNodes = [];
        for (let i = 0; i < TERMINAL_NODE_COUNT; i++) {
          const ratio = TERMINAL_NODE_COUNT > 1 ? i / (TERMINAL_NODE_COUNT - 1) : 0.5;
          terminalNodes.push({
            index: i,
            x: terminalX,
            y: padY + ratio * usableH,
            glow: 0,
            color: i % 3 === 0 ? '#1736F5' : i % 3 === 1 ? '#0284C7' : '#F59E0B',
          });
        }

        // 3. Build 60 Hair-Thin Filaments (20 from each of the 3 hubs)
        filaments = [];
        hubs.forEach((hub, hIdx) => {
          for (let f = 0; f < FILAMENTS_PER_SOURCE; f++) {
            const norm = f / (FILAMENTS_PER_SOURCE - 1);
            const targetRatio = Math.min(
              1,
              Math.max(0, norm * 0.94 + hIdx * 0.03)
            );
            const targetIdx = Math.min(
              TERMINAL_NODE_COUNT - 1,
              Math.round(targetRatio * (TERMINAL_NODE_COUNT - 1))
            );
            const targetNode = terminalNodes[targetIdx];

            const spanX = terminalX - hubX;
            const c1x = hubX + spanX * (0.44 + (f % 5) * 0.015);
            const c2x = hubX + spanX * (0.56 - (f % 4) * 0.015);

            filaments.push({
              id: hIdx * FILAMENTS_PER_SOURCE + f,
              hub,
              targetNode,
              p0: { x: hub.x, y: hub.y },
              p1Base: { x: c1x, y: hub.y + (norm - 0.5) * 14 },
              p2Base: { x: c2x, y: targetNode.y },
              p3: { x: targetNode.x, y: targetNode.y },
              phase: f * 0.34 + hIdx * 1.45,
              waveAmp: 3.2 + (f % 4) * 1.15,
              thickness: 0.72 + (f % 3) * 0.1,
              highlight: 0,
            });
          }
        });

        // 4. Build Right-Side Dynamic Binary Matrix
        const matrixStartX = terminalX + (isCompact ? 10 : 14);
        const matrixEndX = width - 10;
        const cellW = isCompact ? 8.5 : 9.5;
        const cellH = usableH / matrixRows;
        matrixCols = Math.max(8, Math.floor((matrixEndX - matrixStartX) / cellW));

        matrixCells = [];
        for (let r = 0; r < matrixRows; r++) {
          const rowY = padY + cellH * (r + 0.5);
          const nearestTerm =
            terminalNodes[
              Math.min(
                TERMINAL_NODE_COUNT - 1,
                Math.round((r / Math.max(1, matrixRows - 1)) * (TERMINAL_NODE_COUNT - 1))
              )
            ];

          for (let c = 0; c < matrixCols; c++) {
            const colX = matrixStartX + c * cellW + cellW * 0.5;
            const colorGroup = (r + c) % 3;
            matrixCells.push({
              x: colX,
              y: rowY,
              col: c,
              row: r,
              bit: Math.random() > 0.5 ? '1' : '0',
              baseAlpha: Math.max(0.14, 0.52 - (c / matrixCols) * 0.34),
              flash: 0,
              color:
                colorGroup === 0
                  ? '#1736F5'
                  : colorGroup === 1
                  ? '#0284C7'
                  : '#D97706',
              linkedTerminal: nearestTerm,
            });
          }
        }

        // Seed initial moving light pulses across the 60 filaments
        if (pulses.length === 0 && filaments.length > 0) {
          for (let i = 0; i < 34; i++) {
            const randomFilament = filaments[i % filaments.length];
            pulses.push({
              filament: randomFilament,
              t: Math.random(),
              speed: 0.0055 + Math.random() * 0.0065,
              tailLen: 0.14 + Math.random() * 0.1,
            });
          }
        }
      }

      function spawnPulseOnFilament(filament, speedBoost = 1) {
        if (!filament) return;
        if (pulses.length > 68) {
          pulses.shift();
        }
        filament.hub.energy = 1;
        pulses.push({
          filament,
          t: 0,
          speed: (0.006 + Math.random() * 0.0055) * speedBoost,
          tailLen: 0.16 + Math.random() * 0.08,
        });
      }

      function stimulateNearbyFilaments(px, py) {
        let stimulated = 0;
        for (let i = 0; i < filaments.length; i++) {
          const fil = filaments[i];
          const mid = evalCubicBezier(fil.p0, fil.p1Base, fil.p2Base, fil.p3, 0.45);
          const dMid = Math.hypot(mid.x - px, mid.y - py);
          const dHub = Math.hypot(fil.hub.x - px, fil.hub.y - py);

          if (dMid < 44 || dHub < 38) {
            fil.highlight = 1;
            if (stimulated < 4 && Math.random() < 0.35) {
              spawnPulseOnFilament(fil, 1.35);
              stimulated++;
            }
          }
        }
      }

      canvas.addEventListener(
        'pointermove',
        (e) => {
          const rect = canvas.getBoundingClientRect();
          pointer.x = e.clientX - rect.left;
          pointer.y = e.clientY - rect.top;
          pointer.active = true;
          if (!prefersReducedMotion) {
            stimulateNearbyFilaments(pointer.x, pointer.y);
          }
        },
        { passive: true }
      );

      canvas.addEventListener(
        'pointerdown',
        (e) => {
          const rect = canvas.getBoundingClientRect();
          const px = e.clientX - rect.left;
          const py = e.clientY - rect.top;
          if (!prefersReducedMotion) {
            stimulateNearbyFilaments(px, py);
          }
        },
        { passive: true }
      );

      canvas.addEventListener('pointerleave', () => {
        pointer.active = false;
      });

      function drawFrame(now, isStatic = false) {
        ctx.clearRect(0, 0, width, height);
        const timeSec = now * 0.001;

        if (!isStatic) {
          if (now - lastAutoSpawn > 140 && pulses.length < 42) {
            lastAutoSpawn = now;
            const chosen = filaments[Math.floor(Math.random() * filaments.length)];
            spawnPulseOnFilament(chosen, 1);
          }

          if (now - lastMatrixFlip > 180) {
            lastMatrixFlip = now;
            for (let k = 0; k < 14; k++) {
              const cell = matrixCells[Math.floor(Math.random() * matrixCells.length)];
              if (cell) {
                cell.bit = cell.bit === '1' ? '0' : '1';
              }
            }
          }

          if (now - lastTelemetryUpdate > 1500) {
            lastTelemetryUpdate = now;
            const conf = (97.2 + Math.random() * 2.1).toFixed(1);
            if (fibersEl) fibersEl.textContent = String(filaments.length);
            if (confidenceEl) confidenceEl.textContent = `${conf}%`;
            if (pulsesEl) pulsesEl.textContent = String(pulses.length);
            if (signalEl) {
              signalEl.textContent = `SIGNAL: BUY (${conf}%)`;
            }
          }
        }

        // 1. Draw 60 Hair-Thin Cubic Bezier Filaments with Silky Harmonic Motion
        for (let i = 0; i < filaments.length; i++) {
          const fil = filaments[i];
          fil.highlight *= 0.93;

          const waveOffset = isStatic
            ? 0
            : Math.sin(timeSec * 1.85 + fil.phase) * fil.waveAmp;

          fil.liveP1 = {
            x: fil.p1Base.x,
            y: fil.p1Base.y + waveOffset * 0.45,
          };
          fil.liveP2 = {
            x: fil.p2Base.x,
            y: fil.p2Base.y + waveOffset,
          };

          ctx.beginPath();
          ctx.moveTo(fil.p0.x, fil.p0.y);
          ctx.bezierCurveTo(
            fil.liveP1.x,
            fil.liveP1.y,
            fil.liveP2.x,
            fil.liveP2.y,
            fil.p3.x,
            fil.p3.y
          );

          ctx.lineWidth = fil.thickness + fil.highlight * 0.65;
          ctx.strokeStyle =
            fil.highlight > 0.15 ? fil.hub.style.activeRgba : fil.hub.style.strokeRgba;
          ctx.stroke();
        }

        // 2. Draw Moving Luminous Pulses Along the 60 Filaments
        if (!isStatic) {
          for (let i = pulses.length - 1; i >= 0; i--) {
            const p = pulses[i];
            p.t += p.speed;

            if (p.t >= 1) {
              const term = p.filament.targetNode;
              term.glow = 1;

              for (let m = 0; m < matrixCells.length; m++) {
                const cell = matrixCells[m];
                if (cell.linkedTerminal === term && cell.col < 7) {
                  cell.flash = Math.max(cell.flash, 1 - cell.col * 0.12);
                  if (Math.random() < 0.45) {
                    cell.bit = cell.bit === '1' ? '0' : '1';
                  }
                }
              }

              p.t = 0;
              p.filament = filaments[Math.floor(Math.random() * filaments.length)];
              p.filament.hub.energy = Math.min(1, p.filament.hub.energy + 0.35);
              continue;
            }

            const fil = p.filament;
            const headPt = evalCubicBezier(fil.p0, fil.liveP1, fil.liveP2, fil.p3, p.t);
            const tailT = Math.max(0, p.t - p.tailLen);
            const tailPt = evalCubicBezier(fil.p0, fil.liveP1, fil.liveP2, fil.p3, tailT);

            const streakGrad = ctx.createLinearGradient(
              tailPt.x,
              tailPt.y,
              headPt.x,
              headPt.y
            );
            streakGrad.addColorStop(0, fil.hub.style.sparkTail);
            streakGrad.addColorStop(0.75, fil.hub.style.sparkMid);
            streakGrad.addColorStop(1, fil.hub.style.sparkHead);

            ctx.beginPath();
            ctx.moveTo(tailPt.x, tailPt.y);
            ctx.lineTo(headPt.x, headPt.y);
            ctx.lineWidth = 1.65;
            ctx.strokeStyle = streakGrad;
            ctx.stroke();

            const halo = ctx.createRadialGradient(
              headPt.x,
              headPt.y,
              0.5,
              headPt.x,
              headPt.y,
              7.5
            );
            halo.addColorStop(0, fil.hub.style.sparkHead);
            halo.addColorStop(0.45, fil.hub.style.sparkMid);
            halo.addColorStop(1, fil.hub.style.sparkTail);

            ctx.beginPath();
            ctx.arc(headPt.x, headPt.y, 7.5, 0, Math.PI * 2);
            ctx.fillStyle = halo;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(headPt.x, headPt.y, 1.5, 0, Math.PI * 2);
            ctx.fillStyle = '#FFFFFF';
            ctx.fill();
          }
        }

        // 3. Draw 3 Left Input Stems, Flowing Binary Bitstreams & Focal Hubs
        hubs.forEach((hub) => {
          hub.energy = Math.max(0.35, hub.energy * 0.94);

          const stemGrad = ctx.createLinearGradient(hub.stemStartX, hub.y, hub.x, hub.y);
          stemGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
          stemGrad.addColorStop(0.45, hub.style.activeRgba);
          stemGrad.addColorStop(1, hub.style.coreColor);

          ctx.beginPath();
          ctx.moveTo(hub.stemStartX, hub.y);
          ctx.lineTo(hub.x, hub.y);
          ctx.lineWidth = 1.75;
          ctx.strokeStyle = stemGrad;
          ctx.stroke();

          const stemWidth = hub.x - hub.stemStartX - 10;
          if (stemWidth > 26) {
            ctx.font = '700 8px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'bottom';

            const bitCount = Math.min(hub.style.bits.length, Math.floor(stemWidth / 6.2));
            const shift = isStatic ? 0 : Math.floor(timeSec * 6 + hub.bitOffset);

            for (let b = 0; b < bitCount; b++) {
              const char = hub.style.bits[(b + shift) % hub.style.bits.length];
              const bx = hub.stemStartX + 6 + (b / Math.max(1, bitCount - 1)) * (stemWidth - 6);
              const fade = 0.25 + (b / Math.max(1, bitCount - 1)) * 0.65;
              ctx.fillStyle = hub.style.coreColor;
              ctx.globalAlpha = fade;
              ctx.fillText(char, bx, hub.y - 3.5);
            }
            ctx.globalAlpha = 1;
          }

          const hubRadius = 14 + hub.energy * 6;
          const hubHalo = ctx.createRadialGradient(hub.x, hub.y, 1, hub.x, hub.y, hubRadius);
          hubHalo.addColorStop(0, '#FFFFFF');
          hubHalo.addColorStop(0.35, hub.style.coreColor);
          hubHalo.addColorStop(1, 'rgba(255, 255, 255, 0)');

          ctx.beginPath();
          ctx.arc(hub.x, hub.y, hubRadius, 0, Math.PI * 2);
          ctx.fillStyle = hubHalo;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(hub.x, hub.y, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
          ctx.lineWidth = 1.6;
          ctx.strokeStyle = hub.style.coreColor;
          ctx.stroke();
        });

        // 4. Draw 30 Right-Edge Glowing Terminal Dots
        for (let i = 0; i < terminalNodes.length; i++) {
          const term = terminalNodes[i];
          term.glow *= 0.91;

          if (term.glow > 0.08) {
            const tHalo = ctx.createRadialGradient(term.x, term.y, 0.5, term.x, term.y, 7);
            tHalo.addColorStop(0, '#FFFFFF');
            tHalo.addColorStop(0.45, term.color);
            tHalo.addColorStop(1, 'rgba(255, 255, 255, 0)');

            ctx.beginPath();
            ctx.arc(term.x, term.y, 7, 0, Math.PI * 2);
            ctx.fillStyle = tHalo;
            ctx.fill();
          }

          ctx.beginPath();
          ctx.arc(term.x, term.y, 1.8 + term.glow * 1.1, 0, Math.PI * 2);
          ctx.fillStyle = term.glow > 0.35 ? '#FFC709' : term.color;
          ctx.fill();
        }

        // 5. Draw Right-Side Binary Matrix Columns (`0` and `1`)
        ctx.font = '700 8.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (let i = 0; i < matrixCells.length; i++) {
          const cell = matrixCells[i];
          cell.flash *= 0.91;

          const alpha = Math.min(0.95, cell.baseAlpha + cell.flash * 0.65);
          ctx.globalAlpha = alpha;
          ctx.fillStyle = cell.flash > 0.35 ? '#1736F5' : cell.color;
          ctx.fillText(cell.bit, cell.x, cell.y);
        }
        ctx.globalAlpha = 1;

        if (!isStatic) {
          requestAnimationFrame((ts) => drawFrame(ts, false));
        }
      }

      buildFiberTopology();

      if (prefersReducedMotion) {
        drawFrame(performance.now(), true);
      } else {
        requestAnimationFrame((ts) => drawFrame(ts, false));
      }

      if (typeof ResizeObserver === 'function') {
        const ro = new ResizeObserver(() => {
          buildFiberTopology();
          if (prefersReducedMotion) drawFrame(performance.now(), true);
        });
        ro.observe(container);
      } else {
        window.addEventListener('resize', () => {
          buildFiberTopology();
          if (prefersReducedMotion) drawFrame(performance.now(), true);
        });
      }
    }

    /**
     * =========================================================================
     * 5. LENIS SMOOTH SCROLL CONTROLLER
     * =========================================================================
     */
    let lenisInstance = null;

    function initLenisSmoothScroll() {
      if (prefersReducedMotion || typeof window.Lenis !== 'function') {
        return null;
      }

      const lenis = new window.Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
      });

      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);

      return lenis;
    }

    function scrollToSection(targetSelector) {
      const targetEl = document.querySelector(targetSelector);
      if (!targetEl) return;

      const navbarHeight = (document.getElementById('site-header')?.offsetHeight || 70) + 18;

      if (lenisInstance) {
        lenisInstance.scrollTo(targetEl, {
          offset: -navbarHeight,
          duration: 1.1,
        });
      } else {
        const y = targetEl.getBoundingClientRect().top + window.scrollY - navbarHeight;
        window.scrollTo({
          top: y,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }
    }

    /**
     * =========================================================================
     * 6. STATE, FORMATTER & FALLBACK SVG GENERATOR
     * =========================================================================
     */
    const catalogState = {
      searchQuery: '',
      selectedCategory: 'Semua',
      sortBy: 'default',
    };

    function formatRupiah(amount) {
      return 'Rp ' + Number(amount).toLocaleString('id-ID');
    }

    function buildFallbackSvgDataUri(product) {
      const safeName = product.name.replace(/&/g, '&').replace(/</g, '<').replace(/>/g, '>');
      const safeCat = product.category.toUpperCase().replace(/&/g, '&');

      const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#FFFFFF"/>
              <stop offset="100%" stop-color="#F5F8FF"/>
            </linearGradient>
            <radialGradient id="glow" cx="50%" cy="42%" r="55%">
              <stop offset="0%" stop-color="#1736F5" stop-opacity="0.14"/>
              <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="600" height="600" fill="url(#bg)"/>
          <rect width="600" height="600" fill="url(#glow)"/>
          <g stroke="rgba(23,54,245,0.1)" stroke-width="1">
            <line x1="0" y1="150" x2="600" y2="150"/>
            <line x1="0" y1="300" x2="600" y2="300"/>
            <line x1="0" y1="450" x2="600" y2="450"/>
            <line x1="150" y1="0" x2="150" y2="600"/>
            <line x1="300" y1="0" x2="300" y2="600"/>
            <line x1="450" y1="0" x2="450" y2="600"/>
          </g>
          <polygon points="300,115 415,182 415,315 300,382 185,315 185,182" fill="#FFFFFF" stroke="#1736F5" stroke-width="3"/>
          <path d="M170 290 L235 255 L285 275 L345 205 L430 225" fill="none" stroke="#FFC709" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="345" cy="205" r="8" fill="#1736F5" stroke="#FFC709" stroke-width="3"/>
          <text x="300" y="455" text-anchor="middle" fill="#0B1D6E" font-family="sans-serif" font-weight="800" font-size="28">${safeName}</text>
          <text x="300" y="492" text-anchor="middle" fill="#1736F5" font-family="monospace" font-weight="700" font-size="16" letter-spacing="3">${safeCat}</text>
        </svg>
      `.trim();

      return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
    }

    window.handleProductImageError = function (imgEl, productId) {
      if (imgEl.dataset.fallbackApplied === 'true') return;
      imgEl.dataset.fallbackApplied = 'true';
      const product = productsData.find((p) => p.id === productId);
      if (product) {
        imgEl.src = buildFallbackSvgDataUri(product);
      }
    };

    /**
     * =========================================================================
     * 7. CATALOG RENDERING ENGINE (ZERO-FLICKER IN-PLACE DOM RECONCILIATION)
     * =========================================================================
     */
    function renderCategoryPills() {
      const container = document.getElementById('category-filters');
      if (!container) return;

      container.innerHTML = categoriesList
        .map((cat) => {
          const isActive = catalogState.selectedCategory === cat;
          const activeClasses = isActive
            ? 'bg-[#1736F5] text-[#FFFFFF] border-[#1736F5] shadow-[0_6px_18px_rgba(23,54,245,0.24)] font-bold'
            : 'bg-[#F5F8FF] text-[#0B1D6E] border-[#DBEAFE] hover:bg-[#EDF2FF] hover:border-[#1736F5] font-semibold';

          return `
            <button
              type="button"
              role="tab"
              aria-selected="${isActive}"
              data-category="${cat}"
              class="category-pill shrink-0 min-h-[40px] px-4 py-2 rounded-xl border text-xs sm:text-sm transition-all active:scale-95 cursor-pointer ${activeClasses}"
            >
              ${cat}
            </button>
          `;
        })
        .join('');

      container.querySelectorAll('.category-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          catalogState.selectedCategory = btn.dataset.category;
          renderCategoryPills();
          renderCatalog();
        });
      });
    }

    function getFilteredAndSortedProducts() {
      const query = catalogState.searchQuery.trim().toLowerCase();

      const filtered = productsData.filter((item) => {
        const matchesCategory =
          catalogState.selectedCategory === 'Semua' ||
          item.category === catalogState.selectedCategory;
        const matchesQuery =
          !query ||
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.badge.toLowerCase().includes(query);
        return matchesCategory && matchesQuery;
      });

      if (catalogState.sortBy === 'price-asc') {
        return [...filtered].sort((a, b) => a.price - b.price);
      }
      if (catalogState.sortBy === 'price-desc') {
        return [...filtered].sort((a, b) => b.price - a.price);
      }
      if (catalogState.sortBy === 'name-asc') {
        return [...filtered].sort((a, b) => a.name.localeCompare(b.name, 'id'));
      }
      return filtered;
    }

    function createProductCardElement(product) {
      const articleEl = document.createElement('article');
      articleEl.className = 'group product-card-item';
      articleEl.dataset.productId = product.id;

      articleEl.innerHTML = `
        <a
          href="${product.shopeeUrl}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Lihat produk ${product.name} di Shopee YanaMiku"
          class="js-product-link product-card glass-card rounded-2xl overflow-hidden flex flex-col h-full active:scale-[0.985] focus:outline-none focus:ring-2 focus:ring-[#1736F5]"
        >
          <!-- 1:1 Square Product Image Frame -->
          <div class="relative w-full aspect-square bg-[#EDF2FF] overflow-hidden border-b border-[#DBEAFE]">
            <img
              src="${product.image}"
              alt="${product.name} - ${product.category}"
              loading="lazy"
              onerror="handleProductImageError(this, '${product.id}')"
              class="js-product-img w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />

            <!-- Subtle Royal Blue Gradient Vignette -->
            <div class="absolute inset-0 bg-gradient-to-t from-[#0B1D6E]/25 via-transparent to-transparent pointer-events-none"></div>

            <!-- Top-Left Featured Badge -->
            <span class="js-product-badge absolute top-2 left-2 sm:top-3 sm:left-3 max-w-[65%] truncate px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md bg-[#FFC709] border border-[#E5B000] text-[10px] sm:text-[11px] font-mono font-extrabold text-[#0B1D6E]">
              ${product.badge}
            </span>

            <!-- Top-Right Category Tag -->
            <span class="js-product-cat-desktop hidden sm:inline-block absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#FFFFFF]/95 backdrop-blur-md border border-[#DBEAFE] text-[10px] font-bold text-[#1736F5]">
              ${product.category}
            </span>
          </div>

          <!-- Card Details -->
          <div class="p-3 sm:p-4 flex flex-col flex-grow justify-between gap-3 bg-[#FFFFFF]">
            <div class="space-y-1.5">
              <!-- Category Tag on Mobile -->
              <p class="js-product-cat-mobile sm:hidden text-[10px] font-mono font-bold text-[#1736F5] uppercase tracking-wider truncate">
                ${product.category}
              </p>

              <!-- Product Title -->
              <h3 class="js-product-name font-display font-bold text-sm sm:text-base lg:text-[17px] text-[#0B1D6E] group-hover:text-[#1736F5] transition-colors line-clamp-1">
                ${product.name}
              </h3>

              <!-- 2-Line Description -->
              <p class="js-product-desc text-xs sm:text-[13px] text-[#3B5599] leading-relaxed line-clamp-2">
                ${product.description}
              </p>
            </div>

            <!-- Rupiah Price & Lihat Produk CTA -->
            <div class="pt-1 space-y-2.5">
              <div class="flex items-baseline justify-between gap-1">
                <span class="js-product-price font-mono font-extrabold text-sm sm:text-lg text-[#1736F5] tracking-tight">
                  ${formatRupiah(product.price)}
                </span>
              </div>

              <span class="w-full min-h-[40px] sm:min-h-[42px] px-3 py-2 rounded-xl bg-[#FFC709] group-hover:bg-[#E5B000] border border-[#E5B000] text-xs sm:text-sm font-extrabold text-[#0B1D6E] flex items-center justify-center gap-1.5 shadow-[0_4px_12px_rgba(255,199,9,0.28)] transition-all">
                <svg class="w-4 h-4 text-[#0B1D6E] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
                  <path d="M3 6h18"></path>
                  <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
                <span>Lihat Produk</span>
              </span>
            </div>
          </div>
        </a>
      `;

      const imgEl = articleEl.querySelector('.js-product-img');
      if (imgEl) {
        imgEl.dataset.rawSrc = product.image;
      }

      return articleEl;
    }

    function patchProductCardElement(articleEl, product) {
      const linkEl = articleEl.querySelector('.js-product-link');
      if (linkEl) {
        if (linkEl.getAttribute('href') !== product.shopeeUrl) {
          linkEl.setAttribute('href', product.shopeeUrl);
        }
        const nextAria = `Lihat produk ${product.name} di Shopee YanaMiku`;
        if (linkEl.getAttribute('aria-label') !== nextAria) {
          linkEl.setAttribute('aria-label', nextAria);
        }
      }

      const imgEl = articleEl.querySelector('.js-product-img');
      if (imgEl) {
        if (imgEl.dataset.rawSrc !== product.image) {
          delete imgEl.dataset.fallbackApplied;
          imgEl.dataset.rawSrc = product.image;
          imgEl.src = product.image;
        }
        const nextAlt = `${product.name} - ${product.category}`;
        if (imgEl.alt !== nextAlt) {
          imgEl.alt = nextAlt;
        }
      }

      const badgeEl = articleEl.querySelector('.js-product-badge');
      if (badgeEl && badgeEl.textContent.trim() !== product.badge) {
        badgeEl.textContent = product.badge;
      }

      const catDesktopEl = articleEl.querySelector('.js-product-cat-desktop');
      if (catDesktopEl && catDesktopEl.textContent.trim() !== product.category) {
        catDesktopEl.textContent = product.category;
      }

      const catMobileEl = articleEl.querySelector('.js-product-cat-mobile');
      if (catMobileEl && catMobileEl.textContent.trim() !== product.category) {
        catMobileEl.textContent = product.category;
      }

      const nameEl = articleEl.querySelector('.js-product-name');
      if (nameEl && nameEl.textContent.trim() !== product.name) {
        nameEl.textContent = product.name;
      }

      const descEl = articleEl.querySelector('.js-product-desc');
      if (descEl && descEl.textContent.trim() !== product.description) {
        descEl.textContent = product.description;
      }

      const priceEl = articleEl.querySelector('.js-product-price');
      const formattedPrice = formatRupiah(product.price);
      if (priceEl && priceEl.textContent.trim() !== formattedPrice) {
        priceEl.textContent = formattedPrice;
      }
    }

    function renderCatalog({ isBackgroundPoll = false } = {}) {
      const gridEl = document.getElementById('product-grid');
      const emptyEl = document.getElementById('empty-state');
      const countEl = document.getElementById('product-count');
      if (!gridEl || !emptyEl || !countEl) return;

      const items = getFilteredAndSortedProducts();
      const nextCountText = `Menampilkan ${items.length} dari ${productsData.length} Expert Advisor`;
      if (countEl.textContent !== nextCountText) {
        countEl.textContent = nextCountText;
      }

      if (items.length === 0) {
        const wasEmptyHidden = emptyEl.classList.contains('hidden');
        gridEl.innerHTML = '';
        gridEl.classList.add('hidden');
        emptyEl.classList.remove('hidden');
        if (wasEmptyHidden && !isBackgroundPoll && motionApi && !prefersReducedMotion) {
          motionApi.animate(
            emptyEl,
            { opacity: [0, 1], y: [14, 0], scale: [0.97, 1] },
            { duration: 0.35, easing: [0.22, 1, 0.36, 1] }
          );
        }
        return;
      }

      emptyEl.classList.add('hidden');
      gridEl.classList.remove('hidden');

      // Map existing DOM cards by product ID to update in-place without flickering
      const existingCardsMap = new Map();
      gridEl.querySelectorAll('.product-card-item').forEach((cardEl) => {
        const id = cardEl.dataset.productId;
        if (id) {
          existingCardsMap.set(id, cardEl);
        }
      });

      const visibleIds = new Set(items.map((item) => item.id));
      existingCardsMap.forEach((cardEl, id) => {
        if (!visibleIds.has(id)) {
          cardEl.remove();
          existingCardsMap.delete(id);
        }
      });

      const animatedTargets = [];

      items.forEach((product) => {
        let cardEl = existingCardsMap.get(product.id);
        const isNewCard = !cardEl;

        if (isNewCard) {
          cardEl = createProductCardElement(product);
        } else {
          patchProductCardElement(cardEl, product);
        }

        // Reorder/append in-place without destroying existing DOM nodes or reloading images
        gridEl.appendChild(cardEl);

        if (!isBackgroundPoll || isNewCard) {
          animatedTargets.push(cardEl);
        }
      });

      if (animatedTargets.length > 0 && motionApi && !prefersReducedMotion) {
        motionApi.animate(
          animatedTargets,
          { opacity: [0, 1], y: [18, 0], scale: [0.97, 1] },
          {
            duration: 0.42,
            delay: motionApi.stagger(0.055),
            easing: [0.22, 1, 0.36, 1],
          }
        );
      }
    }

    /**
     * =========================================================================
     * 8. MOTION ENTRANCE & IN-VIEW REVEAL ANIMATIONS
     * =========================================================================
     */
    function initMotionAnimations() {
      if (!motionApi || prefersReducedMotion) return;

      const { animate, stagger, inView } = motionApi;

      const heroItems = document.querySelectorAll('.hero-stagger');
      if (heroItems.length > 0) {
        animate(
          heroItems,
          { opacity: [0, 1], y: [22, 0] },
          {
            duration: 0.55,
            delay: stagger(0.09),
            easing: [0.22, 1, 0.36, 1],
          }
        );
      }

      const heroHud = document.querySelector('.hero-hud');
      if (heroHud) {
        animate(
          heroHud,
          { opacity: [0, 1], y: [24, 0], scale: [0.96, 1] },
          {
            duration: 0.65,
            delay: 0.22,
            easing: [0.22, 1, 0.36, 1],
          }
        );
      }

      document.querySelectorAll('.reveal-section').forEach((sectionEl) => {
        inView(
          sectionEl,
          () => {
            animate(
              sectionEl,
              { opacity: [0, 1], y: [24, 0] },
              { duration: 0.55, easing: [0.22, 1, 0.36, 1] }
            );
          },
          { amount: 0.12 }
        );
      });
    }

    /**
     * =========================================================================
     * 9. LIQUID CURSOR GRADIENT ANIMATION (BLUE & GOLDEN YELLOW ON WHITE)
     * =========================================================================
     */
    function initLiquidCursorBackground() {
      const orbPrimary = document.getElementById('orb-primary');
      const orbSecondary = document.getElementById('orb-secondary');
      if (!orbPrimary || !orbSecondary || prefersReducedMotion) return;

      const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

      let targetX = window.innerWidth * 0.45;
      let targetY = window.innerHeight * 0.35;

      let currentX1 = targetX;
      let currentY1 = targetY;
      let currentX2 = targetX + 120;
      let currentY2 = targetY + 80;

      if (!isCoarsePointer) {
        window.addEventListener(
          'pointermove',
          (e) => {
            targetX = e.clientX;
            targetY = e.clientY;
          },
          { passive: true }
        );
      }

      let startTime = performance.now();

      function animateLiquid(now) {
        if (isCoarsePointer) {
          const elapsed = (now - startTime) * 0.00045;
          const w = window.innerWidth;
          const h = window.innerHeight;
          targetX = w * 0.5 + Math.cos(elapsed) * (w * 0.28);
          targetY = h * 0.42 + Math.sin(elapsed * 1.3) * (h * 0.22);
        }

        currentX1 += (targetX - currentX1) * 0.065;
        currentY1 += (targetY - currentY1) * 0.065;

        currentX2 += (targetX - currentX2) * 0.032;
        currentY2 += (targetY - currentY2) * 0.032;

        orbPrimary.style.transform = `translate3d(${currentX1.toFixed(1)}px, ${currentY1.toFixed(1)}px, 0)`;
        orbSecondary.style.transform = `translate3d(${currentX2.toFixed(1)}px, ${currentY2.toFixed(1)}px, 0)`;

        requestAnimationFrame(animateLiquid);
      }

      requestAnimationFrame(animateLiquid);
    }

    /**
     * =========================================================================
     * 10. CUSTOM SORT DROPDOWN & INTERACTIVE CONTROLS
     * =========================================================================
     */
    function initCustomSortDropdown() {
      const wrapper = document.getElementById('sort-dropdown-wrapper');
      const trigger = document.getElementById('sort-dropdown-trigger');
      const menu = document.getElementById('sort-dropdown-menu');
      const chevron = document.getElementById('sort-dropdown-chevron');
      const selectedLabelEl = document.getElementById('sort-selected-label');

      if (!wrapper || !trigger || !menu) return;

      let isOpen = false;

      function setDropdownState(open) {
        isOpen = open;
        trigger.setAttribute('aria-expanded', String(open));

        if (open) {
          menu.classList.remove('hidden');
          if (chevron) chevron.style.transform = 'rotate(180deg)';
          if (motionApi && !prefersReducedMotion) {
            motionApi.animate(
              menu,
              { opacity: [0, 1], y: [-8, 0], scale: [0.98, 1] },
              { duration: 0.22, easing: [0.22, 1, 0.36, 1] }
            );
          }
        } else {
          menu.classList.add('hidden');
          if (chevron) chevron.style.transform = 'rotate(0deg)';
        }
      }

      function updateActiveSortOption(value, label) {
        catalogState.sortBy = value;
        if (selectedLabelEl) {
          selectedLabelEl.textContent = label;
        }

        menu.querySelectorAll('.sort-option-btn').forEach((optionBtn) => {
          const isSelected = optionBtn.dataset.sortValue === value;
          optionBtn.setAttribute('aria-selected', String(isSelected));
          optionBtn.classList.toggle('bg-[#EDF2FF]', isSelected);

          const checkBadge = optionBtn.querySelector('.sort-check-icon');
          if (checkBadge) {
            checkBadge.classList.toggle('hidden', !isSelected);
            checkBadge.classList.toggle('flex', isSelected);
          }
        });
      }

      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        setDropdownState(!isOpen);
      });

      menu.querySelectorAll('.sort-option-btn').forEach((optionBtn) => {
        optionBtn.addEventListener('click', () => {
          const val = optionBtn.dataset.sortValue || 'default';
          const lbl = optionBtn.dataset.sortLabel || 'Urutan Unggulan';
          updateActiveSortOption(val, lbl);
          setDropdownState(false);
          renderCatalog();
        });
      });

      document.addEventListener('click', (e) => {
        if (isOpen && !wrapper.contains(e.target)) {
          setDropdownState(false);
        }
      });

      document.addEventListener('keydown', (e) => {
        if (isOpen && e.key === 'Escape') {
          setDropdownState(false);
          trigger.focus();
        }
      });

      return {
        reset: () => updateActiveSortOption('default', 'Urutan Unggulan'),
      };
    }

    function initControls() {
      const searchInput = document.getElementById('search-input');
      const clearSearchBtn = document.getElementById('clear-search-btn');
      const resetFiltersBtn = document.getElementById('reset-filters-btn');
      const navSearchBtn = document.getElementById('nav-search-btn');
      const mobileMenuBtn = document.getElementById('mobile-menu-btn');
      const mobileMenu = document.getElementById('mobile-menu');
      const iconOpen = document.getElementById('menu-icon-open');
      const iconClose = document.getElementById('menu-icon-close');
      const yearEl = document.getElementById('current-year');
      const heroShopeeLink = document.getElementById('hero-shopee-link');
      const heroTelegramLink = document.getElementById('hero-telegram-link');

      if (heroShopeeLink) heroShopeeLink.href = STORE_CONFIG.shopeeStoreUrl;
      if (heroTelegramLink) heroTelegramLink.href = STORE_CONFIG.telegramUrl;

      const sortDropdownCtrl = initCustomSortDropdown();

      if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
      }

      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
          const href = anchor.getAttribute('href');
          if (!href || href === '#') return;
          const targetEl = document.querySelector(href);
          if (targetEl) {
            e.preventDefault();
            scrollToSection(href);
          }
        });
      });

      if (searchInput && clearSearchBtn) {
        searchInput.addEventListener('input', (e) => {
          catalogState.searchQuery = e.target.value;
          clearSearchBtn.classList.toggle('hidden', catalogState.searchQuery.length === 0);
          renderCatalog();
        });

        clearSearchBtn.addEventListener('click', () => {
          catalogState.searchQuery = '';
          searchInput.value = '';
          clearSearchBtn.classList.add('hidden');
          searchInput.focus();
          renderCatalog();
        });
      }

      if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', () => {
          catalogState.searchQuery = '';
          catalogState.selectedCategory = 'Semua';
          catalogState.sortBy = 'default';
          if (searchInput) searchInput.value = '';
          if (clearSearchBtn) clearSearchBtn.classList.add('hidden');
          if (sortDropdownCtrl) sortDropdownCtrl.reset();
          renderCategoryPills();
          renderCatalog();
        });
      }

      if (navSearchBtn && searchInput) {
        navSearchBtn.addEventListener('click', () => {
          scrollToSection('#katalog');
          setTimeout(() => {
            searchInput.focus({ preventScroll: true });
          }, 420);
        });
      }

      if (mobileMenuBtn && mobileMenu && iconOpen && iconClose) {
        const toggleMobileMenu = (forceClose = false) => {
          const isCurrentlyHidden = mobileMenu.classList.contains('hidden');
          const shouldOpen = forceClose ? false : isCurrentlyHidden;

          if (shouldOpen) {
            mobileMenu.classList.remove('hidden');
            if (lenisInstance) lenisInstance.stop();
            if (motionApi && !prefersReducedMotion) {
              motionApi.animate(
                mobileMenu,
                { opacity: [0, 1], y: [-10, 0] },
                { duration: 0.24, easing: [0.22, 1, 0.36, 1] }
              );
            }
          } else {
            mobileMenu.classList.add('hidden');
            if (lenisInstance) lenisInstance.start();
          }

          iconOpen.classList.toggle('hidden', shouldOpen);
          iconClose.classList.toggle('hidden', !shouldOpen);
          mobileMenuBtn.setAttribute('aria-expanded', String(shouldOpen));
        };

        mobileMenuBtn.addEventListener('click', () => toggleMobileMenu());

        mobileMenu.querySelectorAll('.mobile-nav-link').forEach((link) => {
          link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            toggleMobileMenu(true);
            if (href && href.startsWith('#')) {
              e.preventDefault();
              setTimeout(() => scrollToSection(href), 60);
            }
          });
        });
      }
    }

    async function bootApp() {
      initPopupHeaderOnScroll();
      initSmoothTypewriter();
      lenisInstance = initLenisSmoothScroll();
      initNeuralNetworkCanvas();
      renderCategoryPills();
      initControls();
      initMotionAnimations();
      initLiquidCursorBackground();

      await fetchAndSyncProducts({ isBackgroundPoll: false });
      startAutoDataPolling();
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', bootApp);
    } else {
      bootApp();
    }
  </script>
</body>
</html>
