/* ==========================================================================
   Association PCR — Interactions dynamiques (Vanilla JS)
   ========================================================================== */

(function () {
  'use strict';

  const data = window.PCR_DATA || { domaines: [], actualites: [], organigramme: [], contact: {} };
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Utilitaires ---------------- */
  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, function (ch) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch];
    });
  }

  let toastTimer = null;
  function showToast(msg) {
    let el = document.getElementById('pcr-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'pcr-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 3200);
  }

  /* ---------------- Header sticky & menu mobile ---------------- */
  const header = document.querySelector('.hd');
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      const open = navLinks.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 820) {
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------------- Retour en haut & ombre header ---------------- */
  const toTop = document.createElement('button');
  toTop.type = 'button';
  toTop.className = 'to-top';
  toTop.setAttribute('aria-label', 'Retour en haut de la page');
  toTop.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 15l-6-6-6 6"/></svg>';
  document.body.appendChild(toTop);

  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  });

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle('scrolled', y > 16);
    toTop.classList.toggle('visible', y > 420);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- Scroll Reveal ---------------- */
  let revealObserver = null;
  if ('IntersectionObserver' in window && !prefersReduced) {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
  }

  function observeReveals(root) {
    const nodes = (root || document).querySelectorAll('.reveal');
    nodes.forEach(function (el) {
      if (revealObserver) {
        revealObserver.observe(el);
      } else {
        el.classList.add('is-visible');
      }
    });
  }

  /* ---------------- Compteurs animés ---------------- */
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    if (isNaN(target)) return;
    if (prefersReduced) {
      el.textContent = String(target);
      return;
    }
    const duration = 900;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    if ('IntersectionObserver' in window && !prefersReduced) {
      const co = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            animateCounter(e.target);
            co.unobserve(e.target);
          }
        });
      }, { threshold: 0.35 });
      counters.forEach(function (c) { co.observe(c); });
    } else {
      counters.forEach(animateCounter);
    }
  }

  /* ---------------- Modale générique & Lightbox ---------------- */
  let modalEl = null;
  let lastFocus = null;

  function ensureModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement('div');
    modalEl.className = 'modal';
    modalEl.setAttribute('role', 'dialog');
    modalEl.setAttribute('aria-modal', 'true');
    modalEl.innerHTML = '<div class="modal-backdrop"></div><div class="modal-dialog" tabindex="-1"></div>';
    document.body.appendChild(modalEl);

    modalEl.querySelector('.modal-backdrop').addEventListener('click', closeModal);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modalEl.classList.contains('open')) closeModal();
    });
    return modalEl;
  }

  function openModal(html, isLightbox) {
    const m = ensureModal();
    lastFocus = document.activeElement;
    const dlg = m.querySelector('.modal-dialog');
    dlg.className = isLightbox ? 'modal-dialog lightbox-dialog' : 'modal-dialog';
    dlg.innerHTML = '<button type="button" class="modal-close" aria-label="Fermer">&times;</button>' + html;
    dlg.querySelector('.modal-close').addEventListener('click', closeModal);
    m.classList.add('open');
    document.body.style.overflow = 'hidden';
    dlg.focus();
  }

  function closeModal() {
    if (!modalEl) return;
    modalEl.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  function openDomaineModal(id) {
    const d = data.domaines.find(function (x) { return x.id === id; });
    if (!d) return;
    const list = d.actions.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('');
    openModal(
      '<img class="modal-hero" src="' + esc(d.image) + '" alt="' + esc(d.alt) + '">' +
      '<div class="modal-body">' +
        '<span class="tag">Axe ' + esc(d.num) + ' · ' + esc(d.categorieLabel) + '</span>' +
        '<h2 style="margin:14px 0 12px;font-size:28px">' + esc(d.titre) + '</h2>' +
        '<p class="muted">' + esc(d.description) + '</p>' +
        '<h3 style="margin-top:20px;font-size:17px">Exemples d’actions portées</h3>' +
        '<ul class="modal-list">' + list + '</ul>' +
        '<div style="display:flex;gap:12px;flex-wrap:wrap">' +
          '<a class="btn" href="adherer.html">S’engager sur cet axe</a>' +
          '<a class="btn-ghost" href="nous-soutenir.html">Soutenir PCR</a>' +
        '</div>' +
      '</div>',
      false
    );
  }

  function openArticleModal(id) {
    const a = data.actualites.find(function (x) { return x.id === id; });
    if (!a) return;
    const paras = a.corps.map(function (p) { return '<p class="muted" style="margin-bottom:14px">' + esc(p) + '</p>'; }).join('');
    openModal(
      '<img class="modal-hero" src="' + esc(a.image) + '" alt="' + esc(a.alt) + '">' +
      '<div class="modal-body">' +
        '<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">' +
          '<span class="tag">' + esc(a.tagLabel) + '</span>' +
          '<span class="small">' + esc(a.dateLabel) + '</span>' +
        '</div>' +
        '<h2 style="margin:14px 0 16px;font-size:27px">' + esc(a.titre) + '</h2>' +
        paras +
        '<div style="margin-top:22px;display:flex;gap:12px;flex-wrap:wrap">' +
          '<a class="btn" href="adherer.html">Rejoindre l’association</a>' +
          '<a class="btn-ghost" href="domaines-action.html">Voir nos 9 domaines</a>' +
        '</div>' +
      '</div>',
      false
    );
  }

  /* Lightbox sur toute image [data-lightbox] */
  document.addEventListener('click', function (e) {
    const lb = e.target.closest('[data-lightbox]');
    if (lb) {
      const img = lb.tagName === 'IMG' ? lb : lb.querySelector('img');
      if (img) {
        const cap = lb.getAttribute('data-caption') || img.getAttribute('alt') || '';
        openModal(
          '<img src="' + esc(img.getAttribute('src')) + '" alt="' + esc(cap) + '">' +
          (cap ? '<p class="lightbox-caption">' + esc(cap) + '</p>' : ''),
          true
        );
      }
      return;
    }

    const dBtn = e.target.closest('[data-open-domaine]');
    if (dBtn) {
      openDomaineModal(dBtn.getAttribute('data-open-domaine'));
      return;
    }

    const aBtn = e.target.closest('[data-open-article]');
    if (aBtn) {
      e.preventDefault();
      openArticleModal(aBtn.getAttribute('data-open-article'));
    }
  });

  /* ---------------- Accueil : 6 domaines + 3 actualités ---------------- */
  const homeDomaines = document.getElementById('home-domaines');
  if (homeDomaines && data.domaines.length) {
    homeDomaines.innerHTML = data.domaines.slice(0, 6).map(function (d, i) {
      return (
        '<article class="card card-media card-interactive reveal" style="transition-delay:' + (i * 50) + 'ms">' +
          '<div class="media-box media-clickable" data-lightbox data-caption="' + esc(d.titre + ' — ' + d.resume) + '">' +
            '<img src="' + esc(d.image) + '" alt="' + esc(d.alt) + '" loading="lazy">' +
            '<span class="media-num">' + esc(d.num) + '</span>' +
          '</div>' +
          '<div class="card-body">' +
            '<h3>' + esc(d.titre) + '</h3>' +
            '<p>' + esc(d.resume) + '</p>' +
            '<div class="card-foot">' +
              '<button type="button" class="link-arrow" style="background:none;border:0;padding:0;cursor:pointer;font-family:inherit" data-open-domaine="' + esc(d.id) + '">En savoir plus →</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');
    observeReveals(homeDomaines);
  }

  const homeActus = document.getElementById('home-actualites');
  if (homeActus && data.actualites.length) {
    homeActus.innerHTML = data.actualites.slice(0, 3).map(function (a, i) {
      return (
        '<article class="card card-media card-interactive reveal" style="transition-delay:' + (i * 60) + 'ms">' +
          '<div class="media-box">' +
            '<img src="' + esc(a.image) + '" alt="' + esc(a.alt) + '" loading="lazy">' +
            '<span class="media-badge">' + esc(a.categorie) + '</span>' +
          '</div>' +
          '<div class="card-body">' +
            '<span class="small" style="margin-bottom:6px">' + esc(a.dateLabel) + '</span>' +
            '<h3>' + esc(a.titre) + '</h3>' +
            '<p>' + esc(a.resume) + '</p>' +
            '<div class="card-foot">' +
              '<button type="button" class="link-arrow" style="background:none;border:0;padding:0;cursor:pointer;font-family:inherit" data-open-article="' + esc(a.id) + '">Lire la fiche →</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');
    observeReveals(homeActus);
  }

  /* ---------------- Page Domaines d'action : filtres dynamiques ---------------- */
  const domainesGrid = document.getElementById('domaines-grid');
  if (domainesGrid && data.domaines.length) {
    const meta = document.getElementById('domaines-meta');
    let activeCat = 'tous';

    function renderDomaines() {
      const list = activeCat === 'tous'
        ? data.domaines
        : data.domaines.filter(function (d) { return d.categorie === activeCat; });

      if (meta) {
        meta.textContent = list.length + ' domaine' + (list.length > 1 ? 's' : '') + ' affiché' + (list.length > 1 ? 's' : '');
      }
      domainesGrid.innerHTML = list.map(function (d) {
        return (
          '<article class="card card-media card-interactive reveal is-visible">' +
            '<div class="media-box media-clickable" data-lightbox data-caption="' + esc(d.num + '. ' + d.titre) + '">' +
              '<img src="' + esc(d.image) + '" alt="' + esc(d.alt) + '" loading="lazy">' +
              '<span class="media-num">' + esc(d.num) + '</span>' +
              '<span class="media-badge">' + esc(d.categorieLabel) + '</span>' +
            '</div>' +
            '<div class="card-body">' +
              '<h3>' + esc(d.titre) + '</h3>' +
              '<p>' + esc(d.resume) + '</p>' +
              '<div class="card-foot">' +
                '<button type="button" class="link-arrow" style="background:none;border:0;padding:0;cursor:pointer;font-family:inherit" data-open-domaine="' + esc(d.id) + '">Voir le détail →</button>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      }).join('');
    }

    document.querySelectorAll('[data-domaine-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('[data-domaine-filter]').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        activeCat = btn.getAttribute('data-domaine-filter');
        renderDomaines();
      });
    });

    renderDomaines();
  }

  /* ---------------- Page Actualités : filtres, recherche, pagination ---------------- */
  const actuGrid = document.getElementById('actualites-grid');
  if (actuGrid && data.actualites.length) {
    const featuredSlot = document.getElementById('actualite-featured');
    const searchInput = document.getElementById('actualites-search');
    const countEl = document.getElementById('actualites-meta');
    const moreBtn = document.getElementById('actualites-more');

    const featured = data.actualites.find(function (a) { return a.featured; }) || data.actualites[0];
    if (featuredSlot && featured) {
      featuredSlot.innerHTML =
        '<article class="card featured-card reveal is-visible">' +
          '<div class="media-box media-clickable" data-lightbox data-caption="' + esc(featured.titre) + '">' +
            '<img src="' + esc(featured.image) + '" alt="' + esc(featured.alt) + '">' +
            '<span class="media-num">À la une</span>' +
          '</div>' +
          '<div class="featured-body">' +
            '<span class="tag">' + esc(featured.tagLabel) + '</span>' +
            '<h2>' + esc(featured.titre) + '</h2>' +
            '<p class="muted">' + esc(featured.resume) + '</p>' +
            '<p class="small" style="margin-top:10px">' + esc(featured.dateLabel) + '</p>' +
            '<div style="margin-top:22px">' +
              '<button type="button" class="btn" data-open-article="' + esc(featured.id) + '">Lire l’article</button>' +
            '</div>' +
          '</div>' +
        '</article>';
    }

    let activeFilter = 'Toutes';
    let showAll = false;
    const baseItems = data.actualites.filter(function (a) { return a.id !== featured.id; });

    function renderActualites() {
      const q = searchInput ? searchInput.value.trim().toLowerCase() : '';
      const filtered = baseItems.filter(function (a) {
        const matchCat = activeFilter === 'Toutes' || a.categorie === activeFilter;
        const matchQ = !q || (a.titre + ' ' + a.resume + ' ' + a.tagLabel + ' ' + a.categorie).toLowerCase().includes(q);
        return matchCat && matchQ;
      });

      const visible = showAll || q || activeFilter !== 'Toutes' ? filtered : filtered.slice(0, 3);
      if (countEl) {
        countEl.textContent = filtered.length + ' publication' + (filtered.length > 1 ? 's' : '') + (activeFilter !== 'Toutes' ? ' dans « ' + activeFilter + ' »' : '') + (q ? ' pour « ' + q + ' »' : '');
      }

      if (!filtered.length) {
        actuGrid.innerHTML = '<div class="empty-state"><strong>Aucune publication trouvée.</strong><br>Essayez un autre mot-clé ou sélectionnez la catégorie « Toutes ».</div>';
      } else {
        actuGrid.innerHTML = visible.map(function (a) {
          return (
            '<article class="card card-media card-interactive reveal is-visible">' +
              '<div class="media-box">' +
                '<img src="' + esc(a.image) + '" alt="' + esc(a.alt) + '" loading="lazy">' +
                '<span class="media-badge">' + esc(a.categorie) + '</span>' +
              '</div>' +
              '<div class="card-body">' +
                '<span class="tag" style="align-self:flex-start;margin-bottom:10px">' + esc(a.tagLabel) + '</span>' +
                '<h3>' + esc(a.titre) + '</h3>' +
                '<p>' + esc(a.resume) + '</p>' +
                '<div class="card-foot">' +
                  '<span class="small">' + esc(a.dateLabel) + '</span>' +
                  '<button type="button" class="link-arrow" style="background:none;border:0;padding:0;cursor:pointer;font-family:inherit" data-open-article="' + esc(a.id) + '">Lire →</button>' +
                '</div>' +
              '</div>' +
            '</article>'
          );
        }).join('');
      }

      if (moreBtn) {
        const hasMore = !q && activeFilter === 'Toutes' && filtered.length > 3;
        moreBtn.classList.toggle('hidden', !hasMore);
        moreBtn.textContent = showAll ? 'Afficher moins' : 'Voir plus d’articles (' + (filtered.length - 3) + ')';
      }
    }

    document.querySelectorAll('[data-news-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('[data-news-filter]').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        activeFilter = btn.getAttribute('data-news-filter');
        renderActualites();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', renderActualites);
    }

    if (moreBtn) {
      moreBtn.addEventListener('click', function () {
        showAll = !showAll;
        renderActualites();
      });
    }

    renderActualites();
  }

  /* ---------------- Page Organisation : organigramme interactif ---------------- */
  const orgPyramid = document.getElementById('org-pyramid');
  const orgDetail = document.getElementById('org-detail');
  if (orgPyramid && orgDetail && data.organigramme.length) {
    function selectLevel(id) {
      const lv = data.organigramme.find(function (x) { return x.id === id; }) || data.organigramme[0];
      orgPyramid.querySelectorAll('.org-level').forEach(function (btn) {
        const isActive = btn.getAttribute('data-level') === lv.id;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
      orgDetail.innerHTML =
        '<span class="tag">' + esc(lv.badge) + '</span>' +
        '<h3>' + esc(lv.titre) + '</h3>' +
        '<p class="muted">' + esc(lv.description) + '</p>' +
        '<ul>' + lv.missions.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul>';
    }

    orgPyramid.innerHTML = data.organigramme.map(function (lv, idx) {
      const arrow = idx < data.organigramme.length - 1 ? '<span class="org-arrow" aria-hidden="true">▼</span>' : '';
      return (
        '<button type="button" class="org-level" data-level="' + esc(lv.id) + '" style="max-width:' + esc(lv.width) + '" aria-pressed="false">' +
          esc(lv.titre) +
        '</button>' + arrow
      );
    }).join('');

    orgPyramid.addEventListener('click', function (e) {
      const btn = e.target.closest('.org-level');
      if (btn) selectLevel(btn.getAttribute('data-level'));
    });

    selectLevel(data.organigramme[0].id);
  }

  /* ---------------- Onglets (Valeurs / Soutien) ---------------- */
  document.querySelectorAll('[data-tabs]').forEach(function (group) {
    const btns = group.querySelectorAll('.tab-btn');
    const panels = group.querySelectorAll('.tab-panel');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const target = btn.getAttribute('data-tab');
        btns.forEach(function (b) {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        panels.forEach(function (p) {
          p.classList.toggle('active', p.id === target);
        });
      });
    });
  });

  /* ---------------- Page Adhérer : catégories cliquables + formulaire ---------------- */
  const catSelect = document.getElementById('categorie');
  const catCards = document.querySelectorAll('.cat-card[data-cat-value]');
  if (catCards.length && catSelect) {
    function syncCatCards() {
      catCards.forEach(function (c) {
        c.classList.toggle('selected', c.getAttribute('data-cat-value') === catSelect.value);
      });
    }
    catCards.forEach(function (c) {
      c.addEventListener('click', function () {
        catSelect.value = c.getAttribute('data-cat-value');
        syncCatCards();
        showToast('Catégorie sélectionnée : ' + c.getAttribute('data-cat-value'));
      });
      c.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          c.click();
        }
      });
    });
    catSelect.addEventListener('change', syncCatCards);
    syncCatCards();
  }

  function handleDynamicForm(formId, alertId, subjectPrefix, formatSummary) {
    const form = document.getElementById(formId);
    const alert = document.getElementById(alertId);
    if (!form || !alert) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('[required]').forEach(function (field) {
        const val = field.value.trim();
        const isEmail = field.type === 'email';
        const ok = val.length > 0 && (!isEmail || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val));
        field.classList.toggle('field-error', !ok);
        if (!ok) valid = false;
      });

      if (!valid) {
        alert.className = 'form-alert error show';
        alert.innerHTML = '<strong>Veuillez vérifier les champs obligatoires</strong> (ainsi que le format de votre adresse e-mail).';
        return;
      }

      const fd = new FormData(form);
      const summary = formatSummary(fd);

      if (data.contact && data.contact.formEndpoint) {
        fetch(data.contact.formEndpoint, {
          method: 'POST',
          body: fd,
          headers: { Accept: 'application/json' }
        }).then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          alert.className = 'form-alert success show';
          alert.innerHTML = '<strong>Merci ! Votre demande a bien été envoyée.</strong>';
          form.reset();
          showToast('Demande envoyée avec succès.');
        }).catch(function () {
          alert.className = 'form-alert error show';
          alert.textContent = 'L’envoi automatique a échoué. Vous pouvez copier le récapitulatif ci-dessous.';
        });
        return;
      }

      const mailto = data.contact && data.contact.email
        ? 'mailto:' + encodeURIComponent(data.contact.email) + '?subject=' + encodeURIComponent(subjectPrefix) + '&body=' + encodeURIComponent(summary)
        : '';

      alert.className = 'form-alert success show';
      alert.innerHTML =
        '<strong>Récapitulatif prêt !</strong><br>' +
        'Le formulaire fonctionne en mode statique sur GitHub Pages : vous pouvez copier ce récapitulatif pour l’envoyer à l’association' +
        (mailto ? ' ou ouvrir votre messagerie.' : ' (renseignez l’e-mail ou un endpoint Formspree dans <code>js/data.js</code> pour l’envoi direct).') +
        '<div style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap">' +
          '<button type="button" class="copy-btn" id="' + formId + '-copy">Copier le récapitulatif</button>' +
          (mailto ? '<a class="btn" style="padding:7px 14px;min-height:36px;font-size:13.5px" href="' + mailto + '">Ouvrir mon e-mail</a>' : '') +
        '</div>';

      const copyBtn = document.getElementById(formId + '-copy');
      if (copyBtn) {
        copyBtn.addEventListener('click', function () {
          if (navigator.clipboard) {
            navigator.clipboard.writeText(summary).then(function () {
              showToast('Récapitulatif copié dans le presse-papiers !');
            });
          } else {
            showToast('Sélection impossible automatiquement.');
          }
        });
      }
      showToast('Demande validée avec succès !');
    });

    form.querySelectorAll('input, textarea, select').forEach(function (field) {
      field.addEventListener('input', function () { field.classList.remove('field-error'); });
    });
  }

  handleDynamicForm(
    'form-adhesion',
    'adhesion-alert',
    'Demande d’adhésion — Association PCR',
    function (fd) {
      return [
        'Demande d’adhésion — Association PCR',
        'Nom et prénoms : ' + (fd.get('n') || ''),
        'Catégorie souhaitée : ' + (fd.get('categorie') || ''),
        'E-mail : ' + (fd.get('e') || ''),
        'Téléphone : ' + (fd.get('t') || ''),
        'Quartier / commune : ' + (fd.get('q') || ''),
        'Motivation : ' + (fd.get('m') || '')
      ].join('\n');
    }
  );

  handleDynamicForm(
    'form-partenariat',
    'partenariat-alert',
    'Proposition de partenariat — Association PCR',
    function (fd) {
      return [
        'Proposition de partenariat — Association PCR',
        'Organisation : ' + (fd.get('o') || ''),
        'E-mail de contact : ' + (fd.get('c') || ''),
        'Type de soutien : ' + (fd.get('type_soutien') || ''),
        'Proposition : ' + (fd.get('s') || '')
      ].join('\n');
    }
  );

  /* ---------------- Copier les coordonnées de don ---------------- */
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const val = btn.getAttribute('data-copy');
      if (!val || val.indexOf('[') !== -1) {
        showToast('Coordonnée à compléter avant copie.');
        return;
      }
      if (navigator.clipboard) {
        navigator.clipboard.writeText(val).then(function () {
          showToast('Copié : ' + val);
        });
      }
    });
  });

  observeReveals(document);
})();
