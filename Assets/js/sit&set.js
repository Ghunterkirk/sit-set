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