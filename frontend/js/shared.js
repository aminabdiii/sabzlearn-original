import {
   renderTopbarMenus,
   showUserNameNavbar,
   getAndShowMenuAndSubMenu,
   newsLetter,
} from './funcs/shared.js';
import { sweetAlert } from './funcs/utils.js';

window.addEventListener('load', function () {
   showUserNameNavbar();

   renderTopbarMenus();

   getAndShowMenuAndSubMenu();

   const joinToNewsLetterBtn = document.querySelector('#joinToNewsLetterBtn');
   joinToNewsLetterBtn.addEventListener('click', function (e) {
      e.preventDefault();
      newsLetter();
   });
});
