import { API_ORIGIN } from '../../config.js';
import { getToken, sweetAlert } from '../../funcs/utils.js';
import { bindEditButton, escapeText, getEditOptions } from './editDialog.js';

const getAndShowAllDiscount = async function () {
   const listDiscountInfosWrapper = document.querySelector('.table tbody');
   listDiscountInfosWrapper.innerHTML = '';
   const res = await fetch(`${API_ORIGIN}/v1/offs`, {
      method: 'GET',
      headers: {
         Authorization: `Bearer ${getToken()}`,
      },
   });
   if (res.status === 404) return;
   if (!res.ok) throw new Error('کدهای تخفیف بارگذاری نشدند.');
   const discounts = await res.json();

   discounts.forEach((discount, index) => {
      listDiscountInfosWrapper.insertAdjacentHTML(
         'beforeend',
         `
         <tr>
            <td>${index + 1}</td>
            <td>${escapeText(discount.code)}</td>
            <td>${escapeText(discount.creator)}</td>
            <td>${escapeText(discount.percent)}</td>
            <td>${discount.max}</td>
            <td>${discount.uses}</td>
            <td>${discount.createdAt.slice(0, 10)}</td>
            <td>
               <button type="button" class="btn btn-primary edit-btn" data-edit>ویرایش</button>
            </td>
            <td>
               <button type="button" onclick="removeDiscountCode('${discount._id}')"
                class="btn btn-danger delete-btn">حذف</button>
            </td>
         </tr>
         `
      );
      bindEditButton(listDiscountInfosWrapper.lastElementChild, async () => ({
         title: 'ویرایش کد تخفیف',
         path: `offs/${discount._id}`,
         refresh: getAndShowAllDiscount,
         fields: [
            { name: 'code', label: 'کد تخفیف', value: discount.code, required: '' },
            { name: 'course', label: 'دوره', value: discount.course, required: '',
               options: await getEditOptions('courses', 'name', course => course.price > 0 || course._id === discount.course) },
            { name: 'percent', label: 'درصد تخفیف', value: discount.percent,
               type: 'number', min: 0, max: 100, step: 'any', required: '' },
            { name: 'max', label: 'حداکثر دفعات استفاده', value: discount.max,
               type: 'number', min: Math.max(1, discount.uses), required: '' },
         ],
      }));
   });
};

let courseID = '';

const prepareCreateDiscountCode = async function () {
   const selectCourseContainerElem = document.querySelector('#select-course');

   const res = await fetch(`${API_ORIGIN}/v1/courses`, {
      method: 'GET',
   });
   const courses = await res.json();

   const notFreeCourses = courses.filter(course => course.price > 0);

   notFreeCourses.forEach(course => {
      selectCourseContainerElem.insertAdjacentHTML(
         'beforeend',
         `
         <option value="${course._id}">${course.name}</option>
         `
      );
   });

   selectCourseContainerElem.addEventListener('change', e => (courseID = e.target.value));
};

const createDiscountCode = async function () {
   console.log(courseID);
   const discountCode = document.querySelector('#discountCode');
   const discountPercent = document.querySelector('#discountPercent');
   const maxUses = document.querySelector('#maxUses');

   const createDiscountInfos = {
      code: discountCode.value.trim(),
      percent: discountPercent.value.trim(),
      course: courseID,
      max: maxUses.value.trim(),
   };

   const res = await fetch(`${API_ORIGIN}/v1/offs`, {
      method: 'POST',
      headers: {
         Authorization: `Bearer ${getToken()}`,
         'Content-Type': 'application/json',
      },
      body: JSON.stringify(createDiscountInfos),
   });
   if (res.ok) {
      sweetAlert(
         'کد تخفیف با موفقیت ثبت شد',
         '',
         'success',
         () => {
            getAndShowAllDiscount();
         },
         'خیلی هم عالی'
      );
   }
};

const removeDiscountCode = function (discountID) {
   swal({
      title: 'آیا از حذف کد تخفیف اطمینان دارید؟',
      icon: 'warning',
      buttons: {
         cancel: 'خیر',
         confirm: {
            text: 'بله',
            value: true,
         },
      },
      dangerMode: true,
   }).then(async result => {
      if (result) {
         const res = await fetch(`${API_ORIGIN}/v1/offs/${discountID}`, {
            method: 'DELETE',
            headers: {
               Authorization: `Bearer ${getToken()}`,
            },
         });
         if (res.ok) {
            sweetAlert(
               'کد تخفیف مورد نظر با موفقیت حذف شد',
               '',
               'success',
               () => {
                  getAndShowAllDiscount();
               },
               'خیلی هم عالی'
            );
         }
      }
   });
};

export { getAndShowAllDiscount, prepareCreateDiscountCode, createDiscountCode, removeDiscountCode };
