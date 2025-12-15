import discordConfig from "../config/discord.js"
import { startServer, getStatus } from "./aternosHelper.js"

const prefix = discordConfig.prefix;

export async function commandHandler(msg) {
  if (msg.author.bot) return
  if (!msg.content.startsWith(prefix)) return

  const command = msg.content.slice(prefix.length).trim()

  if (command === "start") {
    await msg.reply("⏳ Starting server...")
    const res = await startServer()
    msg.channel.send(res)
  }

  if (command === "status") {
    const res = await getStatus()
    msg.reply(res)
  }
}
