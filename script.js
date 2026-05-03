var careerButton = document.querySelector("#career-button");
var careerMessage = document.querySelector("#career-message");
var cards = document.querySelectorAll(".info-card");
var pageTitle = document.querySelector("h1");
var modeButton = document.querySelector("#mode-button");
var pageBody = document.querySelector("body");

function showCareerFocus() {
    careerMessage.textContent =
        "My career focus is to connect economics, data analysis, and communication to solve real business problems.";

    careerMessage.classList.toggle("highlight-career");
}

function highlightCards() {
    var counter = 0;

    while (counter < cards.length) {
        cards[counter].style.borderColor = "#8a63b8";
        cards[counter].style.transform = "translateY(-4px)";
        counter = counter + 1;
    }
}

function changeTitleStyle() {
    pageTitle.style.letterSpacing = "0.08rem";
}

function changeMode() {
    pageBody.classList.toggle("night-mode");

    if (pageBody.classList.contains("night-mode")) {
        modeButton.textContent = "Change to Day Mode";
    } else {
        modeButton.textContent = "Change to Night Mode";
    }
}

if (careerButton) {
    careerButton.addEventListener("click", showCareerFocus);
    careerButton.addEventListener("mouseover", highlightCards);
}

if (pageTitle) {
    pageTitle.addEventListener("click", changeTitleStyle);
}

if (modeButton) {
    modeButton.addEventListener("click", changeMode);
}