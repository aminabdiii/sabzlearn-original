import { editAdmin } from './funcs/editAdmin.js';

window.addEventListener('load', function () {
   const updateInfosBtn = document.querySelector('#update-infos');

   updateInfosBtn.addEventListener('click', function (e) {
      e.preventDefault();
      editAdmin();
   });
});
