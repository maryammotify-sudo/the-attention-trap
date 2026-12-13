// THE ATTENTION TRAP — website interactions
console.log("Welcome to THE ATTENTION TRAP!");

const exploreButton = document.querySelector(".explore-button");
if (exploreButton) {
    exploreButton.addEventListener("click", function () {
        console.log("Let's explore the data!");
    });
}

const findingCards = document.querySelectorAll(".finding-card");
findingCards.forEach(function (card) {
    card.addEventListener("click", function () {
        const heading = card.querySelector("h3");
        if (heading) {
            console.log("Exploring: " + heading.textContent);
        }
    });
});
