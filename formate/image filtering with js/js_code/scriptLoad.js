

    // code for searching the image
    function search() {
        let filter = document.getElementById('find').value.toUpperCase();
        console.log(filter);
        let item = document.querySelectorAll('.product');
        console.log(item);

        let caption = document.getElementsByTagName('h4');
        console.log(caption);

        for (var i = 0; i <= caption.length; i++) {
          let a = item[i].getElementsByTagName('h4')[0];
          let value = a.innerHTML || a.innerText || a.textContent;
          if (value.toUpperCase().indexOf(filter) > -1) {
            item[i].style.display = "";
          } else {
            item[i].style.display = "none";

          }
        }

      }
