import {
   getAndShowAllArticles,
   prepareCreateNewArticle,
   createArticle,
   removeArtilce,
   draftArticle,
} from './funcs/articles.js';

window.removeArtilce = removeArtilce;

window.addEventListener('load', function () {
   getAndShowAllArticles();

   const submitArticle = document.querySelector('#submitArticle');

   prepareCreateNewArticle();

   submitArticle.addEventListener('click', function (e) {
      e.preventDefault();
      createArticle();
   });

   const submitDraftArticle = this.document.querySelector('#submitDraftArticle');
   submitDraftArticle.addEventListener('click', function (e) {
      e.preventDefault();
      draftArticle();
   });
});
