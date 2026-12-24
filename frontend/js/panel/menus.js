import { getAndShowAllMenus, prepareCreateMenus, createMenu } from './funcs/menus.js';

window.addEventListener('load', function () {
   prepareCreateMenus().then(data => console.log(data));
   getAndShowAllMenus();

   const createMenuBtn = document.querySelector('#createMenuBtn');
   console.log(createMenuBtn);

   createMenuBtn.addEventListener('click', function (e) {
      e.preventDefault();
      createMenu();
   });
});
