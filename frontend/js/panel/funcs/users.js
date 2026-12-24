import { API_ORIGIN } from '../../config.js';
import { getToken, sweetAlert } from '../../funcs/utils.js';
import { bindEditButton, escapeText } from './editDialog.js';

const usersList = document.querySelector('.table tbody');
const getAndShowAllUsers = async function () {
   usersList.innerHTML = '';
   const res = await fetch(`${API_ORIGIN}/v1/users`, {
      method: 'GET',
      headers: {
         Authorization: `Bearer ${getToken()}`,
      },
   });
   const users = await res.json();

   console.log(users);

   users.forEach((user, index) => {
      let userRole = user.role === 'ADMIN';
      usersList.insertAdjacentHTML(
         'beforeend',
         `
         <tr data-userID="${user._id}">
            <td>${index + 1}</td>
            <td>${escapeText(user.name)}</td>
            <td>${escapeText(user.phone)}</td>
            <td>${escapeText(user.email)}</td>
            <td>${escapeText(user.username)}</td>
            <td class="${userRole ? 'font-bold' : ''}">${userRole ? 'ادمین' : 'کاربر عادی'}</td>
            <td>
               <button type="button" class="btn btn-primary edit-btn" data-edit>ویرایش</button>
            </td>
            <td>
               <button type="button" onclick="changeRole('${user._id}')"
               class="btn btn-primary edit-btn">تغییر نقش</button>
            </td>
            <td>
               <button type="button" class="btn btn-danger delete-btn">حذف</button>
            </td>
            <td>
               <button type="button" class="btn btn-danger ban-btn">
               بن
               </button>
            </td>
         </tr>
         `
      );
      bindEditButton(usersList.lastElementChild, () => ({
         title: 'ویرایش کاربر',
         path: `users/${user._id}`,
         refresh: getAndShowAllUsers,
         fields: [
            { name: 'name', label: 'نام و نام خانوادگی', value: user.name, minlength: 3, maxlength: 40, required: '' },
            { name: 'username', label: 'نام کاربری', value: user.username, required: '' },
            { name: 'phone', label: 'شماره همراه', value: user.phone, type: 'tel', required: '' },
            { name: 'email', label: 'ایمیل', value: user.email, type: 'email', required: '' },
            { name: 'password', label: 'رمز عبور جدید (اختیاری)', type: 'password', minlength: 8,
               autocomplete: 'new-password' },
         ],
      }));
   });
};
//? Handle remove user
usersList.addEventListener('click', function (e) {
   const event = e.target.closest('.delete-btn');
   if (!event) return;
   const userInfoID = event.closest('tr').getAttribute('data-userID');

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
   }).then(async value => {
      if (value) {
         const res = await fetch(`${API_ORIGIN}/v1/users/${userInfoID}`, {
            method: 'DELETE',
            headers: {
               Authorization: `Bearer ${getToken()}`,
            },
         });
         if (res.ok) {
            sweetAlert(
               'حساب کاربر مورد نظر با موفقیت حذف شد!',
               '',
               'success',
               () => {
                  getAndShowAllUsers();
               },
               'اوکی'
            );
         }
      }
   });
});
//? Handle remove user

//? Handle ban user
usersList.addEventListener('click', function (e) {
   const event = e.target.closest('.ban-btn');
   if (!event) return;
   const userInfoID = event.closest('tr').getAttribute('data-userID');
   swal({
      title: ' برای بن کردن اطمینان دارید؟',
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
   }).then(async value => {
      if (value) {
         const res = await fetch(`${API_ORIGIN}/v1/users/ban/${userInfoID}`, {
            method: 'PUT',
            headers: {
               Authorization: `Bearer ${getToken()}`,
            },
         });
         console.log(res);
         if (res.ok) {
            sweetAlert('حساب کاربر مورد نظر با موفقیت بن شد!', '', 'success', () => {}, 'اوکی');
         }
      }
   });
});
//? Handle ban user

const signInUserInPanel = function () {
   const nameInput = document.querySelector('#nameInput');
   const userNameInput = document.querySelector('#userNameInput');
   const emailInput = document.querySelector('#emailInput');
   const phoneInput = document.querySelector('#phoneInput');
   const passwordInput = document.querySelector('#passwordInput');

   const newUserInfos = {
      name: nameInput.value.trim(),
      username: userNameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      password: passwordInput.value.trim(),
      confirmPassword: passwordInput.value.trim(),
   };

   fetch(`${API_ORIGIN}/v1/auth/register`, {
      method: 'POST',
      headers: {
         'Content-Type': 'application/json',
      },
      body: JSON.stringify(newUserInfos),
   }).then(res => {
      console.log(res);
      if (res.status === 201) {
         sweetAlert(
            'با موفقیت ثبت شد',
            'ثبت نام کاربر موفقیت آمیز بود',
            'success',
            () => {
               getAndShowAllUsers();
            },
            'باشه'
         );
      } else if (res.status === 409) {
         sweetAlert('اطلاعات وارد شده تکراری است', 'برای اصلاح اطلاعات کلیک کنید', 'error', () => {}, 'باشه');
      } else if (res.status === 403) {
         sweetAlert('این شماره تلفن بن شده است', 'شماره تلفن دیگری وارد کنید', 'error', () => {}, 'اوکی :(');
      }
      return res.json();
   });
};

const changeRole = function (userID) {
   console.log(userID);
   sweetAlert(
      'آیا برای تغییر نقش این کاربر اطمینان دارید؟',
      '',
      'warning',
      result => {
         if (result) {
            swal({
               title: 'نقش کاربر را وارد نمایید',
               content: 'input',
               buttons: 'ثبت',
            }).then(async role => {
               const newRoleInfos = {
                  role: role,
                  id: userID,
               };
               const res = await fetch(`${API_ORIGIN}/v1/users/role`, {
                  method: 'PUT',
                  headers: {
                     Authorization: `Bearer ${getToken()}`,
                     'Content-Type': 'application/json',
                  },
                  body: JSON.stringify(newRoleInfos),
               });
               const data = await res.json();
               console.log(res);
               console.log(data);
               if (res.ok) {
                  sweetAlert(
                     'تغییر نقش موفقیت آمیز بود',
                     '',
                     'success',
                     () => {
                        getAndShowAllUsers();
                     },
                     'خیلی هم عالی'
                  );
               }
            });
         }
      },
      ['خیر', 'بله']
   );
};

export { getAndShowAllUsers, signInUserInPanel, changeRole };
