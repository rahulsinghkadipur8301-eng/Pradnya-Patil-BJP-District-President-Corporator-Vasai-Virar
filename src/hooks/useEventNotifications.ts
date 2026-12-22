import {useCallback, useEffect, useState} from "react";

const ENABLED_KEY = "pp_event_alerts_enabled";
const IDS_KEY = "pp_event_alert_ids";

function readStoredIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(IDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function readStoredEnabled(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(ENABLED_KEY) === "1";
  } catch {
    return false;
  }
}

async function dispatchBrowserNotification(title: string, body: string, tag: string): Promise<boolean> {
  if (typeof window === "undefined" || !("Notification" in window)) return false;
  if (Notification.permission !== "granted") return false;

  const options: NotificationOptions = {
    body,
    icon: "/icons/icon-192.png",
    badge: "/icons/icon-96x96.png",
    tag,
    lang: document.documentElement.lang || "mr",
    data: {url: "/updates"},
  };

  try {
    if ("serviceWorker" in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg && typeof reg.showNotification === "function") {
        await reg.showNotification(title, options);
        return true;
      }
    }
    new Notification(title, options);
    return true;
  } catch {
    return false;
  }
}

export type AlertPermissionState = NotificationPermission | "unsupported";

export function useEventNotifications() {
  const isSupported =
    typeof window !== "undefined" && "Notification" in window;

  const [permission, setPermission] = useState<AlertPermissionState>(() =>
    isSupported ? Notification.permission : "unsupported"
  );
  const [enabled, setEnabled] = useState<boolean>(() =>
    isSupported && Notification.permission === "granted" && readStoredEnabled()
  );
  const [subscribedEventIds, setSubscribedEventIds] = useState<string[]>(() => readStoredIds());
  const [feedback, setFeedback] = useState<"idle" | "sent" | "blocked" | "unsupported" | "saved">("idle");

  useEffect(() => {
    if (!isSupported) return;
    setPermission(Notification.permission);
    if (Notification.permission !== "granted") {
      setEnabled(false);
    }
  }, [isSupported]);

  const persistIds = useCallback((ids: string[]) => {
    setSubscribedEventIds(ids);
    try {
      window.localStorage.setItem(IDS_KEY, JSON.stringify(ids));
    } catch {
      // ignore quota
    }
  }, []);

  const enableAlerts = useCallback(async (welcomeTitle?: string, welcomeBody?: string) => {
    if (!isSupported) {
      setFeedback("unsupported");
      return false;
    }

    let perm = Notification.permission;
    if (perm === "default") {
      try {
        perm = await Notification.requestPermission();
      } catch {
        setFeedback("blocked");
        return false;
      }
    }
    setPermission(perm);

    if (perm !== "granted") {
      setEnabled(false);
      try {
        window.localStorage.setItem(ENABLED_KEY, "0");
      } catch {
        // ignore
      }
      setFeedback("blocked");
      return false;
    }

    setEnabled(true);
    try {
      window.localStorage.setItem(ENABLED_KEY, "1");
    } catch {
      // ignore
    }
    setFeedback("saved");

    if (welcomeTitle && welcomeBody) {
      await dispatchBrowserNotification(welcomeTitle, welcomeBody, "pp-alerts-welcome");
    }
    return true;
  }, [isSupported]);

  const disableAlerts = useCallback(() => {
    setEnabled(false);
    setFeedback("idle");
    try {
      window.localStorage.setItem(ENABLED_KEY, "0");
    } catch {
      // ignore
    }
  }, []);

  const toggleEventAlert = useCallback(
    async (eventId: string, title: string, body: string) => {
      const exists = subscribedEventIds.includes(eventId);
      if (exists) {
        persistIds(subscribedEventIds.filter((id) => id !== eventId));
        return false;
      }

      if (isSupported && Notification.permission === "default") {
        await enableAlerts();
      }
      const next = [...subscribedEventIds, eventId];
      persistIds(next);

      if (isSupported && Notification.permission === "granted") {
        await dispatchBrowserNotification(title, body, `pp-event-${eventId}`);
        setFeedback("sent");
      } else {
        setFeedback(isSupported ? "saved" : "unsupported");
      }
      return true;
    },
    [enableAlerts, isSupported, persistIds, subscribedEventIds]
  );

  const sendTestNotification = useCallback(
    async (title: string, body: string) => {
      if (!isSupported) {
        setFeedback("unsupported");
        return false;
      }
      if (Notification.permission !== "granted") {
        const ok = await enableAlerts(title, body);
        if (ok) setFeedback("sent");
        return ok;
      }
      const sent = await dispatchBrowserNotification(title, body, `pp-test-${Date.now()}`);
      setFeedback(sent ? "sent" : "blocked");
      return sent;
    },
    [enableAlerts, isSupported]
  );

  return {
    isSupported,
    permission,
    enabled,
    subscribedEventIds,
    feedback,
    enableAlerts,
    disableAlerts,
    toggleEventAlert,
    sendTestNotification,
  };
}
