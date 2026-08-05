/* =========================================================================
   Fairway54 - Interaktion
   Ohne Framework, ohne externe Abhaengigkeiten.
   Konfiguration kommt aus assets/config.js (window.F54).
   ========================================================================= */
(function () {
  'use strict';

  var CFG = window.F54 || {};
  var ANA = CFG.analytics || { provider: 'none' };

  /* ================================================================== *
   * Reichweitenmessung
   *
   * Drei Bausteine:
   *   1. Einwilligung verwalten (nur wenn der Dienst sie verlangt)
   *   2. Analyse-Skript nachladen
   *   3. Ereignisse melden – vor allem Klicks auf Partnerlinks
   * ================================================================== */

  var CONSENT_KEY = 'f54-consent';

  function consentState() {
    try {
      return localStorage.getItem(CONSENT_KEY);
    } catch (e) {
      return null; // Privater Modus o. Ä. – dann gilt: keine Einwilligung
    }
  }

  function setConsent(value) {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch (e) {
      /* Speichern nicht möglich – Entscheidung gilt dann nur für diesen Aufruf */
    }
  }

  /* Eigenes Backend ---------------------------------------------------- *
   * Sendet Ereignisse per sendBeacon an den eigenen PHP-Endpunkt.
   * sendBeacon laeuft im Hintergrund weiter, auch wenn die Seite gerade
   * verlassen wird – wichtig, damit Klicks auf Partnerlinks nicht verloren
   * gehen, weil der Browser sofort zum Shop wechselt.
   */
  function sendeSelbst(nutzdaten) {
    if (!ANA.self || !ANA.self.endpoint) return;
    // Ausschluss eigener Aufrufe, gesetzt über ?f54_ignorieren=1
    try {
      if (localStorage.getItem('f54-ignorieren') === '1') return;
    } catch (e) { /* egal */ }

    var koerper = JSON.stringify(nutzdaten);
    try {
      if (navigator.sendBeacon) {
        navigator.sendBeacon(ANA.self.endpoint, new Blob([koerper], { type: 'text/plain;charset=UTF-8' }));
      } else {
        fetch(ANA.self.endpoint, { method: 'POST', body: koerper, keepalive: true });
      }
    } catch (e) { /* Messung darf die Seite nie stören */ }
  }

  /** Lädt das Analyse-Skript des konfigurierten Anbieters nach. */
  function loadAnalytics() {
    if (window.__f54AnalyticsLoaded) return;
    window.__f54AnalyticsLoaded = true;

    // Eigenes Backend braucht kein Skript – der Seitenaufruf geht direkt raus.
    if (ANA.provider === 'self') {
      sendeSelbst({
        typ: 'seitenaufruf',
        pfad: location.pathname,
        verweis: document.referrer || '',
        breite: window.innerWidth || 0,
      });
      return;
    }

    var s;
    if (ANA.provider === 'plausible' && ANA.plausible) {
      s = document.createElement('script');
      s.defer = true;
      s.setAttribute('data-domain', ANA.plausible.domain);
      s.src = ANA.plausible.scriptUrl;
      document.head.appendChild(s);
      return;
    }

    if (ANA.provider === 'matomo' && ANA.matomo) {
      var base = ANA.matomo.url;
      window._paq = window._paq || [];
      if (ANA.matomo.disableCookies) window._paq.push(['disableCookies']);
      window._paq.push(['trackPageView']);
      window._paq.push(['enableLinkTracking']);
      window._paq.push(['setTrackerUrl', base + 'matomo.php']);
      window._paq.push(['setSiteId', String(ANA.matomo.siteId)]);
      s = document.createElement('script');
      s.async = true;
      s.src = base + 'matomo.js';
      document.head.appendChild(s);
      return;
    }

    if (ANA.provider === 'ga4' && ANA.ga4) {
      var id = ANA.ga4.measurementId;
      s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', id, { anonymize_ip: true });
    }
  }

  /**
   * Meldet ein Ereignis an den konfigurierten Anbieter.
   * Ist keiner aktiv oder fehlt die Einwilligung, passiert schlicht nichts.
   */
  function trackEvent(name, props) {
    if (ANA.provider === 'none') return;
    if (ANA.requiresConsent && consentState() !== 'allow') return;

    try {
      if (ANA.provider === 'self') {
        sendeSelbst({
          typ: name === 'Partnerlink' ? 'partnerlink' : 'ereignis',
          pfad: location.pathname,
          name: name,
          ziel: (props && props.ziel) || '',
          block: (props && props.block) || '',
          wert: (props && props.quelle) || '',
        });
      } else if (ANA.provider === 'plausible' && typeof window.plausible === 'function') {
        window.plausible(name, { props: props || {} });
      } else if (ANA.provider === 'matomo' && window._paq) {
        window._paq.push(['trackEvent', 'Affiliate', name, (props && props.ziel) || '']);
      } else if (ANA.provider === 'ga4' && typeof window.gtag === 'function') {
        window.gtag('event', name.replace(/\s+/g, '_').toLowerCase(), props || {});
      }
    } catch (e) {
      /* Messung darf die Seite nie stören */
    }
  }

  /* Eigene Aufrufe dauerhaft ausschließen: ?f54_ignorieren=1 aufrufen ---- */
  if (location.search.indexOf('f54_ignorieren=1') !== -1) {
    try {
      localStorage.setItem('f54-ignorieren', '1');
      console.info('Fairway54: Aufrufe dieses Browsers werden nicht mehr gezählt.');
    } catch (e) { /* egal */ }
  }

  /* Einwilligungsbanner ------------------------------------------------ */
  var banner = document.getElementById('consent-banner');
  if (ANA.provider !== 'none' && ANA.requiresConsent) {
    var state = consentState();
    if (state === 'allow') {
      loadAnalytics();
    } else if (state !== 'deny' && banner) {
      banner.hidden = false;
    }

    if (banner) {
      banner.addEventListener('click', function (event) {
        var button = event.target.closest('[data-consent]');
        if (!button) return;
        var choice = button.getAttribute('data-consent');
        setConsent(choice);
        banner.hidden = true;
        if (choice === 'allow') loadAnalytics();
      });
    }
  } else if (ANA.provider === 'self') {
    // Ohne Einwilligungspflicht: Seitenaufruf direkt melden. Die anderen
    // Anbieter binden ihr Skript bereits im HTML-Kopf ein, das eigene
    // Backend hat kein Skript und muss hier ausgelöst werden.
    loadAnalytics();
  }

  /**
   * Widerruf: Ein Link mit data-consent-reset (in der Datenschutzerklärung)
   * setzt die Entscheidung zurück und zeigt das Banner erneut.
   */
  document.addEventListener('click', function (event) {
    var reset = event.target.closest('[data-consent-reset]');
    if (!reset) return;
    event.preventDefault();
    try { localStorage.removeItem(CONSENT_KEY); } catch (e) { /* egal */ }
    var note = reset.parentNode.querySelector('[data-consent-note]');
    if (note) note.hidden = false;
    if (banner) banner.hidden = false;
  });

  /* Klicks auf Partnerlinks -------------------------------------------- */
  if (ANA.trackAffiliateClicks) {
    document.addEventListener('click', function (event) {
      var link = event.target.closest('a[rel~="sponsored"]');
      if (!link) return;

      // Welcher Shop, von welcher Seite, aus welchem Block?
      var host = '';
      try { host = new URL(link.href, location.href).hostname.replace(/^www\./, ''); } catch (e) { /* egal */ }
      var block = link.closest('.pick') ? 'Empfehlungsbox' : 'Textlink';

      trackEvent('Partnerlink', {
        ziel: host,
        seite: location.pathname,
        block: block,
      });
    });
  }

  // Für eigene Ereignisse von außen verfügbar machen.
  window.F54track = trackEvent;

  /* ------------------------------------------------------------------ *
   * Kopfzeile: Schatten beim Scrollen
   * ------------------------------------------------------------------ */
  var header = document.getElementById('site-header');
  if (header) {
    // Tatsaechliche Kopfhoehe bereitstellen: Das Mobilmenue setzt sich
    // darunter, und die Kopfzeile ist je nach Breite ein- oder zweizeilig.
    var syncHeaderHeight = function () {
      document.documentElement.style.setProperty('--header-total', header.offsetHeight + 'px');
    };
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 8);
      syncHeaderHeight();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', syncHeaderHeight);
    onScroll();
  }

  /* ------------------------------------------------------------------ *
   * Navigation: Mega-Dropdowns + Mobilmenue
   * ------------------------------------------------------------------ */
  var triggers = Array.prototype.slice.call(document.querySelectorAll('.nav-trigger'));
  var isDesktop = function () {
    return window.matchMedia('(min-width: 1081px)').matches;
  };

  function closeAll(except) {
    triggers.forEach(function (trigger) {
      if (trigger === except) return;
      var panel = document.getElementById(trigger.getAttribute('aria-controls'));
      trigger.setAttribute('aria-expanded', 'false');
      if (panel) panel.hidden = true;
    });
  }

  triggers.forEach(function (trigger) {
    var panel = document.getElementById(trigger.getAttribute('aria-controls'));
    if (!panel) return;

    trigger.addEventListener('click', function () {
      var open = trigger.getAttribute('aria-expanded') === 'true';
      closeAll(trigger);
      trigger.setAttribute('aria-expanded', String(!open));
      panel.hidden = open;
    });

    // Auf dem Desktop zusaetzlich per Hover oeffnen.
    var item = trigger.closest('.nav-item');
    if (!item) return;
    var timer;
    item.addEventListener('mouseenter', function () {
      if (!isDesktop()) return;
      clearTimeout(timer);
      closeAll(trigger);
      trigger.setAttribute('aria-expanded', 'true');
      panel.hidden = false;
    });
    item.addEventListener('mouseleave', function () {
      if (!isDesktop()) return;
      timer = setTimeout(function () {
        trigger.setAttribute('aria-expanded', 'false');
        panel.hidden = true;
      }, 140);
    });
  });

  document.addEventListener('click', function (event) {
    if (!event.target.closest('.nav-item')) closeAll(null);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    closeAll(null);
    if (document.body.classList.contains('nav-open')) toggleNav(false);
  });

  var navToggle = document.getElementById('nav-toggle');
  function toggleNav(force) {
    var open = typeof force === 'boolean' ? force : !document.body.classList.contains('nav-open');
    document.body.classList.toggle('nav-open', open);
    if (navToggle) {
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    }
    if (!open) closeAll(null);
  }
  if (navToggle) navToggle.addEventListener('click', function () { toggleNav(); });

  window.addEventListener('resize', function () {
    if (isDesktop() && document.body.classList.contains('nav-open')) toggleNav(false);
  });

  /* ------------------------------------------------------------------ *
   * Copyright-Jahr
   * ------------------------------------------------------------------ */
  Array.prototype.forEach.call(document.querySelectorAll('[data-year]'), function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ------------------------------------------------------------------ *
   * Newsletter-Formular
   * ------------------------------------------------------------------ */
  var MAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

  Array.prototype.forEach.call(document.querySelectorAll('[data-newsletter]'), function (form) {
    var status = form.querySelector('[data-status]');
    var mail = form.querySelector('input[type="email"]');
    var mailError = form.querySelector('[data-error]');

    function say(message, kind) {
      if (!status) return;
      status.textContent = message;
      status.className = 'nl-status' + (kind ? ' is-' + kind : '');
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      // Honeypot: von Menschen nie ausgefuellt.
      var trap = form.querySelector('.hp-field');
      if (trap && trap.value) return;

      var valid = mail && MAIL_RE.test(mail.value.trim());
      if (mailError) mailError.hidden = valid;
      if (mail) mail.setAttribute('aria-invalid', String(!valid));
      if (!valid) {
        say('Bitte prüfe deine E-Mail-Adresse.', 'err');
        if (mail) mail.focus();
        return;
      }

      var consent = form.querySelector('input[name="consent"]');
      if (consent && !consent.checked) {
        say('Bitte bestätige die Einwilligung, damit wir dir schreiben dürfen.', 'err');
        return;
      }

      var endpoint = (CFG.newsletter && CFG.newsletter.action) || '';
      if (!endpoint || endpoint.indexOf('BITTE_') === 0) {
        say(
          'Fast geschafft: Der Newsletter-Dienst ist noch nicht verbunden. Trage in src/config.js den Endpunkt deines Anbieters ein.',
          'err'
        );
        return;
      }

      var button = form.querySelector('button[type="submit"]');
      if (button) { button.disabled = true; button.style.opacity = '.7'; }
      say('Wird gesendet …');

      fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
        .then(function (response) {
          if (!response.ok) throw new Error('HTTP ' + response.status);
          form.reset();
          say('Geschafft! Bestätige jetzt die E-Mail in deinem Postfach – danach kommt die Checkliste.', 'ok');
        })
        .catch(function () {
          say('Das hat gerade nicht geklappt. Bitte versuche es später noch einmal.', 'err');
        })
        .finally(function () {
          if (button) { button.disabled = false; button.style.opacity = ''; }
        });
    });
  });

  /* ================================================================== *
   * Werkzeug 1: Schlaeger-Finder
   * ================================================================== */
  var finder = document.getElementById('finder');
  if (finder) initFinder(finder);

  function initFinder(root) {
    var steps = Array.prototype.slice.call(root.querySelectorAll('.quiz-step'));
    var bars = Array.prototype.slice.call(root.querySelectorAll('.quiz-progress span'));
    var result = root.querySelector('[data-result]');
    var answers = {};
    var current = 0;

    var progress = root.querySelector('.quiz-progress');

    function show(index) {
      steps.forEach(function (step, i) { step.classList.toggle('is-active', i === index); });
      bars.forEach(function (bar, i) { bar.classList.toggle('is-done', i <= index); });
      if (progress) progress.hidden = false;
      current = index;
    }

    /** Nach dem letzten Schritt die Fragen ausblenden – nur das Ergebnis bleibt. */
    function collapseQuestions() {
      steps.forEach(function (step) { step.classList.remove('is-active'); });
      if (progress) progress.hidden = true;
    }

    root.addEventListener('click', function (event) {
      var option = event.target.closest('.quiz-option');
      if (option) {
        var step = option.closest('.quiz-step');
        answers[step.dataset.key] = option.dataset.value;
        if (current < steps.length - 1) {
          show(current + 1);
        } else {
          collapseQuestions();
          render(answers);
        }
        return;
      }
      if (event.target.closest('[data-restart]')) {
        answers = {};
        if (result) result.hidden = true;
        show(0);
        root.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (event.target.closest('[data-back]') && current > 0) show(current - 1);
    });

    function render(a) {
      if (!result) return;

      // --- Setempfehlung -------------------------------------------------
      var setup;
      if (a.frequency === 'selten' && a.budget === 'klein') {
        setup = {
          headline: 'Noch nichts kaufen – erst leihen',
          text:
            'Bei deiner geplanten Spielhäufigkeit und deinem Budget wäre ein eigener Satz die teuerste Variante. Nahezu jede Golfschule verleiht Schläger für die Platzreife-Kurse, oft kostenlos. Kaufe erst, wenn du drei Monate am Stück dabeigeblieben bist – dann weißt du auch, welchen Flex du brauchst.',
          budget: '0 – 60 €',
          items: ['Leihschläger der Golfschule', 'Eigener Handschuh (Hygiene, ca. 15–25 €)', '1 Dutzend gebrauchte Bälle (ca. 10–15 €)'],
        };
      } else if (a.budget === 'klein') {
        setup = {
          headline: 'Gebrauchter Halbsatz',
          text:
            'Sieben bis acht gebrauchte Schläger sind für Handicap 54 bis 36 objektiv die beste Preis-Leistung. Du verlierst nichts an Spielbarkeit, aber rund 60 Prozent des Preises. Achte auf gerade Schäfte, griffige Rillen und Griffe, die nicht glasig glänzen.',
          budget: '150 – 400 €',
          items: ['Holz 5 oder Hybrid 4/5', 'Eisen 7, 9, Pitching Wedge', 'Sand Wedge (56°)', 'Putter', 'Standbag gebraucht'],
        };
      } else if (a.budget === 'mittel') {
        setup = {
          headline: 'Neues Komplettset für Einsteiger',
          text:
            'In dieser Preisklasse bekommst du ein aufeinander abgestimmtes Set inklusive Bag – die unkomplizierteste Lösung, wenn du nicht basteln willst. Wichtig ist nur, dass Schaftflex und Länge zu dir passen; die Marke ist zweitrangig.',
          budget: '400 – 900 €',
          items: ['Komplettset mit 8–11 Schlägern inkl. Bag', 'Zusätzliches Sand Wedge, falls nicht enthalten', 'Eigener Putter, wenn der Set-Putter nicht liegt'],
        };
      } else {
        setup = {
          headline: 'Halbsatz aus Einzelschlägern – mit Fitting',
          text:
            'Bei diesem Budget lohnt sich ein kurzes Fitting (ca. 60–120 €, oft beim Kauf verrechnet). Kaufe trotzdem keinen vollen 14er-Satz: Ein durchdachter Halbsatz mit sehr guten Wedges und einem Putter, der dir liegt, schlägt jedes komplette Set von der Stange.',
          budget: '900 – 1.800 €',
          items: ['Fitting-Termin vorab', 'Hybrid 4 + Holz 5', 'Eisen 6–PW (spielstark, hohe Fehlerverzeihung)', 'Wedges 52° und 56°', 'Putter nach Fitting', 'Tragebag oder Trolley-Bag'],
        };
      }

      // --- Schaft --------------------------------------------------------
      var flex = { ruhig: 'Ladies (L) bzw. Senior (A)', mittel: 'Regular (R)', kraftvoll: 'Regular (R), im Zweifel Stiff (S)' }[a.tempo] || 'Regular (R)';
      var shaft = a.tempo === 'kraftvoll'
        ? 'Graphit bei Hölzern und Hybrids, Stahl bei den Eisen ist möglich.'
        : 'Graphit durchgehend – leichter, verzeihender und schonender für die Gelenke.';

      // --- Laenge --------------------------------------------------------
      var lengthMap = {
        klein: 'Standardlänge minus 1,3 cm (–0,5 Zoll). Viele Sets von der Stange sind für dich zu lang – das erzeugt zu aufrechten Stand und Fehlschläge.',
        normal: 'Standardlänge. Sets von der Stange passen dir in der Regel ohne Änderung.',
        gross: 'Standardlänge plus 1,3 cm (+0,5 Zoll) und ein Lie-Winkel 1° aufrechter.',
        sehrgross: 'Standardlänge plus 2,5 cm (+1 Zoll) und Lie-Winkel 2° aufrechter. Hier lohnt ein Fitting fast immer.',
      };

      // --- Transport -----------------------------------------------------
      var carry = a.transport === 'tragen'
        ? { t: 'Leichtes Tragebag (Standbag, 1,8–2,5 kg)', d: 'Doppelgurt, zwei ausklappbare Füße. Über 2,5 kg wird die zweite Neun zur Qual.' }
        : { t: 'Trolley-taugliches Bag + 3-Rad-Trolley', d: 'Achte auf einen durchgehenden Rückengurt-Kanal, damit das Bag sauber im Trolley sitzt.' };

      // --- Ball ----------------------------------------------------------
      var ball = a.platzreife === 'nein'
        ? 'Günstige Lakeballs oder Distance-Bälle (2-Piece, Ionomer). Du wirst am Anfang Bälle verlieren – das ist normal und eingeplant.'
        : 'Weiche 2-Piece-Bälle mit niedrigem Compression-Wert (ca. 15–30 € pro Dutzend). Premium-Tourbälle bringen dir in diesem Handicap-Bereich nachweislich nichts.';

      var handed = a.hand === 'links'
        ? '<p><strong>Wichtig für dich als Linkshänder:</strong> Achte bei jedem Angebot auf die Kennzeichnung „LH“. Das Angebot ist kleiner, Sets sind seltener rabattiert, und im Gebrauchtmarkt musst du länger suchen. Plane dafür etwas mehr Zeit ein.</p>'
        : '';

      result.innerHTML =
        '<h3>Deine Empfehlung: ' + setup.headline + '</h3>' +
        '<div class="result-figure">' +
          '<div><span>Budget</span><strong>' + setup.budget + '</strong></div>' +
          '<div><span>Schaftflex</span><strong style="font-size:1.05rem">' + flex + '</strong></div>' +
          '<div><span>Schlägeranzahl</span><strong>' + (a.budget === 'klein' && a.frequency === 'selten' ? '0' : '7–11') + '</strong></div>' +
        '</div>' +
        '<p>' + setup.text + '</p>' +
        '<h4 style="color:var(--c-ink);font-weight:800;margin-top:1rem">Das gehört in deine erste Ausrüstung</h4>' +
        '<ul class="tick-list">' + setup.items.map(function (i) {
          return '<li><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg><span>' + i + '</span></li>';
        }).join('') + '</ul>' +
        '<p><strong>Schaft:</strong> ' + shaft + '</p>' +
        '<p><strong>Länge:</strong> ' + (lengthMap[a.height] || lengthMap.normal) + '</p>' +
        '<p><strong>Transport:</strong> ' + carry.t + '. ' + carry.d + '</p>' +
        '<p><strong>Bälle:</strong> ' + ball + '</p>' +
        handed +
        '<p style="margin-top:1.1rem"><a class="btn btn--primary" href="/ausruestung/erstausruestung-checkliste.html">Zur vollständigen Checkliste</a> ' +
        '<button type="button" class="btn btn--secondary" data-restart>Neu starten</button></p>';

      result.hidden = false;
      result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    show(0);
  }

  /* ================================================================== *
   * Werkzeug 2: Course-Handicap & Stableford
   * ================================================================== */
  var scorer = document.getElementById('scorer');
  if (scorer) initScorer(scorer);

  function initScorer(root) {
    var DEFAULT_PAR = [4, 5, 3, 4, 4, 3, 5, 4, 4, 4, 3, 5, 4, 4, 3, 4, 5, 4];
    var DEFAULT_SI = [7, 3, 15, 1, 11, 17, 5, 9, 13, 8, 18, 2, 12, 4, 16, 10, 6, 14];

    var hiInput = root.querySelector('[data-hi]');
    var slopeInput = root.querySelector('[data-slope]');
    var crInput = root.querySelector('[data-cr]');
    var parInput = root.querySelector('[data-par]');
    var holesSelect = root.querySelector('[data-holes]');
    var grid = root.querySelector('[data-holes-grid]');
    var out = root.querySelector('[data-scorer-result]');

    /** Course Handicap = HI x (Slope / 113) + (CR - Par) */
    function courseHandicap() {
      var hi = parseFloat(hiInput.value);
      var slope = parseFloat(slopeInput.value) || 113;
      var cr = parseFloat(crInput.value);
      var par = parseFloat(parInput.value);
      if (isNaN(hi)) return null;
      var raw = hi * (slope / 113);
      if (!isNaN(cr) && !isNaN(par)) raw += cr - par;
      return Math.round(raw);
    }

    /** Vorgabenschlaege auf einem einzelnen Loch. */
    function strokesOnHole(ch, si) {
      if (ch <= 0) return ch < 0 && si > 18 + ch ? -1 : 0;
      var base = Math.floor(ch / 18);
      var extra = si <= ch % 18 ? 1 : 0;
      return base + extra;
    }

    function buildGrid() {
      var count = parseInt(holesSelect.value, 10);
      var rows = '';
      for (var i = 0; i < count; i++) {
        rows +=
          '<tr>' +
            '<th scope="row">' + (i + 1) + '</th>' +
            '<td><input type="number" min="3" max="6" value="' + DEFAULT_PAR[i] + '" data-par-hole="' + i + '" aria-label="Par Loch ' + (i + 1) + '"></td>' +
            '<td><input type="number" min="1" max="18" value="' + DEFAULT_SI[i] + '" data-si-hole="' + i + '" aria-label="Vorgabenverteilung Loch ' + (i + 1) + '"></td>' +
            '<td><input type="number" min="1" max="15" placeholder="–" data-shots-hole="' + i + '" aria-label="Schläge Loch ' + (i + 1) + '"></td>' +
            '<td class="score-out" data-points-hole="' + i + '">–</td>' +
          '</tr>';
      }
      grid.innerHTML =
        '<div class="table-wrap"><table class="data-table"><thead><tr>' +
        '<th scope="col">Loch</th><th scope="col">Par</th><th scope="col">SI</th><th scope="col">Schläge</th><th scope="col">Punkte</th>' +
        '</tr></thead><tbody>' + rows + '</tbody></table></div>';
    }

    function calculate() {
      var ch = courseHandicap();
      if (ch === null) {
        out.innerHTML = '<p>Bitte trage zuerst dein Handicap ein.</p>';
        out.hidden = false;
        return;
      }
      var count = parseInt(holesSelect.value, 10);
      // Auf 9 Loechern zaehlt das halbe Course Handicap (kaufmaennisch gerundet).
      var effectiveCh = count === 9 ? Math.round(ch / 2) : ch;

      var points = 0, gross = 0, netTotal = 0, played = 0, strokesGiven = 0, parSum = 0;

      for (var i = 0; i < count; i++) {
        var par = parseInt(grid.querySelector('[data-par-hole="' + i + '"]').value, 10) || 4;
        var si = parseInt(grid.querySelector('[data-si-hole="' + i + '"]').value, 10) || i + 1;
        var shotsField = grid.querySelector('[data-shots-hole="' + i + '"]');
        var cell = grid.querySelector('[data-points-hole="' + i + '"]');
        var shots = parseInt(shotsField.value, 10);

        parSum += par;
        // Auf 9 Loechern die Vorgabenverteilung des gespielten Neuners nutzen.
        var give = strokesOnHole(effectiveCh, count === 9 ? si : si);
        strokesGiven += give;

        if (isNaN(shots)) { cell.textContent = '–'; continue; }

        played++;
        gross += shots;
        var net = shots - give;
        netTotal += net;
        var p = Math.max(0, 2 + par - net);
        points += p;
        cell.textContent = String(p);
        cell.style.color = p === 0 ? 'var(--c-danger)' : p >= 3 ? 'var(--c-green)' : 'var(--c-ink)';
        cell.style.fontWeight = '700';
      }

      var target = count === 9 ? 18 : 36;
      var verdict;
      if (played === 0) {
        verdict = 'Trage deine Schläge Loch für Loch ein – die Punkte erscheinen sofort.';
      } else if (played < count) {
        verdict = 'Zwischenstand nach ' + played + ' von ' + count + ' Löchern.';
      } else if (points > target) {
        verdict = 'Über Handicap gespielt: ' + (points - target) + ' Punkte besser als dein Vorgabenziel. Diese Runde senkt dein Handicap, wenn sie vorgabenwirksam war.';
      } else if (points === target) {
        verdict = 'Exakt aufs Handicap gespielt. Genau das bedeutet „nach Vorgabe spielen“.';
      } else if (points >= target - 4) {
        verdict = 'Knapp unter Vorgabe. Im World Handicap System zählt ohnehin nur der Schnitt deiner besten acht aus zwanzig Runden – solche Runden schaden dir nicht.';
      } else {
        verdict = 'Unter Vorgabe. Kein Grund zur Sorge: Für den Handicap-Index zählen nur deine besten acht der letzten zwanzig Runden.';
      }

      out.innerHTML =
        '<h3>Dein Ergebnis</h3>' +
        '<div class="result-figure">' +
          '<div><span>Course Handicap</span><strong>' + ch + '</strong></div>' +
          '<div><span>Vorgabenschläge</span><strong>' + strokesGiven + '</strong></div>' +
          '<div><span>Brutto-Schläge</span><strong>' + (played ? gross : '–') + '</strong></div>' +
          '<div><span>Stableford</span><strong>' + points + '</strong></div>' +
        '</div>' +
        '<p><strong>' + verdict + '</strong></p>' +
        '<p>Par der gewählten Löcher: ' + parSum + '. Netto-Schläge: ' + (played ? netTotal : '–') +
        '. Dein Vorgabenziel liegt bei ' + target + ' Punkten.</p>' +
        '<p style="font-size:.86rem;color:var(--c-muted)">Course Handicap = Handicap-Index × (Slope ÷ 113) + (Course Rating − Par). ' +
        'Auf neun Löchern wird die Hälfte angesetzt. Der Rechner bildet die Systematik ab – verbindlich ist immer die Berechnung deines Clubs bzw. des DGV-Serviceportals.</p>';
      out.hidden = false;
    }

    holesSelect.addEventListener('change', function () { buildGrid(); calculate(); });
    root.addEventListener('input', function (event) {
      if (event.target.matches('input')) calculate();
    });
    var resetBtn = root.querySelector('[data-scorer-reset]');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        buildGrid();
        out.hidden = true;
      });
    }

    buildGrid();
  }
})();
