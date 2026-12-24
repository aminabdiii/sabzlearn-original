import {
   getAndShowAllContacts,
   showUserMessage,
   replyToTheUser,
   deleteUserMessage,
} from './funcs/contacts.js';

window.showUserMessage = showUserMessage;
window.replyToTheUser = replyToTheUser;
window.deleteUserMessage = deleteUserMessage;

window.addEventListener('load', function () {
   getAndShowAllContacts();
});
