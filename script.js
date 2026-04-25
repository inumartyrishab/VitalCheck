function analyzePatient() {
    let name = document.getElementById("name").value;
    let heartRate = Number(document.getElementById("heartRate").value);
    let bloodPressure = Number(document.getElementById("bloodPressure").value);
    let temperature = Number(document.getElementById("temperature").value);
    let oxygen = Number(document.getElementById("oxygen").value);
    let pain = Number(document.getElementById("pain").value);

    let risk = "Low Risk";
    let reasons = [];

    if (heartRate > 120) {
        risk = "High Risk";
        reasons.push("high heart rate");
    }

    if (bloodPressure > 140) {
        risk = "High Risk";
        reasons.push("high blood pressure");
    }

    if (temperature > 100.4) {
        risk = "High Risk";
        reasons.push("fever");
    }

    if (oxygen < 92) {
        risk = "High Risk";
        reasons.push("low oxygen level");
    }

    if (pain >= 8) {
        risk = "High Risk";
        reasons.push("severe pain");
    }

    if (risk !== "High Risk") {
        if (heartRate > 100) {
            risk = "Moderate Risk";
            reasons.push("elevated heart rate");
        }

        if (bloodPressure > 130) {
            risk = "Moderate Risk";
            reasons.push("elevated blood pressure");
        }

        if (temperature > 99.5) {
            risk = "Moderate Risk";
            reasons.push("slightly elevated temperature");
        }

        if (oxygen < 95) {
            risk = "Moderate Risk";
            reasons.push("slightly low oxygen level");
        }

        if (pain >= 5) {
            risk = "Moderate Risk";
            reasons.push("moderate pain");
        }
    }

    if (reasons.length === 0) {
        reasons.push("vitals are within normal range");
    }

    document.getElementById("result").innerText =
        name + " is classified as: " + risk + " because " + reasons.join(", ") + ".";

    let tableBody = document.querySelector("#patientTable tbody");
    let newRow = tableBody.insertRow();

    newRow.insertCell(0).innerText = name;
    newRow.insertCell(1).innerText = heartRate;
    newRow.insertCell(2).innerText = bloodPressure;
    newRow.insertCell(3).innerText = temperature;
    newRow.insertCell(4).innerText = oxygen;
    newRow.insertCell(5).innerText = pain;
    newRow.insertCell(6).innerText = risk;

    document.getElementById("patientForm").reset();
}