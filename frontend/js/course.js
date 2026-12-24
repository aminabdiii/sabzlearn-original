import { getCourseDetails, getAndShowRelatedCourse, commentCourse } from './funcs/shared.js';

window.addEventListener('load', function () {
   getCourseDetails();
   getAndShowRelatedCourse();

   const submitCommentBtn = document.querySelector('#submitCommentBtn');
   submitCommentBtn.addEventListener('click', commentCourse);
});
