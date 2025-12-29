const ModbusRTU = require("modbus-serial")
const config = require("./config.json")

const client = new ModbusRTU()

async function connectModbus() {
  await client.connectRTUBuffered(config.modbus.port, {
    baudRate: config.modbus.baudRate
  })
  client.setID(config.modbus.slaveId)
  console.log("✅ RS485 connected")
}

async function readInput() {
  // Read Discrete Inputs (Function Code 02)
  const res = await client.readDiscreteInputs(0, 8)
  return res.data[config.inputChannel]
}

module.exports = {
  connectModbus,
  readInput
}
