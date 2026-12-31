const measurementId = 'G-VTL9VHWENY';
const preferenceKey = 'ats.analytics.v1';
type Choice = 'allow' | 'decline';
let enabled = false;
let initialized = false;

export function analyticsChoice(): Choice | null {
  try {
    const saved = localStorage.getItem(preferenceKey);
    return saved === 'allow' || saved === 'decline' ? saved : null;
  } catch {
    return null;
  }
}

function tag(..._args: unknown[]) {
  // gtag.js consumes an Arguments object per command.
  const host = window as Window & { dataLayer?: IArguments[] };
  (host.dataLayer ??= []).push(arguments);
}

// Only count the handoff. Delivery happens outside this site.
export function trackDraft(channel: 'email' | 'whatsapp') {
  if (enabled) tag('event', 'enquiry_draft', { channel });
}

function trackAction(event: MouseEvent) {
  if (!enabled || !(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>('a[href]');
  if (!link) return;
  let action: string | undefined;
  if (link.protocol === 'tel:') action = 'phone_click';
  else if (link.protocol === 'mailto:') action = 'email_click';
  else if (link.hostname === 'wa.me') action = 'whatsapp_click';
  else if (link.hostname === 'clinic-records.anythingssolution.com') {
    if (link.pathname === '/demo') action = 'clinic_demo_click';
    if (link.pathname === '/clinic-signup') action = 'clinic_signup_click';
  } else if (link.hostname === 'krishiudhar.com') {
    if (link.hash === '#register') action = 'shop_signup_click';
    if (new URL(link.href).searchParams.get('demo') === '1') action = 'shop_demo_click';
  }
  if (action) {
    const placement = link.dataset?.placement;
    if (placement === 'service' || placement === 'project' || placement === 'home' || placement === 'product') {
      tag('event', action, { placement });
    } else tag('event', action);
  }
}

function enableAnalytics() {
  if (enabled || !['anythingssolution.com', 'www.anythingssolution.com'].includes(location.hostname)) return;
  enabled = true;
  Reflect.set(window, 'ga-disable-' + measurementId, false);
  if (!initialized) {
    initialized = true;
    tag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied',
    });
    tag('js', new Date());
    tag('config', measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: location.origin + location.pathname,
      page_referrer: document.referrer ? new URL(document.referrer).origin : '',
    });
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'origin';
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.appendChild(script);
    document.addEventListener('click', trackAction, true);
  }
}

function disableAnalytics() {
  enabled = false;
  Reflect.set(window, 'ga-disable-' + measurementId, true);
  for (const name of ['_ga', '_ga_' + measurementId.slice(2)]) {
    for (const suffix of ['', '; Domain=anythingssolution.com']) {
      document.cookie = name + '=; Max-Age=0; Path=/' + suffix;
    }
  }
}

export function saveAnalyticsChoice(value: Choice) {
  try { localStorage.setItem(preferenceKey, value); } catch { /* Current page only. */ }
  if (value === 'allow') enableAnalytics();
  else disableAnalytics();
}

export function initAnalytics() {
  if (analyticsChoice() === 'allow') enableAnalytics();
  window.addEventListener('storage', e => {
    if (e.key !== preferenceKey && e.key !== null) return;
    if (analyticsChoice() === 'allow') enableAnalytics();
    else disableAnalytics();
  });
}
