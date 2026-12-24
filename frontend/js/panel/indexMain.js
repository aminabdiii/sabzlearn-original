import { getAdminInfos, logout } from './funcs/utils.js';
import { sweetAlert } from '../funcs/utils.js';
import { getAndShowAdminPageInfos } from './funcs/indexMainInfos.js';
window.addEventListener('load', function () {
   const adminWelcomeName = document.querySelector('#admin-welcome-name');
   const lastUserListElem = this.document.querySelector('.table tbody');
   const logoutBtn = document.querySelector('#logout-btn');

   getAdminInfos().then(admin => {
      adminWelcomeName.innerHTML = admin.name;
   });
   // handel the logout Admin Page
   logoutBtn.addEventListener('click', function (e) {
      e.preventDefault();

      sweetAlert(
         'آیا برای خروج از حساب اطمینان دارید؟',
         '',
         'warning',
         result => {
            if (result) {
               sweetAlert(
                  'با موفقیت logout شدید!',
                  '',
                  'success',
                  () => {
                     logout();
                  },
                  'اوکی'
               );
            }
         },
         ['خیر', 'بله']
      );
   });

   // handle infos index Panel
   getAndShowAdminPageInfos();
});
