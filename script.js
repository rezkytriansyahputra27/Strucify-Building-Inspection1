document.getElementById("inspectionForm").addEventListener("submit", function(e) {
    e.preventDefault();

    // Ambil input
    let age = parseInt(document.getElementById("age").value);
    let crack = document.getElementById("crack").value;
    let moisture = document.getElementById("moisture").value;

    let score = 0;

    /* ===== SCORING SYSTEM ===== */

    // 1. AGE SCORE
    if (age < 10) {
        score += 1;
    } else if (age >= 10 && age <= 30) {
        score += 2;
    } else {
        score += 3;
    }

    // 2. CRACK SCORE
    if (crack === "low") {
        score += 1;
    } else if (crack === "medium") {
        score += 2;
    } else if (crack === "high") {
        score += 3;
    }

    // 3. MOISTURE SCORE
    if (moisture === "dry") {
        score += 1;
    } else if (moisture === "normal") {
        score += 2;
    } else if (moisture === "wet") {
        score += 3;
    }

    /* ===== INDICATOR VISUAL ===== */

// AGE BAR
let agePercent = Math.min((age / 50) * 100, 100);
document.getElementById("ageBar").style.width = agePercent + "%";

// CRACK BAR
let crackPercent = crack === "low" ? 33 : crack === "medium" ? 66 : 100;
document.getElementById("crackBar").style.width = crackPercent + "%";

// MOISTURE BAR
let moisturePercent = moisture === "dry" ? 33 : moisture === "normal" ? 66 : 100;
document.getElementById("moistureBar").style.width = moisturePercent + "%";

/* ===== SCORE DISPLAY ===== */
document.getElementById("scoreValue").textContent = score;

/* ===== SCORE COLOR ===== */
let scoreBox = document.querySelector(".score-box");

if (score <= 4) {
    scoreBox.style.background = "#16a34a"; // green
} else if (score <= 6) {
    scoreBox.style.background = "#f59e0b"; // yellow
} else {
    scoreBox.style.background = "#dc2626"; // red
}


    /* ===== CLASSIFICATION ===== */

    let status = "";
    let risk = "";
    let recommendation = "";

    if (score <= 4) {
        status = "Good Condition";
        risk = "Low Risk";
        recommendation = "Routine maintenance is sufficient. No major structural issues detected.";
    } 
    else if (score <= 6) {
        status = "Moderate Condition";
        risk = "Medium Risk";
        recommendation = "Inspection by a structural engineer is recommended. Minor repairs may be required.";
    } 
    else {
        status = "Critical Condition";
        risk = "High Risk";
        recommendation = "Immediate structural evaluation is required. Strengthening or rehabilitation is strongly advised.";
    }

    /* ===== OUTPUT TO UI ===== */

    document.getElementById("status").textContent = status;
    document.getElementById("risk").textContent = risk;
    document.getElementById("recommendation").textContent = recommendation;

    /* ===== COLOR DYNAMIC ===== */

    let statusEl = document.getElementById("status");
    let riskEl = document.getElementById("risk");

    if (score <= 4) {
        statusEl.style.color = "#16a34a"; // hijau
        riskEl.style.color = "#16a34a";
    } else if (score <= 6) {
        statusEl.style.color = "#f59e0b"; // kuning
        riskEl.style.color = "#f59e0b";
    } else {
        statusEl.style.color = "#dc2626"; // merah
        riskEl.style.color = "#dc2626";
    }
});