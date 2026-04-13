// js/script.js
document.addEventListener("DOMContentLoaded", () => {

  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.menu-mobile');
  const overlay = document.querySelector('.overlay');

  if (toggle && menu && overlay) {

    toggle.addEventListener('click', () => {
      menu.classList.toggle('active');
      overlay.classList.toggle('active');
    });

    overlay.addEventListener('click', () => {
      menu.classList.remove('active');
      overlay.classList.remove('active');
    });

  }

});