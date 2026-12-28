/** Cloudflare Worker for visitor analytics and story submissions. */

interface Env {
  TELEGRAM_TOKEN: string;
  CHAT_ID: string;
  ALLOWED_ORIGIN?: string;
}

interface VisitorData {
  type?: string;
  deviceType?: string;
  webglRenderer?: string;
  [key: string]: unknown;
}

function corsHeaders(env: Env): Record<string, string> {
  const allowedOrigin = env.ALLOWED_ORIGIN || "*";
  return {
    "Access-Control-Allow-Origin": allowedOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

// ── Analytics: Telegram formatters ──

function formatTelegramMessage(data: VisitorData): string {
  const deviceEmoji: Record<string, string> = {
    mobile: "📱",
    tablet: "📱",
    desktop: "💻",
  };

  const lines = [
    `🔔 <b>Новый посетитель!</b>`,
    ``,
    `<b>━━━ 🌍 Геолокация ━━━</b>`,
    `📍 IP: <code>${data.ip || "N/A"}</code>`,
    `🏳️ Страна: ${data.country || "N/A"} ${data.countryCode ? `(${data.countryCode})` : ""}`,
    `🏙️ Город: ${data.city || "N/A"}${data.region ? `, ${data.region}` : ""}`,
    `🌐 Провайдер: ${data.isp || "N/A"}`,
    ``,
    `<b>━━━ ${deviceEmoji[data.deviceType || ""] || "💻"} Устройство ━━━</b>`,
    `📟 Тип: ${data.deviceType}`,
    `🖥️ Платформа: ${data.platform}`,
    `📐 Экран: ${data.screenWidth}x${data.screenHeight}`,
    `📏 Viewport: ${data.viewportWidth}x${data.viewportHeight}`,
    `🔋 Батарея: ${data.batteryLevel !== undefined ? `${data.batteryLevel}%${data.batteryCharging ? " ⚡" : ""}` : "N/A"}`,
    ``,
    `<b>━━━ 🌐 Браузер ━━━</b>`,
    `🔍 Браузер: ${data.browserName} ${data.browserVersion}`,
    `🗣️ Язык: ${data.language}`,
    `🍪 Cookies: ${data.cookiesEnabled ? "✅" : "❌"}`,
    `🔒 DNT: ${data.doNotTrack || "N/A"}`,
    ``,
    `<b>━━━ 📶 Сеть ━━━</b>`,
    `📡 Тип: ${data.connectionType || "N/A"}`,
    `⚡ Скорость: ${data.connectionSpeed ? `${data.connectionSpeed} Mbps` : "N/A"}`,
    `📊 RTT: ${data.connectionRtt ? `${data.connectionRtt}ms` : "N/A"}`,
    `🌐 Онлайн: ${data.online ? "✅" : "❌"}`,
    ``,
    `<b>━━━ 🔗 Сессия ━━━</b>`,
    `📄 Страница: ${data.pathname}`,
    `🔙 Откуда: ${data.referrer || "Прямой заход"}`,
    `⏰ Время: ${data.localTime}`,
    `🌍 Таймзона: ${data.timezone}`,
  ];

  // UTM
  if (data.utmSource || data.utmMedium || data.utmCampaign) {
    lines.push(``);
    lines.push(`<b>━━━ 📊 UTM ━━━</b>`);
    if (data.utmSource) lines.push(`📌 Source: ${data.utmSource}`);
    if (data.utmMedium) lines.push(`📌 Medium: ${data.utmMedium}`);
    if (data.utmCampaign) lines.push(`📌 Campaign: ${data.utmCampaign}`);
  }

  // Fingerprints
  lines.push(``);
  lines.push(`<b>━━━ 🔐 Fingerprints ━━━</b>`);
  lines.push(`🎨 Canvas: <code>${data.canvasFingerprint}</code>`);
  lines.push(`🎵 Audio: <code>${data.audioFingerprint}</code>`);
  lines.push(`🎮 WebGL: ${data.webglRenderer?.substring(0, 50) || "N/A"}`);

  // Hardware
  lines.push(``);
  lines.push(`<b>━━━ ⚙️ Hardware ━━━</b>`);
  lines.push(`🧠 CPU cores: ${data.cpuCores}`);
  lines.push(`💾 RAM: ${data.deviceMemory ? `~${data.deviceMemory}GB` : "N/A"}`);
  lines.push(`👆 Touch: ${data.touchSupport ? `✅ (${data.maxTouchPoints} points)` : "❌"}`);

  // Flags
  lines.push(``);
  lines.push(`<b>━━━ 🚩 Флаги ━━━</b>`);
  lines.push(`🛡️ AdBlock: ${data.adBlockDetected ? "✅ Detected" : "❌ No"}`);
  lines.push(`👤 Incognito: ${data.incognitoLikely ? "⚠️ Likely" : "❌ No"}`);
  lines.push(`📜 History: ${data.historyLength} entries`);

  return lines.join("\n");
}

function formatStoryMessage(data: VisitorData): string {
  const lines = [
    `📖 <b>Новая глава истории!</b>`,
    ``,
    `<b>━━━ ✍️ Камила написала ━━━</b>`,
    ``,
    `<i>${data.text}</i>`,
    ``,
    `<b>━━━ 📝 Метаданные ━━━</b>`,
    `🔢 Глава: ${data.chapterId || "N/A"}`,
    `⏰ Время: ${data.timestamp || new Date().toISOString()}`,
  ];
  return lines.join("\n");
}

async function sendToTelegram(token: string, chatId: string, message: string): Promise<unknown> {
  const url = `https://api.telegram.org/bot${token}/sendMessage`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: message,
      parse_mode: "HTML",
      disable_web_page_preview: true,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Telegram API error: ${error}`);
  }

  return response.json();
}

// ── Analytics handler ──

async function handleAnalytics(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  try {
    const data = (await request.json()) as VisitorData;

    const message =
      data.type === "story_submission"
        ? formatStoryMessage(data)
        : formatTelegramMessage(data);

    await sendToTelegram(env.TELEGRAM_TOKEN, env.CHAT_ID, message);

    return new Response("OK", { headers: corsHeaders(env) });
  } catch (error) {
    console.error("Error:", error);
    return new Response("Internal error", {
      status: 500,
      headers: corsHeaders(env),
    });
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (new URL(request.url).pathname !== '/') {
      return new Response('Not found', { status: 404, headers: corsHeaders(env) });
    }
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(env) });
    }
    return handleAnalytics(request, env);
  },
};
