        // Smooth button click animation
        const button = document.querySelector('.reserve-btn');

        button.addEventListener('mouseenter', () => {
            button.style.transition = '0.4s ease';
        });

        // reservation link
        function goreservation(){
            window.location.href = "reserve_now.html"
        }
 
        button.addEventListener('click', () => {
            alert("Redirecting to Reservation...");
        });

        /*----------js for mobile nav header------*/
        const menuToggle = document.getElementById('menuToggle');
        const mainNav    = document.getElementById('mainNav');

        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('show');
        });