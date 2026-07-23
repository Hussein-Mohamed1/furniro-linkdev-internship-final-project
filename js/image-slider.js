const images = document.querySelectorAll('.inspiration-gallery-right .gallery-img');
const mainImages = document.querySelectorAll('.inspiration-gallery-left .gallery-img-main');
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
const dotsContainer = document.querySelector('.slider-dots');
const totalImages = images.length;
const imageNumElement = document.querySelector('.card-category span:first-child');
const imageTitleElement = document.querySelector('.card-category span:last-child');
const imageTitleH3Element = document.querySelector('.cart-info h3');
let currentIndex = 0;

// create dots based on the number of images
for (let i = 0; i < totalImages; i++) {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dotsContainer.appendChild(dot);
}

const dots = document.querySelectorAll('.slider-dots .dot');

// check function to control the state of next and previous buttons
function checker(index) {
    prevBtn.classList.toggle('disabled', index === 0);
    nextBtn.classList.toggle('disabled', index === totalImages - 1);
}

// function to show the image based on the current index
function showImage(index) {
    images.forEach((img, i) => {
        img.classList.remove('main', 'side', 'slide-left', 'slide-right');
        const offset = i - index;
        if (offset === 0) {
            img.classList.add('main');
        } else if (offset === 1) {
            img.classList.add('side');
        } else if (offset < 0) {
            img.classList.add('slide-left');
        } else {
            img.classList.add('slide-right');
        }
    });
    mainImages.forEach((img, i) => {
        if (i === index) {
            img.classList.add('active');
            imageNumElement.textContent = (i + 1).toString().padStart(2, '0');
            imageTitleElement.textContent = img.getAttribute('data-category');
            imageTitleH3Element.textContent = img.getAttribute('data-title');
        } else {
            img.classList.remove('active');
        }
    });

    dots.forEach((dot) => dot.classList.remove('active'));
    dots[index].classList.add('active');
}
nextBtn.addEventListener('click', () => {
    if (nextBtn.classList.contains('disabled')) return;
    currentIndex++;
    checker(currentIndex);
    showImage(currentIndex);
});

prevBtn.addEventListener('click', () => {
    if (prevBtn.classList.contains('disabled')) return;
    currentIndex--;
    checker(currentIndex);
    showImage(currentIndex);
});

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentIndex = index;
        checker(currentIndex);
        showImage(currentIndex);
    });
});

// initialize the slider
checker(currentIndex);
showImage(currentIndex);

