const form = document.querySelector("#request");
const fields = form.elements;
const dialog = document.querySelector("#review");
const requested = new URLSearchParams(location.search).get("format");
if ([...fields.format.options].some((option) => option.value === requested)) {
  fields.format.value = requested;
}
for (const link of document.querySelectorAll("a[data-format]")) {
  link.addEventListener("click", () => {
    fields.format.value = link.dataset.format;
  });
}
form.querySelector("button").disabled = false;
for (const field of [fields.person, fields.contact]) {
  field.addEventListener("input", () => field.setCustomValidity(""));
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = fields.person.value.trim();
  const contact = fields.contact.value.trim();
  const phone = contact.replace(/[\s()-]/g, "");
  if (!name) fields.person.setCustomValidity("Введите имя.");
  if (!/^\+?\d{7,15}$/.test(phone) && !/^@[a-zA-Z0-9_]{5,32}$/.test(contact)) {
    fields.contact.setCustomValidity(
      "Введите номер телефона или имя в Telegram в формате @username.",
    );
  }
  if (!form.reportValidity()) return;
  const question = fields.question.value.trim();
  const message = [
    "Здравствуйте! Меня зовут " + name + ".",
    "Хочу записаться на консультацию «" +
      fields.format.selectedOptions[0].text +
      "».",
    "Мой контакт: " + contact,
    question && "Мой вопрос: " + question,
  ]
    .filter(Boolean)
    .join("\n");
  const recipient = String(window.lunaContacts?.whatsapp || "").replace(
    /[\s()+-]/g,
    "",
  );
  const direct = /^[1-9]\d{6,14}$/.test(recipient);
  const url = new URL("https://wa.me/" + (direct ? recipient : ""));
  url.searchParams.set("text", message);
  document.querySelector("#draft").textContent = message;
  document.querySelector("#send").href = url.href;
  document.querySelector("#delivery").textContent = direct
    ? "Сообщение откроется в чате специалиста. Время встречи согласуется в переписке."
    : "Демонстрационный режим. Получателя вы выбираете в WhatsApp.";
  dialog.showModal();
});
document.querySelector("#edit").addEventListener("click", () => dialog.close());
