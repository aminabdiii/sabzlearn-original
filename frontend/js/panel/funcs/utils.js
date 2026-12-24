import { getToken } from '../.././funcs/utils.js';
const getAdminInfos = async function () {
   const res = await fetch('http://localhost:4000/v1/auth/me', {
      method: 'GET',
      headers: {
         Authorization: `Bearer ${getToken()}`,
      },
   });
   const adminData = await res.json();

   return adminData;
};
const logout = function () {
   location.href = '../../../index.html';
   localStorage.removeItem('user');
};
export { getAdminInfos , logout };
