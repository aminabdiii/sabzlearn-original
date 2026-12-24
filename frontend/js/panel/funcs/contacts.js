import { API_ORIGIN } from '../../config.js';
import { getToken, sweetAlert } from '../../funcs/utils.js';

const getAndShowAllContacts = async function () {
   const contactsListWrapper = document.querySelector('.table tbody');
   contactsListWrapper.innerHTML = '';
   const res = await fetch(`${API_ORIGIN}/v1/contact`, {
      method: 'GET',
   });
   const contacts = await res.json();

   contacts.forEach((contact, index) => {
      contactsListWrapper.insertAdjacentHTML(
         'beforeend',
         `
         <tr>
            <td class="${contact.answer ? '!bg-emerald-400' : '!bg-red-400'} text-white">${index + 1}</td>
            <td>${contact.name}</td>
            <td>${contact.email}</td>
            <td>${contact.phone}</td>
            <td>${contact.createdAt.slice(0, 10)}</td>
            <td>
               <button type="button" class="btn btn-primary edit-btn" onclick="showUserMessage('${
                  contact.body
               }')" >مشاهده</button>
            </td>
            <td>
               <button type="button" class="btn btn-primary edit-btn !bg-cyan-400 !border-cyan-400" onclick="replyToTheUser('${
                  contact.email
               }')">
                  پاسخ
               </button>
            </td>
            <td>
               <button type="button" class="btn btn-danger delete-btn" onclick="deleteUserMessage('${
                  contact._id
               }')">حذف</button>
            </td>

         </tr>
         `
      );
   });

   console.log(contacts);
};

const showUserMessage = function (userMessage) {
   sweetAlert(userMessage, '', '', () => {}, 'اوکی');
};

const replyToTheUser = function (userEmail) {
   swal({
      title: 'متن خود را جهت پاسخ به کاربر وارد کنید',
      content: 'input',
      button: 'ثبت پاسخ',
   }).then(async inputResult => {
      if (inputResult) {
         const userAnswerInfos = {
            email: userEmail,
            answer: inputResult,
         };
         const res = await fetch(`${API_ORIGIN}/v1/contact/answer`, {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json',
               Authorization: `Bearer ${getToken()}`,
            },
            body: JSON.stringify(userAnswerInfos),
         });

         res.ok &&
            sweetAlert(
               'پیغام با موفقیت ثبت شد',
               '',
               'success',
               () => {
                  getAndShowAllContacts();
               },
               'اوکی'
            );
      }
   });
};

const deleteUserMessage = async function (messageID) {
   swal({
      title: 'آیا از حذف این پیغام مطمئن هستید؟',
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
         const res = await fetch(`${API_ORIGIN}/v1/contact/${messageID}`, {
            method: 'DELETE',
            headers: {
               Authorization: `Bearer ${getToken()}`,
            },
         });
         if (res.ok) {
            sweetAlert(
               'پیغام مورد نظر با موفقیت حذف شد',
               '',
               'success',
               () => {
                  getAndShowAllContacts();
               },
               'خیلی هم عالی'
            );
         }
      } else {
         console.log('عملیات لغو شد');
      }
   });
};

export { getAndShowAllContacts, showUserMessage, replyToTheUser, deleteUserMessage };
