const navbarNav = document.querySelector(".navbar-nav");

document.querySelector("#hamburger_menu").onclick = () => {
  navbarNav.classList.toggle("active");
};

const hamburger = document.querySelector("#hamburger_menu");

document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});

//scroll
const navbar = document.querySelector(".navbar");

function handleScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}


window.addEventListener("scroll", handleScroll);

document.addEventListener("DOMContentLoaded", function () {
  const images = document.querySelectorAll(".image-slide");
  let currentIndex = 0;

  function showNextImage() {
    images[currentIndex].classList.remove("active");
    currentIndex = (currentIndex + 1) % images.length;
    images[currentIndex].classList.add("active");
  }

  setInterval(showNextImage, 3000);
});
//scroll

//menu

document.addEventListener('DOMContentLoaded', () => {
  const boxes = document.querySelectorAll('.photo-box');
  
  boxes.forEach(box => {
      let currentIndex = 0;
      const photos = box.querySelectorAll('.photo');
      
      function showNextPhoto() {
          photos[currentIndex].classList.remove('active');
          currentIndex = (currentIndex + 1) % photos.length;
          photos[currentIndex].classList.add('active');
      }
      
      photos[currentIndex].classList.add('active');
      box.addEventListener('click', showNextPhoto);
      setInterval(showNextPhoto, 5000);
  });
});

