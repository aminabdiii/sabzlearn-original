import { API_ORIGIN } from '../../config.js';
import { getToken, sweetAlert } from '../../funcs/utils.js';

const getAndShowAllCategory = async function () {
   const categoriesWrapper = document.querySelector('.table tbody');
   categoriesWrapper.innerHTML = '';

   const res = await fetch(`${API_ORIGIN}/v1/category`, {
      method: 'GET',
   });
   const data = await res.json();
   console.log(data);
   data.forEach((category, index) => {
      categoriesWrapper.insertAdjacentHTML(
         'beforeend',
         `
         <tr>
            <td>${index + 1}</td>
            <td>${category.title}</td>
            <td><a href="#">${category.name}</a></td>
            <td>
               <button type="button" class="btn btn-primary edit-btn">ویرایش</button>
            </td>
            <td>
               <button type="button" class="btn btn-danger delete-btn" data-delete-btn="1" onclick="removeCategory('${
                  category._id
               }')">حذف</button>
            </td>
         </tr>
         `
      );
   });
};

const removeCategory = async function (categoryId) {
   swal({
      title: 'آیا از حذف کاربر مطمئن هستید؟',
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
   }).then(async result => {
      if (result) {
         const res = await fetch(`${API_ORIGIN}/v1/category/${categoryId}`, {
            method: 'DELETE',
            headers: {
               Authorization: `Bearer ${getToken()}`,
            },
         });
         console.log(res);

         getAndShowAllCategory();
      } else {
         console.log('عملیات لغو شد');
      }
   });
};

const createCategory = async function () {
   const titleInput = document.querySelector('#titleInput');
   const nameInput = document.querySelector('#nameInput');

   const bodyCreateCategoryReq = {
      title: titleInput.value.trim(),
      name: nameInput.value.trim(),
   };

   const res = await fetch(`${API_ORIGIN}/v1/category`, {
      method: 'POST',
      headers: {
         Authorization: `Bearer ${getToken()}`,
         'Content-Type': 'application/json',
      },
      body: JSON.stringify(bodyCreateCategoryReq),
   });
   console.log(res);
   if (res.ok) {
      sweetAlert(
         'دسته بندی با موفقیت اضافه شد',
         '',
         'success',
         () => {
            getAndShowAllCategory();
         },
         'خیلی هم عالی'
      );
   } else {
      sweetAlert('مشکلی در اطلاعات شما وجود دارد', '', 'error', () => {}, ' ای بابا ');
   }
};

export { getAndShowAllCategory, removeCategory, createCategory };
