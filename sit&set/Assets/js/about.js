// Hover animation extra smooth

const cards = document.querySelectorAll('.item-card');

cards.forEach(card => {

    card.addEventListener('mouseenter', () => {
        card.style.transition = 'all .45s ease';
    });

});