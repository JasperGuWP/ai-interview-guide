const { chromium } = require("playwright");
module.exports = () =>
  chromium.launch({
    channel: process.env.CHROME_CHANNEL || undefined,
    headless: true,
  });
