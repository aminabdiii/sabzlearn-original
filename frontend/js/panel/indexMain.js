import { getAdminInfos } from './funcs/utils.js';
import { getAndShowAdminPageInfos } from './funcs/indexMainInfos.js';

window.addEventListener('load', function () {
   const adminWelcomeName = document.querySelector('#admin-welcome-name');

   getAdminInfos().then(admin => {
      adminWelcomeName.textContent = admin.name;
   });

   getAndShowAdminPageInfos();
});
