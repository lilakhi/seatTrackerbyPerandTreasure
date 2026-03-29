let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let count = 600

function decrement() {
    count -= 1
    countEl.textContent = count
}

function save() {
    let countStr = count + " - "
    saveEl.textContent += countStr
    countEl.textContent = 600
    count = 600
}
