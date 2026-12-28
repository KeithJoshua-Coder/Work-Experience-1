document.querySelectorAll('.modal__link').forEach((link) =>
  link.addEventListener('click', closeMenu)
)

function openMenu() {
  document.body.classList.add("menu--open")
}

function closeMenu() {
  document.body.classList.remove("menu--open")
}

