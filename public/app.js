const counterEl = document.getElementById("counter")
const statusEl = document.getElementById("status")

const ws = new WebSocket(`ws://${location.host}`)

ws.onopen = () => {
  console.log("🟢 Connected to Furnimate server")
}

ws.onmessage = event => {
  const data = JSON.parse(event.data)

  counterEl.textContent = data.counter
  statusEl.textContent = data.status
  statusEl.className = "status " + data.status
}

ws.onclose = () => {
  statusEl.textContent = "DISCONNECTED"
  statusEl.className = "status STOPPED"
}
