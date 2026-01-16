const navLogo = document.getElementById("navLogo");
const header = document.getElementById("navbar");

// 🔥 SMART BANNER DETECTION (index + other pages)
const banner =
  document.querySelector(".banner") ||
  document.querySelector(".about-banner");

const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");

const bars = menuIcon.querySelector(".fa-bars");
const closeIcon = menuIcon.querySelector(".fa-xmark");

/* ================= NAVBAR FIX ================= */
window.addEventListener("scroll", () => {

  // agar banner mila hi nahi (safety)
  if (!banner) return;

  const isFixed = window.scrollY > banner.offsetHeight - 80;

  header.classList.toggle("fixed", isFixed);

  // 🔥 LOGO CHANGE SAME AS INDEX
  if (isFixed) {
    navLogo.src = "photo/logo.jpeg";
  } else {
    navLogo.src = "photo/logo-removebg-preview.png";
  }
});

/* ================= MOBILE MENU ================= */
menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  if (navLinks.classList.contains("active")) {
    bars.style.display = "none";
    closeIcon.style.display = "block";
  } else {
    bars.style.display = "block";
    closeIcon.style.display = "none";
  }
});

/* ================= AUTO CLOSE MENU ================= */
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    bars.style.display = "block";
    closeIcon.style.display = "none";
  });
});

// SERVICE SECTION 
  const cards = document.querySelectorAll('.service-card');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.2 });

  cards.forEach(card => observer.observe(card));

/* ================= TESTIMONIAL SLIDER ================= */
$('.testimonial-slider').slick({
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  speed: 900,
  arrows: true,
  dots: true,
  infinite: true,
  pauseOnHover: false,
  responsive: [
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 2
      }
    },
    {
      breakpoint: 576,
      settings: {
        slidesToShow: 1
      }
    }
  ]
});

/* ================= BRANDS AUTO SLIDER ================= */
$('.brands-slider').slick({
  slidesToShow: 6,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 0,
  speed: 1000,
  cssEase: 'linear',
  infinite: true,
  arrows: false,
  dots: false,
  pauseOnHover: false,
  pauseOnFocus: false,
  responsive: [
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 5
      }
    },
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 4
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 3
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 2
      }
    }
  ]
});

