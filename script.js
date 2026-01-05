function getRecommendation() {
    let scores = {
        waterfall: 0,
        agile: 0,
        iterative: 0,
        spiral: 0
    };

    let answers = [
        requirements.value,
        risk.value,
        size.value,
        customer.value,
        change.value
    ];

    answers.forEach(a => scores[a]++);

    let bestModel = Object.keys(scores).reduce((a, b) =>
        scores[a] > scores[b] ? a : b
    );

    document.getElementById("result").innerText =
        "Recommended SDLC Model: " + bestModel.toUpperCase();
}

function submitData() {
    const data = {
        name: name.value,
        title: title.value,
        description: description.value
    };

    fetch("https://script.google.com/macros/s/AKfycbxSjERsGnSIyhlxlpSrQKZM1W7wquw_RTVR3v-1tlKOeOIpAq7eSjce-7N50_1wkDgniw/exec", {
        method: "POST",
        body: JSON.stringify(data)
    })
    .then(res => document.getElementById("message").innerText = "Submitted successfully!")
    .catch(() => document.getElementById("message").innerText = "Submission failed");
}
