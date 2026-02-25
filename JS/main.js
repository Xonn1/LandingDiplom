document.addEventListener("DOMContentLoaded", function () {
  const accordionItems = document.querySelectorAll(".accordion__item");

  accordionItems.forEach((item) => {
    const header = item.querySelector(".accordion__header");
    const body = item.querySelector(".accordion__body");
    const icon = item.querySelector(".icon");

    header.addEventListener("click", function () {
      const isOpen = item.classList.contains("open");

      accordionItems.forEach((i) => {
        i.classList.remove("open");
        i.querySelector(".accordion__body").style.maxHeight = null;
        const icon = i.querySelector(".icon");
        if (icon) icon.src = "assets/image/downnn.svg";
      });

      if (isOpen) return;

      item.classList.add("open");
      body.style.maxHeight = body.scrollHeight + "px";
      if (icon) icon.src = "assets/image/uppp.svg";
    });
  });
});

(function () {
  const form = document.getElementById('lead-form');
  if (!form) return;

  const nameEl = document.getElementById('lead-name');
  const companyEl = document.getElementById('lead-company');
  const emailEl = document.getElementById('lead-email');
  const phoneEl = document.getElementById('lead-phone');
  const messageEl = document.getElementById('lead-message');
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const payload = {
      name: nameEl.value.trim(),
      company: companyEl.value.trim(),
      email: emailEl.value.trim(),
      phone: phoneEl.value.trim(),
      message: messageEl.value.trim(),
    };

    // простая защита от пустоты, чтобы не слать мусор
    if (!payload.name || !payload.company || !payload.email || !payload.phone) {
      alert('Заполни обязательные поля (*)');
      return;
    }

    // блокируем кнопку на время запроса
    const oldText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправка...';

    try {
      const res = await fetch('http://localhost:1337/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: payload }),
      });

      if (!res.ok) {
        const txt = await res.text();
        alert('Ошибка отправки: ' + txt);
        return;
      }

      form.reset();
      alert('Заявка отправлена');
    } catch (err) {
      console.error(err);
      alert('Не удалось отправить. Проверь, что Strapi запущен.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = oldText;
    }
  });
})();