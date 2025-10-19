const TelegramBot = require("node-telegram-bot-api");
require("dotenv").config();
const token = process.env.TOKEN;
const bot = new TelegramBot(token, { polling: true });
const fs = require("node:fs");
const path = require("node:path");
const { json } = require("node:stream/consumers");
const dataFile = path.join(__dirname, "data.json");
bot.onText(/\/start/, (msg) => {
  const userId = msg.chat.id;
  const name = msg.chat.first_name;
  const addTime = new Date().toLocaleString();

  const user = {
    id: userId,
    name: name,
    time: addTime,
  };
  let data = [];
  if (fs.existsSync(dataFile)) {
    const file = fs.readFileSync(dataFile);
    data = JSON.parse(file);
  }
  data.push(user);
  fs.writeFileSync(dataFile, JSON.stringify(data));
  bot.sendMessage(userId, `سلام ${name} ثبت شد`);
});
bot.onText(/\/users/, (msg) => {
  const data = fs.readFileSync(dataFile, "utf8");
  bot.sendMessage(msg.chat.id, data);
});
