const carousel = document.getElementById("carousel");
let angle = 0;
let currentIndex = 0;
let isZoomed = false;
let feedbackGiven = false;
let typingInterval; // for typewriter
let rotatingInterval = null; // for continuous rotation

const photos = Array.from({ length: 10 }, (_, i) => `images/photo${i + 1}.jpg`);

function createCarousel() {
  photos.forEach((src, i) => {
    const img = document.createElement("img");
    img.classList.add("item");
    img.src = src;
    const deg = i * 36;
    img.style.transform = `rotateY(${deg}deg) translateZ(400px)`;
    img.addEventListener("click", (e) => {
      e.stopPropagation(); // prevent interfering with click-to-rotate
      zoomImage(img);
    });
    carousel.appendChild(img);
  });
}

function zoomImage(img) {
  if (isZoomed) {
    img.classList.remove("zoomed");
    isZoomed = false;
  } else {
    document.querySelectorAll(".item").forEach(i => i.classList.remove("zoomed"));
    img.classList.add("zoomed");
    isZoomed = true;
  }
}

function rotate() {
  if (isZoomed || currentIndex >= 10) return;
  angle -= 36;
  currentIndex++;
  carousel.style.transform = `rotateY(${angle}deg)`;
  showNextQuote();
  if (currentIndex === 10 && !feedbackGiven) setTimeout(showFeedback, 1000);
}

function showFeedback() {
  document.getElementById("feedbackModal").style.display = "block";
}

function tryCloseModal() {
  const text = document.getElementById("feedbackText").value.trim();
  if (!text) alert("Please give feedback 😊");
  else {
    feedbackGiven = true;
    document.getElementById("feedbackModal").style.display = "none";
    if (confirm("Wanna restart?")) location.reload();
  }
}

function submitFeedback() {
  tryCloseModal();
}

// Upload photo
document.getElementById("uploadInput").addEventListener("change", e => {
  const file = e.target.files[0];
  if (file) {
    const url = URL.createObjectURL(file);
    photos.push(url);
    const i = photos.length - 1;
    const img = document.createElement("img");
    img.classList.add("item");
    img.src = url;
    img.style.transform = `rotateY(${i * 36}deg) translateZ(400px)`;
    img.addEventListener("click", e => {
      e.stopPropagation();
      zoomImage(img);
    });
    carousel.appendChild(img);
  }
});

// Quotes (plain text to avoid garbled symbols)
const quotes = [
  "Sisters by chance, friends by choice",
  "A sister is a forever friend",
  "Giggles, secrets, and midnight snacks",
  "Different flowers from the same garden",
  "You annoy me, but I love you endlessly"
];
let quoteIndex = 0;
function showNextQuote() {
  const text = quotes[quoteIndex];
  let i = 0;
  const target = document.getElementById("typewriter");
  target.style.zIndex = "1000";
  target.textContent = "";

  // clear previous unfinished typing
  if (typingInterval) clearInterval(typingInterval);

  typingInterval = setInterval(() => {
    target.textContent += text[i++];
    if (i === text.length) clearInterval(typingInterval);
  }, 50);

  quoteIndex = (quoteIndex + 1) % quotes.length;
}

// Swipe/touch + mousepad
let startX = 0;
let endX = 0;
document.addEventListener("touchstart", e => startX = e.touches[0].clientX);
document.addEventListener("touchend", e => {
  endX = e.changedTouches[0].clientX;
  if (endX < startX - 30) rotate(); // swipe left
});
document.addEventListener("mousedown", e => startX = e.clientX);
document.addEventListener("mouseup", e => {
  endX = e.clientX;
  if (endX < startX - 30) rotate(); // swipe left
});

// Toggle continuous rotation on click/tap rightmost 30% of screen
document.addEventListener("click", e => {
  if (e.clientX > window.innerWidth * 0.7) {
    if (rotatingInterval) {
      clearInterval(rotatingInterval);
      rotatingInterval = null;
    } else {
      rotatingInterval = setInterval(() => rotate(), 600); // rotate every 0.6 seconds
    }
  }
});

createCarousel();

// Falling hearts animation
const canvas = document.getElementById("hearts-bg");
const ctx = canvas.getContext("2d");
let hearts = [];
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();
function Heart() {
  this.x = Math.random() * canvas.width;
  this.y = Math.random() * -canvas.height;
  this.size = Math.random() * 20 + 10;
  this.speed = Math.random() * 2 + 1;
}
function drawHearts() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let heart of hearts) {
    ctx.font = `${heart.size}px serif`;
    ctx.fillStyle = "pink";
    ctx.fillText("♥", heart.x, heart.y);
    heart.y += heart.speed;
    if (heart.y > canvas.height) {
      heart.y = -20;
      heart.x = Math.random() * canvas.width;
    }
  }
}
function animateHearts() {
  requestAnimationFrame(animateHearts);
  drawHearts();
}
for (let i = 0; i < 50; i++) hearts.push(new Heart());
animateHearts();











