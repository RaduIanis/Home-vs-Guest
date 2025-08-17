let homeScore = 0
let guestScore = 0
let home = document.getElementById("home-score")
let guest = document.getElementById("guest-score")

function home1() {
    homeScore += 1
    home.innerHTML = homeScore
}

function home2() {
    homeScore += 2
    home.innerHTML = homeScore
}

function home3() {
    homeScore += 3
    home.innerHTML = homeScore
}



function guest1() {
    guestScore += 1
    guest.innerHTML = guestScore
}

function guest2() {
    guestScore += 2
    guest.innerHTML = guestScore
}

function guest3() {
    guestScore += 3
    guest.innerHTML = guestScore
}

function reset() {
    home.innerHTML = 0
    guest.innerHTML = 0
}