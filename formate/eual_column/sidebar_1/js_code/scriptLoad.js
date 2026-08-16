
const mobile_nav = document.querySelector(".mobile-navbar-btn");

const nav_header = document.querySelector(".header");

const toggleNavbar = () => {
  // alert("Plz Subscribe ");
  nav_header.classList.toggle("active");
};

mobile_nav.addEventListener("click", () => toggleNavbar());


// applying active class on every menu list we click and remove the previous one
/*  We need to write the following code in css  as mentione in line no 55
.navbar-list li.active{
  background-color: red;
} */


const mobile_nav_active = document.querySelectorAll(".navbar-list li");


mobile_nav_active.forEach(li => {

  li.onclick = function () {
    mobile_nav_active.forEach(li => {
      // li.className = ""; or
      li.classList.remove("active");

    });
    // li.className ="active"; or
    li.classList.add("active");

  }

});
