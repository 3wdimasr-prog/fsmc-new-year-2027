"use strict";
const CAMPAIGN = {
  whatsapp: "966501587400",
  end: "2027-01-10T23:59:59+03:00",
  name: "عروض العام الجديد 2027",
  clinic: "عيادات الاختصاصي الطبي الأول"
};
const form = document.getElementById("booking-form");
const department = document.getElementById("department");
const phone = document.getElementById("phone");
const status = document.getElementById("form-state");
const booking = document.getElementById("booking");
const submitButton = document.getElementById("submit-button");
function normalizePhone(value) {
  let number = value.trim().replace(/[٠-٩]/g, n => "٠١٢٣٤٥٦٧٨٩".indexOf(n)).replace(/[۰-۹]/g,n => "۰۱۲۳۴۵۶۷۸۹".indexOf(n)).replace(/[\s()+-]/g,"");
  if (/^00966/.test(number)) number = number.slice(2);
  if (/^05\d{8}$/.test(number)) return "966" + number.slice(1);
  if (/^5\d{8}$/.test(number)) return "966" + number;
  if (/^9665\d{8}$/.test(number)) return number;
  return "";
}
phone.addEventListener("input",() => phone.setCustomValidity(""));
document.querySelectorAll("[data-department]").forEach(button => {
  button.addEventListener("click", () => {
    department.value = button.dataset.department;
    booking.scrollIntoView({behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto":"smooth"});
    department.focus({preventScroll:true});
  });
});
function campaignExpired() { return Date.now() > Date.parse(CAMPAIGN.end); }
function applyExpiry() {
  if (!campaignExpired()) return;
  document.getElementById("expired-notice").hidden = false;
  submitButton.disabled = true;
  submitButton.querySelector("span").textContent = "انتهت مدة العرض";
  status.textContent = "يمكنك التواصل مباشرة عبر واتساب للاستفسار عن العروض الحالية.";
  status.hidden = false;
  document.querySelectorAll("[data-book]").forEach(el => {
    el.href = "https://wa.me/" + CAMPAIGN.whatsapp;
    el.textContent = "استفسر عن العروض الحالية";
  });
}
applyExpiry();
form.addEventListener("submit", event => {
  event.preventDefault();
  if (campaignExpired()) { applyExpiry(); return; }
  const normalized = normalizePhone(phone.value);
  if (!normalized) {
    phone.setCustomValidity("يرجى إدخال رقم جوال سعودي صحيح، مثل 05xxxxxxxx.");
    phone.reportValidity();
    return;
  }
  const name = form.elements.name.value.trim().replace(/[\r\n]+/g," ");
  if (!name) { form.elements.name.focus(); return; }
  const data = new FormData(form);
  const message = [
    "السلام عليكم، أرغب بالاستفادة من " + CAMPAIGN.name + " في " + CAMPAIGN.clinic + ".",
    "",
    "الاسم: " + name,
    "الجوال: +" + normalized,
    "القسم: " + data.get("department"),
    "العرض: " + data.get("offer"),
    "موعد الحجز المفضل: " + data.get("when"),
    "",
    "أرجو التواصل معي لتنسيق الموعد وتوضيح تفاصيل العرض."
  ].join("\n");
  const url = "https://wa.me/" + CAMPAIGN.whatsapp + "?text=" + encodeURIComponent(message);
  status.textContent = "تم تجهيز رسالتك. راجعها وأرسلها داخل واتساب لإكمال طلبك.";
  status.hidden = false;
  window.location.assign(url);
});
