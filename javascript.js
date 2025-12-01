let index = 0;
        function moveSlide(step) {
            const slides = document.querySelector(".carousel-slide");
            const totalSlides = slides.children.length;
            index = (index + step + totalSlides) % totalSlides;
            slides.style.transform = `translateX(-${index * 100}%)`;
        }