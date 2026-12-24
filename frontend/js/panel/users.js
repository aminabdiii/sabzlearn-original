import { getAndShowAllUsers, signInUserInPanel, changeRole } from './funcs/users.js';

window.changeRole = changeRole;

window.addEventListener('load', function () {
   getAndShowAllUsers();
   const submitSignInUser = this.document.querySelector('#submitSignInUser');

   submitSignInUser.addEventListener('click', function (e) {
      e.preventDefault();
      signInUserInPanel();
   });
});
