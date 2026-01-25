console.log("Yo! Whasupp?")

let cookieCount = 0;
let cps = 0;
let cookiesPerClick =1;

const cookieButton = document.getElementById("cookieButton");
const cookieCountDisplay = document.getElementById("totalCookies");
const cpsDisplay = document.getElementById("cps");
const cookiesPerClickDisplay = document.getElementById("cookiesPerClick");
const upgradesContainer = document.getElementById("upgrades");

cookieButton.addEventListener("click", () => {
    cookieCount += cookiesPerClick;
    updateDisplay();
    saveGame();
});

setInterval(() => {
    cookieCount += cps;
    updateDisplay();
    saveGame();
}, 1000);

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
            saveGame();
        }
    });

    upgradesContainer.appendChild(btn);
    });
})

function saveGame() {
    const saveData = {
        cookieCount,
        cps,
        cookiesPerClick
    };
    localStorage.setItem("cookieClickerSave", JSON.stringify(saveData));
}

function  loadGame() {
    const saved = localStorage.getItem("cookieClickerSave");
    if (saved) {
        const data = JSON.parse(saved);
         cookieCount = data.cookieCount || 0;
         cps = data.cps || 0;
         cookiesPerClick = data.cookiesPerClick || 1;




    }
}

loadGame();
updateDisplay();

    