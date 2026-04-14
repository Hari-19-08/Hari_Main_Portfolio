// ===============================
// MOBILE MENU TOGGLE
// ===============================
const toggle = document.getElementById("menu-toggle");
const menu = document.querySelector(".nav-menu");

toggle.addEventListener("click", () => {
  menu.classList.toggle("active");
});


// ===============================
// SCROLL REVEAL ANIMATION
// ===============================
const obs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('show'), i * 100);
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.rv').forEach(el => obs.observe(el));


// ===============================
// SKILL BAR ANIMATION
// ===============================
const sObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.sb-fill').forEach(b => {
        b.style.width = b.dataset.w + '%';
      });
      sObs.unobserve(e.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('#skills .rv').forEach(el => sObs.observe(el));


// ===============================
// CONTACT FORM SUBMIT
// ===============================
function handleSubmit(e) {
  e.preventDefault();
  const msg = document.getElementById('fm');
  msg.textContent = "Message sent! I'll get back to you within 24 hours.";
  e.target.reset();

  setTimeout(() => msg.textContent = '', 5000);
}


// ===============================
// ACTIVE NAVBAR ON SCROLL ✅ FIX
// ===============================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;

    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// Typing effect
const text = "and build seamless digital experiences.";
let i = 0;

function typing() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typing, 40);
  }
}

typing();

// ===============================
// SMOOTH SCROLL (PRO LOOK)
// ===============================
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute('href'));

    window.scrollTo({
      top: target.offsetTop - 70,
      behavior: 'smooth'
    });

    // Close mobile menu after click
    menu.classList.remove("active");
  });
});

 function handleSubmit(e) {
    e.preventDefault();
    const btn = e.target.querySelector('.f-btn');
    btn.style.opacity = '0.6';
    btn.disabled = true;
    const txt = btn.childNodes[0];
    txt.textContent = 'Sending… ';
    setTimeout(() => {
      document.getElementById('fm').textContent = "Message sent! I'll get back to you within 24 hours.";
      btn.style.opacity = '1';
      btn.disabled = false;
      txt.textContent = 'Send message ';
      e.target.reset();
    }, 1300);
  }

    document.getElementById('ft-year').textContent = new Date().getFullYear();
