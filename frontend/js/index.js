'use strict';
import {
   getAndShowLastCourses,
   getAndShowPopularCourses,
   getAndShowPresaleCourses,
   getAndShowArticlesBox,
   getAndShowAllDataIndex,
} from './funcs/shared.js';
import { getToken } from './funcs/utils.js';
const $ = document;
const landingTitle = $.querySelector('#landingTitle');
const coursesCount = $.querySelector('#coursesCount');
const minutesCount = $.querySelector('#minutesCount');
const studentCount = $.querySelector('#studentCount');
const searchGlobalInput = $.querySelector('#search-global-input');
const searchGlobalBtn = $.querySelector('#search-global-btn');
const managerPhoneNumber = $.querySelector('#managerPhoneNumber');
const websiteEmail = $.querySelector('#websiteEmail');

window.addEventListener('load', () => {
   let landingText = 'ما به هر قیمتی دوره آموزشی تولید نمی‌کنیم!';
   let landingIndex = 0;

   typeWriter(landingText, landingIndex);

   getAndShowLastCourses();
   getAndShowPopularCourses();
   getAndShowPresaleCourses();
   getAndShowArticlesBox();

   getAndShowAllDataIndex().then(data => {
      console.log(data);
      counterfunction(coursesCount, data.coursesCount);
      counterfunction(studentCount, data.usersCount);
      counterfunction(minutesCount, data.totalTime);
      managerPhoneNumber.insertAdjacentHTML('afterbegin', data.phone);
      websiteEmail.insertAdjacentHTML('afterbegin', data.email);
   });

   searchGlobalBtn.addEventListener('click', function (e) {
      e.preventDefault();
      location.href = `search.html?value=${searchGlobalInput.value.trim()}`;
   });
});

function typeWriter(text, i) {
   if (i < text.length) {
      landingTitle.innerHTML += text[i];
      i++;
   }

   setTimeout(() => {
      typeWriter(text, i);
   }, 100);
}

function counterfunction(element, max) {
   let counter = 0;
   setInterval(() => {
      if (counter === max) return;
      counter++;
      element.innerHTML = counter;
   }, 4);
}
