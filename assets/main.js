document.addEventListener("DOMContentLoaded", function() {
    // Mobile menu logic (basic implementation)
    const menuBtn = document.querySelector('button[aria-label="Toggle menu"]');

    // We don't have the exact mobile menu HTML structure since it might have been dynamically rendered
    // If it's in the DOM but hidden, we can toggle it. Let's look for a nav or div with mobile menu links.
    if (menuBtn) {
        menuBtn.addEventListener('click', function() {
            console.log("Mobile menu toggled");
            // Add implementation if mobile menu HTML exists
            // This would typically toggle a class on a nav element
        });
    }

    // Image Slider logic
    const sliderContainer = document.querySelector('.aspect-square');
    if (sliderContainer) {
        const images = sliderContainer.querySelectorAll('img');
        const slideBtns = sliderContainer.parentElement.querySelectorAll('button[aria-label^="Show slide"]');
        const label = sliderContainer.querySelector('.absolute.inset-x-0 span');

        const slideLabels = [
            "South Indian Breakfast",
            "Indian Namkeen Snacks"
        ];

        let currentSlide = 0;

        function showSlide(index) {
            images.forEach((img, i) => {
                if (i === index) {
                    img.classList.remove('opacity-0');
                    img.classList.add('opacity-100');
                } else {
                    img.classList.remove('opacity-100');
                    img.classList.add('opacity-0');
                }
            });

            slideBtns.forEach((btn, i) => {
                if (i === index) {
                    btn.classList.add('w-8', 'bg-primary');
                    btn.classList.remove('w-2', 'bg-primary/30');
                } else {
                    btn.classList.remove('w-8', 'bg-primary');
                    btn.classList.add('w-2', 'bg-primary/30');
                }
            });

            if (label && slideLabels[index]) {
                label.textContent = slideLabels[index];
            }

            currentSlide = index;
        }

        slideBtns.forEach((btn, i) => {
            btn.addEventListener('click', () => showSlide(i));
        });

        // Auto rotate
        setInterval(() => {
            let nextSlide = (currentSlide + 1) % images.length;
            showSlide(nextSlide);
        }, 5000);
    }
});
