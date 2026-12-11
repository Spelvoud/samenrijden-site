// Store-knoppen ("Ontdek het op Google Play" / "Download in de App Store").
//
// AANZETTEN: zet googlePlay hieronder op true zodra de app openbaar in Google Play staat,
// en commit dat op main. Na een paar minuten staat de officiële badge op de site
// (homepage en handleiding). Voor iOS later: zet appStore op de App Store-link.
var WINKELS = {
  googlePlay: false,
  appStore: "" // bijvoorbeeld "https://apps.apple.com/nl/app/samenrijden/id1234567890"
};

// Hieronder niets aanpassen.
(function () {
  var PLAY_LINK = "https://play.google.com/store/apps/details?id=nl.samenrijden.app&hl=nl";
  // Officiële badges, rechtstreeks van Google en Apple (niet aanpassen of namaken).
  var PLAY_BADGE = "https://play.google.com/intl/en_us/badges/static/images/badges/nl_badge_web_generic.png";
  var APPLE_BADGE = "https://tools.applemarketingtools.com/api/badges/download-on-the-app-store/black/nl-nl";

  function maak(link, src, alt, klasse) {
    var a = document.createElement("a");
    a.href = link;
    a.className = klasse;
    var img = document.createElement("img");
    img.src = src;
    img.alt = alt;
    a.appendChild(img);
    return a;
  }

  function vul() {
    var plekken = document.querySelectorAll("[data-winkels]");
    if (!WINKELS.googlePlay && !WINKELS.appStore) return;
    var juridisch = [];
    if (WINKELS.googlePlay) juridisch.push("Google Play en het Google Play-logo zijn handelsmerken van Google LLC.");
    if (WINKELS.appStore) juridisch.push("Apple en het Apple-logo zijn handelsmerken van Apple Inc.");
    for (var i = 0; i < plekken.length; i++) {
      var plek = plekken[i];
      var rij = document.createElement("div");
      rij.className = "winkel-knoppen";
      if (WINKELS.googlePlay) rij.appendChild(maak(PLAY_LINK, PLAY_BADGE, "Ontdek het op Google Play", "badge-play"));
      if (WINKELS.appStore) rij.appendChild(maak(WINKELS.appStore, APPLE_BADGE, "Download in de App Store", "badge-apple"));
      plek.appendChild(rij);
      var regel = document.createElement("p");
      regel.className = "handelsmerk";
      regel.textContent = juridisch.join(" ");
      plek.appendChild(regel);
      plek.hidden = false;
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", vul);
  else vul();
})();
