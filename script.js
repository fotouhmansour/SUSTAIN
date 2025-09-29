document.addEventListener("DOMContentLoaded", function () {
    // Attach event listeners for all weight radios
    for (let i = 1; i <= 17; i++) {
        const radios = document.querySelectorAll(`input[name="weight${i}"]`);
        radios.forEach(radio => {
            radio.addEventListener("change", displayTotalPoints);
        });
    }
});

function showLayer(layerName, isVisible) {
    var layer = document.querySelector('.' + layerName);
    if (layer) {
        layer.style.visibility = isVisible ? 'visible' : 'hidden';
        layer.setAttribute('data-visible', isVisible ? 'true' : 'false');
    }
}

function updateLayerVisibility(selectedValue, questionNumber) {
    var points = parseInt(selectedValue);

    // Hide all layers for the current question first
    showLayer('g' + questionNumber, false);
    showLayer('gy' + questionNumber, false);
    showLayer('yy' + questionNumber, false);
    showLayer('ry' + questionNumber, false);
    showLayer('rr' + questionNumber, false);

    // Show the appropriate layer based on the selected value
    if (points === 2) {
        showLayer('g' + questionNumber, true);
    } else if (points === 1) {
        showLayer('gy' + questionNumber, true);
    } else if (points === 0) {
        showLayer('yy' + questionNumber, true);
    } else if (points === -1) {
        showLayer('ry' + questionNumber, true);
    } else if (points === -2) {
        showLayer('rr' + questionNumber, true);
    }

    // Update total points display
    displayTotalPoints();
}

function displayTotalPoints() {
    let totalWeightedPoints = 0;
    let totalMaxPoints = 0;

    for (let i = 1; i <= 17; i++) {
        const select = document.querySelector(`select[name="question${i}"]`);
        const weightInput = document.querySelector(`input[name="weight${i}"]:checked`);

        let points = parseInt(select?.value);
        let weight = parseInt(weightInput?.value);

        if (isNaN(points)) points = 0;
        if (isNaN(weight)) weight = 1;

        totalWeightedPoints += points * weight;
        totalMaxPoints += 2 * weight; // max abs(points) is 2
    }

    const normalizedPoints = totalMaxPoints > 0
        ? (totalWeightedPoints / totalMaxPoints) * 100
        : 0;

    document.getElementById('pointsCircle').textContent = normalizedPoints.toFixed(2);
}
