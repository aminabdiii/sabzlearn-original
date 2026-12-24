import { API_ORIGIN } from '../../config.js';
import { getToken } from '../../funcs/utils.js';

const getAndShowAdminPageInfos = async function () {
   const adminPanelInfosWrapper = document.querySelector('#adminPanelInfosWrapper');
   const lastUserListElem = document.querySelector('.table tbody');
   adminPanelInfosWrapper.innerHTML = '';
   const res = await fetch(`${API_ORIGIN}/v1/infos/p-admin`, {
      method: 'GET',
      headers: {
         Authorization: `Bearer ${getToken()}`,
      },
   });
   const data = await res.json();
   console.log(data);
   data.infos.forEach(info => {
      adminPanelInfosWrapper.insertAdjacentHTML(
         `beforeend`,
         `
         <div class="col-4">
            <div class="home-content-revanue box">
                  <div class="home-box">
                     <div class="home-box-left">
                        <div class="home-box-title">
                              <span>${info.title}</span>
                        </div>
                        <div class="home-box-value">
                              <div class="home-box-price">
                                 <span>${info.count}</span>
                              </div>
                        </div>
                        <div class="home-box-text">
                              <span> تعداد ${info.title}</span>
                        </div>
                     </div>
                     <div class="home-box-right">
                        <div class="home-box-icon">
                              <i class="fas fa-money-bill-alt"></i>
                        </div>
                     </div>
                  </div>
            </div>
         </div>
         `
      );
   });

   data.lastUsers.forEach((user, index) => {
      let userRole = user.role === 'ADMIN';
      lastUserListElem.insertAdjacentHTML(
         'beforeend',
         `
         <tr>
            <td>${index + 1}</td>
            <td>${user.name}</td>
            <td>${user.phone}</td>
            <td>${user.email}</td>
            <td>${user.username}</td>
            <td class="${userRole ? 'font-bold' : ''}">${userRole ? 'ادمین' : 'کاربر عادی'}</td>
         </tr>
         `
      );
   });
};
export { getAndShowAdminPageInfos };
