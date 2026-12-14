/**
 * Comportamiento del sitio. Sin dependencias.
 * Todo lo que se mide se envia al dataLayer; si GTM no esta configurado,
 * los eventos simplemente se acumulan en el array y no se pierde nada.
 */

type DataLayerEvent = Record<string, unknown>;

declare global {
  interface Window {
    dataLayer: DataLayerEvent[];
  }
}

const push = (event: string, payload: DataLayerEvent = {}): void => {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...payload });
};

/* ---------------------------------------------------------------- header */
const header = document.getElementById('site-header');
if (header) {
  const onScroll = (): void => {
    header.dataset.scrolled = window.scrollY > 12 ? 'true' : 'false';
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ----------------------------------------------------------- menu movil */
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

if (menuToggle && mobileMenu) {
  const setMenu = (open: boolean): void => {
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute(
      'aria-label',
      (open ? menuToggle.dataset.labelClose : menuToggle.dataset.labelOpen) ?? ''
    );
    document.body.dataset.menuOpen = String(open);

    if (open) {
      mobileMenu.hidden = false;
      requestAnimationFrame(() => {
        mobileMenu.dataset.open = 'true';
      });
    } else {
      mobileMenu.dataset.open = 'false';
      window.setTimeout(() => {
        if (mobileMenu.dataset.open === 'false') mobileMenu.hidden = true;
      }, 240);
    }
  };

  menuToggle.addEventListener('click', () => {
    setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
  });

  mobileMenu.querySelectorAll<HTMLAnchorElement>('[data-menu-link]').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuToggle.focus();
    }
  });

  const mq = window.matchMedia('(min-width: 1024px)');
  mq.addEventListener('change', (e) => {
    if (e.matches) setMenu(false);
  });
}

/* --------------------------------------------- selector de idioma: ancla */
const syncLangLinks = (): void => {
  const { hash, search } = window.location;
  document.querySelectorAll<HTMLAnchorElement>('[data-lang-switch]').forEach((link) => {
    const base = link.getAttribute('href')?.split('#')[0].split('?')[0] ?? '/';
    link.href = `${base}${search}${hash}`;
  });
};
syncLangLinks();
window.addEventListener('hashchange', syncLangLinks);

document.querySelectorAll<HTMLAnchorElement>('[data-lang-switch]').forEach((link) => {
  link.addEventListener('click', () => {
    push('language_switch', { language: link.dataset.langSwitch });
  });
});

/* ------------------------------------------------------- apariciones */
const revealables = document.querySelectorAll<HTMLElement>('[data-reveal]');
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReduced || !('IntersectionObserver' in window)) {
  revealables.forEach((el) => (el.dataset.revealed = 'true'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        (entry.target as HTMLElement).dataset.revealed = 'true';
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );
  revealables.forEach((el) => {
    // Si la pagina abre en un ancla, lo que quedo por encima del viewport
    // nunca llegaria a intersecar: se muestra de inmediato, sin animacion.
    if (el.getBoundingClientRect().bottom < 0) {
      el.dataset.revealed = 'true';
      return;
    }
    observer.observe(el);
  });
}

/* ------------------------------------------- WhatsApp flotante: no tapar */
const waFloat = document.getElementById('wa-float');
const submitBtn = document.getElementById('lead-submit');

if (waFloat && submitBtn && 'IntersectionObserver' in window) {
  const shiftObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        waFloat.dataset.shift = entry.isIntersecting ? 'true' : 'false';
      });
    },
    { threshold: 0.2 }
  );
  shiftObserver.observe(submitBtn);
}

/* ------------------------------------------------------------ medicion */
document.addEventListener('click', (e) => {
  const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cta]');
  if (target) {
    push('cta_click', {
      cta_location: target.dataset.cta,
      cta_text: target.textContent?.trim().slice(0, 80),
    });
  }

  const wa = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-whatsapp]');
  if (wa) {
    push('whatsapp_click', { cta_location: wa.dataset.cta ?? 'inline' });
  }
});

/* ------------------------------------------------------------ formulario */
const form = document.getElementById('lead-form') as HTMLFormElement | null;
const status = document.getElementById('lead-status');

const ICONS: Record<string, string> = {
  success:
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.8 2.8L16 9.6"/></svg>',
  error:
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5"/><path d="M12 16.5h.01"/></svg>',
  unconfigured:
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5"/><path d="M12 16.5h.01"/></svg>',
};

if (form && status) {
  const endpoint = (form.dataset.endpoint ?? '').trim();
  const submit = document.getElementById('lead-submit') as HTMLButtonElement | null;

  const setStatus = (state: 'idle' | 'success' | 'error' | 'unconfigured'): void => {
    status.dataset.state = state;
    const icon = status.querySelector('.form__status-icon');
    const text = status.querySelector('.form__status-text');
    if (state === 'idle') {
      if (icon) icon.innerHTML = '';
      if (text) text.textContent = '';
      return;
    }
    if (icon) icon.innerHTML = ICONS[state] ?? '';
    if (text) text.textContent = status.dataset[`msg${state[0].toUpperCase()}${state.slice(1)}`] ?? '';
  };

  const fieldWrap = (control: HTMLElement): HTMLElement | null =>
    control.closest<HTMLElement>('[data-field]');

  const isValid = (control: HTMLInputElement | HTMLSelectElement): boolean => {
    const value = control.value.trim();
    if (!value) return false;
    if (control.type === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    if (control.type === 'tel') return value.replace(/[^\d]/g, '').length >= 7;
    return true;
  };

  const controls = Array.from(
    form.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[required]')
  );

  const validate = (control: HTMLInputElement | HTMLSelectElement): boolean => {
    const ok = isValid(control);
    const wrap = fieldWrap(control);
    if (wrap) wrap.dataset.invalid = ok ? 'false' : 'true';
    control.setAttribute('aria-invalid', ok ? 'false' : 'true');
    return ok;
  };

  controls.forEach((control) => {
    control.addEventListener('blur', () => validate(control));
    control.addEventListener('input', () => {
      const wrap = fieldWrap(control);
      if (wrap?.dataset.invalid === 'true') validate(control);
    });
    control.addEventListener('change', () => {
      const wrap = fieldWrap(control);
      if (wrap?.dataset.invalid === 'true') validate(control);
    });
  });

  let started = false;
  form.addEventListener('focusin', () => {
    if (started) return;
    started = true;
    push('form_start', { form_id: 'lead-form' });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    setStatus('idle');

    const results = controls.map((control) => validate(control));
    if (results.includes(false)) {
      const firstInvalid = controls[results.indexOf(false)];
      firstInvalid.focus();
      return;
    }

    const data = new FormData(form);

    // Trampa anti-spam: si viene llena, no se envia nada y no se finge exito.
    if (String(data.get('website') ?? '').trim() !== '') return;

    if (!endpoint) {
      setStatus('unconfigured');
      status.scrollIntoView({ block: 'nearest' });
      return;
    }

    if (submit) {
      submit.dataset.busy = 'true';
      submit.textContent = submit.dataset.labelBusy ?? '';
    }

    /* Si el envio termina en la pagina de gracias no se restaura el boton:
       la navegacion ya esta en marcha y el formulario desaparece. */
    let leaving = false;

    try {
      const payload = Object.fromEntries(data.entries());
      delete (payload as Record<string, unknown>).website;

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...payload, pageUrl: window.location.href }),
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      setStatus('success');
      push('generate_lead', {
        form_id: 'lead-form',
        ftd_goal: String(data.get('ftdGoal') ?? ''),
        language: form.dataset.locale,
      });
      form.reset();
      controls.forEach((control) => {
        const wrap = fieldWrap(control);
        if (wrap) wrap.dataset.invalid = 'false';
        control.setAttribute('aria-invalid', 'false');
      });

      /* Pagina de gracias. Se espera un instante para que la medicion
         alcance a salir antes de abandonar la pagina. Sin URL definida,
         el formulario se queda con el mensaje de exito en linea. */
      const successUrl = (form.dataset.successUrl ?? '').trim();
      if (successUrl) {
        leaving = true;
        window.setTimeout(() => window.location.assign(successUrl), 250);
      }
    } catch {
      setStatus('error');
    } finally {
      if (!leaving) {
        if (submit) {
          submit.dataset.busy = 'false';
          submit.textContent = submit.dataset.label ?? '';
        }
        status.scrollIntoView({ block: 'nearest' });
      }
    }
  });
}

export {};
