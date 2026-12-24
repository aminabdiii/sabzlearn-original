import { createNewCourse, prepaleNewCourses } from './funcs/createCourse.js';

window.addEventListener('load', function () {
   const createCourseBtn = this.document.querySelector('#create-course-btn');

   prepaleNewCourses();

   createCourseBtn.addEventListener('click', function (e) {
      e.preventDefault();
      createNewCourse();
   });
});
