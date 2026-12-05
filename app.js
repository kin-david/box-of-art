/**
* BOX OR ART — CREATE. MARKET. GROW.
* Core Interactive Platform Controller
* Architecture: Clean Vanilla JS Reactive Engine
*/

// =============================================================================
// PLATFORM DATABASE / SAMPLE DATA (Ready for Spring Boot REST API integration)
// =============================================================================

const PLATFORM_DATA = {
  featuredItems: [
    {
      title: "Aura Craft Studio",
      category: "FEATURED BRAND",
      counter: "01 / 04",
      desc: "An omnichannel luxury lifestyle platform with custom inventory sync and automated commerce funnels.",
      image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=480&q=80",
      linkText: "Explore Brand Products",
      action: () => appState.navigateToBrandShop("Aura Craft")
    },
    {
      title: "Nexora Tech",
      category: "FEATURED BRAND",
      counter: "02 / 04",
      desc: "Minimalist ambient lighting, smart desktop dials, and telemetry hardware powered by custom Java cloud microservices.",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=480&q=80",
      linkText: "Explore Brand Products",
      action: () => appState.navigateToBrandShop("Nexora Tech")
    },
    {
      title: "Vanguard Audio",
      category: "FEATURED BRAND",
      counter: "03 / 04",
      desc: "Precision acoustic reference monitors and open-back headphones with high-traffic global storefront.",
      image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=480&q=80",
      linkText: "Explore Brand Products",
      action: () => appState.navigateToBrandShop("Vanguard Audio")
    },
    {
      title: "Box of Art Suite",
      category: "FLAGSHIP SOFTWARE",
      counter: "04 / 04",
      desc: "Proprietary creative studio, design token manager, and automated asset pipeline connecting directly to client stores.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=480&q=80",
      linkText: "View Downloads & Apps",
      action: () => appState.switchView("downloads")
    }
  ],

  brands: [
    {
      id: "aura-craft",
      name: "Aura Craft",
      tagline: "Artisanal Lighting & Sculptural Objects",
      websiteUrl: "https://auracraft.example.com",
      status: "Verified Ecosystem Partner",
      avatarText: "AC",
      bannerImg: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=700&q=80",
      description: "Bespoke studio creating handcrafted architectural lamps, terrazzo homeware, and tactile ceramics. Full-stack platform and inventory sync engineered by Box or Art.",
      techStack: ["Spring Boot", "MySQL", "Vue Storefront", "Stripe API"]
    },
    {
      id: "nexora-tech",
      name: "Nexora Tech",
      tagline: "Industrial IoT & Ambient Creative Hardware",
      websiteUrl: "https://nexoratech.example.com",
      status: "Enterprise Client",
      avatarText: "NX",
      bannerImg: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80",
      description: "Hardware manufacturer developing minimalist ambient lighting, smart desktop dials, and wireless telemetry sensors. Powered by Box or Art custom cloud architecture.",
      techStack: ["Java 21", "Spring Cloud", "MQTT", "React Web"]
    },
    {
      id: "vanguard-audio",
      name: "Vanguard Audio",
      tagline: "Precision Acoustic Monitors & Audio Interfaces",
      websiteUrl: "https://vanguardaudio.example.com",
      status: "Ecosystem Partner",
      avatarText: "VA",
      bannerImg: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=700&q=80",
      description: "Audiophile-grade studio headphones, open-back drivers, and desktop DAC units. System design, brand identity, and worldwide web store developed by Box or Art.",
      techStack: ["Spring Data JPA", "MySQL", "Shopify Headless", "Tailwind"]
    },
    {
      id: "velvet-stone",
      name: "Velvet & Stone",
      tagline: "Luxury Sustainable Outerwear & Accessories",
      websiteUrl: "https://velvetandstone.example.com",
      status: "Ecosystem Partner",
      avatarText: "VS",
      bannerImg: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=700&q=80",
      description: "Sustainable luxury apparel crafted from recycled wool and organic hemp. End-to-end digital branding, photo direction, and headless e-commerce built by Box or Art.",
      techStack: ["Spring Security", "MySQL", "Next.js", "Algolia Search"]
    },
    {
      id: "box-or-art-originals",
      name: "Box or Art Originals",
      tagline: "In-House Editions, Developer Merch & Tools",
      websiteUrl: "#shop",
      status: "First-Party In-House",
      avatarText: "BOA",
      bannerImg: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=700&q=80",
      description: "Proprietary toolkits, architectural notebooks, custom mechanical keyboard keycaps, and limited-edition design objects created directly by our internal studio.",
      techStack: ["Spring Boot", "MySQL", "Vanilla JS", "Stripe"]
    }
  ],

  products: [
    {
      id: 1,
      brand: "Aura Craft",
      title: "Alabaster Eclipse Table Lamp",
      category: "Art & Design Goods",
      price: 245.00,
      image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80",
      description: "Solid Spanish alabaster sphere with brass dimmer ring. Emits a soft warm glow resembling a lunar eclipse.",
      websiteUrl: "https://auracraft.example.com/products/eclipse-lamp"
    },
    {
      id: 2,
      brand: "Aura Craft",
      title: "Terrazzo Geometric Vessel 03",
      category: "Art & Design Goods",
      price: 85.00,
      image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80",
      description: "Cast mineral terrazzo vessel suitable as an architectural vase or desk centerpiece. Hand-sealed satin finish.",
      websiteUrl: "https://auracraft.example.com/products/terrazzo-vessel"
    },
    {
      id: 3,
      brand: "Nexora Tech",
      title: "Dial-1 Haptic Creative Controller",
      category: "Hardware & Tech",
      price: 189.00,
      image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80",
      description: "Machined aluminum rotary dial with customizable magnetic tactile notches. Integrates directly with Box of Art Suite.",
      websiteUrl: "https://nexoratech.example.com/dial-1"
    },
    {
      id: 4,
      brand: "Nexora Tech",
      title: "PulseDesk Telemetry Bar",
      category: "Hardware & Tech",
      price: 120.00,
      image: "https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=600&q=80",
      description: "Low-profile e-ink and micro-LED ambient desk monitor displaying server status, commit pipelines, and daily analytics.",
      websiteUrl: "https://nexoratech.example.com/pulsedesk"
    },
    {
      id: 5,
      brand: "Vanguard Audio",
      title: "Ref-90 Open-Back Reference Headphones",
      category: "Audio Equipment",
      price: 380.00,
      image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80",
      description: "Beryllium planar magnetic drivers delivering ultra-linear frequency response for mixing engineers and discerning audiophiles.",
      websiteUrl: "https://vanguardaudio.example.com/ref-90"
    },
    {
      id: 6,
      brand: "Vanguard Audio",
      title: "Acoustic Stage Wood Desktop DAC",
      category: "Audio Equipment",
      price: 260.00,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
      description: "32-bit/768kHz high-resolution DAC cased in solid walnut hardwood. Dual balanced output channels.",
      websiteUrl: "https://vanguardaudio.example.com/stage-dac"
    },
    {
      id: 7,
      brand: "Velvet & Stone",
      title: "Organic Wool Studio Overshirt",
      category: "Apparel & Lifestyle",
      price: 195.00,
      image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80",
      description: "Heavyweight undyed recycled wool overshirt with structured silhouette, reinforced elbows, and horn buttons.",
      websiteUrl: "https://velvetandstone.example.com/overshirt"
    },
    {
      id: 8,
      brand: "Velvet & Stone",
      title: "Waxed Canvas Field Tote",
      category: "Apparel & Lifestyle",
      price: 140.00,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
      description: "Weather-resistant 18oz Scottish waxed canvas with vegetable-tanned bridle leather handles and brass rivets.",
      websiteUrl: "https://velvetandstone.example.com/field-tote"
    },
    {
      id: 9,
      brand: "Box or Art Originals",
      title: "Box of Art Studio Edition License (Perpetual)",
      category: "Software & Licenses",
      price: 99.00,
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
      description: "Perpetual offline license for the Box of Art desktop creative suite. Includes priority cloud sync and 1 year of engine updates.",
      websiteUrl: "#downloads"
    },
    {
      id: 10,
      brand: "Box or Art Originals",
      title: "Architectural Grid Heavy Sketchbook",
      category: "Art & Design Goods",
      price: 38.00,
      image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",
      description: "Lay-flat Swiss binding, 180gsm fountain-pen friendly cotton paper with subtle isometric and dot-matrix guidelines.",
      websiteUrl: "#shop"
    }
  ],

  applications: [
    {
      id: "box-of-art",
      name: "Box of Art Suite",
      version: "v3.2.0",
      tagline: "Creative Studio, Digital Asset Hub & Brand Sync",
      isFlagship: true,
      platforms: ["Windows x64", "macOS Universal", "Linux .AppImage", "Web App"],
      description: "Our premier flagship application engineered for digital designers, full-stack engineers, and brand strategists. It provides a real-time collaborative workspace to organize design tokens, generate CSS/SVG assets, sync product catalogs with online shops, and manage client brand standards.",
      features: [
        "Real-time visual asset pipeline & export automation",
        "Direct API synchronization with client web stores",
        "Integrated token manager for typography, palettes & components",
        "Local-first architecture with optional end-to-end encrypted cloud backup",
        "Built-in telemetry dashboard for tracking digital campaigns"
      ]
    },
    {
      id: "brandsync-engine",
      name: "BrandSync Commerce Engine",
      version: "v2.1.4",
      tagline: "Omnichannel Catalog & Inventory Synchronization",
      isFlagship: false,
      platforms: ["Windows Service", "Linux Daemon", "Docker Container"],
      description: "Automated middleware that connects client inventory databases (MySQL/PostgreSQL) with multiple sales channels, physical POS devices, and the Box or Art marketplace hub in sub-second intervals.",
      features: [
        "Bi-directional stock reconciliation",
        "Webhook-driven order event streaming",
        "Automated price consistency checks",
        "Native Java Spring Boot microservice runtime"
      ]
    },
    {
      id: "artisan-pos",
      name: "Artisan POS & Checkout",
      version: "v1.8.2",
      tagline: "Physical Retail Point of Sale for Brand Showrooms",
      isFlagship: false,
      platforms: ["iPad / Android Tablet", "Windows POS", "Web Browser"],
      description: "Minimalist, touch-first POS software engineered for modern retail popups, brand flagship stores, and artisanal boutiques. Seamlessly connects to brand websites developed by Box or Art.",
      features: [
        "Offline-ready sales processing",
        "Integrated contactless payment processing (Stripe Terminal)",
        "Instant digital receipt dispatch via email & SMS",
        "Live omnichannel inventory adjustments"
      ]
    },
    {
      id: "creativedesk-companion",
      name: "CreativeDesk Companion",
      version: "v2.0.1",
      tagline: "Client Account Management & Analytics Hub",
      isFlagship: false,
      platforms: ["iOS", "Android", "Web Portal"],
      description: "The mobile portal where Box or Art clients track ongoing development sprints, review marketing campaign performance, approve brand designs, and request support tickets.",
      features: [
        "Live sprint progress & milestone trackers",
        "Interactive design approval & feedback canvas",
        "Campaign ROAS and conversion metrics at a glance",
        "Direct emergency communication channel with account leads"
      ]
    }
  ]
};

// =============================================================================
// REACTIVE APPLICATION STATE
// =============================================================================

class AppState {
  constructor() {
    this.currentView = "home";
    this.featuredIndex = 0;
    this.cart = JSON.parse(localStorage.getItem("boa_cart") || "[]");
    this.activeBrandFilter = "all";
    this.activeCategoryFilter = "all";
    this.searchQuery = "";
    this.activePlatform = "win";
    this.currentTheme = localStorage.getItem("boa_theme") || "light";
    this.isFullscreen = false;

    // Messaging Store (delivers user messages to Admin Side)
    this.messaging = new window.BoaMessaging.MessagingStore();

    this.init();
  }

  init() {
    this.applyTheme(this.currentTheme);
    this.renderProducts();
    this.renderBrands();
    this.renderSecondaryApps();
    this.updateFeaturedCard();
    this.updateCartUI();
    this.setupEventListeners();
  }

  // --- View Switcher (Hero Dashboard vs Content Panels) ---
  switchView(viewName) {
    this.currentView = viewName;

    // View elements
    const homeView = document.getElementById("viewHome");
    const shopView = document.getElementById("viewShop");
    const brandsView = document.getElementById("viewBrands");
    const servicesView = document.getElementById("viewServices");
    const downloadsView = document.getElementById("viewDownloads");
    const aboutView = document.getElementById("viewAbout");

    const views = {
      home: homeView,
      shop: shopView,
      brands: brandsView,
      services: servicesView,
      downloads: downloadsView,
      about: aboutView
    };

    Object.keys(views).forEach(key => {
      const el = views[key];
      if (el) {
        if (key === viewName) {
          el.classList.add("active-view");
        } else {
          el.classList.remove("active-view");
        }
      }
    });

    // Update Top Nav Pills
    document.querySelectorAll(".nav-pill-capsule .nav-link").forEach(btn => {
      if (btn.getAttribute("data-view") === viewName) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });

    // Update Dock Items
    document.querySelectorAll(".floating-left-dock .dock-item").forEach(btn => {
      if (btn.getAttribute("data-view") === viewName) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });
  }

  // --- Featured Project Card Slider (Bottom Left Card) ---
  updateFeaturedCard() {
    const item = PLATFORM_DATA.featuredItems[this.featuredIndex];
    if (!item) return;

    const img = document.getElementById("featuredCardImg");
    const counter = document.getElementById("featuredCounter");
    const title = document.getElementById("featuredTitle");
    const desc = document.getElementById("featuredDesc");
    const linkText = document.getElementById("featuredLinkText");
    const dashes = document.querySelectorAll("#featuredDashes .dash");

    if (img) img.src = item.image;
    if (counter) counter.textContent = item.counter;
    if (title) title.textContent = item.title;
    if (desc) desc.textContent = item.desc;
    if (linkText) linkText.textContent = item.linkText;

    dashes.forEach((dash, idx) => {
      if (idx === this.featuredIndex) {
        dash.classList.add("active");
      } else {
        dash.classList.remove("active");
      }
    });
  }

  nextFeatured() {
    this.featuredIndex = (this.featuredIndex + 1) % PLATFORM_DATA.featuredItems.length;
    this.updateFeaturedCard();
  }

  prevFeatured() {
    this.featuredIndex = (this.featuredIndex - 1 + PLATFORM_DATA.featuredItems.length) % PLATFORM_DATA.featuredItems.length;
    this.updateFeaturedCard();
  }

  triggerFeaturedAction() {
    const item = PLATFORM_DATA.featuredItems[this.featuredIndex];
    if (item && item.action) {
      item.action();
    }
  }

  // --- Atmosphere Lighting Toggle ---
  applyTheme(theme) {
    this.currentTheme = theme;
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("boa_theme", theme);
    const themeBtnText = document.getElementById("themeBtnText");
    if (themeBtnText) {
      themeBtnText.textContent = theme === "dark" ? "Atmosphere (Obsidian)" : "Atmosphere (Stone)";
    }
  }

  toggleTheme() {
    const nextTheme = this.currentTheme === "dark" ? "light" : "dark";
    this.applyTheme(nextTheme);
    this.showToast("Atmosphere Changed", `Switched to ${nextTheme === "dark" ? "Obsidian Evening" : "Daylight Warm Stone"} mode.`);
  }

  toggleFullscreen() {
    const canvas = document.getElementById("canvasWrapper");
    const frameBtnText = document.getElementById("frameBtnText");
    this.isFullscreen = !this.isFullscreen;

    if (this.isFullscreen) {
      canvas.classList.add("is-fullscreen");
      frameBtnText.textContent = "Exit Canvas";
    } else {
      canvas.classList.remove("is-fullscreen");
      frameBtnText.textContent = "Expand Fullscreen";
    }
  }

  // --- Filtering & Products Engine ---
  filterByBrand(brandName) {
    this.activeBrandFilter = brandName;

    const pills = document.querySelectorAll("#brandFilterPills .pill-filter");
    pills.forEach(pill => {
      if (pill.getAttribute("data-brand") === brandName) {
        pill.classList.add("active");
      } else {
        pill.classList.remove("active");
      }
    });

    this.renderProducts();
  }

  renderProducts() {
    const container = document.getElementById("productsGrid");
    if (!container) return;

    let filtered = PLATFORM_DATA.products;

    if (this.activeBrandFilter !== "all") {
      filtered = filtered.filter(p => p.brand.toLowerCase() === this.activeBrandFilter.toLowerCase());
    }

    if (this.activeCategoryFilter !== "all") {
      filtered = filtered.filter(p => p.category === this.activeCategoryFilter);
    }

    if (this.searchQuery.trim() !== "") {
      const q = this.searchQuery.toLowerCase();
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 50px 20px; color: var(--text-secondary);">
          <h3>No products match your current filters</h3>
          <p style="margin-top: 6px;">Try clearing search keywords or selecting "All Brands".</p>
          <button class="pill-btn-ghost" style="margin-top: 14px;" onclick="appState.resetFilters()">Reset All Filters</button>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(product => `
      <article class="product-card" data-id="${product.id}">
        <div class="product-thumb-wrap" onclick="appState.openProductModal(${product.id})">
          <img src="${product.image}" alt="${product.title}" class="product-thumb" loading="lazy">
          <span class="product-brand-chip">${product.brand}</span>
          <span class="product-category-chip">${product.category}</span>
        </div>

        <div class="product-body">
          <h3 class="product-title" onclick="appState.openProductModal(${product.id})">${product.title}</h3>
          <p class="product-desc-short">${product.description}</p>
          
          <div class="product-price-row">
            <span class="product-price">$${product.price.toFixed(2)}</span>
            <span style="font-size: 0.72rem; color: var(--text-muted);">In Stock &bull; Client Ready</span>
          </div>

          <!-- Dual Possibility Buttons: 1) Visit Client Website, 2) Shop on Platform -->
          <div class="product-dual-actions">
            <a href="${product.websiteUrl}" target="_blank" rel="noopener noreferrer" class="btn-dual-visit" title="Visit ${product.brand}'s standalone website">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
              <span>Visit Website</span>
            </a>

            <button class="btn-dual-shop" onclick="appState.addToCart(${product.id})" title="Add to in-platform shopping cart">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line></svg>
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </article>
    `).join("");
  }

  resetFilters() {
    this.activeBrandFilter = "all";
    this.activeCategoryFilter = "all";
    this.searchQuery = "";

    const searchInput = document.getElementById("shopSearchInput");
    if (searchInput) searchInput.value = "";

    const catSelect = document.getElementById("categorySelect");
    if (catSelect) catSelect.value = "all";

    this.filterByBrand("all");
  }

  // --- Brands Showcase Engine ---
  renderBrands() {
    const container = document.getElementById("brandsGrid");
    if (!container) return;

    container.innerHTML = PLATFORM_DATA.brands.map(brand => `
      <div class="brand-showcase-card">
        <div class="brand-card-top">
          <div class="brand-logo-badge">
            <div class="brand-avatar-box">${brand.avatarText}</div>
            <div class="brand-meta-titles">
              <h3>${brand.name}</h3>
              <span>${brand.tagline}</span>
            </div>
          </div>
          <span class="brand-status-tag">${brand.status}</span>
        </div>

        <div class="brand-banner-wrap">
          <img src="${brand.bannerImg}" alt="${brand.name}" loading="lazy">
        </div>

        <p class="brand-desc">${brand.description}</p>

        <div class="brand-tech-stack">
          ${brand.techStack.map(tech => `<span class="tech-tag">${tech}</span>`).join("")}
        </div>

        <div class="brand-card-actions">
          <a href="${brand.websiteUrl}" target="_blank" rel="noopener noreferrer" class="brand-btn-site">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
            <span>Visit Website</span>
          </a>

          <button class="brand-btn-shop" onclick="appState.navigateToBrandShop('${brand.name}')">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line></svg>
            <span>Shop Brand</span>
          </button>
        </div>
      </div>
    `).join("");
  }

  navigateToBrandShop(brandName) {
    this.switchView("shop");
    this.filterByBrand(brandName);
    this.showToast("Brand Filtered", `Showing products exclusively from ${brandName}.`);
  }

  // --- Downloads & Software Engine ---
  renderSecondaryApps() {
    const container = document.getElementById("appsGrid");
    if (!container) return;

    const secondaryApps = PLATFORM_DATA.applications.filter(a => !a.isFlagship);

    container.innerHTML = secondaryApps.map(app => `
      <div class="app-card">
        <div class="app-card-top">
          <div class="app-icon-box">
            <span>${app.name.split(" ").map(w => w[0]).slice(0, 3).join("")}</span>
          </div>
          <div class="app-card-meta">
            <h3>${app.name}</h3>
            <span>${app.version} &bull; ${app.tagline}</span>
          </div>
        </div>

        <p class="app-card-desc">${app.description}</p>

        <div class="app-card-platforms">
          ${app.platforms.map(p => `<span class="tech-tag">${p}</span>`).join("")}
        </div>

        <div class="app-card-actions">
          <button class="btn-app-download" onclick="appState.triggerDownload('${app.name}', '${app.version}')">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
            <span>Download</span>
          </button>
          <button class="btn-app-info" onclick="appState.openAppDetails('${app.id}')">
            <span>Features</span>
          </button>
        </div>
      </div>
    `).join("");
  }

  triggerDownload(appName, version) {
    this.showToast("Download Initiated", `Preparing ${appName} (${version}) installer package...`);

    setTimeout(() => {
      const element = document.createElement("a");
      const fakeBlob = new Blob([
        `Box or Art Official Release Build\nApplication: ${appName}\nVersion: ${version}\nFramework: Java Spring Boot & Modern Web Engine\nProject Slogan: Create. Market. Grow.\n`
      ], { type: "text/plain;charset=utf-8" });
      element.href = URL.createObjectURL(fakeBlob);
      element.download = `${appName.toLowerCase().replace(/\s+/g, "-")}-${version}.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);

      this.showToast("Download Complete", `${appName} package downloaded successfully.`);
    }, 1200);
  }

  // --- Cart Management ---
  addToCart(productId) {
    const product = PLATFORM_DATA.products.find(p => p.id === productId);
    if (!product) return;

    const existingIndex = this.cart.findIndex(item => item.id === productId);
    if (existingIndex > -1) {
      this.cart[existingIndex].quantity += 1;
    } else {
      this.cart.push({
        id: product.id,
        brand: product.brand,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: 1
      });
    }

    this.saveCart();
    this.updateCartUI();
    this.openCart();
    this.showToast("Added to Cart", `${product.title} has been added.`);
  }

  updateQuantity(productId, delta) {
    const index = this.cart.findIndex(item => item.id === productId);
    if (index === -1) return;

    this.cart[index].quantity += delta;
    if (this.cart[index].quantity <= 0) {
      this.cart.splice(index, 1);
    }

    this.saveCart();
    this.updateCartUI();
  }

  saveCart() {
    localStorage.setItem("boa_cart", JSON.stringify(this.cart));
  }

  updateCartUI() {
    const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const badge = document.getElementById("cartCountBadge");
    if (badge) badge.textContent = totalItems;

    const countText = document.getElementById("cartItemCountText");
    if (countText) countText.textContent = `${totalItems} ${totalItems === 1 ? 'item' : 'items'}`;

    const subtotalText = document.getElementById("cartSubtotal");
    if (subtotalText) subtotalText.textContent = `$${subtotal.toFixed(2)}`;

    const list = document.getElementById("cartItemsList");
    if (!list) return;

    if (this.cart.length === 0) {
      list.innerHTML = `
        <div class="cart-empty-state">
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="color: var(--text-muted);">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
          <p style="margin-top: 10px; font-size: 0.88rem;">Your shopping cart is currently empty.</p>
          <button onclick="appState.closeCart(); appState.switchView('shop');" class="pill-btn-ghost" style="margin-top: 14px;">Browse Brand Marketplace</button>
        </div>
      `;
      return;
    }

    list.innerHTML = this.cart.map(item => `
      <div class="cart-item-row">
        <img src="${item.image}" alt="${item.title}" class="cart-item-thumb">
        <div class="cart-item-details">
          <span class="cart-item-brand">${item.brand}</span>
          <h4 class="cart-item-title">${item.title}</h4>
          <span class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
        <div class="cart-qty-ctrls">
          <button class="qty-btn" onclick="appState.updateQuantity(${item.id}, -1)">&minus;</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" onclick="appState.updateQuantity(${item.id}, 1)">&plus;</button>
        </div>
      </div>
    `).join("");
  }

  openCart() {
    const drawer = document.getElementById("cartDrawer");
    const overlay = document.getElementById("cartOverlay");
    if (drawer) drawer.classList.add("active");
    if (overlay) overlay.classList.add("active");
  }

  closeCart() {
    const drawer = document.getElementById("cartDrawer");
    const overlay = document.getElementById("cartOverlay");
    if (drawer) drawer.classList.remove("active");
    if (overlay) overlay.classList.remove("active");
  }

  handleCheckout() {
    if (this.cart.length === 0) {
      this.showToast("Cart Empty", "Please add items to your cart before checking out.");
      return;
    }

    const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    this.showToast("Checkout Initialized", `Order for $${total.toFixed(2)} ready. Connecting to secure Java Spring Boot endpoint...`);

    setTimeout(() => {
      this.cart = [];
      this.saveCart();
      this.updateCartUI();
      this.closeCart();
      this.showToast("Order Dispatched", "Thank you! Associated brands have received your order dispatch.");
    }, 1600);
  }

  // --- Product Modal ---
  openProductModal(productId) {
    const product = PLATFORM_DATA.products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById("productModal");
    document.getElementById("modalProductImg").src = product.image;
    document.getElementById("modalProductBrandBadge").textContent = product.brand;
    document.getElementById("modalProductCategory").textContent = product.category;
    document.getElementById("modalProductTitle").textContent = product.title;
    document.getElementById("modalProductPrice").textContent = `$${product.price.toFixed(2)}`;
    document.getElementById("modalProductDesc").textContent = product.description;
    document.getElementById("modalVisitSiteBtn").href = product.websiteUrl;

    const addToCartBtn = document.getElementById("modalAddToCartBtn");
    addToCartBtn.onclick = () => {
      this.addToCart(product.id);
      this.closeProductModal();
    };

    if (modal) modal.showModal();
  }

  closeProductModal() {
    const modal = document.getElementById("productModal");
    if (modal) modal.close();
  }

  // --- Inquiry Modal ---
  openInquiryModal() {
    const modal = document.getElementById("inquiryModal");
    if (modal) modal.showModal();
  }

  closeInquiryModal() {
    const modal = document.getElementById("inquiryModal");
    if (modal) modal.close();
  }

  handleContactSubmit(event) {
    event.preventDefault();
    const name = document.getElementById("contactName").value;
    const service = document.getElementById("contactService").value;

    this.showToast("Inquiry Transmitted", `Thank you, ${name}! Your brief regarding "${service}" has been received. Our team will respond within 24 hours.`);
    document.getElementById("contactForm").reset();
    this.closeInquiryModal();
  }

  // --- Showreel Modal ---
  openShowreelModal() {
    const modal = document.getElementById("showreelModal");
    const video = document.getElementById("reelVideo");
    if (modal) modal.showModal();
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => { });
    }
  }

  closeShowreelModal() {
    const modal = document.getElementById("showreelModal");
    const video = document.getElementById("reelVideo");
    if (video) video.pause();
    if (modal) modal.close();
  }

  // --- App Detail Modal ---
  openAppDetails(appId) {
    const app = PLATFORM_DATA.applications.find(a => a.id === appId);
    if (!app) return;

    const modal = document.getElementById("appDetailModal");
    document.getElementById("appModalIcon").textContent = app.name.split(" ").map(w => w[0]).slice(0, 3).join("");
    document.getElementById("appModalName").textContent = app.name;
    document.getElementById("appModalVer").textContent = `${app.version} • ${app.tagline}`;
    document.getElementById("appModalDesc").textContent = app.description;

    const featList = document.getElementById("appModalFeaturesList");
    featList.innerHTML = app.features.map(f => `<li>${f}</li>`).join("");

    const platList = document.getElementById("appModalPlatforms");
    platList.innerHTML = app.platforms.map(p => `<span class="tech-tag">${p}</span>`).join("");

    const dlBtn = document.getElementById("appModalDownloadBtn");
    dlBtn.onclick = () => {
      this.triggerDownload(app.name, app.version);
      this.closeAppModal();
    };

    if (modal) modal.showModal();
  }

  closeAppModal() {
    const modal = document.getElementById("appDetailModal");
    if (modal) modal.close();
  }

  // --- Service Quotation Helper ---
  openServiceQuote(serviceName) {
    this.openInquiryModal();
    const serviceSelect = document.getElementById("contactService");
    if (serviceSelect) {
      for (let i = 0; i < serviceSelect.options.length; i++) {
        if (serviceSelect.options[i].text.toLowerCase().includes(serviceName.toLowerCase())) {
          serviceSelect.selectedIndex = i;
          break;
        }
      }
    }
    const messageField = document.getElementById("contactMessage");
    if (messageField) {
      messageField.placeholder = `Tell us your vision for ${serviceName}, scope, target deadlines, and deliverables...`;
      messageField.focus();
    }
  }

  // --- Universal Search (Cmd + K) ---
  openSearch() {
    const modal = document.getElementById("searchModal");
    const input = document.getElementById("globalSearchInput");
    if (modal) modal.showModal();
    if (input) {
      input.value = "";
      input.focus();
      this.updateSearchResults("");
    }
  }

  closeSearch() {
    const modal = document.getElementById("searchModal");
    if (modal) modal.close();
  }

  updateSearchResults(query) {
    const container = document.getElementById("globalSearchResultsList");
    if (!container) return;

    const q = query.toLowerCase().trim();
    const results = [];

    PLATFORM_DATA.brands.forEach(b => {
      if (!q || b.name.toLowerCase().includes(q) || b.description.toLowerCase().includes(q)) {
        results.push({
          type: "Brand",
          title: b.name,
          subtitle: b.tagline,
          action: () => {
            this.closeSearch();
            this.navigateToBrandShop(b.name);
          }
        });
      }
    });

    PLATFORM_DATA.products.forEach(p => {
      if (!q || p.title.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)) {
        results.push({
          type: "Product",
          title: `${p.title} — $${p.price.toFixed(2)}`,
          subtitle: `Brand: ${p.brand} (${p.category})`,
          action: () => {
            this.closeSearch();
            this.openProductModal(p.id);
          }
        });
      }
    });

    PLATFORM_DATA.applications.forEach(a => {
      if (!q || a.name.toLowerCase().includes(q) || a.description.toLowerCase().includes(q)) {
        results.push({
          type: "Software",
          title: `${a.name} (${a.version})`,
          subtitle: a.tagline,
          action: () => {
            this.closeSearch();
            this.openAppDetails(a.id);
          }
        });
      }
    });

    if (results.length === 0) {
      container.innerHTML = `
        <div style="padding: 24px; text-align: center; color: var(--text-secondary); font-size: 0.88rem;">
          No items found matching "${query}". Try searching "Aura", "Lamp", "Suite", or "Audio".
        </div>
      `;
      return;
    }

    container.innerHTML = results.slice(0, 8).map((res, idx) => `
      <div class="search-result-item" data-idx="${idx}">
        <span class="search-result-type-badge">${res.type}</span>
        <div class="search-result-info">
          <strong>${res.title}</strong>
          <span>${res.subtitle}</span>
        </div>
      </div>
    `).join("");

    container.querySelectorAll(".search-result-item").forEach((item, idx) => {
      item.addEventListener("click", () => results[idx].action());
    });
  }

  // --- Notification Toast ---
  showToast(title, message) {
    const toast = document.getElementById("toastNotification");
    const toastTitle = document.getElementById("toastTitle");
    const toastMsg = document.getElementById("toastMessage");

    if (!toast) return;

    toastTitle.textContent = title;
    toastMsg.textContent = message;
    toast.classList.add("active");

    if (this._toastTimer) clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      toast.classList.remove("active");
    }, 3800);
  }

  // --- Send a Message Modal (Delivers to Admin Side via BoaMessaging) ---
  openSendMessageModal() {
    const modal = document.getElementById("sendMessageModal");
    if (modal) {
      modal.showModal();
      const nameInput = document.getElementById("msgFullName");
      if (nameInput) nameInput.focus();
    }
  }

  closeSendMessageModal() {
    const modal = document.getElementById("sendMessageModal");
    if (modal) modal.close();
  }

  resetSendMessageForm() {
    const form = document.getElementById("sendMessageForm");
    if (form) form.reset();
    const nameInput = document.getElementById("msgFullName");
    if (nameInput) nameInput.focus();
  }

  handleSendMessageSubmit(event) {
    event.preventDefault();
    const nameInput = document.getElementById("msgFullName");
    const phoneInput = document.getElementById("msgPhoneNumber");
    const bodyInput = document.getElementById("msgBodyText");

    const fullName = nameInput ? nameInput.value.trim() : "";
    const phoneNumber = phoneInput ? phoneInput.value.trim() : "";
    const messageText = bodyInput ? bodyInput.value.trim() : "";
    if (!fullName || !messageText) return;

    this.messaging.createThread({
      subject: "Direct Message",
      initialMessage: messageText,
      userName: fullName,
      userPhone: phoneNumber
    });

    const form = document.getElementById("sendMessageForm");
    if (form) form.reset();
    this.closeSendMessageModal();
    this.showToast("Message Sent", `Thanks, ${fullName}! Your message has been sent to the Admin Side.`);
  }

  // --- Setup Event Listeners ---
  setupEventListeners() {
    const toggleThemeBtn = document.getElementById("toggleThemeBtn");
    if (toggleThemeBtn) toggleThemeBtn.addEventListener("click", () => this.toggleTheme());

    const toggleFrameBtn = document.getElementById("toggleFrameBtn");
    if (toggleFrameBtn) toggleFrameBtn.addEventListener("click", () => this.toggleFullscreen());

    const searchTriggerBtn = document.getElementById("searchTriggerBtn");
    if (searchTriggerBtn) searchTriggerBtn.addEventListener("click", () => this.openSearch());

    const globalSearchInput = document.getElementById("globalSearchInput");
    if (globalSearchInput) {
      globalSearchInput.addEventListener("input", (e) => this.updateSearchResults(e.target.value));
    }

    const cartTriggerBtn = document.getElementById("cartTriggerBtn");
    if (cartTriggerBtn) cartTriggerBtn.addEventListener("click", () => this.openCart());

    const brandPills = document.querySelectorAll("#brandFilterPills .pill-filter");
    brandPills.forEach(pill => {
      pill.addEventListener("click", () => {
        const brand = pill.getAttribute("data-brand");
        this.filterByBrand(brand);
      });
    });

    const shopSearch = document.getElementById("shopSearchInput");
    if (shopSearch) {
      shopSearch.addEventListener("input", (e) => {
        this.searchQuery = e.target.value;
        this.renderProducts();
      });
    }

    const catSelect = document.getElementById("categorySelect");
    if (catSelect) {
      catSelect.addEventListener("change", (e) => {
        this.activeCategoryFilter = e.target.value;
        this.renderProducts();
      });
    }

    const chips = document.querySelectorAll("#flagshipPlatformChips .chip");
    const flagshipBtnText = document.getElementById("flagshipBtnText");
    chips.forEach(chip => {
      chip.addEventListener("click", () => {
        chips.forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        const plat = chip.getAttribute("data-platform");
        this.activePlatform = plat;

        const platformMap = {
          win: "Download for Windows (.exe)",
          mac: "Download for macOS (.dmg)",
          linux: "Download for Linux (.AppImage)",
          web: "Launch Cloud Web Edition"
        };
        if (flagshipBtnText) flagshipBtnText.textContent = platformMap[plat] || "Download Application";
      });
    });

    const sendMessageModal = document.getElementById("sendMessageModal");
    if (sendMessageModal) {
      sendMessageModal.addEventListener("click", (e) => {
        if (e.target === sendMessageModal) {
          this.closeSendMessageModal();
        }
      });
    }

    // Global Keyboard Shortcuts
    window.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        this.openSearch();
      }
      if (e.key === "Escape") {
        this.closeSearch();
        this.closeProductModal();
        this.closeInquiryModal();
        this.closeSendMessageModal();
        this.closeShowreelModal();
        this.closeAppModal();
        this.closeCart();
      }
    });
  }
}

// Instantiate Global Controller on DOM Loaded
let appState;
document.addEventListener("DOMContentLoaded", () => {
  appState = new AppState();
  window.appState = appState;
});
