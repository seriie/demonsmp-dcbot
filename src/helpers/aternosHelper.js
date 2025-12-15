import * as Aternos from "@rifaichump/aternos"
import aternosConfig from "../config/aternos.js"
import puppeteer from "puppeteer";

console.log("Chromium path:", puppeteer.executablePath());
console.log(Aternos)

let cookies = null
let serverId = null

export async function initAternos() {
  cookies = await Aternos.loginToAternos(
    aternosConfig.email,
    aternosConfig.password
  )
  const data = await Aternos.getServerList(cookies)
  serverId = data.servers[0].id
  console.log("✅ Aternos initialized")
}

export async function startServer() {
  await Aternos.manageServer(cookies, serverId, "start")
  return "🔥 Server is starting"
}

export async function getStatus() {
  const status = await Aternos.getServerStatus(cookies, serverId)
  return `📡 Status server: **${status.status}**`
}