const images = document.querySelectorAll('.inspiration-gallery-right .gallery-img');
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
const dotsContainer = document.querySelector('.slider-dots');
const totalImages = images.length;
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
    if (index === 0) {
        prevBtn.classList.add('disabled');
    } else {
        prevBtn.classList.remove('disabled');
    }
    if (index === totalImages - 1) {
        nextBtn.classList.add('disabled');
    } else {
        nextBtn.classList.remove('disabled');
    }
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

