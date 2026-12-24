import { API_ORIGIN } from '../../config.js';
import { getToken, sweetAlert } from './../../funcs/utils.js';

let parentMenuID = undefined;

const getAndShowAllMenus = async function () {
   const containerMenus = document.querySelector('.table tbody');

   const res = await fetch(`${API_ORIGIN}/v1/menus/all`, {
      method: 'GET',
   });
   const data = await res.json();
   console.log(data);
   containerMenus.innerHTML = '';
   data.forEach((menu, index) => {
      containerMenus.insertAdjacentHTML(
         'beforeend',
         `
         <tr data-id="${menu._id}">
            <td>${index + 1}</td>
            <td>${menu.title}</td>
            <td><a href="#">${menu.href}</a></td>
            <td>${menu.parent ? menu.parent.title : '---'} </td>
            <td>
               <button type="button" class="btn btn-primary edit-btn">ویرایش</button>
            </td>
            <td>
               <button type="button" class="btn btn-danger delete-btn" data-delete-btn="${
                  index + 1
               }">حذف</button>
            </td>
         </tr>
         `
      );
   });
};

const prepareCreateMenus = async function () {
   const selectParentMenu = document.querySelector('#selectParentMenu');

   const res = await fetch(`${API_ORIGIN}/v1/menus`, {
      method: 'GET',
   });
   const data = await res.json();

   data.forEach(menu => {
      selectParentMenu.insertAdjacentHTML(
         'beforeend',
         `
            <option value="${menu._id}">${menu.title}</option>
         `
      );
   });

   selectParentMenu.addEventListener('change', e => (parentMenuID = e.target.value));

   return data;
};

const createMenu = async function () {
   const titleInput = document.querySelector('#titleInput');
   const hrefInput = document.querySelector('#hrefInput');

   const reqBodyCreateMenu = {
      title: titleInput.value.trim(),
      href: hrefInput.value.trim(),
      parent: parentMenuID,
   };

   console.log(JSON.stringify(reqBodyCreateMenu));
   const res = await fetch(`${API_ORIGIN}/v1/menus`, {
      method: 'POST',
      headers: {
         'Content-Type': 'application/json',
         Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify(reqBodyCreateMenu),
   });
   if (res.ok) {
      sweetAlert(
         'با موفقیت ثبت شد',
         'لطفا صفحه را رفرش کنید',
         'success',
         () => {
            getAndShowAllMenus();
         },
         'حله'
      );
   } else {
      sweetAlert('مشکلی وجود دارد', 'لطفا جهت اصلاح کلیک کنید', 'error', () => {}, 'ای بابا');
   }
};

const table = document.querySelector('tbody');
table.addEventListener('click', function (e) {
   const event = e.target.closest('.delete-btn');
   if (!event) return;
   const parentEvent = event.closest('tr');

   swal({
      title: 'آیا مطمئن هستید؟',
      text: 'آیا می‌خواهید این عملیات را انجام دهید؟',
      icon: 'warning',
      buttons: {
         cancel: 'خیر',
         confirm: {
            text: 'بله',
            value: true,
         },
      },
      dangerMode: true,
   }).then(value => {
      if (value) {
         fetch(`${API_ORIGIN}/v1/menus/${parentEvent.getAttribute('data-id')}`, {
            method: 'DELETE',
            headers: {
               Authorization: `Bearer ${getToken()}`,
            },
         }).then(res => {
            if (res.ok) {
               getAndShowAllMenus();
               sweetAlert('با موفقیت حذف شد', '', 'success', () => {}, 'حله');
            }
         });
      }
   });
});

export { getAndShowAllMenus, prepareCreateMenus, createMenu };
