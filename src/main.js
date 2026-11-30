(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const track = (path) => {
    try { window.goatcounter && window.goatcounter.count && window.goatcounter.count({ path, event: true }); } catch (e) {}
  };

  // Tema
  $('#theme-toggle')?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // Menu mobile
  const nav = $('#nav');
  const menuBtn = $('#menu-toggle');
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  };
  menuBtn?.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  $$('a', nav).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // Link ativo no menu
  if ('IntersectionObserver' in window) {
    const links = new Map($$('a', nav).map((a) => [a.getAttribute('href').slice(1), a]));
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((a) => a.classList.remove('active'));
          links.get(en.target.id)?.classList.add('active');
        }
      }),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    $$('main section[id]').forEach((s) => spy.observe(s));
  }

  // Galeria
  const lb = $('#lightbox');
  const data = JSON.parse($('#gallery-data')?.textContent || '{}');
  let current = { id: null, i: 0 };
  const show = () => {
    const list = data[current.id];
    if (!list) return;
    current.i = (current.i + list.length) % list.length;
    const item = list[current.i];
    const img = $('img', lb);
    img.src = item.src;
    img.alt = item.alt;
    $('figcaption', lb).textContent = `${item.alt} · ${current.i + 1}/${list.length}`;
  };
  $$('[data-gallery]').forEach((btn) =>
    btn.addEventListener('click', () => {
      current = { id: btn.dataset.gallery, i: Number(btn.dataset.index) };
      show();
      lb.showModal();
    })
  );
  lb?.addEventListener('click', (e) => {
    const action = e.target.closest('[data-lb]')?.dataset.lb;
    if (action === 'close' || e.target === lb) lb.close();
    if (action === 'prev') { current.i--; show(); }
    if (action === 'next') { current.i++; show(); }
  });
  lb?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { current.i--; show(); }
    if (e.key === 'ArrowRight') { current.i++; show(); }
  });

  // Eventos de analytics
  $$('[data-track]').forEach((el) => el.addEventListener('click', () => track(el.dataset.track)));

  // Formulário de contato
  const form = $('#contact-form');
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = $('.form-status', form);
    status.className = 'form-status';
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const fd = new FormData(form);
    if (fd.get('botcheck')) return;

    const endpoint = form.dataset.endpoint;
    if (!endpoint) {
      const body = `${fd.get('message')}\n\n— ${fd.get('name')} <${fd.get('email')}>`;
      location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(fd.get('subject'))}&body=${encodeURIComponent(body)}`;
      track('contact-mailto');
      return;
    }

    const btn = $('button[type=submit]', form);
    btn.disabled = true;
    status.textContent = form.dataset.sending;
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(fd)),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) throw new Error(json.message || res.status);
      status.textContent = form.dataset.ok;
      status.classList.add('ok');
      form.reset();
      track('contact-sent');
    } catch (err) {
      status.textContent = form.dataset.fail;
      status.classList.add('err');
    } finally {
      btn.disabled = false;
    }
  });
})();
