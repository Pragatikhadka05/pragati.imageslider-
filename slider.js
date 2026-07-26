// Select Elements
const slides = document.querySelector(".slides");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const dotsContainer = document.querySelector(".dots");

// Original Images
const images = document.querySelectorAll(".slides img");

// Clone first and last image
const firstClone = images[0].cloneNode(true);
const lastClone = images[images.length - 1].cloneNode(true);

// Add clones
slides.appendChild(firstClone);
slides.insertBefore(lastClone, images[0]);

// All images including clones
const allImages = document.querySelectorAll(".slides img");

// Start from first real image
let currentIndex = 1;

// Position slider
slides.style.transform = `translateX(-${currentIndex * 100}%)`;

// Create Dots
images.forEach((image, index) => {

    const dot = document.createElement("span");
    dot.classList.add("dot");

    if (index === 0) {
        dot.classList.add("active");
    }

    dot.addEventListener("click", () => {

        currentIndex = index + 1;
        moveSlider();

    });

    dotsContainer.appendChild(dot);

});

// Move Slider
function moveSlider() {

    slides.style.transition = "transform 0.5s ease";
    slides.style.transform = `translateX(-${currentIndex * 100}%)`;

    updateDots();

}

// Update Active Dot
function updateDots() {

    const dots = document.querySelectorAll(".dot");

    dots.forEach(dot => dot.classList.remove("active"));

    let active = currentIndex - 1;

    if (active < 0)
        active = images.length - 1;

    if (active >= images.length)
        active = 0;

    dots[active].classList.add("active");

}

// Next
nextBtn.addEventListener("click", () => {

    currentIndex++;
    moveSlider();

});

// Previous
prevBtn.addEventListener("click", () => {

    if (currentIndex <= 0)
        return;

    currentIndex--;
    moveSlider();

});

// Seamless Loop
slides.addEventListener("transitionend", () => {

    // Reached cloned first image
    if (allImages[currentIndex] === firstClone) {

        slides.style.transition = "none";

        currentIndex = 1;

        slides.style.transform = `translateX(-${currentIndex * 100}%)`;

    }

    // Reached cloned last image
    if (allImages[currentIndex] === lastClone) {

        slides.style.transition = "none";

        currentIndex = images.length;

        slides.style.transform = `translateX(-${currentIndex * 100}%)`;

    }

    updateDots();

});