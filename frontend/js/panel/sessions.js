import {
   getAndShowAllCourseSession,
   prepaleCreateSession,
   createSession,
   deleteSession,
} from './funcs/sessions.js';

window.deleteSession = deleteSession;

window.addEventListener('load', function () {
   getAndShowAllCourseSession();

   prepaleCreateSession();

   document.querySelector('.form').reset();
   const submitSessionBtn = document.querySelector('#submitSession');

   submitSessionBtn.addEventListener('click', function (e) {
      e.preventDefault();

      createSession();
   });
});
