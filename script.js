/* Edit verified organization details in this one place. */
const FOUNDATION = {
  name: "Hope & Dignity Foundation",
  phone: "0538938140",
  whatsapp: "0538938140",
  email: "mcburnspas@gmail.com",
  mobileMoney: [
     { network: "MTN Mobile Money", accountName: "OSWALD MENSAH", number: "0538938140" },
  ],
  bank: {
    bankName: "OSWALD MENSAH & CO. LTD",
    accountName: "123456789",
    accountNumber: "1234567890",
    branch: "Main Branch"
  }
};

const causes = [
  {
    number: "01",
    title: "Prisoner Support",
    text: "Welfare assistance, rehabilitation and reintegration support that helps people rebuild their lives.",
    action: "Support reintegration"
  },
  {
    number: "02",
    title: "Widow Empowerment",
    text: "Livelihood support and practical training that helps widows provide for their families with confidence.",
    action: "Support livelihoods"
  },
  {
    number: "03",
    title: "Orphan Care & Education",
    text: "Care, school support and essential resources so children can learn, grow and thrive.",
    action: "Support a child"
  },
  {
    number: "04",
    title: "Disability Inclusion",
    text: "Access, empowerment and equal opportunities for persons with disabilities in every community.",
    action: "Support inclusion"
  }
];

const projects = [
  { category: "Education", status: "Planning", title: "Back-to-school support", text: "Helping vulnerable children return to school with essential learning materials." },
  { category: "Livelihoods", status: "Planning", title: "Women’s skills programme", text: "Practical vocational training and small-group enterprise support for widows." },
  { category: "Inclusion", status: "Planning", title: "Community access initiative", text: "Promoting dignity and participation for persons with disabilities." }
];

const stats = [
  { value: "—", label: "Donations verified" },
  { value: "—", label: "Projects completed" },
  { value: "—", label: "Communities reached" },
  { value: "—", label: "Lives supported" }
];

const $ = (selector) => document.querySelector(selector);
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#039;"
}[character]));
const hasText = (value) => typeof value === "string" && value.trim().length > 0;

$("#year").textContent = new Date().getFullYear();

$("#cause-grid").innerHTML = causes.map((cause) => `
  <article class="cause-card">
    <span class="cause-icon">${cause.number}</span>
    <h3>${escapeHtml(cause.title)}</h3>
    <p>${escapeHtml(cause.text)}</p>
    <a class="text-link green" href="#donate">${escapeHtml(cause.action)} <span aria-hidden="true">→</span></a>
  </article>
`).join("");

$("#project-grid").innerHTML = projects.map((project) => `
  <article class="project-card">
    <div class="project-image" role="img" aria-label="${escapeHtml(project.title)}"></div>
    <div class="project-content">
      <div class="project-meta"><span>${escapeHtml(project.category)}</span><span>${escapeHtml(project.status)}</span></div>
      <h3>${escapeHtml(project.title)}</h3>
      <p>${escapeHtml(project.text)}</p>
    </div>
  </article>
`).join("");

$("#stats-grid").innerHTML = stats.map((stat) => `
  <div class="stat"><strong>${escapeHtml(stat.value)}</strong><span>${escapeHtml(stat.label)}</span></div>
`).join("");

function copyText(value) {
  navigator.clipboard.writeText(value).then(() => showToast("Copied to clipboard")).catch(() => {
    const field = document.createElement("textarea");
    field.value = value;
    document.body.appendChild(field);
    field.select();
    document.execCommand("copy");
    field.remove();
    showToast("Copied to clipboard");
  });
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("show"), 2200);
}

const validMobileMoney = FOUNDATION.mobileMoney.filter((account) =>
  hasText(account.number) && hasText(account.accountName)
);
const bank = FOUNDATION.bank;
const hasBank = hasText(bank.bankName) && hasText(bank.accountName) && hasText(bank.accountNumber);

let paymentMarkup = "";
validMobileMoney.forEach((account) => {
  paymentMarkup += `
    <article class="payment-card">
      <span class="payment-label">Mobile Money</span>
      <h3>${escapeHtml(account.network)}</h3>
      <div class="payment-detail"><span>Account name</span><strong>${escapeHtml(account.accountName)}</strong></div>
      <div class="payment-detail"><span>Number</span><strong>${escapeHtml(account.number)}</strong></div>
      <button class="copy-button" type="button" data-copy="${escapeHtml(account.number)}">Copy number</button>
    </article>
  `;
});
if (hasBank) {
  paymentMarkup += `
    <article class="payment-card">
      <span class="payment-label">Bank transfer</span>
      <h3>${escapeHtml(bank.bankName)}</h3>
      <div class="payment-detail"><span>Account name</span><strong>${escapeHtml(bank.accountName)}</strong></div>
      <div class="payment-detail"><span>Account number</span><strong>${escapeHtml(bank.accountNumber)}</strong></div>
      ${hasText(bank.branch) ? `<div class="payment-detail"><span>Branch</span><strong>${escapeHtml(bank.branch)}</strong></div>` : ""}
      <button class="copy-button" type="button" data-copy="${escapeHtml(bank.accountNumber)}">Copy account number</button>
    </article>
  `;
}
if (!paymentMarkup) {
  paymentMarkup = `
    <article class="payment-card empty">
      <span class="payment-label">Donation details</span>
      <h3>Official accounts coming soon</h3>
      <p>We are preparing verified Mobile Money and bank details. Please contact us before sending a donation.</p>
    </article>
  `;
  $("#notification-card").hidden = true;
}
$("#payment-grid").innerHTML = paymentMarkup;

document.addEventListener("click", (event) => {
  const copyButton = event.target.closest("[data-copy]");
  if (copyButton) copyText(copyButton.dataset.copy);
});

const hasWhatsApp = hasText(FOUNDATION.whatsapp);
let contactMarkup = "";
if (hasText(FOUNDATION.phone)) {
  contactMarkup += `<article class="contact-card"><span>Phone</span><a href="tel:${escapeHtml(FOUNDATION.phone.replace(/\s/g, ""))}">${escapeHtml(FOUNDATION.phone)}</a></article>`;
}
if (hasWhatsApp) {
  contactMarkup += `<article class="contact-card"><span>WhatsApp</span><a href="https://wa.me/${encodeURIComponent(FOUNDATION.whatsapp)}?text=${encodeURIComponent("Hello Hope & Dignity Foundation, I would like to support your work.")}" target="_blank" rel="noopener">Start a conversation</a></article>`;
}
if (hasText(FOUNDATION.email)) {
  contactMarkup += `<article class="contact-card"><span>Email</span><a href="mailto:${escapeHtml(FOUNDATION.email)}">${escapeHtml(FOUNDATION.email)}</a></article>`;
}
if (!contactMarkup) {
  contactMarkup = `<article class="contact-card empty"><span>Contact details</span><p>Official phone, email and WhatsApp details are coming soon.</p></article>`;
}
$("#contact-details").innerHTML = contactMarkup;

const menuButton = $(".menu-toggle");
const navigation = $(".main-nav");
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  menuButton.setAttribute("aria-label", open ? "Open menu" : "Close menu");
  navigation.classList.toggle("open", !open);
});
navigation.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
    navigation.classList.remove("open");
  }
});

const form = $("#donation-form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = $("#form-message");
  const data = new FormData(form);
  if (data.get("website")) return;
  if (!form.checkValidity() || !data.get("consent")) {
    message.textContent = "Please complete the required fields and accept the consent statement.";
    form.reportValidity();
    return;
  }

  const notification = [
    "Donation notification — not confirmation of receipt",
    `Name: ${data.get("name")}`,
    `Contact: ${data.get("contact")}`,
    `Amount: ${data.get("currency")} ${data.get("amount")}`,
    `Method: ${data.get("method")}`,
    `Date: ${data.get("date")}`,
    `Reference: ${data.get("reference") || "Not provided"}`,
    `Cause: ${data.get("cause")}`
  ].join("\n");

  if (hasWhatsApp) {
    window.open(`https://wa.me/${FOUNDATION.whatsapp}?text=${encodeURIComponent(notification)}`, "_blank", "noopener");
    message.textContent = "Your notification is ready to send through WhatsApp.";
  } else if (hasText(FOUNDATION.email)) {
    window.location.href = `mailto:${FOUNDATION.email}?subject=${encodeURIComponent("Donation notification")}&body=${encodeURIComponent(notification)}`;
    message.textContent = "Your notification is ready in your email application.";
  } else {
    message.textContent = "Official contact details are not yet available.";
  }
});
