const menu = document.getElementById("menu");
const menuBtn = document.getElementById("menuBtn");

menuBtn.addEventListener("click", function () {
  menu.classList.toggle("show");
});

menu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("show");
  });
});

const slidesRow = document.getElementById("slides");
const slides = slidesRow.children;
const dotsBox = document.getElementById("dots");
let current = 0;

function howManySlides() {
  const slideWidth = slides[0].offsetWidth + 24;
  return Math.max(1, Math.round(slidesRow.parentElement.offsetWidth / slideWidth));
}

function lastSlide() {
  return slides.length - howManySlides();
}

function makeDots() {
  dotsBox.innerHTML = "";
  for (let i = 0; i <= lastSlide(); i++) {
    const dot = document.createElement("button");
    dot.className = "dot";
    dot.setAttribute("aria-label", "Go to slide " + (i + 1));
    dot.addEventListener("click", function () {
      current = i;
      moveSlides();
    });
    dotsBox.appendChild(dot);
  }
}

function moveSlides() {
  if (current > lastSlide()) current = 0;
  if (current < 0) current = lastSlide();

  const slideWidth = slides[0].offsetWidth + 24;
  slidesRow.style.transform = "translateX(-" + current * slideWidth + "px)";

  const dots = dotsBox.children;
  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.toggle("active", i === current);
  }
}

document.getElementById("nextBtn").addEventListener("click", function () {
  current++;
  moveSlides();
});

document.getElementById("prevBtn").addEventListener("click", function () {
  current--;
  moveSlides();
});

window.addEventListener("resize", function () {
  makeDots();
  moveSlides();
});

makeDots();
moveSlides();

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();
  clearErrors(contactForm);

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");
  let ok = true;

  if (name.value.trim() === "") {
    showError(name, "Please enter your name");
    ok = false;
  }

  if (email.value.trim() === "") {
    showError(email, "Please enter your email");
    ok = false;
  } else if (!isEmail(email.value.trim())) {
    showError(email, "That email doesn't look right");
    ok = false;
  }

  if (subject.value.trim() === "") {
    showError(subject, "Please add a subject");
    ok = false;
  }

  if (message.value.trim().length < 20) {
    showError(message, "Message needs at least 20 characters");
    ok = false;
  }

  if (ok) {
    const msg = document.getElementById("contactMsg");
    msg.textContent = "Thanks, " + name.value.trim() + "! We got your message and will reply soon.";
    msg.classList.remove("hidden");
    contactForm.reset();
  }
});

const fadeBoxes = document.querySelectorAll(".fade-in");

const watcher = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      watcher.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

fadeBoxes.forEach(function (box) {
  watcher.observe(box);
});


