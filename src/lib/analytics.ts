export type GaEventMap = {
  contact_click: {
    channel: "whatsapp" | "email" | "linkedin" | "github" | "medium" | "tableau";
    location: "contact_section" | "footer";
  };
  copy_email: {
    location: "contact_section" | "footer";
  };
  cta_click: {
    label:
      | "explore_work"
      | "lets_connect"
      | "nav_contact"
      | "mobile_nav_contact"
      | "nda_discuss_scope"
      | "case_study_start_conversation";
    destination: string;
  };
  nav_click: {
    item:
      | "home"
      | "expertise"
      | "work"
      | "experience"
      | "gallery"
      | "logo"
      | "back_to_top";
    location:
      | "navbar_desktop"
      | "navbar_mobile"
      | "footer"
      | "floating_button"
      | "case_study_page"
      | "not_found_page";
  };
  mobile_menu_toggle: {
    action: "open" | "close";
  };
  partner_tab_select: {
    tab: "top5" | "employers" | "training" | "industry";
  };
  project_filter: {
    filter_type: "category" | "access" | "reset";
    value: string;
  };
  project_select: {
    project_id: string;
    project_title: string;
    access: "public" | "nda";
    method: "shelf" | "prev" | "next";
  };
  project_open: {
    project_id: string;
    project_title: string;
    category: string;
    action: "case_study" | "live_url" | "github" | "nda_preview";
    source: "spotlight" | "case_study_page" | "next_case_study";
  };
  experience_console_click: {
    target: string;
  };
  experience_expand: {
    role_id: string;
    organization: string;
    action: "expand" | "collapse";
  };
  certificate_open: {
    cert_id: string;
    cert_title: string;
    issuer: string;
    source: "card_image" | "full_scan_button";
  };
  certificate_verify_click: {
    cert_id: string;
    cert_title: string;
    issuer: string;
    source: "card" | "modal";
  };
  certificate_navigate: {
    cert_id: string;
    direction: "prev" | "next";
  };
  gallery_filter: {
    group: string;
  };
  gallery_select: {
    item_id: string;
    organization: string;
    method: "thumbnail" | "prev" | "next";
  };
  gallery_lightbox_open: {
    item_id: string;
    organization: string;
    source: "stage" | "fullscreen_button" | "active_thumbnail";
  };
  gallery_lightbox_navigate: {
    item_id: string;
    direction: "prev" | "next";
  };
  gallery_strip_scroll: {
    direction: "left" | "right";
  };
};

export type GaEventName = keyof GaEventMap;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function enqueueGtag(..._args: unknown[]): void {
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

export function trackEvent<K extends GaEventName>(
  eventName: K,
  params: GaEventMap[K]
): void {
  if (typeof window === "undefined") return;

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
      return;
    }

    enqueueGtag("event", eventName, params);
  } catch {
    // Analytics must never interrupt user interactions.
  }
}

export function gaDataProps<K extends GaEventName>(
  eventName: K,
  params: GaEventMap[K]
): { "data-ga-event": K; "data-ga-params": string } {
  return {
    "data-ga-event": eventName,
    "data-ga-params": JSON.stringify(params),
  };
}
