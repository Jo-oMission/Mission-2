document.addEventListener('DOMContentLoaded', () => {
  // ABOUT CAROUSEL
  const slides = document.querySelectorAll('.slide');
  const previousButton = document.getElementById('previous');
  const nextButton = document.getElementById('next');
  let currentSlide = 0;

  function showSlide(slideNumber) {
    slides.forEach((slide) => {
      slide.style.display = 'none';
    });

    slides[slideNumber].style.display = 'block';
  }

  nextButton.addEventListener('click', () => {
    currentSlide = currentSlide + 1;

    if (currentSlide >= slides.length) {
      currentSlide = 0;
    }

    showSlide(currentSlide);
  });

  previousButton.addEventListener('click', () => {
    currentSlide = currentSlide - 1;

    if (currentSlide < 0) {
      currentSlide = slides.length - 1;
    }

    showSlide(currentSlide);
  });

  // CONTACT FORM
  const contactForm = document.getElementById('contact-form');
  const formMessage = document.getElementById('form-message');

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (name === '' || email === '' || message === '') {
      formMessage.textContent = 'Please complete all fields.';
      formMessage.style.color = 'crimson';
    } else {
      formMessage.textContent = 'Thank you! Your form has been completed.';
      formMessage.style.color = 'green';
      contactForm.reset();
    }
  });

  // FOOTER YEAR
  const year = document.getElementById('year');
  year.textContent = new Date().getFullYear();

  // Show the first About image when the page loads.
  showSlide(currentSlide);
});