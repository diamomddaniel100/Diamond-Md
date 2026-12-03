const TelegramBot = require('node-telegram-bot-api');
const token = process.env.BOT_TOKEN;
const bot = new TelegramBot(token, {polling: true});

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, `❄️🌹 ꧁💎 𝔻𝕀𝔸𝕄𝕆ℕ𝔻 𝕄𝔻 💎꧂\n\n👑 Owner: *꧁💎 𝕯𝖎𝖆𝖒𝖔𝖓𝖉 𝕯𝖆𝖓𝖎𝖊𝖑 😎💎꧂*\n🔖 Version: v20.0.0\n📚 Commands: 441\n\nType /menu to see menu\nType /link to get FREE WhatsApp pairing`);
});

bot.onText(/\/menu/, (msg) => {
  bot.sendMessage(msg.chat.id, `╔════════◇◆◇═══════╗\n*❄️🌹 DIAMOND MD MENU*\n╚════════◇◆◇═══════╝\n\n1. /link - Get FREE Pairing\n2. /menu - Show Menu\n3. /ping - Check Bot Speed\n\nFull 441 Commands coming soon...`);
});

bot.onText(/\/link/, (msg) => {
  bot.sendMessage(msg.chat.id, `💎 DIAMOND MD FREE PAIRING\n\nWhatsApp Pairing will be here soon.\nYour bot is ONLINE 24/7 ✅`);
});

bot.onText(/\/ping/, (msg) => {
  bot.sendMessage(msg.chat.id, `Pong! 💎 DIAMOND MD is fast!`);
});

console.log('DIAMOND MD ONLINE 💎');
