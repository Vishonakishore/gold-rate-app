let currentRate = 0;
let chart;

async function fetchRate() {
    let region = document.getElementById("region").value;
    let unit = parseFloat(document.getElementById("unit").value);

    let res = await fetch(`/gold_rate?region=${region}`);
    let data = await res.json();

    currentRate = data.rate;

    document.getElementById("rate").innerText =
        "Gold Rate: " + (data.rate * unit).toFixed(2);

    document.getElementById("time").innerText =
        "Updated: " + data.time;

    drawChart(data.history, data.prediction);
}

function drawChart(history, prediction) {
    let labels = ["D1","D2","D3","D4","D5","D6","D7","Pred"];

    let values = [...history, prediction];

    if (chart) chart.destroy();

    chart = new Chart(document.getElementById("chart"), {
        type: "line",
        data: {
            labels: labels,
            datasets: [{
                label: "Gold Trend + Prediction",
                data: values
            }]
        }
    });
}

function calcWeight() {
    let w = parseFloat(document.getElementById("weight").value);
    let purity = parseFloat(document.getElementById("purity").value);
    let making = parseFloat(document.getElementById("making").value);
    let gst = document.getElementById("gst").value;

    let total = currentRate * w * purity;
    total += total * (making / 100);

    if (gst === "yes") total *= 1.03;

    document.getElementById("weightResult").innerText =
        "Total: " + total.toFixed(2);
}

function calcAmount() {
    let amount = parseFloat(document.getElementById("amount").value);
    let making = parseFloat(document.getElementById("making2").value);
    let gst = document.getElementById("gst2").value;

    if (gst === "yes") amount /= 1.03;
    amount /= (1 + making / 100);

    let grams = amount / currentRate;

    document.getElementById("amountResult").innerText =
        "Gold (g): " + grams.toFixed(3);
}

document.getElementById("region").onchange = fetchRate;
document.getElementById("unit").onchange = fetchRate;

setInterval(fetchRate, 5000);
fetchRate();