import { getAndShowAllCategory, removeCategory, createCategory } from './funcs/categories.js';

window.removeCategory = removeCategory;

window.addEventListener('load', function () {
   getAndShowAllCategory();

   const submitCategory = this.document.querySelector('#submitCategory');

   submitCategory.addEventListener('click', function (e) {
      e.preventDefault();
      createCategory();
   });

   const titleInput = document.querySelector('#titleInput');
   const nameInput = document.querySelector('#nameInput');
   console.log(titleInput, nameInput);
});
