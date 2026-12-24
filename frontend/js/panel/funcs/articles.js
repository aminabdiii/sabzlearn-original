import { API_ORIGIN } from '../../config.js';
import { getToken, sweetAlert } from '../../funcs/utils.js';
import { bindEditButton, escapeText, getEditOptions } from './editDialog.js';

const getAndShowAllArticles = async function () {
   const listArticlesWrapper = document.querySelector('.table tbody');
   listArticlesWrapper.innerHTML = '';

   const res = await fetch(`${API_ORIGIN}/v1/articles`, {
      method: 'GET',
      headers: {
         Authorization: `Bearer ${getToken()}`,
      },
   });
   const articles = await res.json();
   console.log(articles);

   articles.forEach((article, index) => {
      listArticlesWrapper.insertAdjacentHTML(
         'beforeend',
         `
         <tr>
            <td>${index + 1}</td>
            <td>${escapeText(article.title)}</td>
            <td>${article.createdAt.slice(0, 10)}</td>
            <td>${escapeText(article.creator?.name)}</td>
            <td>${article.publish ? 'منتشر شده' : 'پیش نویس'}</td>
            <td>
               <button type="button" class="btn btn-primary edit-btn" data-edit>ویرایش</button>
            </td>
            <td>
               <button type="button" class="btn btn-danger delete-btn" onclick="removeArtilce('${
                  article._id
               }')">حذف</button>
            </td>
         </tr>
         `
      );
      bindEditButton(listArticlesWrapper.lastElementChild, async () => ({
         title: 'ویرایش مقاله',
         path: `articles/${article._id}`,
         multipart: true,
         refresh: getAndShowAllArticles,
         fields: [
            { name: 'title', label: 'عنوان مقاله', value: article.title, required: '' },
            { name: 'shortName', label: 'نام کوتاه', value: article.shortName, required: '' },
            { name: 'description', label: 'توضیحات', value: article.description, type: 'textarea', required: '' },
            { name: 'body', label: 'متن مقاله', value: article.body, type: 'richtext' },
            { name: 'categoryID', label: 'دسته‌بندی', value: article.categoryID, required: '',
               options: await getEditOptions('category', 'title') },
            { name: 'publish', label: 'وضعیت انتشار', value: article.publish, required: '',
               options: [[0, 'پیش‌نویس'], [1, 'منتشر شده']] },
            { name: 'cover', label: 'تصویر جایگزین (اختیاری)', type: 'file', accept: 'image/jpeg,image/png,image/webp' },
         ],
      }));
   });
};

let articleBody = '';
let categoryID = '';
let articleCover = '';

const prepareCreateNewArticle = async function () {
   const selectCategoryList = document.querySelector('#selectCategory');
   const coverInput = document.querySelector('#cover');

   ClassicEditor.create(document.querySelector('#editor'), {
      language: 'fa',
   })
      .then(bodyTemplate => {
         articleBody = bodyTemplate;
      })
      .catch(error => {
         console.error(error);
      });

   const res = await fetch(`${API_ORIGIN}/v1/category`, {
      method: 'GET',
   });
   const categories = await res.json();

   categories.forEach(category => {
      selectCategoryList.insertAdjacentHTML(
         'beforeend',
         `
         <option value="${category._id}">${category.title}</option>
         `
      );
   });
   selectCategoryList.addEventListener('change', e => (categoryID = e.target.value));

   coverInput.addEventListener('change', e => (articleCover = e.target.files[0]));
};

const articleTitleInput = document.querySelector('#articleTitle');
const artilceShortNameInput = document.querySelector('#artilceShortName');
const artilceDescriptionInput = document.querySelector('#artilceDescription');

const createArticle = async function () {
   const formData = new FormData();
   formData.append('cover', articleCover);
   formData.append('title', articleTitleInput.value.trim());
   formData.append('description', artilceDescriptionInput.value.trim());
   formData.append('body', articleBody.getData());
   formData.append('shortName', artilceShortNameInput.value.trim());
   formData.append('categoryID', categoryID);

   const res = await fetch(`${API_ORIGIN}/v1/articles`, {
      method: 'POST',
      headers: {
         Authorization: `Bearer ${getToken()}`,
      },
      body: formData,
   });

   const data = await res.json();
   console.log(data);

   if (res.ok) {
      sweetAlert(
         'مقاله با موفقیت ثبت شد',
         '',
         'success',
         () => {
            getAndShowAllArticles();
         },
         'خیلی هم عالی'
      );
   } else {
      sweetAlert('متاسفانه مشکلی وجود دارد', 'جهت بررسی کلیک کنید', 'error', () => {}, 'ای بابا');
   }
};

const draftArticle = async function () {
   const formData = new FormData();
   formData.append('cover', articleCover);
   formData.append('title', articleTitleInput.value.trim());
   formData.append('description', artilceDescriptionInput.value.trim());
   formData.append('body', articleBody.getData());
   formData.append('shortName', artilceShortNameInput.value.trim());
   formData.append('categoryID', categoryID);

   const res = await fetch(`${API_ORIGIN}/v1/articles/draft`, {
      method: 'POST',
      headers: {
         Authorization: `Bearer ${getToken()}`,
      },
      body: formData,
   });

   const data = await res.json();
   console.log(data);

   if (res.ok) {
      sweetAlert(
         'مقاله با موفقیت پیش نویس شد',
         '',
         'success',
         () => {
            getAndShowAllArticles();
         },
         'خیلی هم عالی'
      );
   } else {
      sweetAlert('متاسفانه مشکلی وجود دارد', 'جهت بررسی کلیک کنید', 'error', () => {}, 'ای بابا');
   }
};

const removeArtilce = function (artilceId) {
   swal({
      title: 'آیا از حذف مقاله مطمئن هستید؟',
      text: 'آیا می‌خواهید این عملیات را انجام دهید؟',
      icon: 'warning',
      buttons: {
         cancel: 'خیر',
         confirm: {
            text: 'بله',
         },
      },
      dangerMode: true,
   }).then(async result => {
      if (result) {
         const res = await fetch(`${API_ORIGIN}/v1/articles/${artilceId}`, {
            method: 'DELETE',
            headers: {
               Authorization: `Bearer ${getToken()}`,
            },
         });
         if (res.ok) {
            sweetAlert(
               'مقاله مورد نظر با موفقیت حذف شد',
               '',
               'success',
               () => {
                  getAndShowAllArticles();
               },
               'خیلی هم عالی'
            );
         }
      }
   });
};

export { getAndShowAllArticles, prepareCreateNewArticle, createArticle, removeArtilce, draftArticle };
