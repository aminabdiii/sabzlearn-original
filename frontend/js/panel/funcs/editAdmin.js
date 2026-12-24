import { API_ORIGIN } from '../../config.js';
import { getToken, sweetAlert } from '../../funcs/utils.js';

const editAdmin = async function () {
   const nameInputElem = document.querySelector('#name');
   const usernameInputElem = document.querySelector('#username');
   const emailInputElem = document.querySelector('#email');
   const phoneInputElem = document.querySelector('#phone');
   const passwordInputElem = document.querySelector('#password');

   const updateAdminInfos = {
      name: nameInputElem.value.trim(),
      username: usernameInputElem.value.trim(),
      email: emailInputElem.value.trim(),
      phone: phoneInputElem.value.trim(),
      password: passwordInputElem.value.trim(),
   };

   const res = await fetch(`${API_ORIGIN}/v1/users`, {
      method: 'PUT',
      headers: {
         Authorization: `Bearer ${getToken()}`,
         'Content-Type': 'application/json',
      },
      body: JSON.stringify(updateAdminInfos),
   });
   const data = await res.json();
   console.log(data);
   console.log(res);

   if (res.ok) {
      sweetAlert('اطلاعات شما با موفقیت آپدیت شدن', '', 'success', () => {
         location.href = '../../../panel/main/index.html';
      });
   }
};

export { editAdmin };
