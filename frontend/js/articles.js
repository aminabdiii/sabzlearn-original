import { API_ORIGIN } from './config.js';
import { getAndShowAllArticles, paginateItems } from './funcs/shared.js';
import { getUrlParam } from './funcs/utils.js';

window.addEventListener('load', function () {
   const allArticelsContainer = document.querySelector('#allArticelsContainer');
   const articlesPaginationContainer = document.querySelector('.articlesPaginationContainer');
   let currentPage = Number(getUrlParam('page'));

   const dynamicPaginate = function (e) {
      e.preventDefault();
      let event = e.target.closest('#item');
      if (!event) return;
      currentPage = event.getAttribute('data-index');

      console.log(currentPage);

      location.href = `articles.html?page=${currentPage}`;
   };
   articlesPaginationContainer.addEventListener('click', dynamicPaginate);

   getAndShowAllArticles().then(data => {
      const article = paginateItems([...data], 6, articlesPaginationContainer, currentPage);

      article.forEach(article => {
         let date = new Date(article.createdAt);
         const showDate = `${date.getFullYear()}/${date.getMonth()}/${date.getDay()}`;
         allArticelsContainer.insertAdjacentHTML(
            'beforeend',
            `
         <div class="bg-white rounded-lg overflow-hidden flex flex-col justify-between h-full">
               <a href="blog.html?name=${encodeURIComponent(article.shortName)}">
                   <div class="relative w-full h-[168px]">
                       <img src="${API_ORIGIN}/courses/covers/${article.cover}" class="w-full h-full" alt="${article.title}" />
                       <div class="absolute top-0 right-0 w-full blogGradient h-full"></div>
                   </div>
               </a>
               <a href="blog.html?name=${encodeURIComponent(article.shortName)}" class="block px-4.5 pt-8"><h3 class="text-[16.5px] leading-7 font-semibold ">${article.title}</h3></a>
               <div class="px-4.5 pt-2.5 flex flex-col justify-end gap-y-3 h-3/4">
                   <span class="font-medium line-clamp-4 text-slate-500 text-[15px] text-justify leading-6"
                       >${article.description}</span
                   >
                   <div class="flex justify-between items-center text-slate-500 pt-8">
                       <div>
                           <a href="#" class="text-[14px] text-inherit">
                               <i class="fa-regular fa-user text-lg"></i>
                              ${article.creator.name}
                           </a
                           >
                       </div>
                       <div>
                           <span>${showDate}</span>
                           <i class="fa-regular fa-calendar-days"></i>
                       </div>
                   </div>
                   <a
                       href="blog.html?name=${encodeURIComponent(article.shortName)}"
                       class="flex items-center justify-center transition-all duration-300 text-darkColor py-4 border-t-2 border-t-slate-500/font-semibold"
                   >
                       مطالعه مقاله
                       <i class="fa-solid fa-circle-left px-1"></i>
                   </a>
               </div>
         </div>
      `
         );
      });
   });
});
