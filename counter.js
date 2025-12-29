let counter = 0
let lastState = false

function updateCounter(currentState) {
  if (currentState && !lastState) {
    counter++
  }
  lastState = currentState
  return counter
}

function getCounter() {
  return counter
}

function resetCounter() {
  counter = 0
}

module.exports = {
  updateCounter,
  getCounter,
  resetCounter
}
