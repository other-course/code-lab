

let link = document.getElementsByClassName("link");
console.log(link);
let currentValue = 1;
// as we have the active link in the first one
// Using line no 37 we add onClick on all the anchor tag
for (var i = 0; i < link.length; i++) {
    link[i].addEventListener("click", (event) => {
        for (l of link) {
            l.classList.remove("active");
            // l.classList.add("active"); // It will add the active class in all the anchor
            event.target.classList.add("active");

        }
    })
}
