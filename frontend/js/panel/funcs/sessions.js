import { API_ORIGIN } from '../../config.js';
import { getToken, sweetAlert } from '../../funcs/utils.js';
import { bindEditButton, escapeText, getEditOptions } from './editDialog.js';

let freeOrNotFree = 1;
let courseID = undefined;
let sessionVideo = '';

const getAndShowAllCourseSession = async function () {
   const courseSessionsList = document.querySelector('.table tbody');
   courseSessionsList.innerHTML = '';

   const res = await fetch(`${API_ORIGIN}/v1/courses/sessions`, {
      method: 'GET',
   });
   const sessions = await res.json();

   console.log(sessions);

   sessions.forEach((session, index) => {
      courseSessionsList.insertAdjacentHTML(
         'beforeend',
         `
         <tr>
            <td>${index + 1}</td>
            <td>${escapeText(session.title)}</td>
            <td>${escapeText(session.course?.name)}</td>
            <td>${session.createdAt.slice(0, 10).replaceAll('-', '/')}</td>
            <td>${session.free ? 'رایگان' : 'غیر رایگان'}</td>
            <td >${escapeText(session.time)}</td>
            <td>
               <button type="button" class="btn btn-primary edit-btn" data-edit>ویرایش</button>
            </td>
            <td>
               <button type="button" class="btn btn-danger delete-btn" onclick="deleteSession('${
                  session._id
               }')">حذف</button>
            </td>
         </tr>
         `
      );
      bindEditButton(courseSessionsList.lastElementChild, async () => ({
         title: 'ویرایش جلسه',
         path: `courses/sessions/${session._id}`,
         multipart: true,
         refresh: getAndShowAllCourseSession,
         fields: [
            { name: 'title', label: 'عنوان جلسه', value: session.title, required: '' },
            { name: 'course', label: 'دوره', value: session.course?._id, required: '',
               options: await getEditOptions('courses', 'name') },
            { name: 'time', label: 'مدت جلسه', value: session.time, type: 'number', min: 0, required: '' },
            { name: 'free', label: 'نوع دسترسی', value: session.free, required: '',
               options: [[0, 'غیررایگان'], [1, 'رایگان']] },
            { name: 'video', label: 'ویدیوی جایگزین (اختیاری)', type: 'file', accept: 'video/mp4,video/webm,video/mpeg' },
         ],
      }));
   });
};

const prepaleCreateSession = async function () {
   const free = document.querySelector('#free');
   const notFree = document.querySelector('#not-free');
   const selectCourse = document.querySelector('#select-course');
   const courseVideoElem = document.querySelector('#video');

   free.addEventListener('change', e => (freeOrNotFree = e.target.value));
   notFree.addEventListener('change', e => (freeOrNotFree = e.target.value));

   const res = await fetch(`${API_ORIGIN}/v1/courses`, {
      method: 'GET',
   });
   const courses = await res.json();

   courses.forEach(course => {
      selectCourse.insertAdjacentHTML(
         'beforeend',
         `
            <option value="${course._id}">${course.name}</option>
         `
      );
   });

   selectCourse.addEventListener('change', e => (courseID = e.target.value));

   courseVideoElem.addEventListener('change', e => (sessionVideo = e.target.files[0]));
};

const createSession = async function () {
   const TitleSessionInput = document.querySelector('#titleSessionInput');
   const timeSessionInput = document.querySelector('#timeSessionInput');

   const formData = new FormData();
   formData.append('video', sessionVideo);
   formData.append('title', TitleSessionInput.value.trim());
   formData.append('time', timeSessionInput.value.trim());
   formData.append('free', freeOrNotFree);

   const res = await fetch(`${API_ORIGIN}/v1/courses/${courseID}/sessions`, {
      method: 'POST',
      headers: {
         Authorization: `Bearer ${getToken()}`,
      },
      body: formData,
   });
   const data = await res.json();
   console.log(res);
   console.log(data);

   if (res.ok) {
      sweetAlert(
         'جلسه مورد نظر با موفقیت ایجاد شد',
         '',
         'success',
         () => {
            getAndShowAllCourseSession();
         },
         'خیلی هم عالی'
      );
   } else {
      sweetAlert('متاسفانه مشکلی وجود دارد', '', 'error', () => {}, 'ای بابا');
   }

   console.log(sessionVideo);
   console.log(TitleSessionInput.value);
   console.log(timeSessionInput.value);
   console.log(freeOrNotFree);
};

const deleteSession = function (sessionID) {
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
         const res = await fetch(`${API_ORIGIN}/v1/courses/sessions/${sessionID}`, {
            method: 'DELETE',
            headers: {
               Authorization: `Bearer ${getToken()}`,
            },
         });
         if (res.ok) {
            sweetAlert(
               'جلسه مورد نظر با موفقیت حذف شد',
               '',
               'success',
               () => {
                  getAndShowAllCourseSession();
               },
               'خیلی هم عالی'
            );
         }
      }
   });
};

export { getAndShowAllCourseSession, prepaleCreateSession, createSession, deleteSession };
