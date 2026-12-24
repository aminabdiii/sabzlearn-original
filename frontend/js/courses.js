import { getAndShowAllCourses, paginateItems, createHtmlTemplate } from './funcs/shared.js';
import { getUrlParam } from './funcs/utils.js';

window.addEventListener('load', function () {
   const allCoursesContainer = document.querySelector('#allCoursesContainer');
   const coursePaginationContainer = document.querySelector('.coursePaginationContainer');
   let currentPage = Number(getUrlParam('page'));

   const dynamicPaginate = function (e) {
      e.preventDefault();
      let event = e.target.closest('#item');
      if (!event) return;
      currentPage = event.getAttribute('data-index');

      console.log(currentPage);

      location.href = `courses.html?page=${currentPage}`;
   };
   coursePaginationContainer.addEventListener('click', dynamicPaginate);

   getAndShowAllCourses().then(data => {
      console.log(data);
      const course = paginateItems([...data], 6, coursePaginationContainer, currentPage);

      createHtmlTemplate('grid', allCoursesContainer, [...course], () => {});
   });
});
