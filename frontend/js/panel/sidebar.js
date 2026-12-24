import { logout } from './funcs/utils.js';

const sections = [
   ['main', 'صفحه اصلی', 'home'],
   ['D-Products', 'دوره ها', 'book', 'NewProduct'],
   ['D-Users', 'کاربران', 'users', 'NewUser'],
   ['D-Menus', 'منو ها', 'list', 'C-Menus'],
   ['Categories', 'دسته‌بندی‌ ها', 'tags', 'C-Categories'],
   ['Contacts', 'پیغام ها', 'envelope'],
   ['sessions', 'جلسات', 'play-circle', 'AddNewSection', 'C-AddNewSection'],
   ['articles', 'مقاله ها', 'file-alt', 'NewBlog', 'D-Blogs', 'C-Blogs'],
   ['comments', 'کامنت ها', 'comments'],
   ['discounts', 'کدهای تخفیف', 'percent'],
   ['campaign', 'برگزاری کمپین', 'bullhorn'],
];

const panelUrl = new URL('../../panel/', import.meta.url);
const currentSection = location.pathname.slice(panelUrl.pathname.length).split('/')[0];
const sidebar = document.querySelector('#admin-sidebar');

sidebar.innerHTML = `
   <div class="admin-sidebar-header">
      <a class="admin-sidebar-logo" href="${new URL('main/index.html', panelUrl)}">
         <img src="${new URL('main/img/logo.png', panelUrl)}" alt="سبزلرن" />
      </a>
      <button class="admin-sidebar-toggle" type="button" aria-controls="admin-navigation"
              aria-expanded="true" aria-label="باز یا جمع کردن منو">☰</button>
   </div>
   <nav id="admin-navigation" aria-label="منوی مدیریت">
      <ul>
         ${sections.map(([route, label, icon, ...related]) => {
            const current = currentSection === route ? 'page' : related.includes(currentSection) ? 'location' : '';
            return `<li><a href="${new URL(`${route}/index.html`, panelUrl)}" aria-label="${label}"
                        title="${label}" ${current ? `aria-current="${current}"` : ''}>
                  <i class="fas fa-${icon}" aria-hidden="true"></i><span>${label}</span>
               </a></li>`;
         }).join('')}
         <li><button type="button" id="logout-btn" aria-label="خروج از حساب کاربری" title="خروج از حساب کاربری">
            <i class="fas fa-sign-out-alt" aria-hidden="true"></i><span>خروج از حساب کاربری</span>
         </button></li>
      </ul>
   </nav>
`;

const toggle = sidebar.querySelector('.admin-sidebar-toggle');
const setCollapsed = collapsed => {
   document.body.classList.toggle('admin-sidebar-collapsed', collapsed);
   toggle.setAttribute('aria-expanded', String(!collapsed));
};
setCollapsed(matchMedia('(max-width: 760px)').matches);
toggle.addEventListener('click', () => setCollapsed(toggle.getAttribute('aria-expanded') === 'true'));

sidebar.querySelector('#logout-btn').addEventListener('click', async () => {
   const confirmed = await swal({
      title: 'آیا برای خروج از حساب اطمینان دارید؟',
      icon: 'warning',
      buttons: ['خیر', 'بله'],
   });
   if (confirmed) {
      await swal({ title: 'از حساب کاربری خارج شدید', icon: 'success', button: 'باشه' });
      logout();
   }
});
