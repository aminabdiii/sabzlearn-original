import { API_ORIGIN } from '../../config.js';
import { getToken, sweetAlert } from '../../funcs/utils.js';

const getAndShowAllComments = async function () {
   const listTableComment = document.querySelector('.table tbody');
   listTableComment.innerHTML = '';
   const res = await fetch(`${API_ORIGIN}/v1/comments`, {
      method: 'GET',
   });
   const comments = await res.json();

   comments.forEach((comment, index) => {
      listTableComment.insertAdjacentHTML(
         'beforeend',
         `
         <tr>
            <td class="${comment.answer ? '!bg-emerald-400' : '!bg-red-400'} text-white">${index + 1}</td>
            <td>${comment.creator.name}</td>
            <td>${comment.course.name}</td>
            <td>${comment.createdAt.slice(0, 10)}</td>
            <td>${comment.score}</td>
            <td>
               <button type="button" class="btn btn-primary edit-btn" onclick="showCommentBodyInSwal('${
                  comment.body
               }')">مشاهده</button>
            </td>
            <td>
               <button type="button" onclick="answerTheComment('${comment._id}')"
               class="btn btn-primary edit-btn !bg-emerald-400 !border-emerald-400">پاسخ</button>
            </td>
            <td>
               <button type="button" onclick="acceptComment('${comment._id}')"
               class="btn btn-primary edit-btn !bg-cyan-400 !border-cyan-400">تایید</button>
            </td>
            <td>
               <button type="button" onclick="rejectComment('${comment._id}')"
               class="btn btn-primary edit-btn !bg-red-400 !border-red-400">رد</button>
            </td>
            <td>
               <button type="button" onclick="removeComment('${comment._id}')"
               class="btn btn-danger delete-btn">حذف</button>
            </td>

         </tr>
         `
      );
   });
};

const showCommentBodyInSwal = function (bodyMessage) {
   sweetAlert(bodyMessage, '', '', () => {}, 'اوکی');
};

const acceptComment = async function (commentID) {
   swal({
      title: 'آیا از تایید کامنت کاربر اطمینان دارید؟',
      icon: 'warning',
      buttons: ['خیر', 'بله'],
      dangerMode: true,
   }).then(async result => {
      if (result) {
         const res = await fetch(`${API_ORIGIN}/v1/comments/accept/${commentID}`, {
            method: 'PUT',
            headers: {
               Authorization: `Bearer ${getToken()}`,
            },
         });
         if (res.ok) {
            sweetAlert(
               'کامنت مورد نظر با موفقیت تایید شد',
               '',
               'success',
               () => {
                  getAndShowAllComments();
               },
               'خیلی هم عالی'
            );
         }
      }
   });
};

const rejectComment = async function (commentID) {
   swal({
      title: 'آیا از رد کامنت کاربر اطمینان دارید؟',
      icon: 'warning',
      buttons: ['خیر', 'بله'],
      dangerMode: true,
   }).then(async result => {
      if (result) {
         const res = await fetch(`${API_ORIGIN}/v1/comments/reject/${commentID}`, {
            method: 'PUT',
            headers: {
               Authorization: `Bearer ${getToken()}`,
            },
         });
         if (res.ok) {
            sweetAlert(
               'کامنت مورد نظر با موفقیت رد شد',
               '',
               'success',
               () => {
                  getAndShowAllComments();
               },
               'خیلی هم عالی'
            );
         }
      }
   });
};

const answerTheComment = function (commentID) {
   swal({
      title: 'متن پاسخ را وارد نمایید:',
      content: 'input',
      buttons: 'ثبت پاسخ',
   }).then(async body => {
      if (body) {
         const res = await fetch(`${API_ORIGIN}/v1/comments/answer/${commentID}`, {
            method: 'POST',
            headers: {
               Authorization: `Bearer ${getToken()}`,
               'Content-Type': 'application/json',
            },
            body: JSON.stringify({ body }),
         });
         if (res.ok) {
            sweetAlert(
               'پاسخ شما به کاربر با موفقیت ثبت شد',
               '',
               'success',
               () => {
                  getAndShowAllComments();
               },
               'اوکی'
            );
         }
      }
   });
};

const removeComment = function (commentID) {
   swal({
      title: 'آیا از حذف کامنت کاربر اطمینان دارید؟',
      icon: 'warning',
      buttons: ['خیر', 'بله'],
      dangerMode: true,
   }).then(async result => {
      if (result) {
         const res = await fetch(`${API_ORIGIN}/v1/comments/${commentID}`, {
            method: 'DELETE',
            headers: {
               Authorization: `Bearer ${getToken()}`,
            },
         });
         console.log(res);
         if (res.ok) {
            sweetAlert(
               'کامنت مورد نظر با موفقیت حذف شد',
               '',
               'success',
               () => {
                  getAndShowAllComments();
               },
               'خیلی هم عالی'
            );
         }
      }
   });
};

export {
   getAndShowAllComments,
   showCommentBodyInSwal,
   acceptComment,
   rejectComment,
   answerTheComment,
   removeComment,
};
