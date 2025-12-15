import puppeteer from "puppeteer-core";
process.env.PUPPETEER_EXECUTABLE_PATH = "/usr/bin/google-chrome-stable";

import dotenv from "dotenv";
import { Client } from "discord.js";
import discordConfig from "./config/discord.js";
import { commandHandler } from "./helpers/commandHandler.js";
import { initAternos } from "./helpers/aternosHelper.js";
dotenv.config();

const { intents } = discordConfig;
const client = new Client({ intents });

client.once("clientReady", async () => {
  console.log(`🤖 Logged in as ${client.user.tag}`);
  await initAternos();
});

client.on("messageCreate", commandHandler);

client.login(process.env.DISCORD_TOKEN);