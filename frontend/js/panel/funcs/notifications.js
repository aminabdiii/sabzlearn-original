import { API_ORIGIN } from '../../config.js';
import { getToken } from '../../funcs/utils.js';

const seenNotificationHandle = function (notifications) {
   const homeNotificationModalList = document.querySelector('.home-notification-modal-list');

   homeNotificationModalList.innerHTML = '';
   if (!notifications.length) {
      homeNotificationModalList.insertAdjacentHTML(
         'beforeend',
         `
            <li class="bg-green-100 border border-primaryColor text-sm p-2 m-1 rounded-lg"> هیچ نوتیفیکیشنی وجود ندارد </li>
         `
      );
      return;
   }

   notifications.forEach(notification => {
      homeNotificationModalList.insertAdjacentHTML(
         'beforeend',
         `
            <li class="home-notification-modal-item">
               <span class="home-notification-modal-text">${notification.msg}</span>
               <a href="#" class="text-primaryColor seenBtn">دیدم</a>
            </li>
         `
      );
   });

   const homeNotificationModalItem = document.querySelectorAll('.home-notification-modal-item');
   console.log(homeNotificationModalItem);
   const btn = document.querySelectorAll('.seenBtn');
   btn.forEach((item, i) => {
      item.addEventListener('click', function (e) {
         e.preventDefault();
         e.target.innerHTML = 'اوکی';

         homeNotificationModalItem[i].remove();
         fetch(`${API_ORIGIN}/v1/notifications/see/${notifications[i]._id}`, {
            method: 'PUT',
            headers: {
               Authorization: `Bearer ${getToken()}`,
            },
         });
      });
   });
};
export { seenNotificationHandle };
