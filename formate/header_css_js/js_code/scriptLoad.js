// JavaScript Not required


         const menuToggle = document.querySelector('.spinner');
         const menuList = document.querySelector('.menu');
         const top1 = document.querySelector('.spinner-bar.top');
         const middle1 = document.querySelector('.spinner-bar.middle');
         const bottom1 = document.querySelector('.spinner-bar.bottom');
         const ax = document.querySelector('.ax');


         menuToggle.addEventListener('click', function(){
            menuList.classList.toggle('toggleMenu');
            top1.classList.toggle('toggleTop');
            middle1.classList.toggle('toggleMdl');
            bottom1.classList.toggle('toggleBtm');
            ax.classList.toggle('rotateX');
         })

         ax.addEventListener('click', function(){
            menuToggle.classList.toggle('rotateHam');
         })

    

