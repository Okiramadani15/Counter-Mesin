const express = require("express")
const WebSocket = require("ws")
const config = require("./config.json")
const { connectModbus, readInput } = require("./modbus")
const { updateCounter, getCounter } = require("./counter")

const app = express()

// Serve frontend kiosk
app.use(express.static("public"))

const server = app.listen(3000, () => {
  console.log("🚀 Server running on port 3000")
})

const wss = new WebSocket.Server({ server })

let machineStatus = "STOPPED"

wss.on("connection", ws => {
  ws.send(
    JSON.stringify({
      counter: getCounter(),
      status: machineStatus,
      timestamp: new Date().toISOString()
    })
  )
})

async function start() {
  if (!config.devMode) {
    await connectModbus()
    console.log("🔌 RS485 connected (PRODUCTION MODE)")
  } else {
    console.log("🧪 DEV MODE: RS485 simulated")
  }

  setInterval(async () => {
    try {
      const input = config.devMode
        ? Math.random() > 0.95   // simulasi sensor
        : await readInput()

      const count = updateCounter(input)
      machineStatus = input ? "RUNNING" : "IDLE"

      const payload = JSON.stringify({
        counter: count,
        status: machineStatus,
        timestamp: new Date().toISOString()
      })

      wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(payload)
        }
      })
    } catch (err) {
      console.error("❌ Read error:", err.message)
    }
  }, config.modbus.pollIntervalMs)
}

start()
