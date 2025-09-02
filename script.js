const carouselData = [
  { title: 'Movie 1', img: 'https://picsum.photos/300/450?random=1' },
  { title: 'Movie 2', img: 'https://picsum.photos/300/450?random=2' },
  { title: 'Movie 3', img: 'https://picsum.photos/300/450?random=3' },
  { title: 'Movie 4', img: 'https://picsum.photos/300/450?random=4' },
  { title: 'Movie 5', img: 'https://picsum.photos/300/450?random=5' },
  { title: 'Movie 6', img: 'https://picsum.photos/300/450?random=6' },
  { title: 'Movie 7', img: 'https://picsum.photos/300/450?random=7' },
  { title: 'Movie 8', img: 'https://picsum.photos/300/450?random=8' },
  { title: 'Movie 9', img: 'https://picsum.photos/300/450?random=9' }
];

const carousel = document.getElementById('carousel');

carouselData.forEach((item, idx) => {
  const el = document.createElement('div');
  el.className = 'carousel-item';
  el.innerHTML = `
    <img class="carousel-img" src="${item.img}" alt="${
    item.title
  }" loading="lazy">
    <div class="carousel-number">${idx + 1}</div>
  `;
  carousel.appendChild(el);
});

// Scroll by arrow click
function scrollCarousel(dir) {
  const scrollAmount =
    document.querySelector('.carousel-item').offsetWidth * 4.7;
  carousel.scrollBy({ left: dir * scrollAmount, behavior: 'smooth' });
}

// Drag support
let isDown = false,
  startX,
  scrollLeft;
carousel.addEventListener('mousedown', (e) => {
  isDown = true;
  carousel.classList.add('active');
  startX = e.pageX - carousel.offsetLeft;
  scrollLeft = carousel.scrollLeft;
});
carousel.addEventListener('mouseleave', () => (isDown = false));
carousel.addEventListener('mouseup', () => (isDown = false));
carousel.addEventListener('mousemove', (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - carousel.offsetLeft;
  const walk = (x - startX) * 2;
  carousel.scrollLeft = scrollLeft - walk;
});

// Keyboard support
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') scrollCarousel(1);
  if (e.key === 'ArrowLeft') scrollCarousel(-1);
});
