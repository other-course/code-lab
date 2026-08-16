
        var box = document.querySelector('.box');
   /*     console.log(box);
              as soon as window is loaded or refreshed
              window.addEventListener('load', ()=>{
                box.classList.add('show');
              })

                as soon as clicked on the document
              document.addEventListener('click', ()=>{
                box.classList.add('show');
              })

              as soon as window is scrolled
               const topPosition = window.scrollTop
               console.log(topPosition);
               window.addEventListener('scroll', ()=>{
                box.classList.add('show');
              })
*/


//   as soon as window scroll  is greater than 134 it will appear and hide after 360px

        $(document).ready(function () {
            $(window).scroll(function () {
                var positionTop = $(document).scrollTop();
                console.log(positionTop);
                if ((positionTop > 134) && (positionTop < 360)) {
                    box.classList.add('show');
                }else{
                    box.classList.remove('show');

                }
            })
        })


