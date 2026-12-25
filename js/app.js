/**
 * Liquid Glass Interactive Resume & Portfolio Template Runtime
 * Zero dependencies · Driven entirely by window.PROFILE_CONFIG
 */
(() => {
  const CFG = window.PROFILE_CONFIG;
  if (!CFG) return;

  const THEME_STORAGE_KEY = 'resume_template_theme';
  const SUN_SVG =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>';
  const MOON_SVG =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  const SPARK_SVG =
    '<svg width="24" height="10" viewBox="0 0 24 10" fill="none"><path d="M1 8.5L6.5 7L12 6.5L17.5 3.5L23 1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  // ================= Safe Text & Lightweight Markdown Formatter =================
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Supports **bold**, `code`, and \n line breaks safely (HTML is escaped first).
   */
  function fmt(str) {
    let out = esc(str);
    out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
    out = out.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
    out = out.replace(/\n/g, '<br/>');
    return out;
  }

  function isExternalUrl(href) {
    return typeof href === 'string' && /^(https?:)?\/\//i.test(href);
  }

  function linkAttrs(href, demoToast) {
    const safeHref = esc(href || '#');
    const demoAttr = demoToast ? ` data-demo-toast="${esc(demoToast)}"` : '';
    const targetAttr = !demoToast && isExternalUrl(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `href="${safeHref}"${targetAttr}${demoAttr}`;
  }

  function badgeClass(tone) {
    if (tone === 'gold') return 'badge gold';
    if (tone === 'mint') return 'badge mint';
    return 'badge';
  }

  // ================= 0. Apply Site Metadata & Render DOM =================
  if (CFG.site?.title) document.title = CFG.site.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && CFG.site?.description) {
    metaDesc.setAttribute('content', CFG.site.description);
  }

  function renderNavbar() {
    const brand = document.getElementById('navBrand');
    const navLinks = document.getElementById('navLinks');
    const navActions = document.getElementById('navActions');
    const nav = CFG.nav || {};

    brand.innerHTML = `
      <span class="brand-mark">${esc(nav.monogram || 'CV')}</span>
      <span>${esc(nav.name || '')}</span>
      ${nav.enName ? `<small>${esc(nav.enName)}</small>` : ''}
    `;

    const sections = [
      { id: 'flagship', cfg: CFG.flagship },
      { id: 'creator', cfg: CFG.creatorMatrix },
      { id: 'ecosystem', cfg: CFG.ecosystem },
      { id: 'credentials', cfg: CFG.credentials },
    ];
    navLinks.innerHTML = sections
      .filter(s => s.cfg && s.cfg.enabled !== false)
      .map(s => `<a href="#${s.id}" data-spy="${s.id}">${esc(s.cfg.navLabel || s.id)}</a>`)
      .join('');

    let actionsHtml = '';
    if (nav.secondaryAction?.label) {
      actionsHtml += `<a class="nav-gh" ${linkAttrs(nav.secondaryAction.href, nav.secondaryAction.demoToast)}>${esc(nav.secondaryAction.label)}</a>`;
    }
    if (nav.primaryAction?.label) {
      actionsHtml += `<a class="nav-cta" ${linkAttrs(nav.primaryAction.href, nav.primaryAction.demoToast)}>${esc(nav.primaryAction.label)}</a>`;
    }
    navActions.insertAdjacentHTML('beforeend', actionsHtml);
  }

  function renderHero() {
    const hero = CFG.hero || {};
    const dossierHtml = (hero.dossier || [])
      .map(item => {
        if (item.type === 'contact') {
          const pills = (item.items || [])
            .map(c =>
              c.href
                ? `<a class="pg-copy" ${linkAttrs(c.href, c.demoToast)}>${esc(c.label)}</a>`
                : `<button class="pg-copy" type="button" data-copy="${esc(c.value)}" data-copy-msg="${esc(c.toast || `已复制 ${c.value}`)}">${esc(c.label)}</button>`
            )
            .join('');
          return `
            <div class="pg-item${item.highlight ? ' gold' : ''}">
              <span class="pg-k">${esc(item.label)}</span>
              <div class="pg-contact">${pills}</div>
            </div>
          `;
        }
        return `
          <div class="pg-item${item.highlight ? ' gold' : ''}">
            <span class="pg-k">${esc(item.label)}</span>
            <span class="pg-v">${fmt(item.value)}</span>
          </div>
        `;
      })
      .join('');

    const actionsHtml = (hero.actions || [])
      .map(act => {
        const cls = act.style === 'gold' ? 'btn-gold' : act.style === 'subtle' ? 'btn-subtle' : 'btn-primary';
        return `<a class="btn ${cls}" ${linkAttrs(act.href, act.demoToast)}>${esc(act.label)}</a>`;
      })
      .join('');

    const slides = hero.stage?.slides || [];
    const first = slides[0] || {};
    const stageTabsHtml = slides
      .map(
        (s, idx) => `
        <button class="stage-tab${idx === 0 ? ' active' : ''}" data-stage="${idx}" type="button">
          <b>${esc(s.tabTitle)}</b>
          <span>${esc(s.tabSub)}</span>
          <i class="stage-prog"></i>
        </button>
      `
      )
      .join('');

    const stageHtml = slides.length
      ? `
      <div class="hero-stage" id="heroStage">
        <div class="stage-bar">
          <div class="stage-dots"><i></i><i></i><i></i></div>
          <span class="stage-label" id="stageLabel">${esc(first.barLabel || 'LIVE PREVIEW')}</span>
        </div>
        <a class="stage-screen" id="stageLink" ${linkAttrs(first.href, first.demoToast)}>
          <img id="stageImg" src="${esc(first.img)}" alt="${esc(first.title || '作品预览')}" />
          <div class="stage-overlay">
            <div>
              <div class="stage-ov-title" id="stageTitle">${esc(first.title || '')}</div>
              <div class="stage-ov-meta" id="stageMeta">${esc(first.meta || '')}</div>
            </div>
            <span class="stage-play">${esc(hero.stage?.ctaLabel || '立即查看 ↗')}</span>
          </div>
        </a>
        <div class="stage-tabs" id="stageTabs" style="--stage-cols:${slides.length};">${stageTabsHtml}</div>
      </div>
    `
      : '';

    return `
      <section class="hero">
        <div class="hero-left">
          ${
            hero.statusPill
              ? `<div class="status-pill"><span class="status-dot"></span><span>${esc(hero.statusPill)}</span></div>`
              : ''
          }
          <div class="hero-identity">
            <h1><span>${esc(hero.name || '')}</span>${hero.enName ? `<span class="hero-en">${esc(hero.enName)}</span>` : ''}</h1>
            ${hero.role ? `<div class="hero-role"><span class="accent">${esc(hero.role)}</span></div>` : ''}
          </div>
          ${hero.bio ? `<p class="hero-bio">${fmt(hero.bio)}</p>` : ''}
          ${dossierHtml ? `<div class="profile-grid">${dossierHtml}</div>` : ''}
          ${actionsHtml ? `<div class="hero-cta-row">${actionsHtml}</div>` : ''}
        </div>
        ${stageHtml}
      </section>
    `;
  }

  function renderStatRibbon() {
    const stats = CFG.statRibbon || [];
    if (!stats.length) return '';
    const cells = stats
      .map(
        s => `
        <div class="stat-cell">
          <div class="stat-num${s.tone ? ` ${esc(s.tone)}` : ''}">${esc(s.num)}</div>
          <div class="stat-label">${esc(s.label)}</div>
          <div class="stat-sub">${esc(s.sub)}</div>
        </div>
      `
      )
      .join('');
    return `<div class="stat-ribbon" style="--stat-cols:${Math.min(stats.length, 4)};">${cells}</div>`;
  }

  function renderFlagshipSection() {
    const sec = CFG.flagship;
    if (!sec || sec.enabled === false) return '';

    const cards = (sec.items || [])
      .map((item, idx) => {
        const gallery = item.gallery || [];
        const firstImg = gallery[0] || {};
        const cardCls = ['spot-card', 'flag'];
        if (item.reversed) cardCls.push('reversed');
        if (item.featured) cardCls.push('featured');

        const thumbsHtml = gallery
          .map(
            (g, gIdx) => `
            <button class="f-thumb${gIdx === 0 ? ' active' : ''}${g.lift ? ' lift' : ''}" type="button"
              data-src="${esc(g.src)}"
              data-label="${esc(g.caption || g.thumbLabel || '')}"
              data-tag="${esc(g.capTag || '')}"
              data-tag-tone="${esc(g.capTagTone || '')}">
              <img src="${esc(g.src)}" alt="${esc(g.thumbLabel || '')}" />
              <span>${esc(g.thumbLabel || '')}</span>
            </button>
          `
          )
          .join('');

        const chapters = item.chapters || [];
        const chapterHtml = chapters.length
          ? `
          <div class="chapter-switcher" data-chapter-switcher data-flag-idx="${idx}">
            <div class="chapter-tabs" style="--chapter-cols:${Math.min(chapters.length, 5)};">
              ${chapters
                .map(
                  (ch, cIdx) =>
                    `<button class="chapter-tab${cIdx === 0 ? ' active' : ''}" data-chapter="${cIdx}" type="button">${esc(ch.tab)}</button>`
                )
                .join('')}
            </div>
            <div class="chapter-detail" data-chapter-detail>${fmt(chapters[0].detail)}</div>
          </div>
        `
          : '';

        const specsHtml = (item.specs || []).length
          ? `<div class="f-specs">${item.specs
              .map(
                sp => `
                <div class="f-spec">
                  <div class="sv${sp.tone ? ` ${esc(sp.tone)}` : ''}">${esc(sp.value)}</div>
                  <div class="sk">${esc(sp.label)}</div>
                </div>
              `
              )
              .join('')}</div>`
          : '';

        const tagsHtml = (item.tags || []).length
          ? `<div class="pill-strip">${item.tags.map(t => `<span class="pill-chip">${esc(t)}</span>`).join('')}</div>`
          : '';

        const pointsHtml = (item.points || []).length
          ? `<ul class="f-points">${item.points.map(pt => `<li>${fmt(pt)}</li>`).join('')}</ul>`
          : '';

        const qrHtml = item.qrBar
          ? `
          <div class="qr-bar">
            ${(item.qrBar.items || [])
              .map(
                q =>
                  `<img src="${esc(q.src)}" alt="${esc(q.alt || '二维码')}" data-lb-img data-lb-cap="${esc(q.lightboxCaption || q.alt || '')}" />`
              )
              .join('')}
            <div class="qr-bar-txt">
              <b>${esc(item.qrBar.title || '')}</b><br/>
              ${fmt(item.qrBar.subtitle || '')}
            </div>
          </div>
        `
          : '';

        const actionsHtml = (item.actions || []).length
          ? `<div class="f-actions">${item.actions
              .map(act => {
                const cls = act.style === 'gold' ? 'btn-gold' : act.style === 'subtle' ? 'btn-subtle' : 'btn-primary';
                return `<a class="btn ${cls} btn-sm" ${linkAttrs(act.href, act.demoToast)}>${esc(act.label)}</a>`;
              })
              .join('')}</div>`
          : '';

        return `
          <article class="${cardCls.join(' ')}" data-gallery data-flag-index="${idx}">
            <div class="f-gallery">
              <div class="f-hero-img" data-lb-trigger>
                <img src="${esc(firstImg.src || '')}" alt="${esc(item.title || '')}" />
                ${item.plateLabel ? `<span class="plate-badge">${esc(item.plateLabel)}</span>` : ''}
                <span class="zoom-hint">点击放大</span>
                <div class="f-hero-cap">
                  <span data-cap>${esc(firstImg.caption || '')}</span>
                  <span class="f-hero-cap-tag ${esc(firstImg.capTagTone || '')}" data-cap-tag>${esc(firstImg.capTag || '')}</span>
                </div>
              </div>
              ${thumbsHtml ? `<div class="f-strip">${thumbsHtml}</div>` : ''}
              ${chapterHtml}
            </div>

            <div class="f-info">
              <div>
                <div class="f-top-meta">
                  <span class="f-idx">${esc(item.indexLabel || '')}</span>
                  ${item.badge?.text ? `<span class="${badgeClass(item.badge.tone)}">${esc(item.badge.text)}</span>` : ''}
                </div>
                <h3 class="f-title">${esc(item.title || '')}</h3>
                ${item.subtitle ? `<div class="f-subtitle">${esc(item.subtitle)}</div>` : ''}
              </div>
              ${specsHtml}
              ${tagsHtml}
              ${item.description ? `<p class="f-desc">${fmt(item.description)}</p>` : ''}
              ${pointsHtml}
              ${qrHtml}
              ${actionsHtml}
            </div>
          </article>
        `;
      })
      .join('');

    return `
      <section class="sec" id="flagship">
        <div class="sec-head">
          <div>
            <div class="sec-kicker${sec.kickerTone ? ` ${esc(sec.kickerTone)}` : ''}">${esc(sec.kicker || '')}</div>
            <h2 class="sec-title">${esc(sec.title || '')}</h2>
          </div>
          ${sec.desc ? `<p class="sec-desc">${esc(sec.desc)}</p>` : ''}
        </div>
        <div class="flag-stack">${cards}</div>
      </section>
    `;
  }

  function renderCreatorMatrixSection() {
    const sec = CFG.creatorMatrix;
    if (!sec || sec.enabled === false) return '';

    const kpis = sec.kpis || [];
    const kpiHtml = kpis.length
      ? `<div class="matrix-kpi-strip" style="--kpi-cols:${Math.min(kpis.length, 5)};">${kpis
          .map(
            k => `
            <div class="matrix-kpi">
              <div class="n${k.tone ? ` ${esc(k.tone)}` : ''}">${esc(k.value)}</div>
              <div class="k">${esc(k.label)}</div>
            </div>
          `
          )
          .join('')}</div>`
      : '';

    const ratioHtml = sec.ratioBar
      ? `
      <div class="ratio-bar-card">
        <div class="ratio-meta">
          <span>${fmt(sec.ratioBar.label)}</span>
          ${sec.ratioBar.badge ? `<span class="ratio-badge">${esc(sec.ratioBar.badge)}</span>` : ''}
        </div>
        <div class="ratio-track">
          ${(sec.ratioBar.segments || [])
            .map(seg => `<div class="ratio-seg tone-${esc(seg.tone || 'gold')}" style="width:${Number(seg.percent) || 50}%;"></div>`)
            .join('')}
        </div>
      </div>
    `
      : '';

    const channelsHtml = (sec.channels || [])
      .map(ch => {
        const tone = ch.tone === 'mint' ? 'tone-mint' : 'tone-gold';
        const sparkHtml = ch.sparkBadge
          ? `<span class="spark-pill">${SPARK_SVG}${esc(ch.sparkBadge)}</span>`
          : '';
        const copyHtml = ch.copyBadge
          ? `<button class="copy-id" type="button" data-copy="${esc(ch.copyBadge.value)}" data-copy-msg="${esc(ch.copyBadge.toast || `已复制 ${ch.copyBadge.value}`)}">${esc(ch.copyBadge.label)}</button>`
          : '';
        const statsHtml = (ch.stats || [])
          .map(
            st => `
            <div class="as-box${st.highlight ? ' hi' : ''}">
              <div class="v">${esc(st.value)}</div>
              <div class="l">${esc(st.label)}</div>
            </div>
          `
          )
          .join('');
        const hitsHtml = (ch.highlights || [])
          .map(h => {
            const titleEl = h.href
              ? `<a ${linkAttrs(h.href, h.demoToast)}>${esc(h.title)}</a>`
              : `<span>${esc(h.title)}</span>`;
            const pct = Math.max(0, Math.min(100, Number(h.percent) || 0));
            return `
              <div class="hit-item">
                <div class="hit-row">
                  ${titleEl}
                  <span class="val">${esc(h.metric || '')}</span>
                </div>
                <div class="hit-track"><div class="hit-fill" style="width:${pct}%;"></div></div>
              </div>
            `;
          })
          .join('');

        return `
          <article class="spot-card acct-card ${tone}">
            <div class="acct-head">
              <div class="acct-id-row">
                <div class="acct-ava">${esc(ch.avatar || 'C')}</div>
                <div>
                  <div class="acct-name"><span>${esc(ch.name || '')}</span>${sparkHtml}</div>
                  ${ch.role ? `<div class="acct-role">${esc(ch.role)}</div>` : ''}
                </div>
              </div>
              ${copyHtml}
            </div>
            ${statsHtml ? `<div class="acct-stats">${statsHtml}</div>` : ''}
            ${hitsHtml ? `<div class="hit-list">${hitsHtml}</div>` : ''}
            ${
              ch.footer
                ? `<div class="acct-foot">
                    ${ch.footer.linkLabel ? `<a ${linkAttrs(ch.footer.linkHref, ch.footer.demoToast)}>${esc(ch.footer.linkLabel)}</a>` : '<span></span>'}
                    ${ch.footer.note ? `<span>${esc(ch.footer.note)}</span>` : ''}
                  </div>`
                : ''
            }
          </article>
        `;
      })
      .join('');

    return `
      <section class="sec" id="creator">
        <div class="sec-head">
          <div>
            <div class="sec-kicker${sec.kickerTone ? ` ${esc(sec.kickerTone)}` : ''}">${esc(sec.kicker || '')}</div>
            <h2 class="sec-title">${esc(sec.title || '')}</h2>
          </div>
          ${sec.desc ? `<p class="sec-desc">${esc(sec.desc)}</p>` : ''}
        </div>
        ${kpiHtml}
        ${ratioHtml}
        <div class="grid-2">${channelsHtml}</div>
      </section>
    `;
  }

  function renderEcosystemSection() {
    const sec = CFG.ecosystem;
    if (!sec || sec.enabled === false) return '';

    const filters = sec.filters || [];
    const totalCards = (sec.groups || []).reduce((sum, g) => sum + (g.items || []).length, 0);
    const filterHtml = filters.length
      ? `
      <div class="filter-wrap">
        <div class="filter-bar" id="filterBar">
          ${filters
            .map(
              (f, i) =>
                `<button class="f-pill${i === 0 ? ' active' : ''}" data-filter="${esc(f.key)}" type="button">${esc(f.label)}</button>`
            )
            .join('')}
        </div>
        <span class="filter-count" id="filterCount">${esc(sec.countLabelPrefix || '显示')} ${totalCards} / ${totalCards} ${esc(sec.countLabelSuffix || '项作品')}</span>
      </div>
    `
      : '';

    const groupsHtml = (sec.groups || [])
      .map(grp => {
        const gridCls = [grp.columns === 3 ? 'grid-3' : 'grid-2', 'eco-group'];
        if (grp.equalTopHeight) gridCls.push('equal-top-grid');

        const cardsHtml = (grp.items || [])
          .map(card => {
            const cats = (card.categories || []).join(' ');
            const imgStyle = card.imgPosition ? ` style="object-position:${esc(card.imgPosition)};"` : '';
            const imgInner = `
              <img src="${esc(card.img)}" alt="${esc(card.imgAlt || card.title || '')}"${imgStyle} />
              ${card.imgPill ? `<span class="img-pill">${esc(card.imgPill)}</span>` : ''}
            `;
            const imgCls = `eco-img${card.imgContain ? ' contain' : ''}`;
            const mediaBox = card.href
              ? `<a class="${imgCls}" ${linkAttrs(card.href, card.demoToast)}>${imgInner}</a>`
              : `<div class="${imgCls}">${imgInner}</div>`;

            const topMedia = card.miniQr
              ? `
              <div class="media-qr-row">
                ${mediaBox}
                <div class="mini-qr">
                  <img src="${esc(card.miniQr.src)}" alt="${esc(card.miniQr.alt || '二维码')}" data-lb-img data-lb-cap="${esc(card.miniQr.lightboxCaption || card.miniQr.alt || '')}" />
                  <span>${fmt(card.miniQr.caption || '')}</span>
                </div>
              </div>
            `
              : mediaBox;

            const footParts = [];
            if (card.footerLinks?.length) {
              card.footerLinks.forEach(l => {
                const accentCls = l.accent === 'gold' ? ' class="accent-gold"' : '';
                footParts.push(`<a${accentCls} ${linkAttrs(l.href, l.demoToast)}>${esc(l.label)}</a>`);
              });
            }
            if (card.footerLabel) {
              const accentCls = card.footerLabelAccent === 'gold' ? ' class="accent-gold"' : '';
              footParts.push(`<span${accentCls}>${esc(card.footerLabel)}</span>`);
            }
            if (card.footerNote) {
              footParts.push(`<span>${esc(card.footerNote)}</span>`);
            }

            return `
              <article class="spot-card eco-card" data-cats="${esc(cats)}">
                ${topMedia}
                ${card.tag ? `<span class="eco-tag">${esc(card.tag)}</span>` : ''}
                <h3>${esc(card.title || '')}</h3>
                <p>${fmt(card.desc || '')}</p>
                ${footParts.length ? `<div class="eco-foot">${footParts.join('')}</div>` : ''}
              </article>
            `;
          })
          .join('');

        return `<div class="${gridCls.join(' ')}" data-eco-group>${cardsHtml}</div>`;
      })
      .join('');

    return `
      <section class="sec" id="ecosystem">
        <div class="sec-head">
          <div>
            <div class="sec-kicker${sec.kickerTone ? ` ${esc(sec.kickerTone)}` : ''}">${esc(sec.kicker || '')}</div>
            <h2 class="sec-title">${esc(sec.title || '')}</h2>
          </div>
          ${sec.desc ? `<p class="sec-desc">${esc(sec.desc)}</p>` : ''}
        </div>
        ${filterHtml}
        ${groupsHtml}
      </section>
    `;
  }

  function renderCredentialsSection() {
    const sec = CFG.credentials;
    if (!sec || sec.enabled === false) return '';

    const pipeHtml = (sec.methodology || []).length
      ? `<div class="pipe-row">${sec.methodology
          .map(
            m => `
            <div class="pipe-step">
              <span class="pipe-num">${esc(m.step)}</span>
              <h4>${esc(m.title)}</h4>
              <p>${fmt(m.desc)}</p>
            </div>
          `
          )
          .join('')}</div>`
      : '';

    const honors = sec.honors || [];
    const certHonors = honors.filter(h => h.certImg);
    const edu = sec.education || {};
    const certBtnLabel = (edu.certGalleryBtnTemplate || '查看 {count} 份高清证书 ↗').replace('{count}', String(certHonors.length));

    const honorListHtml = honors
      .map(h => {
        const hasCert = Boolean(h.certImg);
        return `
          <li${hasCert ? ' class="has-cert"' : ''}>
            <button class="honor-btn" type="button" data-honor="${esc(h.id)}">
              <span>${esc(h.listTitle)}</span>
              <span class="h-badges">
                ${h.listBadge ? `<span class="${badgeClass(h.listBadgeTone)}">${esc(h.listBadge)}</span>` : ''}
                ${hasCert ? '<span class="cert-pill">查看证书 ↗</span>' : '<span class="info-arrow">↗</span>'}
              </span>
            </button>
          </li>
        `;
      })
      .join('');

    const stack = sec.techStack || {};
    const stackRowsHtml = (stack.rows || [])
      .map(
        r => `
        <div class="sk-row">
          <span class="sk-k${r.tone ? ` ${esc(r.tone)}` : ''}">${esc(r.tag)}</span>
          <span>${esc(r.items)}</span>
        </div>
      `
      )
      .join('');

    return `
      <section class="sec" id="credentials">
        <div class="sec-head">
          <div>
            <div class="sec-kicker${sec.kickerTone ? ` ${esc(sec.kickerTone)}` : ''}">${esc(sec.kicker || '')}</div>
            <h2 class="sec-title">${esc(sec.title || '')}</h2>
          </div>
          ${sec.desc ? `<p class="sec-desc">${esc(sec.desc)}</p>` : ''}
        </div>
        ${pipeHtml}
        <div class="cred-grid">
          <div class="spot-card cred-panel">
            <div class="panel-title">
              <span>${esc(edu.panelTitle || '教育背景与核心荣誉')}</span>
              <div class="panel-title-r">
                ${certHonors.length ? `<button class="cert-all-btn" id="openCertGallery" type="button">${esc(certBtnLabel)}</button>` : ''}
                ${edu.period ? `<small>${esc(edu.period)}</small>` : ''}
              </div>
            </div>
            ${edu.institution ? `<div class="edu-main">${esc(edu.institution)}</div>` : ''}
            ${edu.majorFocus ? `<div class="edu-sub">${esc(edu.majorFocus)}</div>` : ''}
            <ul class="honor-list" id="honorList">${honorListHtml}</ul>
          </div>

          <div class="spot-card cred-panel">
            <div class="panel-title">
              <span>${esc(stack.panelTitle || '技术栈矩阵')}</span>
              ${stack.subtitle ? `<small>${esc(stack.subtitle)}</small>` : ''}
            </div>
            <div class="stack-list">${stackRowsHtml}</div>
          </div>
        </div>
      </section>
    `;
  }

  function renderFooter() {
    const foot = CFG.footer || {};
    const pills = (foot.items || [])
      .map(it => {
        if (it.type === 'copy') {
          return `<button class="c-pill" type="button" data-copy="${esc(it.value)}" data-copy-msg="${esc(it.toast || `已复制 ${it.value}`)}">${esc(it.label)}</button>`;
        }
        return `<a class="c-pill" ${linkAttrs(it.href, it.demoToast)}>${esc(it.label)}</a>`;
      })
      .join('');

    return `
      <footer>
        <div class="foot-id">
          <b>${esc(foot.name || '')}</b>
          ${foot.tagline ? `<span>${esc(foot.tagline)}</span>` : ''}
        </div>
        <div class="contact-pills">${pills}</div>
      </footer>
    `;
  }

  // Mount full page
  renderNavbar();
  const appRoot = document.getElementById('appRoot');
  appRoot.innerHTML = [
    renderHero(),
    renderStatRibbon(),
    renderFlagshipSection(),
    renderCreatorMatrixSection(),
    renderEcosystemSection(),
    renderCredentialsSection(),
    renderFooter(),
  ].join('');

  // ================= 1. One-Click Toast Helper =================
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  // Intercept placeholder demo links smoothly instead of navigating to 404
  document.addEventListener('click', e => {
    const demoAnchor = e.target.closest('a[data-demo-toast]');
    if (!demoAnchor) return;
    e.preventDefault();
    showToast(demoAnchor.dataset.demoToast);
  });

  // ================= 2. Dual Theme Switcher =================
  const rootEl = document.documentElement;
  const themeBtn = document.getElementById('themeBtn');
  function applyTheme(t, persist = true) {
    const mode = t === 'light' ? 'light' : 'dark';
    rootEl.setAttribute('data-theme', mode);
    themeBtn.innerHTML = mode === 'light' ? MOON_SVG : SUN_SVG;
    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, mode);
      } catch {}
    }
  }
  let initialTheme = CFG.site?.defaultTheme === 'light' ? 'light' : 'dark';
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') initialTheme = saved;
  } catch {}
  applyTheme(initialTheme, false);

  themeBtn.addEventListener('click', () => {
    const next = rootEl.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next, true);
    showToast(next === 'light' ? '已切换至瓷白画廊主题' : '已切换至暗黑画廊主题');
  });

  // ================= 3. Scroll Progress + Back-to-Top + Nav Scroll-Spy =================
  const scrollBar = document.getElementById('scrollBar');
  const topBtn = document.getElementById('topBtn');
  const spyLinks = Array.from(document.querySelectorAll('#navLinks a[data-spy]'));
  const spySections = spyLinks.map(a => document.getElementById(a.dataset.spy)).filter(Boolean);

  function onScroll() {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    scrollBar.style.width = h > 0 ? `${Math.min(100, (window.scrollY / h) * 100)}%` : '0%';
    topBtn.classList.toggle('show', window.scrollY > 520);
    let current = '';
    for (const sec of spySections) {
      if (window.scrollY >= sec.offsetTop - 160) current = sec.id;
    }
    spyLinks.forEach(a => a.classList.toggle('active', a.dataset.spy === current));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // ================= 4. Cursor-Tracking Spotlight Sheen =================
  document.querySelectorAll('.spot-card').forEach(card => {
    card.addEventListener(
      'pointermove',
      e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      },
      { passive: true }
    );
  });

  // ================= 5. Hero Interactive Auto-Cycle Stage =================
  const stageSlides = CFG.hero?.stage?.slides || [];
  const heroStageEl = document.getElementById('heroStage');
  if (heroStageEl && stageSlides.length) {
    const stageLabel = document.getElementById('stageLabel');
    const stageTitle = document.getElementById('stageTitle');
    const stageMeta = document.getElementById('stageMeta');
    const stageImg = document.getElementById('stageImg');
    const stageLink = document.getElementById('stageLink');
    const stageBtns = Array.from(document.querySelectorAll('#stageTabs .stage-tab'));
    let stageIdx = 0;
    let stagePaused = false;

    function setStage(i) {
      stageIdx = i % stageSlides.length;
      const item = stageSlides[stageIdx];
      stageBtns.forEach((b, idx) => {
        b.classList.remove('active');
        void b.offsetWidth;
        if (idx === stageIdx) b.classList.add('active');
      });
      stageLabel.textContent = item.barLabel || 'LIVE PREVIEW';
      stageTitle.textContent = item.title || '';
      stageMeta.textContent = item.meta || '';
      stageImg.src = item.img || '';
      stageLink.href = item.href || '#';
      if (item.demoToast) {
        stageLink.dataset.demoToast = item.demoToast;
        stageLink.removeAttribute('target');
        stageLink.removeAttribute('rel');
      } else {
        delete stageLink.dataset.demoToast;
        if (isExternalUrl(item.href)) {
          stageLink.target = '_blank';
          stageLink.rel = 'noopener noreferrer';
        } else {
          stageLink.removeAttribute('target');
          stageLink.removeAttribute('rel');
        }
      }
    }

    stageBtns.forEach(btn => btn.addEventListener('click', () => setStage(Number(btn.dataset.stage))));
    heroStageEl.addEventListener('mouseenter', () => {
      stagePaused = true;
    });
    heroStageEl.addEventListener('mouseleave', () => {
      stagePaused = false;
    });
    if (stageSlides.length > 1) {
      setInterval(() => {
        if (!stagePaused) setStage(stageIdx + 1);
      }, CFG.hero?.stage?.intervalMs || 5600);
    }
  }

  // ================= 6. Fullscreen Image Lightbox & Flagship Galleries =================
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCap');
  function openLightbox(src, cap) {
    lbImg.src = src;
    lbCap.textContent = cap || '';
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
  }
  function closeLightbox() {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
  }
  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  lb.addEventListener('click', e => {
    if (e.target === lb) closeLightbox();
  });

  document.querySelectorAll('[data-gallery]').forEach(section => {
    const heroWrap = section.querySelector('[data-lb-trigger]');
    const heroImg = heroWrap?.querySelector('img');
    const heroCap = heroWrap?.querySelector('[data-cap]');
    const heroCapTag = heroWrap?.querySelector('[data-cap-tag]');
    const thumbs = section.querySelectorAll('.f-thumb');

    thumbs.forEach(t => {
      t.addEventListener('click', () => {
        thumbs.forEach(x => x.classList.remove('active'));
        t.classList.add('active');
        if (heroImg) heroImg.src = t.dataset.src;
        if (heroCap) heroCap.textContent = t.dataset.label || '';
        if (heroCapTag) {
          heroCapTag.textContent = t.dataset.tag || '';
          heroCapTag.className = `f-hero-cap-tag ${t.dataset.tagTone || ''}`;
        }
      });
    });

    if (heroWrap && heroImg) {
      heroWrap.addEventListener('click', () => openLightbox(heroImg.src, heroCap ? heroCap.textContent : ''));
    }

    // Optional chapter switcher synced with thumbnails
    const switcher = section.querySelector('[data-chapter-switcher]');
    if (switcher) {
      const flagIdx = Number(switcher.dataset.flagIdx);
      const chapters = CFG.flagship?.items?.[flagIdx]?.chapters || [];
      const detailEl = switcher.querySelector('[data-chapter-detail]');
      const chBtns = switcher.querySelectorAll('.chapter-tab');
      chBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          chBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const ch = chapters[Number(btn.dataset.chapter)];
          if (ch) {
            detailEl.innerHTML = fmt(ch.detail);
            if (typeof ch.thumbIndex === 'number' && thumbs[ch.thumbIndex]) {
              thumbs[ch.thumbIndex].click();
            }
          }
        });
      });
    }
  });

  document.querySelectorAll('[data-lb-img]').forEach(img => {
    img.addEventListener('click', () => openLightbox(img.src, img.dataset.lbCap));
  });

  // ================= 7. Ecosystem Category Filter with Live Counter =================
  const filterBtns = document.querySelectorAll('#filterBar .f-pill');
  const ecoCards = document.querySelectorAll('#ecosystem .eco-card');
  const ecoGroups = document.querySelectorAll('#ecosystem [data-eco-group]');
  const filterCount = document.getElementById('filterCount');
  if (filterBtns.length && ecoCards.length) {
    const prefix = CFG.ecosystem?.countLabelPrefix || '显示';
    const suffix = CFG.ecosystem?.countLabelSuffix || '项作品';
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        let totalVisible = 0;
        ecoCards.forEach(card => {
          const cats = (card.dataset.cats || '').split(/\s+/).filter(Boolean);
          const show = filter === 'all' || cats.includes(filter);
          card.classList.toggle('hidden', !show);
          if (show) totalVisible++;
        });
        ecoGroups.forEach(grp => {
          const vis = grp.querySelectorAll('.eco-card:not(.hidden)').length;
          grp.style.display = vis === 0 ? 'none' : '';
        });
        if (filterCount) {
          filterCount.textContent = `${prefix} ${totalVisible} / ${ecoCards.length} ${suffix}`;
        }
      });
    });
  }

  // ================= 8. Interactive Honor & Certificate Detail Modal =================
  const honorsData = CFG.credentials?.honors || [];
  const certModal = document.getElementById('certModal');
  if (certModal && honorsData.length) {
    const honorIndexMap = Object.fromEntries(honorsData.map((h, i) => [h.id, i]));
    const cmBadge = document.getElementById('cmBadge');
    const cmTitle = document.getElementById('cmTitle');
    const cmBody = document.getElementById('cmBody');
    const cmStage = document.getElementById('cmStage');
    const cmImg = document.getElementById('cmImg');
    const cmDesc = document.getElementById('cmDesc');
    const cmKv = document.getElementById('cmKv');
    const cmThumbsWrap = document.getElementById('cmThumbs');

    const certItems = honorsData.filter(h => h.certImg);
    if (certItems.length) {
      cmThumbsWrap.style.setProperty('--cert-cols', String(Math.min(certItems.length, 3)));
      cmThumbsWrap.innerHTML = certItems
        .map(
          c => `
          <button class="cm-thumb" type="button" data-cert-jump="${esc(c.id)}">
            <img src="${esc(c.certImg)}" alt="${esc(c.certThumbTitle || c.modalTitle)}" />
            <div>
              <b>${esc(c.certThumbTitle || c.listTitle)}</b>
              <span>${esc(c.certThumbSub || c.modalLevel || '')}</span>
            </div>
          </button>
        `
        )
        .join('');
    } else {
      cmThumbsWrap.classList.add('empty');
    }

    const cmThumbs = Array.from(cmThumbsWrap.querySelectorAll('.cm-thumb'));
    let curHonorIdx = 0;

    function openHonorModal(idOrIdx) {
      const idx =
        typeof idOrIdx === 'number'
          ? ((idOrIdx % honorsData.length) + honorsData.length) % honorsData.length
          : (honorIndexMap[idOrIdx] ?? 0);
      curHonorIdx = idx;
      const item = honorsData[idx];
      cmBadge.className = badgeClass(item.modalBadgeTone || item.listBadgeTone);
      cmBadge.textContent = item.modalLevel || item.listBadge || '';
      cmTitle.textContent = item.modalTitle || item.listTitle || '';
      cmDesc.textContent = item.desc || '';
      cmKv.innerHTML = (item.details || [])
        .map(([k, v]) => `<div class="cm-row"><span>${esc(k)}</span><span>${esc(v)}</span></div>`)
        .join('');
      if (item.certImg) {
        cmBody.classList.remove('no-img');
        cmStage.style.display = '';
        cmImg.src = item.certImg;
        cmImg.alt = item.modalTitle || '荣誉证书';
      } else {
        cmBody.classList.add('no-img');
        cmStage.style.display = 'none';
      }
      cmThumbs.forEach(t => t.classList.toggle('active', t.dataset.certJump === item.id));
      certModal.classList.add('open');
      certModal.setAttribute('aria-hidden', 'false');
    }

    function closeHonorModal() {
      certModal.classList.remove('open');
      certModal.setAttribute('aria-hidden', 'true');
    }

    document.querySelectorAll('#honorList .honor-btn').forEach(btn => {
      btn.addEventListener('click', () => openHonorModal(btn.dataset.honor));
    });
    const openCertGalleryBtn = document.getElementById('openCertGallery');
    if (openCertGalleryBtn && certItems.length) {
      openCertGalleryBtn.addEventListener('click', () => openHonorModal(certItems[0].id));
    }
    cmThumbs.forEach(t => t.addEventListener('click', () => openHonorModal(t.dataset.certJump)));
    document.getElementById('cmPrev').addEventListener('click', () => openHonorModal(curHonorIdx - 1));
    document.getElementById('cmNext').addEventListener('click', () => openHonorModal(curHonorIdx + 1));
    document.getElementById('cmClose').addEventListener('click', closeHonorModal);
    certModal.addEventListener('click', e => {
      if (e.target === certModal) closeHonorModal();
    });
    cmStage.addEventListener('click', () => {
      const item = honorsData[curHonorIdx];
      if (item && item.certImg) openLightbox(item.certImg, `${item.modalTitle} · ${item.modalLevel}`);
    });

    // Layered keyboard shortcuts: ESC closes Lightbox first, then CertModal
    window.addEventListener('keydown', e => {
      if (lb.classList.contains('open')) {
        if (e.key === 'Escape') closeLightbox();
        return;
      }
      if (!certModal.classList.contains('open')) return;
      if (e.key === 'Escape') closeHonorModal();
      else if (e.key === 'ArrowLeft') openHonorModal(curHonorIdx - 1);
      else if (e.key === 'ArrowRight') openHonorModal(curHonorIdx + 1);
    });
  } else {
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape' && lb.classList.contains('open')) closeLightbox();
    });
  }

  // ================= 9. One-Click Copy to Clipboard =================
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        showToast(btn.dataset.copyMsg || '已复制到剪贴板');
      } catch {
        showToast(btn.dataset.copy);
      }
    });
  });
})();
