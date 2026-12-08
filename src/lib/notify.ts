const TELEGRAM_API_BASE = "https://api.telegram.org";

export function getString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function truncateMessage(message: string) {
  return message.length > 3900 ? `${message.slice(0, 3900)}...` : message;
}

/** True when at least one channel (Mattermost or Telegram) is configured. */
export function notifyConfigured() {
  return Boolean(
    process.env.MATTERMOST_WEBHOOK_URL?.trim() ||
      (process.env.TELEGRAM_BOT_TOKEN?.trim() && process.env.TELEGRAM_CHAT_ID?.trim()),
  );
}

// Mattermost (chat.kodrum.dev) first when MATTERMOST_WEBHOOK_URL is set; Telegram when it is not,
// or when the Mattermost post fails (Mattermost runs on one home server, so it can be down).
async function postToMattermost(text: string) {
  const hookUrl = process.env.MATTERMOST_WEBHOOK_URL?.trim();
  if (!hookUrl) return false;
  try {
    const response = await fetch(hookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", "User-Agent": "kodrum-mk-frontend" },
      body: JSON.stringify({ text }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

async function postToTelegram(text: string) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!botToken || !chatId) return false;
  const topicId = process.env.TELEGRAM_TOPIC_ID?.trim();
  const parsedTopicId = topicId ? Number(topicId) : null;
  try {
    const response = await fetch(`${TELEGRAM_API_BASE}/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        ...(parsedTopicId != null && !isNaN(parsedTopicId) ? { message_thread_id: parsedTopicId } : {}),
        text,
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

/** Sends a plain-text notification: Mattermost first, Telegram as the fallback. Returns whether it was delivered. */
export async function notify(text: string) {
  const message = truncateMessage(text);
  return (await postToMattermost(message)) || (await postToTelegram(message));
}
