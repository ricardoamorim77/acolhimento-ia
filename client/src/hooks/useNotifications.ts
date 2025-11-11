import { useEffect, useCallback } from "react";
import { useApp } from "@/contexts/AppContext";

export function useNotifications() {
  const { dailyVerse, notificationEnabled } = useApp();

  const requestNotificationPermission = useCallback(async () => {
    if (!("Notification" in window)) {
      console.log("Este navegador não suporta notificações");
      return false;
    }

    if (Notification.permission === "granted") {
      return true;
    }

    if (Notification.permission !== "denied") {
      const permission = await Notification.requestPermission();
      return permission === "granted";
    }

    return false;
  }, []);

  const sendDailyNotification = useCallback(async () => {
    if (!notificationEnabled || !dailyVerse) return;

    const hasShownToday = localStorage.getItem("acolhimento_notification_shown_today");
    const today = new Date().toDateString();

    if (hasShownToday === today) return;

    const hasPermission = await requestNotificationPermission();
    if (!hasPermission) return;

    try {
      new Notification("✨ Reflexão do Dia - Acolhimento", {
        body: `${dailyVerse.reference}\n\n"${dailyVerse.text.substring(0, 100)}..."`,
        icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='75' font-size='75'>💚</text></svg>",
        badge: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='45' fill='%2310b981'/></svg>",
        tag: "daily-verse",
        requireInteraction: true,
      });

      localStorage.setItem("acolhimento_notification_shown_today", today);
    } catch (error) {
      console.error("Erro ao enviar notificação:", error);
    }
  }, [notificationEnabled, dailyVerse, requestNotificationPermission]);

  const scheduleDailyNotification = useCallback(() => {
    // Enviar notificação imediatamente
    sendDailyNotification();

    // Agendar para 8:00 AM todos os dias
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(8, 0, 0, 0);

    const timeUntilTomorrow = tomorrow.getTime() - now.getTime();

    const interval = setInterval(() => {
      sendDailyNotification();
    }, 24 * 60 * 60 * 1000); // A cada 24 horas

    return () => clearInterval(interval);
  }, [sendDailyNotification]);

  useEffect(() => {
    if (notificationEnabled) {
      const cleanup = scheduleDailyNotification();
      return cleanup;
    }
  }, [notificationEnabled, scheduleDailyNotification]);

  return {
    requestNotificationPermission,
    sendDailyNotification,
    scheduleDailyNotification,
  };
}
