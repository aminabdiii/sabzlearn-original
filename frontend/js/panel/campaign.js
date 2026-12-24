import { setCampaign } from './funcs/campaign.js';
window.addEventListener('load', function () {
   const campaignPercentBtn = document.querySelector('#campaign-percent-btn');

   campaignPercentBtn.addEventListener('click', function (e) {
      e.preventDefault();

      setCampaign();
   });
});
