// Solar Calculator - Lightweight Implementation for Leader
document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('solar-calculator');
  if (!form) return;

  var billInput = document.getElementById('monthly-bill');
  var typeSelect = document.getElementById('property-type');
  var slider = document.getElementById('system-size-slider');
  var sizeValue = document.getElementById('system-size-value');
  var applySubsidy = document.getElementById('apply-subsidy');
  var subsidyGroup = document.getElementById('subsidy-checkbox-group');

  var systemCostEl = document.getElementById('system-cost');
  var govSubsidyEl = document.getElementById('government-subsidy');
  var netInvestmentEl = document.getElementById('net-investment');
  var paybackEl = document.getElementById('payback-period');
  var annualSavingsEl = document.getElementById('annual-savings');
  var totalProfitEl = document.getElementById('total-profit');
  var subsidyBreakdownEl = document.getElementById('subsidy-breakdown');

  function toCurrency(num) {
    return '₹' + num.toLocaleString('en-IN');
  }

  function calc() {
    var bill = Number(billInput.value || 5000);
    var size = Number(slider.value || 4.5);
    sizeValue.textContent = size.toString();

    // Baseline assumptions for Maharashtra
    var unitRate = 10; // ₹/kWh approx blended
    var genPerKW = 4; // kWh per day per kW
    var days = 365;
    var annualGen = size * genPerKW * days; // kWh
    var annualSavings = Math.round(annualGen * unitRate);

    // Cap savings by annual bill (approx)
    var annualBill = bill * 12;
    if (annualSavings > annualBill) annualSavings = annualBill;

    // System cost (turnkey) ₹55k/kW residential, ₹50k others
    var ratePerKW = typeSelect.value === 'residential' ? 55000 : 50000;
    var systemCost = Math.round(ratePerKW * size);

    // Subsidy - PM Surya Ghar (indicative): up to ₹78k
    var subsidy = 0;
    if (typeSelect.value === 'residential') {
      subsidyGroup.style.display = '';
      if (applySubsidy && applySubsidy.checked) {
        // Slab based: up to 2kW → ₹30k; 2–3kW add ₹18k; 3kW+ add ₹30k cap 78k
        var slab = 0;
        if (size <= 2) slab = 30000;
        else if (size <= 3) slab = 30000 + 18000;
        else slab = 30000 + 18000 + 30000;
        subsidy = Math.min(78000, slab);
        subsidyBreakdownEl.style.display = '';
        subsidyBreakdownEl.innerHTML = '<small>Indicative subsidy as per PM Surya Ghar. Final amount subject to DISCOM/MNRE approval.</small>';
      } else {
        subsidyBreakdownEl.style.display = 'none';
      }
    } else {
      subsidyGroup.style.display = 'none';
      subsidyBreakdownEl.style.display = 'none';
    }

    var netInvestment = Math.max(0, systemCost - subsidy);

    // Payback (years)
    var payback = annualSavings > 0 ? (netInvestment / annualSavings) : 0;

    // 25-year savings (simple)
    var totalProfit = Math.max(0, annualSavings * 25 - netInvestment);

    systemCostEl.textContent = toCurrency(systemCost);
    govSubsidyEl.textContent = subsidy ? '-' + toCurrency(subsidy) : '₹0';
    netInvestmentEl.textContent = toCurrency(netInvestment);
    paybackEl.textContent = payback.toFixed(1);
    annualSavingsEl.textContent = toCurrency(annualSavings);
    totalProfitEl.textContent = toCurrency(Math.round(totalProfit / 1000) * 1000).replace('₹', '₹');
  }

  ['input', 'change'].forEach(function (evt) {
    billInput.addEventListener(evt, calc);
    typeSelect.addEventListener(evt, calc);
    slider.addEventListener(evt, calc);
    if (applySubsidy) applySubsidy.addEventListener(evt, calc);
  });

  // Initial
  calc();

  // WhatsApp CTA
  var waBtn = document.querySelector('.whatsapp-btn, .whatsapp-btn-large');
  if (waBtn) {
    waBtn.addEventListener('click', function () {
      var size = slider.value;
      var bill = billInput.value || '5000';
      var text = encodeURIComponent('Hi Leader, I want a solar quote. Monthly bill: ₹' + bill + ', System type: ' + (typeSelect.value || '-') + ', Size: ' + size + 'kW');
      window.open('https://wa.me/919822444542?text=' + text, '_blank');
    });
  }
});


