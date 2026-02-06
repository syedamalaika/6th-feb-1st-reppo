// AOS Initialization
AOS.init();

// Enter Portfolio Function
function enterPortfolio() {
    document.getElementById('welcome-screen').style.opacity = '0';
    setTimeout(() => {
        document.getElementById('welcome-screen').style.display = 'none';
        document.getElementById('main-portfolio').style.display = 'block';
        AOS.refresh();
    }, 500);
}

// Mouse Tracker
const dot = document.querySelector(".cursor-dot");
const outline = document.querySelector(".cursor-outline");
window.addEventListener("mousemove", (e) => {
    dot.style.left = `${e.clientX}px`;
    dot.style.top = `${e.clientY}px`;
    outline.animate({ left: `${e.clientX}px`, top: `${e.clientY}px` }, { duration: 500, fill: "forwards" });
});

// Theme Toggle Logic
const themeBtn = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    if (document.body.classList.contains("dark-theme")) {
        themeIcon.classList.replace("fa-moon", "fa-sun");
    } else {
        themeIcon.classList.replace("fa-sun", "fa-moon");
    }
});

// Swiper Slider
var swiper = new Swiper(".mySwiper", {
    slidesPerView: 3, spaceBetween: 30, loop: true,
    autoplay: { delay: 2000 },
    breakpoints: { 320: { slidesPerView: 1 }, 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }
});

// Circular Text
const textEl = document.getElementById('rotated-text');
textEl.innerHTML = textEl.innerText.split("").map((char, i) => `<span style="transform:rotate(${i * 9}deg)">${char}</span>`).join("");

// Show Skill Modal
function showSkill(title, desc) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalDesc').innerText = desc;
    new bootstrap.Modal(document.getElementById('skillModal')).show();
}