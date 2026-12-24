swal({
   title: 'آیا مطمئن هستید؟',
   text: 'آیا می‌خواهید این عملیات را انجام دهید؟',
   icon: 'warning',
   buttons: {
      cancel: 'خیر',
      confirm: {
         text: 'بله',
         value: true,
      },
   },
   dangerMode: true,
}).then(value => {
   if (value) {
      // کدی که باید اجرا شود اگر کاربر روی دکمه "بله" کلیک کرد
      console.log('عملیات انجام شد.');
   } else {
      // اگر کاربر روی دکمه "خیر" کلیک کرد، هیچ عملیاتی انجام نمی‌شود
      console.log('عملیات لغو شد.');
   }
});
