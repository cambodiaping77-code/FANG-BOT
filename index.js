
const TelegramBot = require("node-telegram-bot-api");

const TOKEN = process.env.BOT_TOKEN;

if (!TOKEN) {
  console.error("ERROR: BOT_TOKEN is missing!");
  process.exit(1);
}

const bot = new TelegramBot(TOKEN, {
  polling: true
});

console.log("================================");
console.log("       FANG BOT STARTING");
console.log("================================");

// Bot information
const BOT_NAME = "FANG BOT";

// Auto reply keywords
const replies = [
  {
    keywords: ["hello", "hi", "hey", "សួស្តី"],
    answer: "👋 សួស្តី! ស្វាគមន៍មកកាន់ FANG BOT ❤️"
  },
  {
    keywords: ["name", "ឈ្មោះ"],
    answer: "🤖 ខ្ញុំឈ្មោះ FANG BOT!"
  },
  {
    keywords: ["owner", "admin", "ម្ចាស់"],
    answer: "👑 ខ្ញុំជា FANG BOT។ សូមទាក់ទងម្ចាស់ Bot សម្រាប់ជំនួយ។"
  },
  {
    keywords: ["help", "ជំនួយ"],
    answer: "🛠️ សូមប្រើ /help ដើម្បីមើលមុខងាររបស់ខ្ញុំ។"
  },
  {
    keywords: ["thank", "thanks", "អរគុណ"],
    answer: "❤️ មិនអីទេ! អរគុណដែលប្រើប្រាស់ FANG BOT។"
  },
  {
    keywords: ["bye", "goodbye", "លា"],
    answer: "👋 ជួបគ្នាម្ដងទៀត!"
  },
  {
    keywords: ["bot", "fang"],
    answer: "🔥 FANG BOT កំពុងដំណើរការ!"
  }
];

// Start command
bot.onText(/^\/start(?:@\w+)?(?:\s|$)/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    `👋 សួស្តី ${msg.from.first_name}!\n\n` +
    `🤖 សូមស្វាគមន៍មកកាន់ ${BOT_NAME}!\n\n` +
    `ខ្ញុំអាចឆ្លើយតបសារដោយស្វ័យប្រវត្តិ។\n\n` +
    `សូមវាយ /help ដើម្បីមើល Commands។`
  );
});

// Help command
bot.onText(/^\/help(?:@\w+)?(?:\s|$)/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    `🤖 ${BOT_NAME} - HELP MENU\n\n` +
    `/start - ចាប់ផ្ដើម Bot\n` +
    `/help - មើលជំនួយ\n` +
    `/about - ព័ត៌មាន Bot\n` +
    `/ping - ពិនិត្យស្ថានភាព\n\n` +
    `💬 អ្នកអាចផ្ញើសារមកខ្ញុំ ដើម្បីទទួល Auto Reply។`
  );
});

// About command
bot.onText(/^\/about(?:@\w+)?(?:\s|$)/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    `🤖 BOT NAME: ${BOT_NAME}\n` +
    `⚙️ SYSTEM: Node.js\n` +
    `💬 TYPE: Auto Reply Bot\n` +
    `🚀 HOST: Wispbyte\n` +
    `❤️ STATUS: Running`
  );
});

// Ping command
bot.onText(/^\/ping(?:@\w+)?(?:\s|$)/, (msg) => {
  bot.sendMessage(msg.chat.id, "🏓 FANG BOT is Online!");
});

// Automatic reply
bot.on("message", async (msg) => {
  if (!msg.text) return;

  // Ignore commands
  if (msg.text.startsWith("/")) return;

  // Ignore other bots
  if (msg.from?.is_bot) return;

  const message = msg.text.toLowerCase().trim();

  // Find matching keyword
  const match = replies.find(item =>
    item.keywords.some(keyword =>
      message.includes(keyword.toLowerCase())
    )
  );

  if (match) {
    await bot.sendMessage(msg.chat.id, match.answer, {
      reply_to_message_id: msg.message_id
    });
  } else {
    await bot.sendMessage(
      msg.chat.id,
      "💬 សូមអរគុណដែលបានផ្ញើសារមក FANG BOT!\n" +
      "ខ្ញុំមិនទាន់ស្គាល់សារនេះទេ។ សូមវាយ /help។",
      {
        reply_to_message_id: msg.message_id
      }
    );
  }
});

// Error handling
bot.on("polling_error", (error) => {
  console.error("Polling Error:", error.message);
});

bot.on("webhook_error", (error) => {
  console.error("Webhook Error:", error.message);
});

// Shutdown
process.on("SIGTERM", () => {
  console.log("FANG BOT shutting down...");
  bot.stopPolling();
});

process.on("SIGINT", () => {
  console.log("FANG BOT stopped.");
  bot.stopPolling();
});
