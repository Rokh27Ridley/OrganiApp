import { Providers, formatMoney, currencySymbol } from "./data.js";
import { icons } from "./icons.js";

/* ============================================================
   i18n
   ============================================================ */
const I18N = {
  es: {
    brand: "OrganiApp",
    slogan: "Organiza sin fronteras, celebra sin límites.",
    tagline: "La plataforma global para organizar y agendar eventos, conectando organizadores con una red mundial de proveedores.",
    nav: { home: "Inicio", explore: "Explorar", guests: "Invitados", about: "Nosotros", book: "Reservar" },
    footer: {
      tagline: "Organiza sin fronteras, celebra sin límites.",
      product: "Producto", explore: "Explorar proveedores", booking: "Reservas", guests: "Gestión de invitados",
      privacy: "Privacidad", policy: "Política de privacidad", gdpr: "GDPR", ccpa: "CCPA",
      company: "Compañía", aboutUs: "Sobre nosotros", security: "Seguridad",
      rights: "Todos los derechos reservados."
    },
    localeName: { es: "Español", en: "English" },
    hero: {
      eyebrow: "Plataforma global de eventos",
      title1: "Organiza eventos ",
      titleAccent: "sin fronteras",
      title2: ", celebra sin límites.",
      sub: "Encuentra espacios y proveedores en todo el mundo, gestiona tus invitados y emite boletos digitales: todo desde una sola plataforma intuitiva.",
      searchPlaceholder: "Ciudad, país o región",
      searchLabel: "Ubicación",
      typeLabel: "Tipo de evento",
      typeAll: "Todos",
      dateLabel: "Fecha",
      searchBtn: "Buscar",
      stat1: "Países conectados", stat2: "Proveedores verificados", stat3: "Eventos organizados"
    },
    home: {
      featTitle: "Todo tu evento, en un solo lugar",
      featSub: "Cada paso de la organización, digitalizado y simplificado.",
      f1t: "Busca y reserva espacios", f1d: "Explora salones y locaciones verificadas con disponibilidad en tiempo real.",
      f2t: "Contrata servicios", f2d: "Catering, música, fotografía y más, con precios y reseñas claras.",
      f3t: "Gestiona invitados", f3d: "Crea listas, envía invitaciones digitales y controla las confirmaciones.",
      f4t: "Boletos digitales", f4d: "Emite boletos seguros y recibe pagos con múltiples métodos.",
      howTitle: "Cómo funciona",
      howSub: "De la idea a la celebración en cuatro pasos.",
      h1t: "Busca", h1d: "Filtra por ubicación, fecha, capacidad y presupuesto.",
      h2t: "Reserva", h2d: "Elige fecha y hora con calendario de disponibilidad.",
      h3t: "Invita", h3d: "Envía invitaciones digitales y sigue las confirmaciones.",
      h4t: "Celebra", h4d: "Recibe tus boletos y organiza tu evento sin fricción.",
      ctaTitle: "¿Listo para organizar tu próximo evento?",
      ctaSub: "Únete a miles de organizadores y proveedores alrededor del mundo.",
      ctaBtn: "Explorar proveedores"
    },
    explore: {
      title: "Encuentra al proveedor perfecto",
      sub: "Busca en una red mundial de salones, catering, música y fotografía con filtros para encontrar la opción ideal.",
      loc: "Ubicación", type: "Tipo de evento", date: "Fecha", capacity: "Capacidad mínima", budget: "Presupuesto máximo",
      apply: "Aplicar filtros", clear: "Limpiar", allTypes: "Todos",
      results: "resultados", resultsFor: "resultados encontrados", noResultsTitle: "Sin resultados",
      noResults: "Prueba ajustar tus filtros o ampliar tu búsqueda.",
      per: "/ evento", availNow: "Disponible", book: "Reservar", capacityUnit: "hasta", guestWord: "invitados",
      typeName: { salones: "Salones", catering: "Catering", musica: "Música", fotografia: "Fotografía" }
    },
    booking: {
      title: "Reserva tu evento",
      sub: "Elige la fecha y hora según la disponibilidad en tiempo real del proveedor.",
      availLegend: "Disponible", pickedLegend: "Tu selección", offLegend: "Reservado",
      stepDate: "Elige fecha", stepTime: "Elige hora", stepDetails: "Detalles",
      guests: "Número de invitados", timePicked: "Hora", datePicked: "Fecha",
      summaryTitle: "Resumen de tu reserva", provider: "Proveedor", date: "Fecha", time: "Hora", guests: "Invitados",
      service: "Servicio", capacity: "Capacidad", price: "Precio", addonsTitle: "Servicios adicionales",
      addon1: "Decoración", addon2: "Música en vivo", addon3: "Fotografía",
      addonNote: "Selecciona servicios adicionales para tu evento.",
      continueBtn: "Continuar a invitados",
      fee: "Cargo por servicio", tax: "Impuestos",
      chooseDate: "Selecciona una fecha disponible para continuar.",
      chooseTime: "Selecciona una hora para continuar.",
      invalidGuests: "Introduce un número válido de invitados.",
      added: "Reserva agregada. Ahora gestiona tus invitados."
    },
    guests: {
      title: "Gestiona tus invitados",
      sub: "Crea tu lista y envía invitaciones digitales a todos tus contactos.",
      addTitle: "Agregar invitado", name: "Nombre completo", email: "Correo electrónico", phone: "Teléfono (opcional)",
      addBtn: "Agregar a la lista", guestsTitle: "Lista de invitados",
      invited: "Invitado(s)", confirmed: "Confirmados", declined: "Rechazados", pending: "Pendiente",
      confirmedStatus: "Confirmado", declinedStatus: "Rechazado", invitedStatus: "Invitación enviada",
      sendAll: "Enviar invitaciones", sending: "Enviando...", sent: "Invitaciones enviadas a",
      guestListBtn: "Continuar al pago",
      empty: "Aún no tienes invitados. Agrega a tus contactos arriba.",
      needGuest: "Agrega al menos un invitado para enviar invitaciones.",
      requiredFields: "Nombre y correo son obligatorios.",
      remove: "Quitar"
    },
    checkout: {
      title: "Pago", sub: "Completa tu reserva con un método de pago seguro.",
      methodTitle: "Método de pago",
      card: "Tarjeta", cardSub: "Crédito / débito",
      transfer: "Transferencia", transferSub: "Bancaria",
      wallet: "Billetera digital", walletSub: "Google Pay / Apple Pay",
      cardNum: "Número de tarjeta", cardName: "Nombre en la tarjeta", expiry: "Vencimiento", cvv: "CVV",
      bankName: "Banco", bankNum: "Número de cuenta", swift: "Código SWIFT",
      walletMsg: "Serás redirigido a tu billetera para confirmar el pago.",
      payBtn: "Pagar", orderTitle: "Tu orden", service: "Servicio", date: "Fecha", time: "Hora", guests: "Invitados",
      addons: "Adicionales", fee: "Cargo por servicio", tax: "Impuestos", total: "Total",
      secure: "Pago cifrado y seguro. Protegemos tus datos.",
      paying: "Procesando pago...",
      receiptTitle: "¡Pago confirmado!",
      receiptSub: "Tu reserva y boletos digitales han sido emitidos.",
      orderId: "N.º de orden", paid: "Método de pago", amount: "Total pagado",
      another: "Organizar otro evento", download: "Descargar boletos",
      noBooking: "Aún no has reservado. Explora proveedores para comenzar."
    },
    about: {
      title: "Nosotros",
      sub: "Creamos la plataforma que conecta a organizadores con una red global de proveedores para que cada celebración sea inolvidable.",
      missionTitle: "Misión",
      mission: "Digitalizar y simplificar cada paso de la organización de un evento, desde la búsqueda y reserva de espacios hasta la emisión de boletos, conectando a organizadores con proveedores de todo el mundo.",
      visionTitle: "Visión",
      vision: "Ser la plataforma global líder en agendamiento de eventos, donde organizar sin fronteras sea tan simple como celebrar sin límites.",
      valuesTitle: "Nuestros valores",
      v1t: "Integridad", v1d: "Actuamos con transparencia y honestidad en cada interacción.",
      v2t: "Seguridad y privacidad", v2d: "Protegemos tus datos con los más altos estándares.",
      v3t: "Innovación continua", v3d: "Mejoramos constantemente nuestra tecnología.",
      v4t: "Inclusividad", v4d: "Creamos experiencias para todas las personas y culturas.",
      v5t: "Flexibilidad", v5d: "Nos adaptamos a las necesidades de cada evento."
    },
    privacy: {
      title: "Privacidad y cumplimiento",
      sub: "En OrganiApp tus datos son tuyos. Cumplimos con los estándares globales de protección de datos.",
      intro: "Esta política explica qué datos recopilamos, cómo los usamos y tus derechos. Nos alineamos con el Reglamento General de Protección de Datos (GDPR) de la Unión Europea y la California Consumer Privacy Act (CCPA).",
      c1t: "Datos que recopilamos", c1: "Solo recopilamos la información necesaria para la organización de tu evento: datos de contacto, detalles de la reserva, preferencias de pago y métricas de uso anónimas.",
      c2t: "Cómo usamos tus datos", c2: "Usamos tus datos para gestionar reservas, procesar pagos, enviar invitaciones y mejorar nuestros servicios. Nunca vendemos tus datos personales.",
      c3t: "Tus derechos", c3: "Tienes derecho a acceder, corregir, eliminar y portar tus datos, así como a oponerte a su uso. Puedes ejercer estos derechos en cualquier momento.",
      c4t: "Seguridad", c4: "Implementamos cifrado en tránsito y en reposo, auditorías de seguridad regulares y controles de acceso estrictos para proteger tu información.",
      rightsTitle: "Estándares de cumplimiento"
    },
    toast: { copied: "Listo" },
    shared: { from: "desde" }
  },
  en: {
    brand: "OrganiApp",
    slogan: "Organize without borders, celebrate without limits.",
    tagline: "The global platform to plan and schedule events, connecting organizers with a worldwide network of providers.",
    nav: { home: "Home", explore: "Explore", guests: "Guests", about: "About", book: "Book" },
    footer: {
      tagline: "Organize without borders, celebrate without limits.",
      product: "Product", explore: "Explore providers", booking: "Bookings", guests: "Guest management",
      privacy: "Privacy", policy: "Privacy policy", gdpr: "GDPR", ccpa: "CCPA",
      company: "Company", aboutUs: "About us", security: "Security",
      rights: "All rights reserved."
    },
    localeName: { es: "Español", en: "English" },
    hero: {
      eyebrow: "Global event platform",
      title1: "Organize events ",
      titleAccent: "without borders",
      title2: ", celebrate without limits.",
      sub: "Find venues and providers worldwide, manage your guests and issue digital tickets: all from one intuitive platform.",
      searchPlaceholder: "City, country or region",
      searchLabel: "Location",
      typeLabel: "Event type",
      typeAll: "All",
      dateLabel: "Date",
      searchBtn: "Search",
      stat1: "Countries connected", stat2: "Verified providers", stat3: "Events organized"
    },
    home: {
      featTitle: "Your whole event, in one place",
      featSub: "Every step of organizing, digitized and simplified.",
      f1t: "Find & book venues", f1d: "Explore verified venues and locations with real-time availability.",
      f2t: "Hire services", f2d: "Catering, music, photography and more with clear pricing and reviews.",
      f3t: "Manage guests", f3d: "Create lists, send digital invitations and track RSVPs.",
      f4t: "Digital tickets", f4d: "Issue secure tickets and get paid with multiple methods.",
      howTitle: "How it works",
      howSub: "From idea to celebration in four steps.",
      h1t: "Search", h1d: "Filter by location, date, capacity and budget.",
      h2t: "Book", h2d: "Pick date and time with an availability calendar.",
      h3t: "Invite", h3d: "Send digital invitations and follow confirmations.",
      h4t: "Celebrate", h4d: "Receive your tickets and organize frictionlessly.",
      ctaTitle: "Ready to plan your next event?",
      ctaSub: "Join thousands of organizers and providers around the world.",
      ctaBtn: "Explore providers"
    },
    explore: {
      title: "Find the perfect provider",
      sub: "Search a worldwide network of venues, catering, music and photography with filters to find the ideal match.",
      loc: "Location", type: "Event type", date: "Date", capacity: "Min. capacity", budget: "Max. budget",
      apply: "Apply filters", clear: "Clear", allTypes: "All",
      results: "results", resultsFor: "results found", noResultsTitle: "No results",
      noResults: "Try adjusting your filters or broadening your search.",
      per: "/ event", availNow: "Available", book: "Book", capacityUnit: "up to", guestWord: "guests",
      typeName: { salones: "Venues", catering: "Catering", musica: "Music", fotografia: "Photography" }
    },
    booking: {
      title: "Book your event",
      sub: "Choose the date and time based on the provider's real-time availability.",
      availLegend: "Available", pickedLegend: "Your pick", offLegend: "Booked",
      stepDate: "Pick date", stepTime: "Pick time", stepDetails: "Details",
      guests: "Number of guests", timePicked: "Time", datePicked: "Date",
      summaryTitle: "Booking summary", provider: "Provider", date: "Date", time: "Time", guests: "Guests",
      service: "Service", capacity: "Capacity", price: "Price", addonsTitle: "Additional services",
      addon1: "Decoration", addon2: "Live music", addon3: "Photography",
      addonNote: "Select additional services for your event.",
      continueBtn: "Continue to guests",
      fee: "Service fee", tax: "Taxes",
      chooseDate: "Select an available date to continue.",
      chooseTime: "Select a time to continue.",
      invalidGuests: "Enter a valid number of guests.",
      added: "Booking added. Now manage your guests."
    },
    guests: {
      title: "Manage your guests",
      sub: "Create your list and send digital invitations to all your contacts.",
      addTitle: "Add guest", name: "Full name", email: "Email", phone: "Phone (optional)",
      addBtn: "Add to list", guestsTitle: "Guest list",
      invited: "Invited", confirmed: "Confirmed", declined: "Declined", pending: "Pending",
      confirmedStatus: "Confirmed", declinedStatus: "Declined", invitedStatus: "Invitation sent",
      sendAll: "Send invitations", sending: "Sending...", sent: "Invitations sent to",
      guestListBtn: "Continue to payment",
      empty: "You have no guests yet. Add your contacts above.",
      needGuest: "Add at least one guest to send invitations.",
      requiredFields: "Name and email are required.",
      remove: "Remove"
    },
    checkout: {
      title: "Payment", sub: "Complete your booking with a secure payment method.",
      methodTitle: "Payment method",
      card: "Card", cardSub: "Credit / debit",
      transfer: "Bank transfer", transferSub: "Wire transfer",
      wallet: "Digital wallet", walletSub: "Google Pay / Apple Pay",
      cardNum: "Card number", cardName: "Name on card", expiry: "Expiry", cvv: "CVV",
      bankName: "Bank", bankNum: "Account number", swift: "SWIFT code",
      walletMsg: "You will be redirected to your wallet to confirm the payment.",
      payBtn: "Pay", orderTitle: "Your order", service: "Service", date: "Date", time: "Time", guests: "Guests",
      addons: "Add-ons", fee: "Service fee", tax: "Taxes", total: "Total",
      secure: "Encrypted and secure payment. We protect your data.",
      paying: "Processing payment...",
      receiptTitle: "Payment confirmed!",
      receiptSub: "Your booking and digital tickets have been issued.",
      orderId: "Order no.", paid: "Payment method", amount: "Total paid",
      another: "Plan another event", download: "Download tickets",
      noBooking: "You haven't booked yet. Explore providers to get started."
    },
    about: {
      title: "About us",
      sub: "We build the platform that connects organizers with a global network of providers so every celebration is unforgettable.",
      missionTitle: "Mission",
      mission: "To digitize and simplify every step of event planning, from finding and booking venues to issuing tickets, connecting organizers with providers worldwide.",
      visionTitle: "Vision",
      vision: "To be the leading global event-scheduling platform, where organizing without borders is as simple as celebrating without limits.",
      valuesTitle: "Our values",
      v1t: "Integrity", v1d: "We act with transparency and honesty in every interaction.",
      v2t: "Security & privacy", v2d: "We protect your data with the highest standards.",
      v3t: "Continuous innovation", v3d: "We constantly improve our technology.",
      v4t: "Inclusivity", v4d: "We create experiences for all people and cultures.",
      v5t: "Flexibility", v5d: "We adapt to the needs of every event."
    },
    privacy: {
      title: "Privacy & compliance",
      sub: "At OrganiApp your data is yours. We comply with global data protection standards.",
      intro: "This policy explains what data we collect, how we use it and your rights. We align with the European Union's General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA).",
      c1t: "Data we collect", c1: "We only collect the information needed to organize your event: contact details, booking details, payment preferences and anonymous usage metrics.",
      c2t: "How we use your data", c2: "We use your data to manage bookings, process payments, send invitations and improve our services. We never sell your personal data.",
      c3t: "Your rights", c3: "You have the right to access, correct, delete and port your data, as well as to object to its use. You can exercise these rights at any time.",
      c4t: "Security", c4: "We implement encryption in transit and at rest, regular security audits and strict access controls to protect your information.",
      rightsTitle: "Compliance standards"
    },
    toast: { copied: "Done" },
    shared: { from: "from" }
  }
};

/* ============================================================
   State
   ============================================================ */
const state = {
  lang: "es",
  view: "home",
  filters: { loc: "", type: "all", date: "", capacity: "", budget: "" },
  selected: null,             // provider
  booking: null,              // { provider, date, time, guests, addons: [] }
  guests: [],                 // [{name,email,phone,status}]
  payment: "card",
  orderId: null
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const app = $("#app");
let lang = () => I18N[state.lang];
const t = (k) => k.split(".").reduce((o, i) => (o ? o[i] : undefined), lang());

/* ============================================================
   Currency formatting
   ============================================================ */
function money(n) {
  return formatMoney(n, state.lang);
}

/* ============================================================
   Router
   ============================================================ */
const routes = {
  home: renderHome,
  explorar: renderExplore,
  reserva: renderBooking,
  invitados: renderGuests,
  pago: renderCheckout,
  nosotros: renderAbout,
  privacidad: renderPrivacy
};

function go(view) {
  state.view = view;
  const head = { explorar: "explore", invitados: "guests", nosotros: "about" }[view] || null;
  render();
  if (head) setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 10);
  else window.scrollTo(0, 0);
  document.querySelector(".locale-menu")?.classList.remove("open");
  closeMobileNav();
}

function render() {
  renderStatic();
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  app.innerHTML = routes[state.view]();
  const viewEl = $("#app > .view");
  if (viewEl) viewEl.classList.add("active");
  bindView();
  updateNav();
}

function updateNav() {
  $$(".nav-link").forEach(a => {
    a.classList.toggle("active", a.dataset.nav === state.view);
  });
}

/* ============================================================
   Static header/footer + locale
   ============================================================ */
function renderStatic() {
  $$("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (key) el.textContent = t(key);
  });
  $("#localeCurrent").textContent = state.lang.toUpperCase();
  $$(".footer-col a, .brand").forEach(() => {});
}

function applyLanguage(l) {
  state.lang = l;
  document.documentElement.lang = l;
  renderStatic();
  if (state.view === "explorar" || state.view === "reserva") {
    render();
  } else {
    app.innerHTML = routes[state.view]();
    bindView();
  }
}

/* ============================================================
   Icon helpers
   ============================================================ */
function featIcon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
}

/* ============================================================
   HOME
   ============================================================ */
function renderHome() {
  const L = lang();
  const locs = allLocations();
  return `
  <section class="hero">
    <div class="container hero-grid">
      <div>
        <span class="eyebrow"><span class="dot"></span>${L.hero.eyebrow}</span>
        <h1>${L.hero.title1}<span class="accent">${L.hero.titleAccent}</span>${L.hero.title2}</h1>
        <p class="sub">${L.hero.sub}</p>
        <div class="slogan">${L.slogan}</div>
        <form class="hero-search" id="heroSearch">
          <div class="search-field">
            <label for="heroLoc">${L.hero.searchLabel}</label>
            <select id="heroLoc">
              <option value="">${L.hero.searchPlaceholder}</option>
              ${locs.map(l => `<option value="${l}">${l}</option>`).join("")}
            </select>
          </div>
          <div class="search-field">
            <label for="heroType">${L.hero.typeLabel}</label>
            <select id="heroType">
              <option value="all">${L.hero.typeAll}</option>
              ${typeOptions(L)}
            </select>
          </div>
          <div class="search-field">
            <label for="heroDate">${L.hero.dateLabel}</label>
            <input type="date" id="heroDate" />
          </div>
          <button class="btn btn-primary" type="submit">${L.hero.searchBtn}</button>
        </form>
        <div class="stats">
          <div class="stat"><div class="stat-num">120+</div><div class="stat-label">${L.hero.stat1}</div></div>
          <div class="stat"><div class="stat-num">15k+</div><div class="stat-label">${L.hero.stat2}</div></div>
          <div class="stat"><div class="stat-num">2M+</div><div class="stat-label">${L.hero.stat3}</div></div>
        </div>
      </div>
      <div class="hero-art">
        <div class="float-tag ft-1"><span class="ic">${iconPin()}</span><div><strong>${L.shared.from} ${money(199)}</strong><span>${L.explore.availNow} · 24/7</span></div></div>
        <div class="hero-card">
          <div class="hc-top"><span>${L.home.f4t}</span><span>★★★★★</span></div>
          <div class="hc-price">${money(249)}</div>
          <div class="hc-title">${L.hero.stat2}</div>
          <div class="hc-barline">${[40,65,52,80,58,90,70,62,84,74,96,88].map(h => `<div class="hc-bar" style="height:${h}%"></div>`).join("")}</div>
          <div class="hc-chips"><span class="hc-chip">${L.explore.typeName.salones}</span><span class="hc-chip">${L.explore.typeName.catering}</span><span class="hc-chip">${L.explore.typeName.musica}</span></div>
        </div>
        <div class="float-tag ft-2"><span class="ic">${iconTicket()}</span><div><strong>${money(149)}</strong><span>${L.explore.availNow}</span></div></div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head center">
        <span class="kicker">${L.hero.eyebrow}</span>
        <h2>${L.home.featTitle}</h2>
        <p>${L.home.featSub}</p>
      </div>
      <div class="feature-grid">
        ${[
          ["feat-search", "f1t", "f1d"],
          ["feat-service", "f2t", "f2d"],
          ["feat-guests", "f3t", "f3d"],
          ["feat-ticket", "f4t", "f4d"]
        ].map(([ic, ti, di]) => `
          <div class="feature-card">
            <div class="feat-ic">${featIcon(ic)}</div>
            <h3>${L.home[ti]}</h3>
            <p>${L.home[di]}</p>
          </div>`).join("")}
      </div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="container">
      <div class="section-head center">
        <span class="kicker">${L.home.howTitle}</span>
        <h2>${L.home.howTitle}</h2>
        <p>${L.home.howSub}</p>
      </div>
      <div class="steps">
        ${[["h1t","h1d"],["h2t","h2d"],["h3t","h3d"],["h4t","h4d"]].map(([ti,di]) => `
          <div class="step"><h3>${L.home[ti]}</h3><p>${L.home[di]}</p></div>`).join("")}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head center">
        <h2>${L.home.ctaTitle}</h2>
        <p>${L.home.ctaSub}</p>
      </div>
      <div style="text-align:center;margin-top:24px">
        <button class="btn btn-gold" data-nav-btn="explorar">${L.home.ctaBtn}</button>
      </div>
    </div>
  </section>`;
}

function iconPin() { return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`; }
function iconTicket() { return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 9a3 3 0 0 0 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2M13 17v2M13 11v2"/></svg>`; }

/* ============================================================
   HELPERS
   ============================================================ */
function typeOptions(L) {
  return ["salones", "catering", "musica", "fotografia"]
    .map(ty => `<option value="${ty}">${L.explore.typeName[ty]}</option>`).join("");
}
function allLocations() {
  const s = new Set();
  Providers.forEach(p => s.add(p.location));
  return [...s].sort();
}
function providerTypeName(p, L) {
  return L.explore.typeName[p.type] || p.type;
}
function providerIcon(type) {
  const m = { salones: "🏛", catering: "🍽", musica: "🎵", fotografia: "📷" };
  return m[type] || "✨";
}
function nextMonthFirst() {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

/* ============================================================
   EXPLORE
   ============================================================ */
function renderExplore() {
  const L = lang();
  const locs = allLocations();
  const f = state.filters;
  return `
  <div class="container">
    <div class="page-head">
      <h1>${L.explore.title}</h1>
      <p>${L.explore.sub}</p>
    </div>
    <form class="filters" id="filtersForm">
      <div class="filter-field">
        <label>${L.explore.loc}</label>
        <select id="fLoc">
          <option value="">${L.hero.searchPlaceholder}</option>
          ${locs.map(l => `<option value="${l}" ${f.loc===l?"selected":""}>${l}</option>`).join("")}
        </select>
      </div>
      <div class="filter-field">
        <label>${L.explore.type}</label>
        <select id="fType">
          <option value="all">${L.explore.allTypes}</option>
          ${typeOptions(L).replace(/selected/g, "")}
        </select>
      </div>
      <div class="filter-field">
        <label>${L.explore.date}</label>
        <input type="date" id="fDate" value="${f.date}" />
      </div>
      <div class="filter-field">
        <label>${L.explore.capacity}</label>
        <input type="number" id="fCap" min="1" placeholder="50" value="${f.capacity}" />
      </div>
      <div class="filter-field">
        <label>${L.explore.budget}</label>
        <input type="number" id="fBudget" min="0" placeholder="2000" value="${f.budget}" />
      </div>
      <div class="filters-actions">
        <button type="button" class="btn btn-ghost" id="clearFilters">${L.explore.clear}</button>
        <button type="submit" class="btn btn-primary filter-apply">${L.explore.apply}</button>
      </div>
    </form>
    <div class="results-head">
      <h2>${L.explore.title.split(" ")[0]}</h2>
      <span class="results-count" id="resultsCount"></span>
    </div>
    <div class="providers-grid" id="providersGrid"></div>
    <div class="empty" id="noResults">
      <h3>${L.explore.noResultsTitle}</h3>
      <p>${L.explore.noResults}</p>
    </div>
  </div>`;
}

function bindExplore() {
  $("#filtersForm").addEventListener("submit", e => { e.preventDefault(); applyFilters(); });
  $("#clearFilters").addEventListener("click", () => {
    state.filters = { loc: "", type: "all", date: "", capacity: "", budget: "" };
    render();
  });
  // restore type selection
  $("#fType").value = state.filters.type;
  renderResults();
}

function matchesFilters(p) {
  const f = state.filters;
  if (f.loc && p.location !== f.loc) return false;
  if (f.type !== "all" && p.type !== f.type) return false;
  if (f.capacity && p.capacity < Number(f.capacity)) return false;
  if (f.budget && p.price > Number(f.budget)) return false;
  if (f.date && !p.availability.some(d => d === f.date)) return false;
  return true;
}

function applyFilters() {
  state.filters = {
    loc: $("#fLoc").value,
    type: $("#fType").value,
    date: $("#fDate").value,
    capacity: $("#fCap").value,
    budget: $("#fBudget").value
  };
  renderResults();
}

function renderResults() {
  const L = lang();
  const grid = $("#providersGrid");
  if (!grid) return;
  const results = Providers.filter(matchesFilters);
  grid.innerHTML = results.map(cardHTML).join("");
  $("#resultsCount").textContent = `${results.length} ${results.length === 1 ? L.explore.results.replace(/s$/, "") : L.explore.results} ${L.explore.resultsFor.split(" ")[1] || ""}`;
  $("#noResults").classList.toggle("show", results.length === 0);
  grid.querySelectorAll("[data-book]").forEach(b => b.addEventListener("click", () => {
    state.selected = Providers.find(p => p.id === b.dataset.book);
    go("reserva");
  }));
}

function cardHTML(p) {
  const L = lang();
  const available = p.availability.length > 0;
  return `
  <article class="provider-card">
    <div class="pc-media">
      <span class="pc-badge">${providerTypeName(p, L)}</span>
      <span class="pc-avail">${available ? `<span class="pulse"></span>${L.explore.availNow}` : ""}</span>
      <div class="pc-icon">${providerIcon(p.type)}</div>
    </div>
    <div class="pc-body">
      <div class="pc-top"><h3>${p.name[state.lang]}</h3></div>
      <div class="pc-loc">${iconPin("14")} ${p.location}</div>
      <div class="pc-tags">${p.tags.map(tag => `<span class="tag">${tag[state.lang]}</span>`).join("")}</div>
      <div class="pc-capacity">${L.explore.capacityUnit} ${p.capacity} ${L.explore.guestWord}</div>
      <div class="pc-bottom">
        <div class="pc-price">${money(p.price)}<span class="per"> ${L.explore.per}</span></div>
        <button class="btn btn-outline btn-sm" data-book="${p.id}">${L.explore.book}</button>
      </div>
    </div>
  </article>`;
}

/* ============================================================
   BOOKING
   ============================================================ */
function renderBooking() {
  const L = lang();
  const p = state.selected;
  if (!p) {
    return `<div class="container section" style="max-width:560px;text-align:center">
      <h1>${L.checkout.noBooking}</h1>
      <div style="margin-top:24px"><button class="btn btn-gold" data-nav-btn="explorar">${L.explore.book}</button></div>
    </div>`;
  }
  const cur = state.booking || { provider: p, date: "", time: "", guests: "", addons: [] };
  if (state.booking) cur.provider = p;
  state.booking = cur;
  const b = state.booking;
  const prices = { decoration: 120, live: 220, photo: 150 };
  const addonLabels = { decoration: L.booking.addon1, live: L.booking.addon2, photo: L.booking.addon3 };
  return `
  <div class="container">
    <div class="page-head">
      <h1>${L.booking.title}</h1>
      <p>${L.booking.sub}</p>
    </div>
    <div class="booking-layout" style="margin-top:28px">
      <div>
        ${renderCalendar()}
        <div class="cal-legend" style="margin-top:16px">
          <span class="lk"><span class="legend-swatch sw-avail"></span>${L.booking.availLegend}</span>
          <span class="lk"><span class="legend-swatch sw-picked"></span>${L.booking.pickedLegend}</span>
          <span class="lk"><span class="legend-swatch sw-off"></span>${L.booking.offLegend}</span>
        </div>
        <div class="time-select">
          <h3>${L.booking.stepTime}</h3>
          <div class="time-slots" id="timeSlots"></div>
        </div>
        <div class="time-select">
          <h3>${L.booking.stepDetails}</h3>
          <div class="field">
            <label>${L.booking.guests}</label>
            <input type="number" id="guestsInput" min="1" max="${p.capacity}" placeholder="100" value="${b.guests}" style="max-width:200px;border:1px solid var(--line);border-radius:9px;padding:12px;background:var(--paper);width:100%"/>
          </div>
          <h3 style="margin-top:16px">${L.booking.addonsTitle}</h3>
          <p style="color:var(--muted);font-size:.88rem;margin-bottom:12px">${L.booking.addonNote}</p>
          <div class="addon-list" id="addonList">
            ${Object.keys(prices).map(k => `
              <label class="tag-check">
                <input type="checkbox" value="${k}" ${b.addons.includes(k)?"checked":""}/>
                <span class="tag" style="padding:10px 14px;cursor:pointer;font-size:.9rem">${addonLabels[k]} · +${money(prices[k])}</span>
              </label>`).join("")}
          </div>
        </div>
      </div>
      <aside class="summary-card">
        <h3>${L.booking.summaryTitle}</h3>
        <div class="summary-item"><span class="k">${L.checkout.service}</span><span class="v">${p.name[state.lang]}</span></div>
        <div class="summary-item"><span class="k">${L.booking.provider}</span><span class="v">${providerTypeName(p, L)}</span></div>
        <div class="summary-item"><span class="k">${L.booking.date}</span><span class="v" id="sumDate">${b.date ? fmtDate(b.date, state.lang) : "—"}</span></div>
        <div class="summary-item"><span class="k">${L.booking.time}</span><span class="v" id="sumTime">${b.time || "—"}</span></div>
        <div class="summary-item"><span class="k">${L.booking.guests}</span><span class="v" id="sumGuests">${b.guests || "—"}</span></div>
        <div class="summary-item"><span class="k">${L.explore.typeName[p.type]}</span><span class="v">${money(p.price)}</span></div>
        <div id="sumAddons"></div>
        <div class="summary-total">
          <span class="t">${L.checkout.total}</span>
          <span class="a" id="sumTotal">${money(sumBooking())}</span>
        </div>
        <button class="btn btn-primary btn-block" style="margin-top:18px" id="continueBook">${L.booking.continueBtn}</button>
        <button class="btn btn-ghost btn-block" style="margin-top:8px" data-nav-btn="explorar">${L.explore.clear}</button>
      </aside>
    </div>
  </div>`;
}

function sumBooking() {
  const p = (state.booking && state.booking.provider) || state.selected;
  if (!p) return 0;
  const b = state.booking || {};
  const addonPrices = { decoration: 120, live: 220, photo: 150 };
  const addons = (b.addons || []).reduce((s, a) => s + addonPrices[a], 0);
  return p.price + addons;
}

function renderCalendar() {
  const L = lang();
  const p = state.selected;
  const b = state.booking;
  const year = (b && b.date) ? new Date(b.date).getFullYear() : (state.calYear || new Date().getFullYear());
  const month = (b && b.date) ? new Date(b.date).getMonth() : (state.calMonth ?? new Date().getMonth());
  state.calYear = year; state.calMonth = month;

  const first = new Date(year, month, 1);
  const startDow = (first.getDay() + 6) % 7; // Monday-first
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  const todayStr = toISO(today);

  const dowNames = state.lang === "es" ? ["Lu","Ma","Mi","Ju","Vi","Sá","Do"] : ["Mo","Tu","We","Th","Fr","Sa","Su"];

  let cells = "";
  for (let i = 0; i < startDow; i++) cells += `<div class="cal-day empty"></div>`;
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const inPast = iso < todayStr;
    const avail = p.availability.includes(iso) && !inPast;
    const picked = b && b.date === iso;
    let cls = "cal-day";
    if (avail) cls += " avail"; else if (picked) cls += " picked"; else if (inPast) cls += " off"; else cls += " off";
    if (iso === todayStr) cls += " today";
    cells += `<div class="${cls}" data-date="${iso}" data-avail="${avail}">${d}</div>`;
  }

  const monthName = new Date(year, month, 1).toLocaleDateString(state.lang === "es" ? "es-ES" : "en-US", { month: "long", year: "numeric" });

  return `
  <div class="calendar">
    <div class="cal-header">
      <span class="cal-title" style="text-transform:capitalize">${monthName}</span>
      <div class="cal-nav">
        <button data-cal-nav="-1" aria-label="Prev">‹</button>
        <button data-cal-nav="1" aria-label="Next">›</button>
      </div>
    </div>
    <div class="cal-grid">
      ${dowNames.map(d => `<div class="cal-dow">${d}</div>`).join("")}
      ${cells}
    </div>
  </div>`;
}

function bindCalendar() {
  const p = state.selected;
  const b = state.booking;
  $$(".cal-day").forEach(day => {
    day.addEventListener("click", () => {
      if (!day.dataset.avail || day.dataset.avail !== "true") return;
      b.date = day.dataset.date;
      b.time = "";
      render();
    });
  });
  $$("[data-cal-nav]").forEach(btn => btn.addEventListener("click", () => {
    state.calMonth += Number(btn.dataset.calNav);
    if (state.calMonth < 0) { state.calMonth = 11; state.calYear--; }
    if (state.calMonth > 11) { state.calMonth = 0; state.calYear++; }
    const keep = state.booking && state.booking.date;
    // keep date if it's still in view
    if (keep) {
      const [yy, mm] = keep.split("-").map(Number);
      if (yy !== state.calYear || mm !== state.calMonth) {
        // don't clear booking date; calendar just moves
      }
    }
    render();
  }));

  // time slots
  const slotBox = $("#timeSlots");
  if (slotBox) {
    if (!b.date) {
      slotBox.innerHTML = `<p style="color:var(--muted)">${t("booking.chooseDate")}</p>`;
    } else {
      const slots = ["09:00","11:00","13:00","15:00","17:00","19:00","21:00"];
      slotBox.innerHTML = slots.map(s => {
        const off = s === "21:00"; // simulate some booked slots
        return `<button class="time-slot ${off ? "off" : ""} ${b.time === s ? "picked" : ""}" data-time="${s}" ${off ? "disabled" : ""}>${s}</button>`;
      }).join("");
    }
  }
  $$(".time-slot:not(.off)").forEach(s => s.addEventListener("click", () => {
    b.time = s.dataset.time;
    render();
  }));

  // addons
  const addonList = $("#addonList");
  if (addonList) {
    $$("input[type=checkbox]", addonList).forEach(cb => cb.addEventListener("change", () => {
      if (cb.checked) b.addons.push(cb.value);
      else b.addons = b.addons.filter(a => a !== cb.value);
      updateBookingSummary();
    }));
  }

  const guestsInput = $("#guestsInput");
  if (guestsInput) {
    guestsInput.addEventListener("input", () => {
      b.guests = guestsInput.value;
      $("#sumGuests").textContent = b.guests || "—";
      $("#sumTotal").textContent = money(sumBooking());
    });
  }

  $("#continueBook").addEventListener("click", () => {
    if (!b.date) { toast(t("booking.chooseDate"), "error"); return; }
    if (!b.time) { toast(t("booking.chooseTime"), "error"); return; }
    if (!b.guests || Number(b.guests) < 1 || Number(b.guests) > p.capacity) { toast(t("booking.invalidGuests"), "error"); return; }
    go("invitados");
  });
}

function updateBookingSummary() {
  const L = lang();
  const p = state.selected;
  const b = state.booking;
  const prices = { decoration: 120, live: 220, photo: 150 };
  const labels = { decoration: L.booking.addon1, live: L.booking.addon2, photo: L.booking.addon3 };
  const box = $("#sumAddons");
  if (box) {
    box.innerHTML = (b.addons || []).map(a => `<div class="summary-item"><span class="k">${labels[a]}</span><span class="v">${money(prices[a])}</span></div>`).join("");
  }
  const total = $("#sumTotal");
  if (total) total.textContent = money(sumBooking());
}

function toISO(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function fmtDate(iso, lang) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(lang === "es" ? "es-ES" : "en-US", { weekday: "short", day: "numeric", month: "short" });
}

/* ============================================================
   GUESTS
   ============================================================ */
function renderGuests() {
  const L = lang();
  return `
  <div class="container">
    <div class="page-head">
      <h1>${L.guests.title}</h1>
      <p>${L.guests.sub}</p>
    </div>
    <div class="guest-layout" style="margin-top:28px">
      <div class="panel">
        <h2>${L.guests.addTitle}</h2>
        <p class="panel-sub">${L.guests.title}</p>
        <form id="guestForm">
          <div class="field"><label>${L.guests.name}</label><input id="gName" required /></div>
          <div class="field-row">
            <div class="field"><label>${L.guests.email}</label><input id="gEmail" type="email" required /></div>
            <div class="field"><label>${L.guests.phone}</label><input id="gPhone" type="tel" /></div>
          </div>
          <button class="btn btn-outline btn-block" type="submit">${L.guests.addBtn}</button>
        </form>
        <div class="send-bar">
          <button class="btn btn-primary" id="sendInvites" style="flex:1">${L.guests.sendAll}</button>
          <button class="btn btn-gold" id="toCheckout" style="flex:1">${L.guests.guestListBtn}</button>
        </div>
      </div>
      <div class="panel">
        <h2>${L.guests.guestsTitle}</h2>
        <p class="panel-sub" id="guestSub">${state.guests.length} ${L.guests.invited}</p>
        <div class="guest-list" id="guestList"></div>
        <div class="guest-stats">
          <div class="gs"><span>${L.guests.invited}</span><strong id="stInv">${state.guests.length}</strong></div>
          <div class="gs"><span>${L.guests.confirmed}</span><strong id="stConf">${state.guests.filter(g => g.status === "confirmed").length}</strong></div>
          <div class="gs"><span>${L.guests.declined}</span><strong id="stDec">${state.guests.filter(g => g.status === "declined").length}</strong></div>
        </div>
      </div>
    </div>
  </div>`;
}

function renderGuestList() {
  const L = lang();
  const box = $("#guestList");
  if (!box) return;
  if (state.guests.length === 0) {
    box.innerHTML = `<div class="empty-guests">${L.guests.empty}</div>`;
  } else {
    box.innerHTML = state.guests.map((g, i) => `
      <div class="guest-item">
        <div class="guest-avatar">${g.name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase()}</div>
        <div class="guest-info"><div class="n">${g.name}</div><div class="e">${g.email}</div></div>
        <span class="guest-status ${g.status === "confirmed" ? "confirmed" : g.status === "declined" ? "declined" : "pending"}">${statusLabel(g.status)}</span>
        <button class="guest-remove" data-remove="${i}" aria-label="${L.guests.remove}">×</button>
      </div>`).join("");
  }
  $("#stInv").textContent = state.guests.length;
  $("#stConf").textContent = state.guests.filter(g => g.status === "confirmed").length;
  $("#stDec").textContent = state.guests.filter(g => g.status === "declined").length;
  $("#guestSub").textContent = `${state.guests.length} ${L.guests.invited}`;
}

function statusLabel(status) {
  return t(`guests.${status === "confirmed" ? "confirmedStatus" : status === "declined" ? "declinedStatus" : "invitedStatus"}`);
}

function bindGuests() {
  renderGuestList();
  $("#guestForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#gName").value.trim();
    const email = $("#gEmail").value.trim();
    if (!name || !email) { toast(t("guests.requiredFields"), "error"); return; }
    state.guests.push({ name, email, phone: $("#gPhone").value.trim(), status: "pending" });
    e.target.reset();
    renderGuestList();
  });
  $("#guestList").querySelectorAll("[data-remove]").forEach(b => b.addEventListener("click", () => {
    state.guests.splice(Number(b.dataset.remove), 1);
    renderGuestList();
  }));
  $("#sendInvites").addEventListener("click", () => {
    if (state.guests.length === 0) { toast(t("guests.needGuest"), "error"); return; }
    const btn = $("#sendInvites");
    btn.disabled = true;
    btn.textContent = t("guests.sending");
    setTimeout(() => {
      state.guests.forEach((g, i) => {
        const r = Math.random();
        g.status = r < 0.7 ? "confirmed" : r < 0.85 ? "declined" : "pending";
      });
      renderGuestList();
      btn.disabled = false;
      btn.textContent = t("guests.sendAll");
      toast(`${t("guests.sent")} ${state.guests.length}`, "success");
    }, 900);
  });
  $("#toCheckout").addEventListener("click", () => go("pago"));
}

/* ============================================================
   CHECKOUT
   ============================================================ */
function renderCheckout() {
  const L = lang();
  if (!state.booking) {
    return `<div class="container section" style="max-width:560px;text-align:center">
      <h1>${L.checkout.noBooking}</h1>
      <div style="margin-top:24px"><button class="btn btn-gold" data-nav-btn="explorar">${L.explore.book}</button></div>
    </div>`;
  }
  const b = state.booking;
  const p = b.provider;
  const addonPrices = { decoration: 120, live: 220, photo: 150 };
  const addonLabels = { decoration: L.booking.addon1, live: L.booking.addon2, photo: L.booking.addon3 };
  const subtotal = sumBooking();
  const fee = Math.round(subtotal * 0.05);
  const tax = Math.round(subtotal * 0.16);
  const total = subtotal + fee + tax;

  return `
  <div class="container">
    <div class="page-head">
      <h1>${L.checkout.title}</h1>
      <p>${L.checkout.sub}</p>
    </div>
    <div class="checkout-layout" style="margin-top:28px">
      <div>
        <div class="panel">
          <h2>${L.checkout.methodTitle}</h2>
          <p class="panel-sub" style="margin-bottom:16px"></p>
          <div class="pay-methods" id="payMethods">
            <div class="pay-method ${state.payment==="card"?"active":""}" data-method="card">
              <span class="pm-check">✓</span>
              <div class="pm-ic">💳</div>
              <div class="pm-name">${L.checkout.card}</div>
              <div class="pm-sub">${L.checkout.cardSub}</div>
            </div>
            <div class="pay-method ${state.payment==="transfer"?"active":""}" data-method="transfer">
              <span class="pm-check">✓</span>
              <div class="pm-ic">🏦</div>
              <div class="pm-name">${L.checkout.transfer}</div>
              <div class="pm-sub">${L.checkout.transferSub}</div>
            </div>
            <div class="pay-method ${state.payment==="wallet"?"active":""}" data-method="wallet">
              <span class="pm-check">✓</span>
              <div class="pm-ic">📱</div>
              <div class="pm-name">${L.checkout.wallet}</div>
              <div class="pm-sub">${L.checkout.walletSub}</div>
            </div>
          </div>
          <div class="pay-form" id="payForm">${payFormHTML()}</div>
          <button class="btn btn-primary btn-block" id="payBtn" style="margin-top:20px">${L.checkout.payBtn} · ${money(total)}</button>
          <p class="secure-note">${featIcon("shield")}<span>${L.checkout.secure}</span></p>
        </div>
      </div>
      <aside class="panel order-box">
        <h2 style="font-size:1.2rem">${L.checkout.orderTitle}</h2>
        <div class="order-item"><span class="k">${L.checkout.service}</span><span>${p.name[state.lang]}</span></div>
        <div class="order-item"><span class="k">${L.checkout.date}</span><span>${fmtDate(b.date, state.lang)}</span></div>
        <div class="order-item"><span class="k">${L.checkout.time}</span><span>${b.time}</span></div>
        <div class="order-item"><span class="k">${L.checkout.guests}</span><span>${b.guests}</span></div>
        <div class="order-item"><span class="k">${L.booking.capacity}</span><span>${p.capacity}</span></div>
        ${(b.addons || []).map(a => `<div class="order-item"><span class="k">${addonLabels[a]}</span><span>${money(addonPrices[a])}</span></div>`).join("")}
        <div class="order-item"><span class="k">${L.booking.service}</span><span>${money(p.price)}</span></div>
        <div class="order-item"><span class="k">${L.checkout.fee}</span><span>${money(fee)}</span></div>
        <div class="order-item"><span class="k">${L.checkout.tax}</span><span>${money(tax)}</span></div>
        <div class="order-total"><span class="t">${L.checkout.total}</span><span class="a">${money(total)}</span></div>
      </aside>
    </div>
  </div>`;
}

function payFormHTML() {
  const L = lang();
  const m = state.payment;
  if (m === "card") {
    return `
      <div class="field"><label>${L.checkout.cardNum}</label><input id="ccNum" placeholder="4242 4242 4242 4242" /></div>
      <div class="field"><label>${L.checkout.cardName}</label><input id="ccName" placeholder="Jane Doe" /></div>
      <div class="field-row row-cols">
        <div class="field"><label>${L.checkout.expiry}</label><input id="ccExp" placeholder="MM/AA" /></div>
        <div class="field"><label>${L.checkout.cvv}</label><input id="ccCvv" placeholder="123" /></div>
      </div>`;
  }
  if (m === "transfer") {
    return `
      <div class="field"><label>${L.checkout.bankName}</label><input id="bkName" /></div>
      <div class="field"><label>${L.checkout.bankNum}</label><input id="bkNum" placeholder="0000 0000 0000" /></div>
      <div class="field"><label>${L.checkout.swift}</label><input id="bkSwift" placeholder="XXXXXX" /></div>`;
  }
  return `<p style="color:var(--muted)">${L.checkout.walletMsg}</p>`;
}

function bindCheckout() {
  const addonPrices = { decoration: 120, live: 220, photo: 150 };
  const L = lang();
  const subtotal = sumBooking();
  const fee = Math.round(subtotal * 0.05);
  const tax = Math.round(subtotal * 0.16);
  const total = subtotal + fee + tax;

  $$(".pay-method").forEach(m => m.addEventListener("click", () => {
    state.payment = m.dataset.method;
    render();
  }));

  $("#payBtn").addEventListener("click", () => {
    const btn = $("#payBtn");
    btn.disabled = true;
    btn.textContent = L.checkout.paying;
    setTimeout(() => {
      state.orderId = "ORG-" + Math.floor(100000 + Math.random() * 900000);
      renderReceipt();
    }, 1400);
  });
}

function renderReceipt() {
  const L = lang();
  const b = state.booking;
  const p = b.provider;
  const subtotal = sumBooking();
  const fee = Math.round(subtotal * 0.05);
  const tax = Math.round(subtotal * 0.16);
  const total = subtotal + fee + tax;
  const methodName = { card: L.checkout.card, transfer: L.checkout.transfer, wallet: L.checkout.wallet }[state.payment];

  app.innerHTML = `
  <div class="view section">
    <div class="container">
      <div class="receipt">
        <div class="receipt-top">
          <div class="check">✓</div>
          <h2>${L.checkout.receiptTitle}</h2>
          <p>${L.checkout.receiptSub}</p>
        </div>
        <div class="receipt-body">
          <div class="receipt-row"><span class="k">${L.checkout.orderId}</span><span>${state.orderId}</span></div>
          <div class="receipt-row"><span class="k">${L.checkout.service}</span><span>${p.name[state.lang]}</span></div>
          <div class="receipt-row"><span class="k">${L.checkout.date}</span><span>${fmtDate(b.date, state.lang)} · ${b.time}</span></div>
          <div class="receipt-row"><span class="k">${L.checkout.guests}</span><span>${b.guests}</span></div>
          <div class="receipt-row"><span class="k">${L.checkout.paid}</span><span>${methodName}</span></div>
          <div class="receipt-row"><span class="k">${L.checkout.amount}</span><span style="font-weight:700">${money(total)}</span></div>
        </div>
        <div class="receipt-footer">
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
            <button class="btn btn-primary btn-sm" data-nav-btn="home">${L.checkout.another}</button>
            <button class="btn btn-outline btn-sm" id="downloadTickets">${L.checkout.download}</button>
          </div>
        </div>
      </div>
    </div>
  </div>`;
  $("#downloadTickets").addEventListener("click", downloadTickets);
}

function downloadTickets() {
  const L = lang();
  const b = state.booking;
  const p = b.provider;
  const text = `OrganiApp — ${L.checkout.receiptTitle}\n${state.orderId}\n${p.name[state.lang]}\n${fmtDate(b.date, state.lang)} · ${b.time}\n${b.guests} ${L.explore.guestWord}\n`;
  const blob = new Blob([text], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `boletos-${state.orderId}.txt`;
  a.click();
  URL.revokeObjectURL(a.href);
  toast(L.checkout.receiptTitle, "success");
}

/* ============================================================
   ABOUT
   ============================================================ */
function renderAbout() {
  const L = lang();
  const values = [
    ["v1t", "v1d", "shield"],
    ["v2t", "v2d", "lock"],
    ["v3t", "v3d", "spark"],
    ["v4t", "v4d", "globe"],
    ["v5t", "v5d", "heart"]
  ];
  return `
  <div class="container">
    <div class="about-hero">
      <span class="kicker">${L.about.title}</span>
      <h1>${L.about.title}</h1>
      <p>${L.about.sub}</p>
    </div>
    <div class="mvv-grid">
      <div class="mvv-card">
        <div class="mvv-ic">${featIcon("target")}</div>
        <h3>${L.about.missionTitle}</h3>
        <p>${L.about.mission}</p>
      </div>
      <div class="mvv-card">
        <div class="mvv-ic">${featIcon("eye")}</div>
        <h3>${L.about.visionTitle}</h3>
        <p>${L.about.vision}</p>
      </div>
      <div class="mvv-card">
        <div class="mvv-ic">${featIcon("spark")}</div>
        <h3>${L.about.valuesTitle}</h3>
        <p>${L.about.valuesTitle}</p>
      </div>
    </div>
    <div class="section-head center" style="margin-top:60px">
      <h2>${L.about.valuesTitle}</h2>
    </div>
    <div class="values-grid">
      ${values.map(([ti, di, ic]) => `
        <div class="value-card">
          <div class="v-ic">${featIcon(ic)}</div>
          <h3>${L.about[ti]}</h3>
          <p>${L.about[di]}</p>
        </div>`).join("")}
    </div>
  </div>`;
}

/* ============================================================
   PRIVACY
   ============================================================ */
function renderPrivacy() {
  const L = lang();
  return `
  <div class="container">
    <div class="page-head" style="text-align:center">
      <h1>${L.privacy.title}</h1>
      <p style="margin:0 auto">${L.privacy.sub}</p>
    </div>
    <div style="margin-top:30px;text-align:center">
      <span class="badge-pill">${featIcon("shield")} GDPR</span>
      <span class="badge-pill">${featIcon("shield")} CCPA</span>
      <span class="badge-pill">${featIcon("shield")} SOC 2</span>
      <span class="badge-pill">${featIcon("shield")} ISO 27001</span>
    </div>
    <div class="privacy-card" style="margin-top:30px">
      <p>${L.privacy.intro}</p>
      <h2>${L.privacy.c1t}</h2>
      <p>${L.privacy.c1}</p>
      <h2>${L.privacy.c2t}</h2>
      <p>${L.privacy.c2}</p>
      <h2>${L.privacy.c3t}</h2>
      <p>${L.privacy.c3}</p>
      <h2>${L.privacy.c4t}</h2>
      <p>${L.privacy.c4}</p>
    </div>
  </div>`;
}

/* ============================================================
   View binding dispatcher
   ============================================================ */
function bindView() {
  $$("[data-nav-btn]").forEach(b => b.addEventListener("click", () => go(b.dataset.navBtn)));
  switch (state.view) {
    case "home": bindHome(); break;
    case "explorar": bindExplore(); break;
    case "reserva": bindCalendar(); break;
    case "invitados": bindGuests(); break;
    case "pago": bindCheckout(); break;
  }
}

function bindHome() {
  $("#heroSearch").addEventListener("submit", e => {
    e.preventDefault();
    state.filters = {
      loc: $("#heroLoc").value,
      type: $("#heroType").value,
      date: $("#heroDate").value,
      capacity: "",
      budget: ""
    };
    go("explorar");
  });
}

/* ============================================================
   Nav + locale + toast
   ============================================================ */
function bindNav() {
  $$("[data-nav]").forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    if (a.dataset.nav === "reserva" && !state.selected) {
      state.selected = Providers[0];
    }
    go(a.dataset.nav);
  }));

  const localeToggle = $("#localeToggle");
  const localeMenu = document.createElement("div");
  localeMenu.className = "locale-menu";
  localeMenu.innerHTML = `<button data-lang="es"><span>${I18N.es.localeName.es}</span>${state.lang === "es" ? "✓" : ""}</button>
    <button data-lang="en"><span>${I18N.en.localeName.en}</span>${state.lang === "en" ? "✓" : ""}</button>`;
  localeToggle.appendChild(localeMenu);

  function toggleMenu(open) {
    localeMenu.classList.toggle("open", open);
    localeToggle.classList.toggle("caret-up", open);
  }
  localeToggle.addEventListener("click", () => toggleMenu(!localeMenu.classList.contains("open")));
  document.addEventListener("click", e => {
    if (!localeToggle.contains(e.target)) toggleMenu(false);
  });
  localeMenu.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
    applyLanguage(b.dataset.lang);
    toggleMenu(false);
  }));

  const menuBtn = $("#menuBtn");
  const mainNav = $("#mainNav");
  menuBtn.addEventListener("click", () => {
    mainNav.classList.toggle("open");
    menuBtn.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", mainNav.classList.contains("open"));
  });
}

function closeMobileNav() {
  $("#mainNav").classList.remove("open");
  $("#menuBtn").classList.remove("open");
}

let toastTimer;
function toast(msg, type = "") {
  const el = $("#toast");
  el.textContent = msg;
  el.className = `toast show ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.className = "toast", 2800);
}

/* ============================================================
   Init
   ============================================================ */
function init() {
  $("#year").textContent = new Date().getFullYear();
  bindNav();
  applyLanguage("es");
  go("home");
}

init();