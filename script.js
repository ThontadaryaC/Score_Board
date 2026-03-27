let homeScoreEl = document.getElementById("sc1-el")
let guestScoreEl = document.getElementById("sc2-el")

let homeScore = 0
let guestScore = 0

// A generic function to handle all scoring
function addScore(team, points) {
    if (team === 'home') {
        homeScore += points
        homeScoreEl.textContent = homeScore
    } else {
        guestScore += points
        guestScoreEl.textContent = guestScore
    }
}

// Map your HTML calls to the new function
function add1Home() { addScore('home', 1) }
function add2Home() { addScore('home', 2) }
function add3Home() { addScore('home', 3) }

function add1Guest() { addScore('guest', 1) }
function add2Guest() { addScore('guest', 2) }
function add3Guest() { addScore('guest', 3) }

function resetScore() {
    if (confirm("Reset scores?")) {
        homeScore = 0
        guestScore = 0
        homeScoreEl.textContent = 0
        guestScoreEl.textContent = 0
    }
}