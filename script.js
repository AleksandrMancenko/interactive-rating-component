const ratingCard = document.querySelector(".rating-card");
const ratingButtons = document.querySelectorAll(".rating-card__option");
const ratingSubmitButton = document.querySelector(".rating-card__submit");
const thankYouCard = document.querySelector(".thank-you-card");
const thankYouValue = document.querySelector(".thank-you-card__value");
const ratingCardError = document.querySelector(".rating-card__error");
const thankYouTitle = document.querySelector(".thank-you-card__title");

const state = {
    selectedRating: null
}

ratingButtons.forEach((button, index) => {
    button.addEventListener("click", () => {

        ratingButtons.forEach((item) => {
            item.classList.remove("rating-card__option--active");
            item.setAttribute("aria-pressed", "false");
        });

        button.classList.add("rating-card__option--active");
        button.setAttribute("aria-pressed", "true");

        state.selectedRating = index + 1;

        ratingCardError.textContent = "";
    });
});

ratingSubmitButton.addEventListener("click", () => {
    if (state.selectedRating === null) {
        ratingCardError.textContent = "Please select a rating";
        return;
    }

    thankYouValue.textContent = state.selectedRating;

    ratingCard.hidden = true;
    thankYouCard.hidden = false;

    thankYouTitle.focus();
});