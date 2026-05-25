        // Smooth button click animation
        const button = document.querySelector('.reserve-btn');

        button.addEventListener('mouseenter', () => {
            button.style.transition = '0.4s ease';
        });

        // Example reserve action
        button.addEventListener('click', () => {
            alert("Redirecting to Reservation...");
        });