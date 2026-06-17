// Hover animation extra smooth

const cards = document.querySelectorAll('.item-card');

cards.forEach(card => {

    card.addEventListener('mouseenter', () => {
        card.style.transition = 'all .45s ease';
    });

});
  /*----------js for mobile nav header------*/
const menuToggle = document.getElementById('menuToggle');
const mainNav    = document.getElementById('mainNav');

       menuToggle.addEventListener('click', () => {
         mainNav.classList.toggle('show');
 });