//menuToggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
  menuToggle.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuToggle.classList.remove("active");
  });
});





//btn_cv_dowload
document.querySelector(".cv-btn").addEventListener("click", function (e) {
  e.preventDefault();

  const link = document.createElement("a");
  link.href = "https://export-download.canva.com/KlhY8/DAGY1RKlhY8/143/0-5866420081106978308.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAQYCGKMUH5AO7UJ26%2F20251016%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20251016T153203Z&X-Amz-Expires=20725&X-Amz-Signature=1f6e76f86d5679030e4309d61cfd65e510fcbc476e9ed95b9e2487a9fc0dc9b6&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%2A%3DUTF-8%27%27Developer%2520web.pdf&response-expires=Thu%2C%2016%20Oct%202025%2021%3A17%3A28%20GMT";
  link.setAttribute("download", "Saad-Bouhamou-CV.pdf");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  this.style.transform = "scale(0.95)";
  setTimeout(() => {
    this.style.transform = "";
  }, 200);
});

//Skills 
const tabs = document.querySelectorAll(".tab");
const skills = document.querySelectorAll(".skill-card");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {

    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    const filter = tab.dataset.filter;

    skills.forEach((skill) => {

      if (filter === "all") {
        skill.classList.remove("hidden");
      } else {
        if (skill.classList.contains(filter)) {
          skill.classList.remove("hidden");
        } else {
          skill.classList.add("hidden");
        }
      }
    });
  });
});




//Stats(stat)
document.addEventListener("DOMContentLoaded", () => {
  const stats = document.querySelectorAll(".stat span");
  const options = { threshold: 0.5 };

  const randomCounter = (el, target) => {
    let interval = setInterval(() => {
      el.textContent = Math.floor(Math.random() * (target * 3)) + "+";
    }, 50);

    setTimeout(() => {
      clearInterval(interval);
      el.textContent = target + "+";
    }, 1500);
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = +el.getAttribute("data-target");
        randomCounter(el, target);
        obs.unobserve(el);
      }
    });
  }, options);

  stats.forEach(stat => observer.observe(stat));
});



//Stats(contact)
const contactTabs = document.querySelectorAll(".filters button");
const contacts = document.querySelectorAll(".contact-card");

contactTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    contactTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    const filter = tab.dataset.filter;

    contacts.forEach((c) => c.classList.add("hidden"));

    if (filter === "all") {
      contacts.forEach((c) => c.classList.remove("hidden"));
    } else {
      document.querySelectorAll(`.contact-card.${filter}`).forEach((c) =>
        c.classList.remove("hidden")
      );
    }
  });
});






