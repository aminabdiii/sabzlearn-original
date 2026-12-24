import { getMe } from './auth.js';
import { isLogin, getUrlParam, getToken, sweetAlert } from './utils.js';

const showUserNameNavbar = function () {
   const navBarProfileBox = document.querySelector('#navBarProfileBox');
   const navBarProfileName = document.querySelector('#navBarProfileName');
   const isUserLogin = isLogin();
   if (isUserLogin) {
      // navBarProfileName.innerHTML = ;
      getMe().then(data => {
         navBarProfileName.textContent = data.name;
         if (data.role === 'ADMIN') navBarProfileBox.href = 'panel/main/index.html';
      });
      navBarProfileBox.removeAttribute('href');
   } else {
      navBarProfileName.innerHTML = 'ورود / ثبت نام';
      navBarProfileBox.setAttribute('href', 'login.html');
   }
};

const getMenuPageUrl = function (href) {
   const parts = (href || '').split('/').filter(Boolean);
   const slug = parts.at(-1);

   if (parts[0] === 'category-info') {
      return `category.html?cat=${encodeURIComponent(slug === 'python' ? 'py' : slug)}&page=1`;
   }
   if (parts[0] === 'course-info') return `course.html?name=${encodeURIComponent(slug)}`;
   return '#';
};

const renderTopbarMenus = async function () {
   const topbarList = document.querySelector('#topbarList');
   topbarList.innerHTML = '';

   const res = await fetch('http://localhost:4000/v1/menus/topbar', {
      method: 'GET',
   });
   const topbarMenus = await res.json();
   // console.log(topbarMenus);

   const shuffle = topbarMenus.sort(() => 0.5 - Math.random());
   // console.log(shuffle);
   shuffle.splice(0, 6).forEach(data => {
      topbarList.innerHTML += `<li><a href="${getMenuPageUrl(data.href)}" class="p-4">${data.title}</a></li>`;
   });
};

const getAndShowLastCourses = async function () {
   const coursesContainer = document.querySelector('#coursesContainer');
   coursesContainer.innerHTML = '';

   const res = await fetch('http://localhost:4000/v1/courses', {
      method: 'GET',
   });
   const courses = await res.json();
   console.log(courses);
   courses.slice(0, 6).map(course => {
      coursesContainer.insertAdjacentHTML(
         'beforeend',
         `
               <section class="bg-white rounded-2xl overflow-hidden flex flex-col justify-between relative">
                   <a href="course.html?name=${encodeURIComponent(course.shortName)}" class="block w-full">
                       <div class="w-full">
                           <img
                               src="http://localhost:4000/courses/covers/${course.cover}"
                               alt="${course.name}"
                               class="rounded-b-2xl w-[299px] h-[168.188px]"
                           />
                       </div>
                   </a>

                   <div class="flex flex-col gap-y-3 pt-2 px-4.5 h-24">
                           <a href="course.html?name=${encodeURIComponent(course.shortName)}">
                               <h4 class="font-semibold leading-7 line-clamp-2 inline">
                                   ${course.name}
                               </h4></a
                           >
                           <p class="line-clamp-2 text-[15px] opacity-70 font-medium leading-6">
                               ${course.description}
                           </p>
                       </div>

                   <div class="pb-2 pt-3 px-4.5">
                       <div class="flex justify-between items-center pt-8 pb-3 border-b">
                           <a href="#" class="flex items-center gap-x-1 text-base text-slate-500">
                               <i class="fa-regular fa-user text-lg"></i>
                               ${course.creator}
                           </a>
                           <span class="text-yellow-400 text-lg">
                               ${course.courseAverageScore + '.0'}
                               <i class="fa-solid fa-star"></i>
                           </span>
                       </div>
                       <div class="flex justify-between py-2">
                           <span class="text-sm flex items-center gap-x-0.5 text-slate-500">
                               <i class="bi bi-people text-xl"></i>
                               ${course.registers}
                           </span>
                           <div class="flex items-center gap-x-6">
                              ${
                                 course.price > 0 && course.discount
                                    ? `
                                       <span class="text-primaryColor font-bold text-xl">
                                       ${(
                                          course.price -
                                          (course.price * course.discount) / 100
                                       ).toLocaleString()}
                                       </span>
                                          `
                                    : ''
                              }
                              <span class="${
                                 course.price > 0 && course.discount
                                    ? 'text-gray-300 font-bold text-lg line-through'
                                    : 'text-primaryColor font-bold text-xl'
                              } "> ${course.price === 0 ? 'رایگان' : course.price.toLocaleString()} </span>
                           </div>
                       </div>
                   </div>
            ${
               course.discount && course.price !== 0
                  ? `
            <span class="absolute top-5 right-5 bg-red-500 text-white px-3 py-1 rounded-full font-bold animate-bounce text-lg">
                  ${course.discount}%
            </span>
                  `
                  : ''
            }
               </section>
      `
      );
   });

   return courses;
};

const getAndShowPopularCourses = async function () {
   const containerPopularCourses = document.querySelector('#containerPopularCourses');
   containerPopularCourses.innerHTML = '';
   const res = await fetch('http://localhost:4000/v1/courses/popular', {
      method: 'GET',
   });
   const popularCoursesData = await res.json();

   popularCoursesData.map(course => {
      console.log(course);
      // console.log(course);
      containerPopularCourses.insertAdjacentHTML(
         'beforeend',
         `
         <div class="swiper-slide !w-auto">
         <section class="bg-white rounded-2xl overflow-hidden flex flex-col justify-between w-[297.500px] h-[400.987px] relative">
          <a href="course.html?name=${course.shortName}" class="block w-full">
              <div class="w-full">
                  <img
                      src="http://localhost:4000/courses/covers/${course.cover}"
                      alt="${course.name}"
                      class="rounded-b-2xl w-[299px] h-[168.188px]"
                  />
              </div>
          </a>

          <div class="flex flex-col gap-y-3 pt-2 px-4.5 h-24">
                  <a href="course.html?name=${course.shortName}">
                      <h4 class="font-semibold leading-7 line-clamp-2 inline">
                          ${course.name}
                      </h4></a
                  >
                  <p class="line-clamp-2 text-[15px] opacity-70 font-medium leading-6">
                      ${course.description}
                  </p>
              </div>

          <div class="pb-2 pt-3 px-4.5">
              <div class="flex justify-between items-center pt-8 pb-3 border-b">
                  <a href="#" class="flex items-center gap-x-1 text-base text-slate-500">
                      <i class="fa-regular fa-user text-lg"></i>
                      ${course.creator}
                  </a>
                  <span class="text-yellow-400 text-lg">
                      ${course.courseAverageScore + '.0'}
                      <i class="fa-solid fa-star"></i>
                  </span>
              </div>
              <div class="flex justify-between py-2">
                  <span class="text-sm flex items-center gap-x-0.5 text-slate-500">
                      <i class="bi bi-people text-xl"></i>
                      ${course.registers}
                  </span>
                  <div class="flex items-center gap-x-6">
                     ${
                        course.price > 0 && course.discount
                           ? `
                              <span class="text-primaryColor font-bold text-xl">
                              ${(course.price - (course.price * course.discount) / 100).toLocaleString()}
                              </span>
                                 `
                           : ''
                     }
                     <span class="${
                        course.price > 0 && course.discount
                           ? 'text-gray-300 font-bold text-lg line-through'
                           : 'text-primaryColor font-bold text-xl'
                     } "> ${course.price === 0 ? 'رایگان' : course.price.toLocaleString()} </span>
                     </div>
              </div>
          </div>
          ${
             course.discount && course.price !== 0
                ? `
            <span class="absolute top-5 right-5 bg-red-500 text-white px-3 py-1 rounded-full font-bold animate-bounce text-lg">
                  ${course.discount}%
            </span>
                  `
                : ''
          }
      </section>
         </div>
      `
      );
   });
};

const getAndShowPresaleCourses = async function () {
   const containerPresaleCourses = document.querySelector('#containerPresaleCourses');
   containerPresaleCourses.innerHTML = '';

   const res = await fetch('http://localhost:4000/v1/courses/presell', {
      method: 'GET',
   });
   const presaleCourses = await res.json();

   presaleCourses.map(course => {
      containerPresaleCourses.insertAdjacentHTML(
         'beforeend',
         `
         <div class="swiper-slide !w-auto">
         <section class="bg-white rounded-2xl overflow-hidden flex flex-col justify-between w-[297.500px] h-[400.987px] relative">
          <a href="course.html?name=${course.shortName}" class="block w-full">
              <div class="w-full">
                  <img
                      src="http://localhost:4000/courses/covers/${course.cover}"
                      alt="${course.name}"
                      class="rounded-b-2xl w-[299px] h-[168.188px]"
                  />
              </div>
          </a>

          <div class="flex flex-col gap-y-3 pt-2 px-4.5 h-24">
                  <a href="course.html?name=${course.shortName}">
                      <h4 class="font-semibold leading-7 line-clamp-2 inline">
                          ${course.name}
                      </h4></a
                  >
                  <p class="line-clamp-2 text-[15px] opacity-70 font-medium leading-6">
                      ${course.description}
                  </p>
              </div>

          <div class="pb-2 pt-3 px-4.5">
              <div class="flex justify-between items-center pt-8 pb-3 border-b">
                  <a href="#" class="flex items-center gap-x-1 text-base text-slate-500">
                      <i class="fa-regular fa-user text-lg"></i>
                      ${course.creator}
                  </a>
                  <span class="text-yellow-400 text-lg">
                      ${course.courseAverageScore + '.0'}
                      <i class="fa-solid fa-star"></i>
                  </span>
              </div>
              <div class="flex justify-between py-2">
                  <span class="text-sm flex items-center gap-x-0.5 text-slate-500">
                      <i class="bi bi-people text-xl"></i>
                      ${course.registers}
                  </span>
                  <div class="flex items-center gap-x-6">
                     ${
                        course.price > 0 && course.discount
                           ? `
                              <span class="text-primaryColor font-bold text-xl">
                              ${(course.price - (course.price * course.discount) / 100).toLocaleString()}
                              </span>
                                 `
                           : ''
                     }
                     <span class="${
                        course.price > 0 && course.discount
                           ? 'text-gray-300 font-bold text-lg line-through'
                           : 'text-primaryColor font-bold text-xl'
                     } "> ${course.price === 0 ? 'رایگان' : course.price.toLocaleString()} </span>
                     </div>
              </div>
          </div>
         ${
            course.discount && course.price !== 0
               ? `
            <span class="absolute top-5 right-5 bg-red-500 text-white px-3 py-1 rounded-full font-bold animate-bounce text-lg">
                  ${course.discount}%
            </span>
                  `
               : ''
         }
      </section>
         </div>
      `
      );
   });
};

const getAndShowArticlesBox = async function () {
   const containerArticleBox = document.querySelector('#containerArticleBox');
   containerArticleBox.innerHTML = '';
   const res = await fetch('http://localhost:4000/v1/articles', {
      method: 'GET',
   });
   const articleData = await res.json();

   articleData.slice(0, 6).forEach(article => {
      let date = new Date(article.createdAt);
      const showDate = `${date.getFullYear()}/${date.getMonth()}/${date.getDay()}`;

      containerArticleBox.insertAdjacentHTML(
         'beforeend',
         `
         <div class="bg-white rounded-lg overflow-hidden flex flex-col justify-between h-full">
               <a href="blog.html?name=${encodeURIComponent(article.shortName)}">
                   <div class="relative w-full h-[168px]">
                       <img src="http://localhost:4000/courses/covers/${article.cover}" class="w-full h-full" alt="${article.title}" />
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
};

const getAndShowMenuAndSubMenu = async function () {
   const containerMenu = document.querySelector('#containerMenu');

   const res = await fetch('http://localhost:4000/v1/menus', {
      method: 'GET',
   });
   const menuDatas = await res.json();
   console.log(menuDatas);
   menuDatas.forEach(menu => {
      containerMenu.insertAdjacentHTML(
         'beforeend',
         `
      <li class="relative">
          <a href="${getMenuPageUrl(menu.href)}" class="py-8 li-container peer flex items-center gap-x-1">
              ${menu.title}
              ${menu.submenus.length === 0 ? '' : '<i class="fa-solid fa-angle-down"></i>'}
          </a>
          ${
             menu.submenus.length === 0
                ? ''
                : `
          <ul
              class="absolute z-20 border opacity-0 peer-hover:transition-all peer-hover:duration-300 invisible top-20 right-0 w-64 bg-white shadow shadow-gray-300 rounded-lg peer-hover:visible peer-hover:opacity-100 border-b-4 border-b-primaryColor peer-hover:top-[87px] hover:visible hover:opacity-100 hover:top-[87px] hover:delay-1000 space-y-1"
          >
            ${menu.submenus
               .map(sub => {
                  return `<li class="block"><a href="${getMenuPageUrl(sub.href)}" class="px-3 py-2.5 block line-clamp-1">${sub.title}</a></li>`;
               })
               .join('')}
          </ul>
          `
          }
      </li>
      `
      );
   });
};

const getAndShowCoursesFromCategory = async function () {
   const slug = getUrlParam('cat')?.split('/').filter(Boolean).at(-1);
   const categoryName = slug === 'python' ? 'py' : slug;
   if (!categoryName) return [];
   const containerCategoryCoursesGrid = document.querySelector('#containerCategoryCoursesGrid');
   containerCategoryCoursesGrid.innerHTML = '';

   const res = await fetch(`http://localhost:4000/v1/courses/category/${encodeURIComponent(categoryName)}`, {
      method: 'GET',
   });
   const categoryCourses = await res.json();
   return categoryCourses;
};

const createHtmlTemplate = function (showType, parrent, course, cleanParrent) {
   let discount = course.discount && course.price > 0;

   // grid showType
   if (showType === 'grid') {
      cleanParrent.innerHTML = '';
      parrent.innerHTML = '';
      course.forEach(course => {
         parrent.insertAdjacentHTML(
            'beforeend',
            `
               <section class="bg-white rounded-2xl overflow-hidden flex flex-col justify-between relative">
                   <a href="course.html?name=${encodeURIComponent(course.shortName)}" class="block w-full">
                       <div class="w-full">
                           <img
                               src="http://localhost:4000/courses/covers/${course.cover}"
                               alt="${course.name}"
                               class="rounded-b-2xl w-[299px] h-[168.188px]"
                           />
                       </div>
                   </a>

                   <div class="flex flex-col gap-y-3 pt-2 px-4.5 h-24">
                           <a href="course.html?name=${encodeURIComponent(course.shortName)}">
                               <h4 class="font-semibold leading-7 line-clamp-2 inline">
                                   ${course.name}
                               </h4></a
                           >
                           <p class="line-clamp-2 text-[15px] opacity-70 font-medium leading-6">
                               ${course.description}
                           </p>
                       </div>

                   <div class="pb-2 pt-3 px-4.5">
                       <div class="flex justify-between items-center pt-8 pb-3 border-b">
                           <a href="#" class="flex items-center gap-x-1 text-base text-slate-500">
                               <i class="fa-regular fa-user text-lg"></i>
                               ${course.creator}
                           </a>
                           <span class="text-yellow-400 text-lg">
                               ${course.courseAverageScore + '.0'}
                               <i class="fa-solid fa-star"></i>
                           </span>
                       </div>
                       <div class="flex justify-between py-2">
                           <span class="text-sm flex items-center gap-x-0.5 text-slate-500">
                               <i class="bi bi-people text-xl"></i>
                               ${course.registers}
                           </span>
                           <div class="flex items-center gap-x-6">
                              ${
                                 course.price > 0 && course.discount
                                    ? `
                                       <span class="text-primaryColor font-bold text-xl">
                                       ${(
                                          course.price -
                                          (course.price * course.discount) / 100
                                       ).toLocaleString()}
                                       </span>
                                          `
                                    : ''
                              }
                              <span class="${
                                 course.price > 0 && course.discount
                                    ? 'text-gray-300 font-bold text-lg line-through'
                                    : 'text-primaryColor font-bold text-xl'
                              } "> ${course.price === 0 ? 'رایگان' : course.price.toLocaleString()} </span>
                           </div>
                       </div>
                   </div>
                   <span class="absolute top-5 right-5 bg-red-500 text-white px-3 py-1 rounded-full font-bold animate-bounce text-lg">
                        ${course.discount ? course.discount + '%' : ''}
                   </span>
               </section>
      `
         );
      });
   } else {
      cleanParrent.innerHTML = '';
      parrent.innerHTML = '';
      course.forEach(course => {
         parrent.insertAdjacentHTML(
            'beforeend',
            `
                  <section class="flex rounded-lg overflow-hidden items-center gap-x-5 bg-white pl-5">
                     <div>
                        <a href="course.html?name=${encodeURIComponent(course.shortName)}">
                              <img src="http://localhost:4000/courses/covers/${
                                 course.cover
                              }" alt="" class="h-[220.19px] w-[394px]" />
                        </a>
                     </div>
                     <div class="w-9/12 space-y-2">
                        <div>
                              <a href="course.html?name=${encodeURIComponent(course.shortName)}" class="text-black">
                                 <h4 class="text-base font-semibold">${course.name}</h4>
                              </a>
                        </div>
                        <div class="flex justify-between w-full">
                              <div>
                                 <a href="#" class="flex items-center gap-x-1 text-base text-slate-500 py-1">
                                    <i class="fa-regular fa-user text-lg"></i>
                                    <span> ${course.creator}</span>
                                 </a>
                              </div>
                              <div>
                                 <span class="text-yellow-400 text-lg">
                                    ${course.courseAverageScore + '.0'}
                                    <i class="fa-solid fa-star"></i>
                                 </span>
                              </div>
                        </div>
                        <div>
                              <p class="opacity-70 font-medium leading-7 text-justify h-[84px] line-clamp-3 overflow-hidden">
                                 ${course.description}
                              </p>
                        </div>
                        <div class="flex justify-between">
                              <div class="text-slate-500"><i class="bi bi-people text-xl"></i> ${
                                 course.registers
                              }</div>
                              <div>
                                 <span class="text-primaryColor font-bold text-xl">${
                                    course.price === 0 ? 'رایگان' : course.price.toLocaleString()
                                 }</span>
                              </div>
                        </div>
                     </div>
                     
                  </section>
                  `
         );
      });
   }
};

const sortingCoursesInCategoryPage = function (arrCourses, filter) {
   let outputFilter = '';

   switch (filter) {
      case 'free':
         outputFilter = arrCourses.filter(course => course.price === 0);
         break;
      case 'money':
         outputFilter = arrCourses.filter(course => course.price > 0);
         break;
      case 'default':
         outputFilter = arrCourses;
         break;
      case 'score':
         outputFilter = [...arrCourses].sort((a, b) => a.courseAverageScore - b.courseAverageScore).reverse();
         break;
      case 'first':
         outputFilter = [...arrCourses].reverse();
         break;
      case 'last':
         outputFilter = arrCourses;
      default:
         outputFilter = arrCourses;
   }

   return outputFilter;
};

const calcClock = function (data, minOrHour, minOrHour2) {
   let courseTime = data
      .map(data => {
         return Number(data.slice(minOrHour, minOrHour2));
      })
      .reduce((acc, num) => {
         return acc + num;
      }, 0);
   return courseTime;
};

const getCourseDetails = async function () {
   const courseShortName = getUrlParam('name');
   const courseTitle = document.querySelector('.courseTitle');
   const categoryCourseTitle = document.querySelector('.categoryCourseTitle');
   const courseDescription = document.querySelector('.courseDescription');
   const courseDetailsBoxStatus = document.querySelector('.courseDetailsBox-status');
   const courseDetailsBoxSupport = document.querySelector('.courseDetailsBox-support');
   const courseDetailsBoxDate = document.querySelector('.courseDetailsBox-date');
   const courseDetailsBoxLoginStatus = document.querySelector('.courseDetailsBox-loginStatus');
   const courseDetailsBoxCourseTime = document.querySelector('.courseDetailsBox-courseTime');
   const courseVideo = document.querySelector('.courseVideo');
   const courseCommentCount = document.querySelector('.courseCommentCount');
   const courseStudentCount = document.querySelector('.courseStudentCount');
   const accardionSessionsCourseContainer = document.querySelector('.accardionSessionsCourseContainer');
   const containerComments = document.querySelector('.containerComments');

   const res = await fetch(`http://localhost:4000/v1/courses/${courseShortName}`, {
      method: 'GET',
      headers: {
         Authorization: getToken('user'),
      },
   });
   if (res.status === 404) {
      const overview = document.querySelector('#courseOverview');
      document.querySelector('main').classList.add('hidden');
      const heading = document.createElement('h1');
      heading.className = 'p-6 text-xl';
      heading.textContent = 'این دوره در دسترس نیست.';
      overview.replaceChildren(heading);
      return;
   }

   const courseData = await res.json();
   console.log(courseData);

   // calculate course time
   const time = courseData.sessions.map(data => data.time.replace(':', ''));
   let min = calcClock(time, 0, 2);
   let courseClock = 60 % calcClock(time, 2, 4) === 0 ? ++min : min;
   const resultCalcCourseTime =
      Math.floor(courseClock / 60) === 0
         ? `${min === 0 ? 'به زودی' : min + ' دقیقه'} `
         : `${Math.floor(courseClock / 60)} ساعت`;
   // show details course
   courseTitle.innerHTML = courseData.name;
   categoryCourseTitle.innerHTML = courseData.categoryID.title;
   const categoryLink = document.querySelector('#courseBreadcrumbCategory');
   categoryLink.href = `category.html?cat=${encodeURIComponent(courseData.categoryID.name)}&page=1`;
   categoryLink.textContent = courseData.categoryID.title;
   categoryCourseTitle.href = categoryLink.href;
   document.querySelector('#courseBreadcrumbTitle').textContent = courseData.name;
   courseDescription.innerHTML = courseData.description;
   courseDetailsBoxStatus.innerHTML = courseData.isComplete ? 'تکمیل شده' : 'در حال برگزاری';
   courseDetailsBoxSupport.innerHTML = courseData.support;
   courseDetailsBoxDate.innerHTML = courseData.createdAt.slice(0, 10);
   courseDetailsBoxLoginStatus.className += courseData.isUserRegisteredToThisCourse
      ? ' cursor-default'
      : ' cursor-pointer';

   if (courseData.isUserRegisteredToThisCourse) {
      courseDetailsBoxLoginStatus.insertAdjacentHTML('beforeend', `دانشجوی دوره هستید`);
   } else {
      courseDetailsBoxLoginStatus.insertAdjacentHTML('beforeend', `ثبت نام در دوره`);

      courseDetailsBoxLoginStatus.addEventListener('click', function (e) {
         e.preventDefault();
         if (courseData.price == 0) {
            sweetAlert(
               'آیا برای ثبت نام  در دوره اطمینان دارید؟',
               '',
               'success',
               async result => {
                  if (result) {
                     const res = await fetch(`http://localhost:4000/v1/courses/${courseData._id}/register`, {
                        method: 'POST',
                        headers: {
                           Authorization: `Bearer ${getToken()}`,
                           'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ price: 0 }),
                     });
                     const data = await res.json();
                     console.log(data);
                     if (res.ok) {
                        sweetAlert(
                           'تبریک',
                           'ثبت نام شما موفقیت آمیز بود',
                           'success',
                           () => {
                              location.reload();
                           },
                           'خیلی هم عالی'
                        );
                     }
                  }
               },
               ['نه', 'بله']
            );
         } else {
            sweetAlert(
               'آیا برای ثبت نام  در دوره اطمینان دارید؟',
               '',
               'success',
               async result => {
                  if (result) {
                     sweetAlert(
                        'آیا کد تخفیف دارید؟',
                        '',
                        'warning',
                        async result => {
                           if (result) {
                              swal({
                                 title: 'کد تخفیف را وارد نمایید',
                                 content: 'input',
                                 buttons: 'اعمال تخفیف',
                              }).then(code => {
                                 fetch(`http://localhost:4000/v1/offs/${code}`, {
                                    method: 'POST',
                                    headers: {
                                       Authorization: `Bearer ${getToken()}`,
                                       'Content-Type': 'application/json',
                                    },
                                    body: JSON.stringify({ course: courseData._id }),
                                 })
                                    .then(res => res.json())
                                    .then(async data => {
                                       const res = await fetch(
                                          `http://localhost:4000/v1/courses/${courseData._id}/register`,
                                          {
                                             method: 'POST',
                                             headers: {
                                                Authorization: `Bearer ${getToken()}`,
                                                'Content-Type': 'application/json',
                                             },
                                             body: JSON.stringify({
                                                price:
                                                   courseData.price - (courseData.price * data.percent) / 100,
                                             }),
                                          }
                                       );
                                       if (res.ok) {
                                          sweetAlert(
                                             'تبریک',
                                             'ثبت نام شما موفقیت آمیز بود',
                                             'success',
                                             () => {
                                                location.reload();
                                             },
                                             'خیلی هم عالی'
                                          );
                                       }
                                    });
                              });
                           } else {
                              const res = await fetch(
                                 `http://localhost:4000/v1/courses/${courseData._id}/register`,
                                 {
                                    method: 'POST',
                                    headers: {
                                       Authorization: `Bearer ${getToken()}`,
                                       'Content-Type': 'application/json',
                                    },
                                    body: JSON.stringify({ price: courseData.price }),
                                 }
                              );
                              const data = await res.json();
                              console.log(data);
                              if (res.ok) {
                                 sweetAlert(
                                    'تبریک',
                                    'ثبت نام شما موفقیت آمیز بود',
                                    'success',
                                    () => {
                                       location.reload();
                                    },
                                    'خیلی هم عالی'
                                 );
                              }
                           }
                        },
                        ['نه', 'آره']
                     );
                  }
               },
               ['نه', 'بله']
            );
         }
      });
   }

   courseDetailsBoxCourseTime.innerHTML = resultCalcCourseTime;
   courseVideo.setAttribute('poster', `http://localhost:4000/courses/covers/${courseData.cover}`);
   courseCommentCount.insertAdjacentHTML('beforeend', `${courseData.comments.length} دیدگاه`);
   courseStudentCount.innerHTML = courseData.courseStudentsCount;

   //todo accordion sessions
   if (courseData.sessions.length) {
      courseData.sessions.forEach((session, index) => {
         const tag = session.free || courseData.isUserRegisteredToThisCourse ? 'a' : 'span';
         const HREFofORon =
            tag === 'a'
               ? `href=episode.html?name=${courseData.shortName}&id=${session._id}&number=${index + 1}`
               : '';

         accardionSessionsCourseContainer.insertAdjacentHTML(
            'beforeend',
            `
           <div
                id="hs-basic-collapse-one"
                class="hs-accordion-content w-full overflow-hidden transition-[height] duration-300 bg-gray-200/50 px-5 accItems"
                aria-labelledby="hs-basic-heading-one"
            >
                <${tag} class="py-5 flex justify-between items-center gap-x-5 text-black group" ${HREFofORon}>
                    <div class="flex items-center gap-x-4">
                        <div
                            class="w-8 h-8 transition-[background-color] duration-300 flex items-center justify-center border border-slate-500 rounded-full group-hover:bg-primaryColor group-hover:border-primaryColor group-hover:text-white"
                       >
                            ${index + 1}
                        </div>
                        <span class="group-hover:text-black text-black">${session.title}</span>
                    </div>
                    <span class="flex items-center gap-x-1">
                        ${
                           session.free || courseData.isUserRegisteredToThisCourse
                              ? ''
                              : `<i class="fa-solid fa-lock text-lg pb-1 pl-2 text-slate-500"></i>`
                        }
                         ${session.time}
                        <i class="fa-brands fa-youtube text-xl transition-colors duration-300 text-black/70 group-hover:text-primaryColor "></i>
                    </span>
                </${tag}>
            </div>
      `
         );
      });
   } else {
      accardionSessionsCourseContainer.insertAdjacentHTML(
         'beforeend',
         `
           <div
                id="hs-basic-collapse-one"
                class="hs-accordion-content w-full overflow-hidden transition-[height] duration-300 bg-gray-200/50 px-5 accItems"
                aria-labelledby="hs-basic-heading-one"
            >
                <span class="py-5 flex justify-between items-center gap-x-5 text-black group" href="#">
                    <div class="flex items-center gap-x-4">
                        <div
                            class="w-8 h-8 transition-[background-color] duration-300 flex items-center justify-center border border-slate-500 rounded-full group-hover:bg-primaryColor group-hover:border-primaryColor group-hover:text-white"
                       >
                            --
                        </div>
                        <span class="group-hover:text-black text-black">هنوز جلسه ای آپلود نشده</span>
                    </div>
                    <span class="flex items-center gap-x-1">
                        00:00
                        <i class="fa-brands fa-youtube text-xl transition-colors duration-300 text-black/70 group-hover:text-primaryColor "></i>
                    </span>
                </span>
            </div>
      `
      );
   }
   //todo accordion sessions
   if (courseData.comments.length) {
      courseData.comments.forEach(comment => {
         console.log(comment);
         containerComments.insertAdjacentHTML(
            'beforeend',
            `
               <section class="bg-gray-100 mx-5 rounded-lg my-5 ">
                    <div class="p-5">
                        <div class="flex justify-between border-b pb-5 mb-5">
                            <div class="flex items-center gap-x-3">
                                <span> ${comment.creator.name}</span>
                                <span class="px-2 py-1 bg-primaryColor text-white rounded-lg text-sm">(${
                                   comment.creator.role === 'USER' ? 'دانشجو دوره' : 'مدرس دوره'
                                }) </span>
                                <span class="text-slate-500">${comment.creator.createdAt.slice(0, 10)}</span>
                            </div>
                            <div>
                                <a href="#" class="px-2 py-1 border border-primaryColor rounded-lg hover:bg-primaryColor hover:text-white"
                                    >پاسخ</a
                                >
                            </div>
                        </div>
                        <div>
                            <p class="text-commentText leading-7 text-[15.5px]">
                                ${comment.body}
                            </p>
                        </div>
                    </div>
                     ${
                        comment.answerContent
                           ? `<section class="mx-8 flex flex-col gap-y-5 pb-5">
                                 <div class="p-5 bg-gray-200 rounded-lg">
                                     <div class="border-b border-b-white pb-5 mb-5">
                                         <div class="flex items-center gap-x-3">
                                             <span> ${comment.answerContent.creator.name} </span>
                                             <span class="px-2 py-1 bg-primaryColor text-white rounded-lg text-sm">(${
                                                comment.answerContent.creator.role === 'USER'
                                                   ? 'دانشجو دوره'
                                                   : 'مدرس دوره'
                                             }) </span>
                                             <span class="text-slate-500">${comment.answerContent.createdAt.slice(
                                                0,
                                                10
                                             )}</span>
                                         </div>
                                     </div>
                                     <div>
                                         <p class="text-commentText leading-7 text-[15.5px]">${
                                            comment.answerContent.body
                                         }</p>
                                     </div>
                                 </div>
                              </section>`
                           : ''
                     }
               </section>
         `
         );
      });
   } else {
      containerComments.insertAdjacentHTML(
         'beforeend',
         `
         <div class="bg-green-100 border border-primaryColor p-5 m-5 rounded-lg">
               <span> شما اولین نفری باشید که برای این دوره کامنت ثبت می‌کنید </span>
         </div>
         `
      );
   }

   //todo comment section
};

const getAndShowRelatedCourse = async function () {
   const containerRelatedCourses = document.querySelector('.containerRelatedCourses');
   const shortName = getUrlParam('name');

   const res = await fetch(`http://localhost:4000/v1/courses`, {
      method: 'GET',
   });
   const data = await res.json();

   data.slice(0, 3).forEach(course => {
      containerRelatedCourses.insertAdjacentHTML(
         'beforeend',
         `
      <li>
          <a href="course.html?name=${course.shortName}" class="flex items-center gap-x-2">
              <div>
                  <img src="http://localhost:4000/courses/covers/${course.cover}" class="w-24 rounded-md" alt="" />
              </div>
              <div>
                  <span class="text-[13px] font-semibold"> ${course.name} </span>
              </div>
          </a>
      </li>
      `
      );
   });
};

const getSessionInfo = async function () {
   const courseShortName = getUrlParam('name');
   const episodeID = getUrlParam('id');
   const episodeCourseName = document.querySelector('.episodeCourseName');
   const containerEpisodeSection = document.querySelector('.containerEpisodeSection');
   const episodeVideo = document.querySelector('.episodeVideo');
   const numberEpisode = document.querySelector('.numberEpisode');
   const episodeTitle = document.querySelector('.episodeTitle');
   //todo for right section || Episode Name api 4/12 ---------------------------------------------
   const res = await fetch(`http://localhost:4000/v1/courses/${courseShortName}/${episodeID}`, {
      method: 'GET',
      Authorization: `Bearer ${getToken()}`,
   });
   const episodeData = await res.json();
   //todo
   //todo for course Name section || left section 8/12 api ---------------------------------------------
   const courseReq = await fetch(`http://localhost:4000/v1/courses/${getUrlParam('name')}`, {
      method: 'GET',
   });
   const courseData = await courseReq.json();
   //todo
   numberEpisode.innerHTML = getUrlParam('number');
   episodeTitle.innerHTML = episodeData.session.title;
   episodeCourseName.innerHTML = courseData.name;
   episodeVideo.src = `http://localhost:4000/v1/courses/covers/${episodeData.session.video}`;
   // episodeVideo.poster = courseData.cover;
   //
   episodeData.sessions.forEach((item, i) => {
      let lockORfree = courseData.isUserRegisteredToThisCourse || item.free;
      containerEpisodeSection.insertAdjacentHTML(
         'beforeend',
         `
         <div class="px-1 episodeItem">
              <${lockORfree ? 'a' : 'span'} ${
            lockORfree ? `href=episode.html?name=${courseShortName}&id=${item._id}&number=${i + 1}` : ''
         } class="flex justify-between border-b py-6 px-3">
                  <span class="text-sm flex items-center gap-x-1">
                      <i class="fa-solid fa-circle-play"></i>
                      ${item.title}
                      ${
                         !lockORfree
                            ? '<i class="fa-solid fa-lock text-lg pr-2 pb-0.5 text-slate-500"></i>'
                            : ''
                      }
                  </span>
                  <span>${item.time}</span>
              </${lockORfree ? 'a' : 'span'}>
          </div>
         `
      );
   });
   // ----------------------------
};

const submitContactUs = async function () {
   const contactNameField = document.querySelector('.contactNameField');
   const contactEmailField = document.querySelector('.contactEmailField');
   const contactPhoneField = document.querySelector('.contactPhoneField');
   const contactTextField = document.querySelector('.contactTextField');

   const contactReqBody = {
      name: contactNameField.value.trim(),
      email: contactEmailField.value.trim(),
      phone: contactPhoneField.value.trim(),
      body: contactTextField.value.trim(),
   };

   const res = await fetch(`http://localhost:4000/v1/contact`, {
      method: 'POST',
      headers: {
         'Content-Type': 'application/json',
      },
      body: JSON.stringify(contactReqBody),
   });
   const data = res.json();
   if (res.status === 201) {
      sweetAlert(
         'پیام شما با موفقیت ثبت شد',
         '',
         'success',
         () => {
            location.href = 'index.html';
         },
         'اوکی'
      );
   } else if (res.status === 400) {
      sweetAlert('پیام شما ثبت نشد', 'لطفا مجدد اطلاعاتتان را بررسی کنید', 'error', () => {}, 'اوکی');
   }
};

const newsLetter = async function () {
   const joinToNewsLetterInput = document.querySelector('#joinToNewsLetterInput');

   const bodyReqNewsLetter = {
      email: joinToNewsLetterInput.value.trim(),
   };

   const res = await fetch('http://localhost:4000/v1/newsletters', {
      method: 'POST',
      headers: {
         'Content-Type': 'application/json',
      },
      body: JSON.stringify(bodyReqNewsLetter),
   });
   if (res.status === 201) {
      sweetAlert('با موفقیت عضو خبرنامه شدید!', '', 'success', () => {}, 'اوکی');
   } else {
      sweetAlert('مشکلی در ایمیل شما وجود دارد', '', 'error', () => {}, 'اوکی');
   }
};

const globalSearch = async function () {
   const searchValue = getUrlParam('value');
   const searchCoursesSection = document.querySelector('#searchCoursesSection');
   const searchArticlesSection = document.querySelector('#searchArticlesSection');

   const res = await fetch(`http://localhost:4000/v1/search/${searchValue}`, {
      method: 'GET',
   });
   const searchData = await res.json();
   console.log(searchData);

   if (searchData.allResultCourses.length) {
      searchData.allResultCourses.forEach(course => {
         searchCoursesSection.insertAdjacentHTML(
            'beforeend',
            `
      <section class="bg-white rounded-2xl overflow-hidden flex flex-col justify-between">
          <a href="course.html?name=${course.shortName}" class="block w-full">
              <div class="w-full">
                  <img
                      src="http://localhost:4000/courses/covers/${course.cover}"
                      alt="${course.name}"
                      class="rounded-b-2xl w-[299px] h-[168.188px] select-none"
                  />
              </div>
          </a>

          <div class="flex flex-col gap-y-3 pt-2 px-4.5 h-24">
                  <a href="course.html?name=${course.shortName}">
                      <h4 class="font-semibold leading-7 line-clamp-2 inline">
                          ${course.name}
                      </h4></a
                  >
                  <p class="line-clamp-2 text-[15px] opacity-70 font-medium leading-6">
                      ${course.description}
                  </p>
              </div>

          <div class="pb-2 pt-3 px-4.5">
              <div class="flex justify-between items-center pt-8 pb-3 border-b">
                  <a href="#" class="flex items-center gap-x-1 text-base text-slate-500">
                      <i class="fa-regular fa-user text-lg"></i>
                      ${course.creator}
                  </a>
                  <span class="text-yellow-400 text-lg">
                      ${course.courseAverageScore + '.0'}
                      <i class="fa-solid fa-star"></i>
                  </span>
              </div>
              <div class="flex justify-between py-2">
                  <span class="text-sm flex items-center gap-x-0.5 text-slate-500">
                      <i class="bi bi-people text-xl"></i>
                      ${course.registers}
                  </span>
                  <span class="text-primaryColor font-bold text-xl"> ${
                     course.price === 0 ? 'رایگان' : course.price.toLocaleString()
                  } </span>
              </div>
          </div>
      </section>
      `
         );
      });
   } else {
      searchCoursesSection.insertAdjacentHTML(
         'beforeend',
         `
         <div class="bg-green-100 border border-primaryColor p-5 m-5 rounded-lg col-span-4">
               <span> نتیجه ای یافت نشد</span>
         </div>
         `
      );
   }

   if (searchData.allResultArticles.length) {
      searchData.allResultArticles.forEach(article => {
         searchArticlesSection.insertAdjacentHTML(
            'beforeend',
            `
         <div class="bg-white rounded-lg overflow-hidden flex flex-col justify-between h-full">
               <a href="blog.html?name=${encodeURIComponent(article.shortName)}">
                   <div class="relative w-full h-[168px]">
                       <img src="http://localhost:4000/courses/covers/${
                          article.cover
                       }" class="w-full h-full" alt="${article.title}" />
                       <div class="absolute top-0 right-0 w-full blogGradient h-full"></div>
                   </div>
               </a>
               <a href="blog.html?name=${encodeURIComponent(article.shortName)}" class="block px-4.5 pt-8"><h3 class="text-[16.5px] leading-7 font-semibold ">${
                  article.title
               }</h3></a>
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
                           <span>${article.createdAt.slice(0, 10)}</span>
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
   } else {
      searchArticlesSection.insertAdjacentHTML(
         'beforeend',
         `
         <div class="bg-green-100 border border-primaryColor p-5 m-5 rounded-lg col-span-4">
               <span> نتیجه ای یافت نشد</span>
         </div>
         `
      );
   }
};

const commentCourse = async function () {
   const commentContent = document.querySelector('#commentContnet');
   const commentScore = document.querySelector('#commentScore');
   let score = 5;

   commentScore.addEventListener('change', e => (score = e.target.value));

   const commentBody = {
      body: commentContent.value.trim(),
      courseShortName: getUrlParam('name'),
      score: score,
   };
   console.log(JSON.stringify(commentBody));

   const res = await fetch(`http://localhost:4000/v1/comments`, {
      method: 'POST',
      headers: {
         Authorization: `Bearer ${getToken()}`,
         'Content-Type': 'application/json',
      },
      body: JSON.stringify(commentBody),
   });

   if (res.ok) {
      sweetAlert('کامنت شما با موفقیت ثبت شد', '', 'success', () => {}, 'اوکی');
   } else {
      sweetAlert('کامنت شما ثبت نشد', 'لطفا جهت اصلاح اطلاعات کلیک کنید', 'error', () => {}, 'اوکی');
   }
   console.log(res);
};

const paginateItems = function (array, itemsPerPage, paginateParrentEl, currentPage) {
   // console.log(paginateParrentEl);
   paginateParrentEl.innerHTML = '';
   let endIndex = itemsPerPage * currentPage;
   let startIndex = endIndex - itemsPerPage;
   let paginatedItems = array.slice(startIndex, endIndex);
   let paginateCount = Math.ceil(array.length / itemsPerPage);

   Array(paginateCount)
      .fill(0)
      .forEach((_, i) => {
         let number = i + 1;
         paginateParrentEl.insertAdjacentHTML(
            'beforeend',
            `
            <li>
               <a
                  href="#" id="item"
                  class="border border-primaryColor shadow shadow-primaryColor rounded-lg flex justify-center items-center w-8 h-8 hover:bg-primaryColor ${
                     number === +currentPage ? 'bg-primaryColor text-white' : ''
                  } hover:text-white" data-index="${i + 1}">
                  ${i + 1}
               </a>
            </li>
            `
         );
      });
   return paginatedItems;
};

const getAndShowAllCourses = async function () {
   const res = await fetch('http://localhost:4000/v1/courses', {
      method: 'GET',
   });
   const data = await res.json();

   return data;
};

const getAndShowAllArticles = async function () {
   const res = await fetch('http://localhost:4000/v1/articles', {
      method: 'GET',
   });
   const data = await res.json();

   return data;
};

const getAndShowAllDataIndex = async function () {
   const res = await fetch('http://localhost:4000/v1/infos/index', {
      method: 'GET',
   });
   const dataIndexPage = await res.json();
   return dataIndexPage;
};

export {
   showUserNameNavbar,
   renderTopbarMenus,
   getAndShowLastCourses,
   getAndShowPopularCourses,
   getAndShowPresaleCourses,
   getAndShowArticlesBox,
   getAndShowMenuAndSubMenu,
   getAndShowCoursesFromCategory,
   createHtmlTemplate,
   sortingCoursesInCategoryPage,
   getCourseDetails,
   getAndShowRelatedCourse,
   getSessionInfo,
   submitContactUs,
   newsLetter,
   globalSearch,
   commentCourse,
   paginateItems,
   getAndShowAllCourses,
   getAndShowAllArticles,
   getAndShowAllDataIndex,
};
