import { API_ORIGIN } from '../../config.js';
import { getToken } from '../../funcs/utils.js';
import { bindEditButton, escapeText, getEditOptions } from './editDialog.js';

const courseTablePanel = document.querySelector('.home-content-products-table tbody');

const getAllCourses = async function () {
   const res = await fetch(`${API_ORIGIN}/v1/courses`, {
      method: 'GET',
   });
   if (!res.ok) throw new Error('دوره‌ها بارگذاری نشدند.');
   const courses = await res.json();
   courseTablePanel.replaceChildren();

   courses.forEach((course, index) => {
      courseTablePanel.insertAdjacentHTML(
         'beforeend',
         `
         <tr id="courseID-${course._id}">
            <td>
               ${index + 1}
            </td>
            <td id="id">${escapeText(course.name)}</td>
            <td id="name">
               <a href="#">${course.price === 0 ? 'رایگان' : course.price}</a>
            </td>
            <td id="number">${course.registers}</td>
            <td id="condition">${escapeText(course.support)}</td>
            <td id="price">${escapeText(course.categoryID?.title)}</td>
            <td id="price">
               ${Array(5 - course.courseAverageScore)
                  .fill(0)
                  .map(() => {
                     return '<i class="bi bi-star text-yellow-400"></i>';
                  })
                  .join('')}

               ${Array(course.courseAverageScore)
                  .fill(0)
                  .map(() => {
                     return `<i class="bi bi-star-fill text-yellow-400"></i>`;
                  })
                  .join('')}
            </td>

            <td id="price">${course.isComplete === 0 ? 'در حال برگزاری' : 'تکمیل شده'}</td>

            <td>
               <button type="button" class="btn btn-primary" data-edit>ویرایش</button>
            </td>
            <td>
               <button type="button" class="btn btn-danger" id="delete-btn" data-courseBtn-delete="${
                  index + 1
               }">حذف</button>
            </td>
         </tr>
         `
      );
      bindEditButton(courseTablePanel.lastElementChild, async () => ({
         title: 'ویرایش دوره',
         path: `courses/${course._id}`,
         multipart: true,
         refresh: async () => removeCourses(await getAllCourses()),
         fields: [
            { name: 'name', label: 'نام دوره', value: course.name, required: '' },
            { name: 'description', label: 'توضیحات', value: course.description, type: 'textarea', required: '' },
            { name: 'shortName', label: 'نام کوتاه', value: course.shortName, required: '' },
            { name: 'categoryID', label: 'دسته‌بندی', value: course.categoryID?._id, required: '',
               options: await getEditOptions('category', 'title') },
            { name: 'price', label: 'قیمت', value: course.price, type: 'number', min: 0, required: '' },
            { name: 'discount', label: 'درصد تخفیف', value: course.discount ?? 0, type: 'number', min: 0, max: 100, step: 'any', required: '' },
            { name: 'support', label: 'پشتیبانی', value: course.support },
            { name: 'status', label: 'وضعیت فروش', value: course.status ?? 'start',
               options: [['start', 'شروع شده'], ['presell', 'پیش‌فروش']], required: '' },
            { name: 'isComplete', label: 'وضعیت برگزاری', value: course.isComplete ?? 0,
               options: [[0, 'در حال برگزاری'], [1, 'تکمیل شده']], required: '' },
            { name: 'cover', label: 'تصویر جایگزین (اختیاری)', type: 'file', accept: 'image/jpeg,image/png,image/webp' },
         ],
      }));
   });

   return courses;
};

const removeCourses = function (courses) {
   const deleteBtn = document.querySelectorAll('#delete-btn');
   deleteBtn.forEach((btn, i) => {
      btn.addEventListener('click', function (e) {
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
               const courseID = courses[i]._id;

               fetch(`${API_ORIGIN}/v1/courses/${courseID}`, {
                  method: 'DELETE',
                  headers: {
                     Authorization: `Bearer ${getToken()}`,
                  },
               })
                  .then(res => res.json())
                  .then(courses => console.log(courses));
               document.querySelector(`#courseID-${courseID}`).remove();
            } else {
               // اگر کاربر روی دکمه "خیر" کلیک کرد، هیچ عملیاتی انجام نمی شود
               console.log('عملیات لغو شد.');
            }
         });
      });
   });
};

export { getAllCourses, removeCourses };
