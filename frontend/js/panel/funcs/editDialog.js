import { API_ORIGIN } from '../../config.js';
import { getToken } from '../../funcs/utils.js';

function escapeText(value) {
   const span = document.createElement('span');
   span.textContent = value ?? '';
   return span.innerHTML;
}

async function getEditOptions(path, label, filter = () => true) {
   const response = await fetch(`${API_ORIGIN}/v1/${path}`);
   if (!response.ok) throw new Error('بارگذاری گزینه‌های فرم انجام نشد.');
   return (await response.json()).filter(filter).map(item => [item._id, item[label]]);
}

function bindEditButton(row, getConfig) {
   const button = row.querySelector('[data-edit]');
   button.addEventListener('click', async () => {
      button.disabled = true;
      try {
         openEditDialog(await getConfig());
      } catch {
         await swal('فرم ویرایش باز نشد', 'دوباره تلاش کنید.', 'error');
      } finally {
         button.disabled = false;
      }
   });
}

function createField(field) {
   const { name, label, value = '', type = 'text', options, ...attributes } = field;
   const control = document.createElement(options ? 'select' : ['textarea', 'richtext'].includes(type) ? 'textarea' : 'input');
   const wrapper = document.createElement('div');
   wrapper.className = 'admin-edit-field';
   const caption = document.createElement('label');
   caption.textContent = label;
   control.id = `admin-edit-${name}`;
   caption.htmlFor = control.id;
   wrapper.append(caption, control);
   control.name = name;
   control.className = options ? 'form-select' : 'form-control';
   if (control instanceof HTMLInputElement) control.type = type;
   for (const [optionValue, optionLabel] of options ?? []) {
      control.append(new Option(optionLabel, optionValue));
   }
   if (type !== 'file') control.value = value ?? '';
   for (const [key, attribute] of Object.entries(attributes)) {
      control.setAttribute(key, attribute);
   }
   return { control, wrapper };
}

async function responseError(response) {
   if (response.status >= 500) return 'ذخیره انجام نشد. دوباره تلاش کنید.';
   const { message } = await response.json().catch(() => ({}));
   if (Array.isArray(message)) return message.map(item => item.message).join('، ');
   return typeof message === 'string' ? message : 'ذخیره انجام نشد. اطلاعات فرم را بررسی کنید.';
}

function openEditDialog({ title, path, fields, multipart = false, refresh }) {
   if (document.querySelector('.admin-edit-dialog')) return;
   const dialog = document.createElement('dialog');
   dialog.className = 'admin-edit-dialog';
   dialog.setAttribute('aria-labelledby', 'admin-edit-title');
   dialog.innerHTML = `
      <form>
         <h2 class="h5" id="admin-edit-title"></h2>
         <div class="admin-edit-fields"></div>
         <p class="admin-edit-error" role="alert"></p>
         <div class="admin-edit-actions">
            <button type="submit" class="btn btn-primary">ذخیره تغییرات</button>
            <button type="button" class="btn btn-secondary">انصراف</button>
         </div>
      </form>`;
   dialog.querySelector('h2').textContent = title;
   const form = dialog.querySelector('form');
   const wrapper = dialog.querySelector('.admin-edit-fields');
   const error = dialog.querySelector('.admin-edit-error');
   const save = dialog.querySelector('[type=submit]');
   const cancel = dialog.querySelector('[type=button]');
   let richText;
   let editor;
   let stopTrackingViewport;
   let saving = false;

   for (const field of fields) {
      const fieldElements = createField(field);
      wrapper.append(fieldElements.wrapper);
      if (field.type === 'richtext') richText = fieldElements.control;
   }

   cancel.addEventListener('click', () => dialog.close());
   dialog.addEventListener('cancel', event => {
      if (saving) event.preventDefault();
   });
   dialog.addEventListener('close', async () => {
      stopTrackingViewport?.();
      try {
         await editor?.destroy();
      } finally {
         dialog.remove();
      }
   });

   form.addEventListener('submit', async event => {
      event.preventDefault();
      if (saving || save.disabled) return;
      saving = true;
      save.disabled = true;
      cancel.disabled = true;
      error.textContent = '';

      try {
         const data = new FormData(form);
         for (const field of fields) {
            const value = data.get(field.name);
            if ((value instanceof File && !value.name) || (field.type === 'password' && !value)) {
               data.delete(field.name);
            } else if (typeof value === 'string') {
               data.set(field.name, value.trim());
            }
         }
         if (editor) data.set(richText.name, editor.getData());
         const headers = { Authorization: `Bearer ${getToken()}` };
         if (!multipart) headers['Content-Type'] = 'application/json';
         const response = await fetch(`${API_ORIGIN}/v1/${path}`, {
            method: 'PUT',
            headers,
            body: multipart ? data : JSON.stringify(Object.fromEntries(data)),
         });

         if (!response.ok) {
            error.textContent = await responseError(response);
            return;
         }

         dialog.close();
         try {
            await refresh();
         } catch {
            await swal('تغییرات ذخیره شد', 'برای دیدن نتیجه، صفحه را دوباره بارگذاری کنید.', 'info');
         }
      } catch {
         error.textContent = 'ارتباط با سرور برقرار نشد. دوباره تلاش کنید.';
      } finally {
         saving = false;
         save.disabled = false;
         cancel.disabled = false;
      }
   });

   document.body.append(dialog);
   dialog.showModal();
   if (richText) {
      save.disabled = true;
      Promise.resolve()
         .then(() => ClassicEditor.create(richText, {
            language: 'fa',
            toolbar: { shouldNotGroupWhenFull: true },
         }))
         .then(async instance => {
            if (!dialog.open) {
               await instance.destroy();
               return;
            }
            editor = instance;
            // Keep CKEditor popups interactive in the dialog's top layer.
            const floatingControls = editor.ui.view.body.bodyCollectionContainer;
            floatingControls.classList.add('admin-edit-floating-controls');
            dialog.append(floatingControls);
            const syncScroll = () => {
               floatingControls.style.setProperty('--editor-scroll-x', `${-window.scrollX}px`);
               floatingControls.style.setProperty('--editor-scroll-y', `${-window.scrollY}px`);
            };
            window.addEventListener('scroll', syncScroll, { passive: true });
            stopTrackingViewport = () => window.removeEventListener('scroll', syncScroll);
            syncScroll();
            save.disabled = false;
         })
         .catch(() => {
            error.textContent = 'ویرایشگر متن بارگذاری نشد.';
         });
   }
}

export { bindEditButton, escapeText, getEditOptions };
