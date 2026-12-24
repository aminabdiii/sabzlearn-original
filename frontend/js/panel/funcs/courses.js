import { API_ORIGIN } from '../../config.js';
import { getToken } from '../../funcs/utils.js';

const courseTablePanel = document.querySelector('.home-content-products-table tbody');

const getAllCourses = async function () {
   const res = await fetch(`${API_ORIGIN}/v1/courses`, {
      method: 'GET',
   });
   let courses = await res.json();

   courses.forEach((course, index) => {
      courseTablePanel.insertAdjacentHTML(
         'beforeend',
         `
         <tr id="courseID-${course._id}">
            <td>
               ${index + 1}
            </td>
            <td id="id">${course.name}</td>
            <td id="name">
               <a href="#">${course.price === 0 ? 'رایگان' : course.price}</a>
            </td>
            <td id="number">${course.registers}</td>
            <td id="condition">${course.support}</td>
            <td id="price">${course.categoryID.title}</td>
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
               <button type="button" class="btn btn-primary" id="edit-btn">ویرایش</button>
            </td>
            <td>
               <button type="button" class="btn btn-danger" id="delete-btn" data-courseBtn-delete="${
                  index + 1
               }">حذف</button>
            </td>
         </tr>
         `
      );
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
