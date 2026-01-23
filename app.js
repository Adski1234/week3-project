console.log("Yo! Whasupp?")

let cookieCount = 0;
let cps = 100;
let cookiesPerClick =1;

const cookieButton = document.getElementById("cookieButton");
const cookieCountDisplay = document.getElementById("totalCookies");
const cpsDisplay = document.getElementById("cps");
const cookiesPerClickDisplay = document.getElementById("cookiesPerClick");

cookieButton.addEventListener("click", () => {
    cookieCount += cookiesPerClick;
    cookieCountDisplay.textContent = cookieCount;
});

setInterval(() => {
    cookieCount += cps;
    cookieCountDisplay.textContent = cookieCount;
}, 1000);

const upgradesContainer = document.getElementById("upgrades");

function updateDisplay() {
    cookieCountDisplay.textContent = cookieCount;
    cpsDisplay.textContent = cps;
    cookiesPerClickDisplay.textContent = cookiesPerClick
}

fetch("https://cookie-upgrade-api.vercel.app/api/upgrades")
    .then(res => res.json())
    .then(upgrades => {
        upgrades.forEach(upgrade => {
        const btn = document.createElement("button");
    
        btn.textContent = `${upgrade.name} (+${upgrade.increase} cps) - Cost: ${upgrade.cost}`;
    

    btn.addEventListener("click", () => {
        if (cookieCount >= upgrade.cost) {
            cookieCount -= upgrade.cost;
            cps += upgrade.increase;
            updateDisplay();
        }
    });

    upgradesContainer.appendChild(btn);
    });
})



    