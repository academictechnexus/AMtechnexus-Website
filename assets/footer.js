(function () {
  "use strict";

  var mount = document.getElementById("site-footer");
  if (!mount) return;

  if (!document.getElementById("site-footer-styles")) {
    var style = document.createElement("style");
    style.id = "site-footer-styles";
    style.textContent =
      ".sf{border-top:1px solid rgba(255,255,255,.1);background:#0a0a0f;padding:64px 24px;color:#f4f4f5;font-family:'Inter',system-ui,sans-serif;}" +
      ".sf *{box-sizing:border-box;}" +
      ".sf__inner{max-width:1280px;margin:0 auto;}" +
      ".sf__grid{display:grid;grid-template-columns:1fr;gap:40px;}" +
      "@media(min-width:768px){.sf__grid{grid-template-columns:repeat(2,minmax(0,1fr));}}" +
      "@media(min-width:1024px){.sf__grid{grid-template-columns:1.6fr 1fr .85fr 1.15fr 1.4fr;gap:32px;}}" +
      ".sf__logo-link{display:inline-block;text-decoration:none;}" +
      ".sf__logo{height:36px;width:auto;display:block;filter:brightness(0) invert(1);}" +
      ".sf__tagline{margin:16px 0 0;max-width:24rem;font-size:.875rem;line-height:1.65;color:#a1a1aa;}" +
      ".sf__socials{margin-top:24px;display:flex;flex-wrap:wrap;gap:8px;}" +
      ".sf__social{display:flex;height:36px;width:36px;align-items:center;justify-content:center;border-radius:8px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03);color:#a1a1aa;text-decoration:none;transition:border-color .2s,background-color .2s,color .2s;}" +
      ".sf__social:hover{border-color:rgba(255,255,255,.2);background:rgba(255,255,255,.1);color:#fff;}" +
      ".sf__social--wa:hover{color:#34d399;}" +
      ".sf__heading{margin:0;font-size:.75rem;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:#d4d4d8;}" +
      ".sf__nav{margin-top:16px;display:flex;flex-direction:column;}" +
      ".sf__link{display:block;padding:4px 0;font-size:.875rem;color:#a1a1aa;text-decoration:none;transition:color .15s;}" +
      ".sf__link:hover{color:#fff;}" +
      ".sf__contact{margin-top:16px;display:flex;flex-direction:column;gap:8px;}" +
      ".sf__contact-item{display:flex;align-items:center;gap:8px;font-size:.875rem;color:#a1a1aa;text-decoration:none;margin:0;transition:color .15s;overflow-wrap:anywhere;}" +
      "a.sf__contact-item:hover{color:#fff;}" +
      ".sf__bottom{margin-top:48px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:16px;border-top:1px solid rgba(255,255,255,.1);padding-top:32px;font-size:.75rem;color:#71717a;}" +
      "@media(min-width:640px){.sf__bottom{flex-direction:row;}}" +
      ".sf__bottom p{margin:0;}" +
      ".sf__legal{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px;}" +
      ".sf__legal a{color:inherit;text-decoration:none;transition:color .15s;}" +
      ".sf__legal a:hover{color:#d4d4d8;}" +
      ".sf__sep{margin:0 8px;color:#52525b;}";
    document.head.appendChild(style);
  }

  var year = new Date().getFullYear();

  var icons = {
    mail:
      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block;width:16px;height:16px;flex-shrink:0;"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>',
    phone:
      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block;width:16px;height:16px;flex-shrink:0;"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>',
    mapPin:
      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block;width:16px;height:16px;flex-shrink:0;"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>',
    whatsapp:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>',
    instagram:
      '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>',
    facebook:
      '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
    twitter:
      '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>',
  };

  mount.outerHTML =
    '<footer class="sf" role="contentinfo">' +
    '<div class="sf__inner">' +
    '<div class="sf__grid">' +
    '<div class="sf__brand">' +
    '<a href="index.html" class="sf__logo-link">' +
    '<img src="assets/amtechnexus-labs-logo.webp" alt="AM Technexus Labs" class="sf__logo" width="160" height="36" loading="lazy">' +
    "</a>" +
    '<p class="sf__tagline">Modern billing and management software built for restaurants and workshops.</p>' +
    '<div class="sf__socials">' +
    '<a href="https://wa.me/918072263675" target="_blank" rel="noreferrer" aria-label="WhatsApp" class="sf__social sf__social--wa">' +
    icons.whatsapp +
    "</a>" +
    '<a href="mailto:support@amtechnexus.com" aria-label="Email" class="sf__social">' +
    icons.mail +
    "</a>" +
    '<a href="https://www.instagram.com/amtechnexus/" target="_blank" rel="noreferrer" aria-label="Instagram" class="sf__social">' +
    icons.instagram +
    "</a>" +
    '<a href="https://www.facebook.com/profile.php?id=100073104771786" target="_blank" rel="noreferrer" aria-label="Facebook" class="sf__social">' +
    icons.facebook +
    "</a>" +
    '<a href="https://x.com/AMtechnexus" target="_blank" rel="noreferrer" aria-label="X (Twitter)" class="sf__social">' +
    icons.twitter +
    "</a>" +
    "</div></div>" +
    '<div><h2 class="sf__heading">Products</h2>' +
    '<nav class="sf__nav" aria-label="Products">' +
    '<a href="nexusrevu.html" class="sf__link">NexusRevu</a>' +
    '<a href="websites.html" class="sf__link">Custom Website</a>' +
    '<a href="nexusseo.html" class="sf__link">NexusSEO+</a>' +
    '<a href="nexusbusiness.html" class="sf__link">NexusBusiness Suite</a>' +
    '<a href="nexuspos.html" class="sf__link">NexusPOS</a>' +
    '<a href="nexusai.html" class="sf__link">NexusAI</a>' +
    '<a href="nexusbilling.html" class="sf__link">NexusBilling</a>' +
    /* '<a href="nexusplay.html" class="sf__link">NexusPlay</a>' + */
    "</nav></div>" +
    '<div><h2 class="sf__heading">Company</h2>' +
    '<nav class="sf__nav" aria-label="Company">' +
    '<a href="about.html" class="sf__link">About Us</a>' +
    '<a href="pricing.html" class="sf__link">Pricing</a>' +
    '<a href="contact.html" class="sf__link">Contact</a>' +
    "</nav></div>" +
    '<div><h2 class="sf__heading">Blogs</h2>' +
    '<nav class="sf__nav" aria-label="Blogs">' +
    '<a href="how-to-get-more-google-reviews.html" class="sf__link">How to get more Google reviews</a>' +
    '<a href="google-reviews-statistics.html" class="sf__link">Google reviews statistics</a>' +
    '<a href="how-to-ask-customers-for-google-reviews.html" class="sf__link">How to ask for Google reviews</a>' +
    '<a href="google-review-qr-code-ideas.html" class="sf__link">Google review QR code ideas</a>' +
    '<a href="handle-negative-google-reviews.html" class="sf__link">Handle negative Google reviews</a>' +
    '<a href="google-reviews-for-tyre-shops.html" class="sf__link">Google reviews for tyre shops</a>' +
    '<a href="google-reviews-for-restaurants.html" class="sf__link">Google reviews for restaurants</a>' +
    '<a href="google-reviews-for-salons.html" class="sf__link">Google reviews for salons</a>' +
    '<a href="google-reviews-for-clinics.html" class="sf__link">Google reviews for clinics</a>' +
    '<a href="google-reviews-for-hotels.html" class="sf__link">Google reviews for hotels</a>' +
    '<a href="google-reviews-for-dental-clinics.html" class="sf__link">Google reviews for dental clinics</a>' +
    '<a href="google-reviews-for-cafes.html" class="sf__link">Google reviews for cafes</a>' +
    '<a href="google-reviews-for-automobile-workshops.html" class="sf__link">Google reviews for automobile workshops</a>' +
    '<a href="hospitality-websites-direct-booking.html" class="sf__link">Hospitality websites with direct booking</a>' +
    '<a href="hotel-direct-bookings-without-ota-commission.html" class="sf__link">Hotel direct bookings without OTA commission</a>' +
    '<a href="small-business-website-cost-india.html" class="sf__link">Small business website cost in India</a>' +
    '<a href="website-vs-instagram-page-local-business.html" class="sf__link">Website vs Instagram page</a>' +
    '<a href="restaurant-cafe-website-essentials.html" class="sf__link">Restaurant and cafe website essentials</a>' +
    '<a href="whatsapp-enquiries-from-website.html" class="sf__link">WhatsApp enquiries from your website</a>' +
    '<a href="free-google-review-qr-generator.html" class="sf__link">Free Google review QR generator</a>' +
    '<a href="ask-maps-google-reviews.html" class="sf__link">Ask Maps: reviews, not just stars</a>' +
    '<a href="why-customers-dont-leave-reviews.html" class="sf__link">Why customers do not leave reviews</a>' +
    '<a href="how-to-reply-to-negative-google-reviews.html" class="sf__link">Reply to negative Google reviews</a>' +
    '<a href="best-google-review-tools-india.html" class="sf__link">Best Google review tools in India</a>' +
    '<a href="nexusrevu-vs-birdeye.html" class="sf__link">NexusRevu vs Birdeye</a>' +
    '<a href="nexusrevu-vs-podium.html" class="sf__link">NexusRevu vs Podium</a>' +
    "</nav></div>" +
    '<div><h2 class="sf__heading">Contact</h2>' +
    '<div class="sf__contact">' +
    '<a href="mailto:support@amtechnexus.com" class="sf__contact-item">' +
    icons.mail +
    "<span>support@amtechnexus.com</span></a>" +
    '<a href="tel:+918072263675" class="sf__contact-item">' +
    icons.phone +
    "<span>+91 80722 63675</span></a>" +
    '<a href="tel:+917010762956" class="sf__contact-item">' +
    icons.phone +
    "<span>+91 70107 62956</span></a>" +
    '<p class="sf__contact-item">' +
    icons.mapPin +
    "<span>Tamil Nadu, India</span></p>" +
    "</div></div></div>" +
    '<div class="sf__bottom">' +
    "<p>© " +
    year +
    " AM Technexus Labs. All rights reserved.</p>" +
    '<nav class="sf__legal" aria-label="Legal">' +
    '<a href="privacy.html">Privacy Policy</a>' +
    '<span class="sf__sep" aria-hidden="true">·</span>' +
    '<a href="terms.html">Terms of Service</a>' +
    '<span class="sf__sep" aria-hidden="true">·</span>' +
    '<a href="cookies.html">Cookie Policy</a>' +
    "</nav></div></div></footer>";
})();


/* Floating WhatsApp chat button, sitewide */
(function () {
  "use strict";
  if (document.getElementById("wa-chat-btn")) return;
  var path = window.location.pathname.toLowerCase();
  var msg = "Hi! I have an enquiry for AM Technexus Labs.";
  if (path.indexOf("nexusrevu") !== -1 || path.indexOf("google-reviews-for") !== -1 || path.indexOf("free-google-review") !== -1) {
    msg = "Hi! I want a NexusRevu demo.";
  } else if (path.indexOf("hospitality") !== -1 || path.indexOf("hotel-direct") !== -1 || path.indexOf("golden-creeper") !== -1 || path.indexOf("maple-view") !== -1) {
    msg = "Hi! I run a property and want direct bookings from my website.";
  } else if (path.indexOf("websites") !== -1 || path.indexOf("website") !== -1) {
    msg = "Hi! I want a custom website for my business.";
  } else if (path.indexOf("nexuspos") !== -1) {
    msg = "Hi! I want a NexusPOS demo.";
  } else if (path.indexOf("nexusbilling") !== -1) {
    msg = "Hi! I want a NexusBilling demo.";
  } else if (path.indexOf("nexusai") !== -1) {
    msg = "Hi! I want a NexusAI demo.";
  } else if (path.indexOf("pricing") !== -1) {
    msg = "Hi! I have a pricing enquiry.";
  }
  var style = document.createElement("style");
  style.id = "wa-chat-btn-styles";
  style.textContent =
    "#wa-chat-btn{position:fixed;right:calc(16px + env(safe-area-inset-right));bottom:calc(16px + env(safe-area-inset-bottom));z-index:70;display:flex;align-items:center;gap:8px;min-height:52px;padding:10px 18px 10px 14px;border-radius:999px;background:#25D366;color:#fff;font-family:'Inter',system-ui,sans-serif;font-size:.95rem;font-weight:700;text-decoration:none;box-shadow:0 10px 28px rgba(0,0,0,.28);transition:transform .15s,box-shadow .15s;}" +
    "#wa-chat-btn:hover{transform:translateY(-2px);box-shadow:0 14px 32px rgba(0,0,0,.32);}" +
    "#wa-chat-btn:focus-visible{outline:3px solid #111827;outline-offset:2px;}" +
    "#wa-chat-btn svg{width:28px;height:28px;flex:0 0 auto;fill:#fff;}" +
    "@media(max-width:768px){#wa-chat-btn{width:56px;height:56px;min-height:56px;padding:0;justify-content:center;border-radius:50%;}#wa-chat-btn .wa-chat-label{display:none;}}";
  document.head.appendChild(style);
  var a = document.createElement("a");
  a.id = "wa-chat-btn";
  a.href = "https://wa.me/918072263675?text=" + encodeURIComponent(msg);
  a.target = "_blank";
  a.rel = "noreferrer";
  a.setAttribute("aria-label", "Chat with AM Technexus Labs on WhatsApp");
  a.innerHTML =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.7 2 6.7L4 29l7.6-2c1.3.7 2.8 1.1 4.4 1.1 6.6 0 12-5.3 12-11.9C28 8.3 22.6 3 16 3zm0 21.8c-1.5 0-2.9-.4-4.2-1.1l-.3-.2-3.1.8.8-3-.2-.3c-.8-1.3-1.2-2.7-1.2-4.2C7.8 11.4 11.5 7.7 16 7.7s8.2 3.7 8.2 8.2-3.7 8.9-8.2 8.9zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1-2.3-1.1-3.8-2.4-4.7-4.1-.1-.2 0-.4.1-.5l.5-.6c.1-.2.2-.3.1-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.1-.3 3.7 1 2 2.7 3.9 4.9 5.1 1.8 1 2.6 1.1 3.5.9.6-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3z"/></svg>' +
    '<span class="wa-chat-label">Chat with us</span>';
  document.body.appendChild(a);
  function syncWithSticky() {
    // Hide the floating button whenever any fixed bottom CTA bar is on
    // screen, whatever its id or class. Earlier code only matched ids
    // ending in "Sticky", which missed mobileDemoCta (NexusRevu, Pricing),
    // cw-sticky (Websites), hosp-sticky (Hospitality), stickyCta (QR tool)
    // and .mobile-action-bar (homepage), so the green button overlapped
    // those bars on mobile.
    var hide = false;
    var vw = window.innerWidth, vh = window.innerHeight;
    // Hypothetical button box: bottom-right, 16px inset.
    var btnW = vw <= 768 ? 56 : 190, btnH = vw <= 768 ? 56 : 52;
    var btn = { left: vw - 16 - btnW, right: vw - 16, top: vh - 16 - btnH, bottom: vh - 16 };
    var known = document.querySelectorAll(
      '#mobileDemoCta,#cw-sticky,#hosp-sticky,#stickyCta,.mobile-action-bar,' +
      '[id$="Sticky"],[id$="-sticky"],[class*="-sticky"]');
    var seen = [];
    function consider(el) {
      if (hide || !el || el === a || seen.indexOf(el) !== -1) return;
      seen.push(el);
      var cs = window.getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") return;
      if (cs.position !== "fixed" && cs.position !== "sticky") return;
      var r = el.getBoundingClientRect();
      if (r.width < 120 || r.height < 36 || r.height > 220) return;
      if (r.bottom < vh - 180 || r.top > vh) return; // not a bottom bar
      if (r.left < btn.right && r.right > btn.left && r.top < btn.bottom && r.bottom > btn.top) hide = true;
    }
    for (var i = 0; i < known.length; i++) consider(known[i]);
    if (!hide) {
      // Generic fallback for any future bottom bar with a new name.
      var all = document.querySelectorAll("body > div, body > nav, body > section, body > aside");
      for (var j = 0; j < all.length; j++) consider(all[j]);
    }
    a.style.display = hide ? "none" : "flex";
  }
  syncWithSticky();
  window.addEventListener("resize", syncWithSticky);
  document.addEventListener("click", function () { setTimeout(syncWithSticky, 50); });
  setInterval(syncWithSticky, 500);
})();
