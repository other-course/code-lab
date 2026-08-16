const  mobileNav = document.querySelector('.mobile-navbar-btn');
const navMenu = document.querySelector('.navbar-list');

mobileNav.addEventListener("click", ()=>{
    mobileNav.classList.toggle("active");
    navMenu.classList.toggle("active");
})