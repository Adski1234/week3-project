console.log("Yo! Whasupp?")

let cookieCount = 0;
let cps = 0;
let cookiesPerClick =1;

const cookieButton = document.getElementById("cookieButton");
const cookieCountDisplay = document.getElementById("totalCookies");
const cpsDisplay = document.getElementById("cps");
const cookiesPerClickDisplay = document.getElementById("cookiesPerClick");

cookieButton.addEventListener("click", () => {
    cookieCount += cookiesPerClick;
    cookieCountDisplay.textContent = cookieCount;
});
