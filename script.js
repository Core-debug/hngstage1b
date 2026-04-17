'use strict'

function time() {
    const epoche = document.querySelector('[data-testid="test-user-time"]')
    if (!epoche) return
    const date = Date.now()
    epoche.textContent = date.toString()
}

setInterval(() => {
    time()

}, 100);