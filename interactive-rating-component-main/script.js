const ratingState = document.getElementById('rating-state');
const thankYouState = document.getElementById('thank-you-state');
const submitBtn = document.getElementById('submit-btn');
const ratingBtns = document.querySelectorAll('.btn-rating');
const selectedRatingText = document.getElementById('selected-rating');

let selectedRating = null;

ratingBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        ratingBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedRating = btn.textContent;
    });
});

submitBtn.addEventListener('click', () => {
    if (selectedRating) {
        selectedRatingText.textContent = selectedRating;
        ratingState.classList.add('hidden');
        thankYouState.classList.remove('hidden');
    }
});