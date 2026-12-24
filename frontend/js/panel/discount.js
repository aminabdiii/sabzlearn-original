import {
   getAndShowAllDiscount,
   prepareCreateDiscountCode,
   createDiscountCode,
   removeDiscountCode,
} from './funcs/discount.js';

window.removeDiscountCode = removeDiscountCode;

window.addEventListener('load', function () {
   const createDiscountBtnElem = this.document.querySelector('#create-discount');

   getAndShowAllDiscount();
   prepareCreateDiscountCode();

   createDiscountBtnElem.addEventListener('click', function (e) {
      e.preventDefault();

      createDiscountCode();
   });
});
