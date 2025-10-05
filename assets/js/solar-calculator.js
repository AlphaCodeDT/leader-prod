// solar-calculator.js (vanilla, no jQuery)
(function(){
  'use strict';
  const CONFIG={costPerKW:60000,yieldPerKWPerDay:4.5,electricityRate:6.5,subsidyTier1Rate:30000,subsidyTier2Rate:18000,subsidyCapResidential:78000,systemLifeYears:25,whatsappPhone:'919822444542'};
  const $=(s)=>document.querySelector(s);
  const fmt=(n)=>{if(n>=1e7)return(n/1e7).toFixed(1)+'Cr';if(n>=1e5)return(n/1e5).toFixed(1)+'L';if(n>=1e3)return(n/1e3).toFixed(0)+'K';return n.toLocaleString('en-IN')};
  const els={bill:$('#monthly-bill'),type:$('#property-type'),subGroup:$('#subsidy-checkbox-group'),subCheck:$('#apply-subsidy'),slider:$('#system-size-slider'),sliderVal:$('#system-size-value'),cost:$('#system-cost'),subsidy:$('#government-subsidy'),net:$('#net-investment'),payback:$('#payback-period'),annual:$('#annual-savings'),profit:$('#total-profit'),waBtn:document.querySelector('.whatsapp-btn')};
  function calcSubsidy(kw,type){if(type!=='residential')return 0;let sub=0;const t1=Math.min(kw,2);sub+=t1*CONFIG.subsidyTier1Rate;if(kw>2){const t2=Math.min(kw-2,1);sub+=t2*CONFIG.subsidyTier2Rate}return Math.min(sub,CONFIG.subsidyCapResidential)}
  function updateSliderFill(){const v=parseFloat(els.slider.value);const p=((v-els.slider.min)/(els.slider.max-els.slider.min))*100;els.slider.style.background=`linear-gradient(to right, #28a745 0%, #28a745 ${p}%, #e9ecef ${p}%, #e9ecef 100%)`;els.sliderVal.textContent=v}
  function compute(){const bill=parseFloat(els.bill?.value||5000);const kw=parseFloat(els.slider?.value||4.5);const type=els.type?.value||'residential';const applySub=!!els.subCheck?.checked;const sysCost=kw*CONFIG.costPerKW;const subsidy=applySub?calcSubsidy(kw,type):0;const net=sysCost-subsidy;const annualGen=kw*CONFIG.yieldPerKWPerDay*365;const annualSavings=annualGen*CONFIG.electricityRate;const payback=Math.max(net/Math.max(annualSavings,1),0);const totalProfit=annualSavings*CONFIG.systemLifeYears-net;els.cost.textContent='₹'+fmt(sysCost);els.subsidy.textContent='-₹'+fmt(subsidy);els.net.textContent='₹'+fmt(net);els.annual.textContent='₹'+fmt(annualSavings);els.payback.textContent=payback.toFixed(1);els.profit.textContent='₹'+fmt(totalProfit)}
  function handleType(){if(!els.type||!els.subGroup)return;const isRes=els.type.value==='residential';els.subGroup.style.display=isRes?'block':'none';if(!isRes&&els.subCheck)els.subCheck.checked=false;compute()}
  function whatsappUrl(){const msg=['🌞 Solar Quote Request','',`Monthly Bill: ₹${els.bill?.value||'5000'}`,`System Type: ${els.type?.value||'residential'}`,`System Size: ${els.slider?.value||'4.5'} kW`,'',`Estimated Investment: ${els.net?.textContent||'₹0'}`,`Annual Savings: ${els.annual?.textContent||'₹0'}`,`Payback Period: ${els.payback?.textContent||'0'} years`,'','Please share a detailed quote and installation timeline.'].join('\n');return `https://wa.me/${CONFIG.whatsappPhone}?text=${encodeURIComponent(msg)}`}
  document.addEventListener('input',(e)=>{if(e.target===els.bill)compute();if(e.target===els.slider){updateSliderFill();compute()}});
  document.addEventListener('change',(e)=>{if(e.target===els.type)handleType();if(e.target===els.subCheck)compute();if(e.target && e.target.closest && e.target.closest('.nice-select')){setTimeout(handleType,0);}});
  // Fallback: some themes only fire click on options
  document.addEventListener('click',(e)=>{const opt=e.target && e.target.closest ? e.target.closest('.nice-select .option') : null; if(opt){setTimeout(handleType,0);}});
  els.waBtn?.addEventListener('click',()=>window.open(whatsappUrl(),'_blank'));
  updateSliderFill();handleType();compute();
})();


