const ratingCard = document.querySelector(".rating-card");
const ratingSubmitButton = document.querySelector(".rating-card__submit");
const thankYouCard = document.querySelector(".thank-you-card");
const thankYouValue = document.querySelector(".thank-you-card__value");
const ratingCardError = document.querySelector(".rating-card__error");
const thankYouTitle = document.querySelector(".thank-you-card__title");
const ratingOptions = document.querySelector(".rating-card__options");

const state = {
    selectedRating: null,
    selectedButton: null
};

ratingOptions.addEventListener("click", (event) => {
    const button = event.target.closest(".rating-card__option");

    if (!button) {
        return;
    }

    if (state.selectedButton !== null) {
        state.selectedButton.classList.remove("rating-card__option--active");
        state.selectedButton.setAttribute("aria-pressed", "false");
    }

    button.classList.add("rating-card__option--active");
    button.setAttribute("aria-pressed", "true");

    state.selectedRating = Number(button.value);
    state.selectedButton = button;

    ratingCardError.textContent = "";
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