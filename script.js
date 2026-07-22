const menuIcon = document.querySelector('.menu-icon');
const navLinks = document.querySelector('.nav-links');
const logoo = document.querySelector('.items p');
const skillsSection1 = document.querySelector('#skills');

// ✅ toggle menu on click
menuIcon.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// ✅ close menu when scrolling + logo animation
window.addEventListener('scroll', () => {
  // Close menu if open
  if (navLinks.classList.contains('active')) {
    navLinks.classList.remove('active');
  }

  // Logo slide in/out
  const skillsTop = skillsSection1.offsetTop;
  const scrollY = window.scrollY;

  if (scrollY >= skillsTop - 200) {
    logoo.classList.add('slide-in');
    logoo.classList.remove('slide-out');
  } else {
    logoo.classList.remove('slide-in');
    logoo.classList.add('slide-out');
  }
});




// ✅ Optional: Close menu when clicking a link (on mobile)
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
  });
});



const logo = document.querySelector('.items p');
const skillsSection = document.querySelector('#skills');

window.addEventListener('scroll', () => {
  const skillsTop = skillsSection.offsetTop;
  const scrollY = window.scrollY;
  if (scrollY >= skillsTop - 200) {   // start animation slightly before reaching
    logo.classList.add('slide-in');
    logo.classList.remove('slide-out');
  } else {
    logo.classList.remove('slide-in');
    logo.classList.add('slide-out');
  }
});


const btn = document.querySelector('.to-above');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) { // show after 300px scroll
    btn.classList.add('show');
  } else {
    btn.classList.remove('show');
  }
});


btn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});





  const skillBoxes = document.querySelectorAll('.box-anime');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, {
    threshold: 1
  });

  skillBoxes.forEach(box => observer.observe(box));

