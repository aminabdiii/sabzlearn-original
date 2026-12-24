import { API_ORIGIN } from '../../config.js';
import { getToken, sweetAlert } from '../../funcs/utils.js';

let categoryID = 0;
let status = 'start';
let courseCover = '';

const prepaleNewCourses = async function () {
   const selectBoxCategoryNewCourse = document.querySelector('#selectBoxCategoryNewCourse');
   const statePresale = document.querySelector('#state-presale');
   const stateStart = document.querySelector('#state-start');
   const courseImage = document.querySelector('#course-image');

   const res = await fetch(`${API_ORIGIN}/v1/category`, { method: 'GET' });
   const categories = await res.json();
   console.log(categories);

   categories.forEach(category => {
      selectBoxCategoryNewCourse.insertAdjacentHTML(
         'beforeend',
         `<option value="${category._id}"> ${category.title} </option>`
      );
   });

   selectBoxCategoryNewCourse.addEventListener('change', function (e) {
      categoryID = e.target.value;
      console.log(categoryID);
   });

   statePresale.addEventListener('change', e => (status = e.target.value));
   stateStart.addEventListener('change', e => (status = e.target.value));

   courseImage.addEventListener('change', e => (courseCover = e.target.files[0]));
};

const createNewCourse = async function () {
   const courseName = document.querySelector('#course-name');
   console.log(courseName);
   const courseDescription = document.querySelector('#course-description');
   const courseShortName = document.querySelector('#course-shortName');
   const coursePrice = document.querySelector('#course-price');
   const courseSupport = document.querySelector('#course-support');

   const formData = new FormData();
   formData.append('name', courseName.value.trim());
   formData.append('description', courseDescription.value.trim());
   formData.append('shortName', courseShortName.value.trim());
   formData.append('categoryID', categoryID);
   formData.append('price', coursePrice.value.trim());
   formData.append('support', courseSupport.value.trim());
   formData.append('status', status);
   formData.append('cover', courseCover);

   const res = await fetch(`${API_ORIGIN}/v1/courses`, {
      method: 'POST',
      headers: {
         Authorization: `Bearer ${getToken()}`,
      },
      body: formData,
   });

   if (res.ok) {
      sweetAlert('دوره جدید با موفقیت ثبت شد', '', 'success', () => {}, 'اوکی');
   } else {
      sweetAlert('مشکلی در اطلاعات شما وجود دارد', '', 'error', () => {}, 'ای بابا');
   }
};

export { createNewCourse, prepaleNewCourses };
