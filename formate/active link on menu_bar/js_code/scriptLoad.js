
// To add active class on menu item click when we have different path like href= "index.html"

const activePage = window.location;
console.log(activePage);
// It will return the entire path as http://127.0.0.1:5500/index.html, to get current path
//we will have write window.location.pathname

const activePage1 = window.location.pathname;
console.log(activePage1); // current path will display on which we are like /index.html

const navLinks = document.querySelector(".navbar").querySelectorAll('a');;
console.log(navLinks);

navLinks.forEach(link =>{
    // console.log(link.href) // It will return all the pages like index.html, contact.html etc.
    //if jitne bhi link hai usme se agar currect page hai to
    if(link.href.includes(`${activePage}`)){
        console.log(`${activePage}`);
        link.classList.add('active');

    }
})

