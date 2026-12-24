import { submitContactUs } from './funcs/shared.js';
import { sweetAlert } from './funcs/utils.js';

const contactUsBtn = document.querySelector('#contactUsBtn');

contactUsBtn.addEventListener('click', function (e) {
   e.preventDefault();
   submitContactUs();
});
