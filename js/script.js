"use strict"; // Enable strict mode

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Parallax image scroll effect
  const parallaxImg = document.querySelector('.bg-fade-img');
  if (parallaxImg) {
    parallaxImg.style.transform = `scale(1.1) translateY(${window.scrollY * 0.05}px)`;
  }

  // Hero content parallax
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    heroContent.style.transform = `translateY(${window.scrollY * 0.9}px)`;
  }
});

// Hamburger toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Scroll animations
document.addEventListener("DOMContentLoaded", () => {
  const fadeUpObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate");
        fadeUpObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.fade-up-on-scroll').forEach(el => {
    fadeUpObserver.observe(el);
  });

  const aboutImage = document.querySelector(".about-image-wrapper");
  const aboutContent = document.querySelector(".about-content");

  const aboutObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains("about-content")) {
          aboutContent.classList.add("animate");
        } else if (entry.target.classList.contains("about-image-wrapper")) {
          aboutImage.classList.add("animate");
        }
        aboutObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  if (aboutImage) aboutObserver.observe(aboutImage);
  if (aboutContent) aboutObserver.observe(aboutContent);

  // Optional: animate highlights in about section
  const highlightObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('scroll-animate');
        highlightObserver.unobserve(entry.target);
      }
    });
  });

  document.querySelectorAll('.about-section .highlight').forEach(el => {
    highlightObserver.observe(el);
  });

  // Optional: Animated typing roles (keep this if needed)
  const roles = [
    "Freelancer",
    "Web Developer",
    "Designer",
    "Digital Marketer",
    "Marketing & E-commerce Specialist",
    "Full Stack Developer",
    "Project Manager"
  ];
  let index = 0;
  let charIndex = 0;
  const animatedTextAbout = document.getElementById("animatedTextAbout");

  function typeRole() {
    if (!animatedTextAbout) return;
    if (charIndex < roles[index].length) {
      animatedTextAbout.textContent += roles[index].charAt(charIndex);
      charIndex++;
      setTimeout(typeRole, 100);
    } else {
      setTimeout(eraseRole, 1500);
    }
  }

  function eraseRole() {
    if (!animatedTextAbout) return;
    if (charIndex > 0) {
      animatedTextAbout.textContent = roles[index].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(eraseRole, 50);
    } else {
      index = (index + 1) % roles.length;
      setTimeout(typeRole, 300);
    }
  }

  if (animatedTextAbout) typeRole();
});



  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('scroll-animate');
        observer.unobserve(entry.target);
      }
    });
  });

  document.querySelectorAll('.about-section .highlight').forEach(el => observer.observe(el));

/* section meet- about kadia*/
document.addEventListener("DOMContentLoaded", function () {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.3 });

  const targets = document.querySelectorAll(".about-image-wrapper");
  targets.forEach(target => observer.observe(target));
});


  document.addEventListener("DOMContentLoaded", function () {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target); // Optional: run only once
        }
      });
    }, {
      threshold: 0.4 // adjust how much is in view before triggering
    });

    const aboutSection = document.querySelector(".about-content");
    observer.observe(aboutSection);
  });


  document.addEventListener("DOMContentLoaded", () => {
    const aboutContent = document.querySelector(".about-content");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          aboutContent.classList.add("animate");
          observer.unobserve(entry.target); // runs only once
        }
      });
    }, {
      threshold: 0.4 // 40% visible before triggering
    });

    if (aboutContent) observer.observe(aboutContent);
  });



  document.addEventListener("DOMContentLoaded", () => {
    const aboutContent = document.querySelector(".about-content");
    const aboutImage = document.querySelector(".about-image-wrapper");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          aboutContent.classList.add("animate");
          aboutImage.classList.add("animate");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.4
    });

    const section = document.querySelector(".about-section");
    if (section) observer.observe(section);
  });



  document.addEventListener("DOMContentLoaded", () => {
    const aboutContent = document.querySelector(".about-content");
    const aboutImage = document.querySelector(".about-image-wrapper");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          aboutContent.classList.add("animate");
          aboutImage.classList.add("animate");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.4
    });

    const section = document.querySelector(".about-section");
    if (section) observer.observe(section);
  });


  window.addEventListener('scroll', function () {
    const parallaxImg = document.querySelector('.bg-fade-img');
    const scrollY = window.scrollY;
    if (parallaxImg) {
      parallaxImg.style.transform = `scale(1.1) translateY(${scrollY * 0.05}px)`;
    }
  });


  document.addEventListener("DOMContentLoaded", () => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
  
    document.querySelectorAll('.service-item').forEach((el) => observer.observe(el));
  });

  


  /*animaion for testimonial section 6/19 */

  document.addEventListener("DOMContentLoaded", () => {
    const testimonials = document.querySelectorAll('.testimonial-item');
  
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
  
    testimonials.forEach(card => observer.observe(card));
  });
   

  /*end animaion for testimonial section */
/* Reveal on scroll (for fade-up effect)
const fadeEls = document.querySelectorAll('.fade-up-on-scroll');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.3 });

fadeEls.forEach(el => observer.observe(el));
*/


document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate");
      }
    });
  }, {
    threshold: 0.3
  });

  document.querySelectorAll('.fade-up-on-scroll').forEach((el) => {
    observer.observe(el);
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const testimonialItems = document.querySelectorAll('.testimonial-item');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        entry.target.style.setProperty('--delay', `${idx * 0.2}s`);
        entry.target.classList.add('animate');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  testimonialItems.forEach(item => observer.observe(item));
});


/*
document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate");
      }
    });
  }, {
    threshold: 0.3
  });

  document.querySelectorAll('.fade-up-on-scroll').forEach((el) => {
    observer.observe(el);
  });
});




  // Parallax effect for hero content
  window.addEventListener('scroll', function() {
    const scrollPosition = window.scrollY;
    const heroContent = document.querySelector('.hero-content');
    
    // Adjust the hero content's position as you scroll
    heroContent.style.transform = `translateY(${scrollPosition * 0.9}px)`;
  }); 


  ////////////animate about
  

const roles = [
  "Freelancer",
  "Web Developer",
  "Designer",
  "Digital Marketer",
  "Marketing & E-commerce Specialist",
  "Full Stack Developer",
  "Project Manager"
];

let index = 0;
let charIndex = 0;
const animatedTextAbout = document.getElementById("animatedTextAbout");

function typeRole() {
  if (charIndex < roles[index].length) {
    animatedTextAbout.textContent += roles[index].charAt(charIndex);
    charIndex++;
    setTimeout(typeRole, 100);
  } else {
    setTimeout(eraseRole, 1500);
  }
}

function eraseRole() {
  if (charIndex > 0) {
    animatedTextAbout.textContent = roles[index].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(eraseRole, 50);
  } else {
    index = (index + 1) % roles.length;
    setTimeout(typeRole, 300);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  typeRole();
}); */



