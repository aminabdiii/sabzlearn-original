import { getAllCourses, removeCourses } from './funcs/courses.js';

window.addEventListener('load', function () {
   getAllCourses().then(courses => removeCourses(courses));
});
