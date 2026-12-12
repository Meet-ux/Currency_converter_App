// Address of the free currency API (no API key needed)
const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

// 1. Select the HTML elements we need
const form = document.querySelector("form");
const amountInput = document.querySelector("#amount");
const fromCurr = document.querySelector("#from");
const toCurr = document.querySelector("#to");
const swapBtn = document.querySelector(".swap");
const convertBtn = document.querySelector(".convert");
const quickBtns = document.querySelectorAll(".quick button");
const result = document.querySelector(".result");
const msg = document.querySelector(".msg");
const rateText = document.querySelector(".rate");
const dateText = document.querySelector(".date");

// 2. Fill both dropdowns with currency codes
for (let select of [fromCurr, toCurr]) {
    for (let currCode in countryList) {
        let option = document.createElement("option");
        option.innerText = currCode;
        option.value = currCode;
        select.append(option);
    }
}

// Default selection
fromCurr.value = "USD";
toCurr.value = "INR";

// 3. Show the flag of the selected currency
function updateFlag(select) {
    let countryCode = countryList[select.value];
    let img = select.parentElement.querySelector("img");
    img.style.visibility = "visible";
    img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

// 4. Format a number so that it is easy to read
function formatNumber(number) {
    // Very small numbers need more digits, otherwise they show as 0
    if (number < 1) {
        return number.toLocaleString("en-IN", { maximumSignificantDigits: 4 });
    }
    return number.toLocaleString("en-IN", { maximumFractionDigits: 2 });
}

// 5. Show a message in the result box
function showMessage(text, type) {
    msg.innerText = text;
    rateText.innerText = "";
    dateText.innerText = "";
    result.className = "result " + type;
}

// 6. Lock the form while data is loading
function setLoading(isLoading) {
    let controls = form.querySelectorAll("input, select, button");

    for (let control of controls) {
        control.disabled = isLoading;
    }

    if (isLoading) {
        convertBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Converting...';
    } else {
        convertBtn.innerText = "Get Exchange Rate";
    }
}

// 7. Get the rate from the API and show the answer
async function updateExchangeRate() {
    let amount = Number(amountInput.value);

    if (amount <= 0) {
        showMessage("Please enter an amount greater than 0", "error");
        return;
    }

    let from = fromCurr.value.toLowerCase();
    let to = toCurr.value.toLowerCase();

    setLoading(true);
    showMessage("Fetching latest rate...", "");

    try {
        let response = await fetch(`${BASE_URL}/${from}.json`);
        let data = await response.json();
        let rate = data[from][to];

        if (rate === undefined) {
            showMessage("Rate not available for this currency", "error");
        } else {
            let finalAmount = amount * rate;
            showMessage(`${formatNumber(amount)} ${fromCurr.value} = ${formatNumber(finalAmount)} ${toCurr.value}`, "success");
            if (amount !== 1) {
                rateText.innerText = `1 ${fromCurr.value} = ${formatNumber(rate)} ${toCurr.value}`;
            }
            dateText.innerText = `Rate date: ${data.date}`;
        }
    } catch (error) {
        showMessage("Could not get the rate. Check your internet and try again.", "error");
    }

    setLoading(false);
}

// 8. Events

// Button click or Enter key
form.addEventListener("submit", (event) => {
    event.preventDefault(); // stop the page from reloading
    updateExchangeRate();
});

// Currency changed: update the flag and the rate
for (let select of [fromCurr, toCurr]) {
    select.addEventListener("change", () => {
        updateFlag(select);
        updateExchangeRate();
    });
}

// Swap the two currencies
let angle = 0;
swapBtn.addEventListener("click", () => {
    let temp = fromCurr.value;
    fromCurr.value = toCurr.value;
    toCurr.value = temp;

    angle = angle + 180;
    swapBtn.style.transform = `rotate(${angle}deg)`;

    updateFlag(fromCurr);
    updateFlag(toCurr);
    updateExchangeRate();
});

// Quick amount buttons
for (let button of quickBtns) {
    button.addEventListener("click", () => {
        amountInput.value = button.innerText;
        updateExchangeRate();
    });
}

// Amount typed: remove the old answer so it does not confuse the user
amountInput.addEventListener("input", () => {
    showMessage("Press Enter or click the button to convert", "");
});

// Hide the flag picture if it cannot be loaded
for (let img of document.querySelectorAll(".select-container img")) {
    img.addEventListener("error", () => {
        img.style.visibility = "hidden";
    });
}

// Show the first result when the page opens
updateExchangeRate();
