import { API_ORIGIN } from '../../config.js';
import { getToken, sweetAlert } from '../../funcs/utils.js';

const setCampaign = async function () {
   const campaignPercentInput = document.querySelector('#campaign-percent-input');

   const setCampaignInfos = {
      discount: campaignPercentInput.value.trim(),
   };

   const res = await fetch(`${API_ORIGIN}/v1/offs/all`, {
      method: 'POST',
      headers: {
         Authorization: `Bearer ${getToken()}`,
         'Content-Type': 'application/json',
      },
      body: JSON.stringify(setCampaignInfos),
   });
   console.log(res);
   if (res.ok) {
      sweetAlert('کمپین با موفقیت برگزار شد', '', 'success', () => {}, 'خیلی هم عالی');
   }
};

export {setCampaign}