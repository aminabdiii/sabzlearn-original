import {
   getAndShowAllComments,
   showCommentBodyInSwal,
   acceptComment,
   rejectComment,
   answerTheComment,
   removeComment,
} from './funcs/comments.js';

window.showCommentBodyInSwal = showCommentBodyInSwal;
window.acceptComment = acceptComment;
window.rejectComment = rejectComment;
window.answerTheComment = answerTheComment;
window.removeComment = removeComment;

window.addEventListener('load', function () {
   getAndShowAllComments();
});
