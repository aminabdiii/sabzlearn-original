import { getAdminInfos } from './funcs/utils.js';
import { seenNotificationHandle } from './funcs/notifications.js';

window.addEventListener('load', function () {
   const adminName = document.querySelector('#admin-name');
   const adminNotificationIcon = document.querySelector('.admin-notification-icon');
   const homeNotificationModal = document.querySelector('.home-notification-modal');

   // const adminWelcomeName = document.querySelector('#admin-welcome-name');
   getAdminInfos().then(admin => {
      if (admin.role === 'USER') location.href = '../../login.html';
      else {
         console.log(admin);
         adminName.innerHTML = admin.name;
      }
      seenNotificationHandle(admin.notifications);

      adminNotificationIcon.addEventListener('mouseenter', function (e) {
         if (!admin.notifications.length) {
            homeNotificationModal.classList.add('!border-none');
            homeNotificationModal.classList.add('!shadow-none');
         }
         homeNotificationModal.classList.add('!block');
         homeNotificationModal.classList.add('!z-50');
      });
      homeNotificationModal.addEventListener('mouseleave', function () {
         homeNotificationModal.classList.remove('!block');
         homeNotificationModal.classList.remove('!z-50');
      });
   });
});
