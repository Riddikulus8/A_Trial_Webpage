// Carousel Functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const totalSlides = slides.length;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
}

function changeSlide(direction) {
    currentSlide = (currentSlide + direction + totalSlides) % totalSlides;
    showSlide(currentSlide);
}

// Carousel
setInterval(() => {
    changeSlide(1);
}, 3000);

// Initialize first slide
showSlide(currentSlide);

// Collapsible Cards Functionality
function toggleCard(header) {
    const content = header.nextElementSibling;
    const arrow = header.querySelector('.arrow');
    
    if (content.style.maxHeight) {
        content.style.maxHeight = null;
        arrow.textContent = '▼';
    } else {
        content.style.maxHeight = content.scrollHeight + 'px';
        arrow.textContent = '▲';
    }
}