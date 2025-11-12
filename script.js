const qs = (s, el = document) => el.querySelector(s);

const form = qs("#contactForm");
const modal = qs("#resultModal");
const closeModal = qs("#closeModal");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = qs("#name").value.trim();
  const email = qs("#email").value.trim();
  const message = qs("#message").value.trim();

  if (!name || !email || !message) {
    alert("Completati toate campurile!");
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert("Email invalid!");
    return;
  }

  qs("#pvName").textContent = name;
  qs("#pvEmail").textContent = email;
  qs("#pvMessage").textContent = message;

  qs("#mName").textContent = name;
  qs("#mEmail").textContent = email;
  qs("#mMessage").textContent = message;

  if (typeof modal.showModal === "function") {
    modal.showModal();
  } else {
    alert(`Nume: ${name}\nEmail: ${email}\nMesaj: ${message}`);
  }
});

closeModal.addEventListener("click", () => modal.close());
qs("#year").textContent = new Date().getFullYear();
