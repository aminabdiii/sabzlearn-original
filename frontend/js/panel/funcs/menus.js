import { API_ORIGIN } from '../../config.js';
import { getToken, sweetAlert } from './../../funcs/utils.js';
import { bindEditButton, escapeText } from './editDialog.js';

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
            <td>${escapeText(menu.title)}</td>
            <td><a href="#">${escapeText(menu.href)}</a></td>
            <td>${escapeText(menu.parent?.title ?? '---')} </td>
            <td>
               <button type="button" class="btn btn-primary edit-btn" data-edit>ویرایش</button>
            </td>
            <td>
               <button type="button" class="btn btn-danger delete-btn" data-delete-btn="${
                  index + 1
               }">حذف</button>
            </td>
         </tr>
         `
      );
      bindEditButton(containerMenus.lastElementChild, () => ({
         title: 'ویرایش منو',
         path: `menus/${menu._id}`,
         refresh: getAndShowAllMenus,
         fields: [
            { name: 'title', label: 'عنوان منو', value: menu.title, required: '' },
            { name: 'href', label: 'لینک منو', value: menu.href, required: '' },
            { name: 'parent', label: 'منوی والد', value: menu.parent?._id,
               options: [['', 'بدون والد'], ...data.filter(item => item._id !== menu._id)
                  .map(item => [item._id, item.title])] },
         ],
      }));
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
