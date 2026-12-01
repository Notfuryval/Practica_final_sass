import "./styles/main.scss";

/* Menú hamburguesa */
const toggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("menu");

toggle?.addEventListener("click", () => {
  const open = menu.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open);
});

// Al pulsar un enlace del menú, lo cerramos para que no tape el contenido
menu?.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }
});

/* Formulario y popup */
/*Si, el popup está hecho con IA*/

const form = document.getElementById("signup-form");
const modal = document.getElementById("modal");

if (form && modal) {
  const modalTitle = document.getElementById("modal-title");
  const modalText = document.getElementById("modal-text");
  const modalList = document.getElementById("modal-list");
  const modalClose = document.getElementById("modal-close");

  const MESSAGE_NEWS =
    "Correo registrado, cuando la primera versión sea publicada se le notificará";
  const MESSAGE_NO_NEWS =
    "Gracias por crear tu cuenta, esperamos que te guste el juego.";

  const openModal = ({ type, title, text = "", items = [] }) => {
    modal.dataset.type = type;
    modalTitle.textContent = title;
    modalText.textContent = text;
    modalText.hidden = text === "";
    modalList.innerHTML = "";
    items.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      modalList.appendChild(li);
    });
    modalList.hidden = items.length === 0;
    modal.showModal();
  };

  modalClose.addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });

  modal.addEventListener("close", () => {
    if (modal.dataset.type === "success") {
      window.location.href = "index.html";
    }
  });

  const rules = {
    nombre: (v) => (v.trim().length >= 3 ? "" : "El nombre debe tener al menos 3 caracteres."),
    email: (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Introduce una dirección de correo válida.",
    pass: (v) =>
      /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(v)
        ? ""
        : "La contraseña necesita al menos 8 caracteres, una letra y un número.",
    pass2: (v) =>
      v !== "" && v === form.elements.pass.value ? "" : "Las contraseñas no coinciden.",
  };

  const fields = [...form.querySelectorAll(".field")];
  fields.forEach((f) => (f.dataset.hint = f.querySelector(".note").textContent));

  const checkField = (input) => {
    const message = rules[input.name](input.value);
    const field = input.closest(".field");
    field.classList.toggle("field--error", message !== "");
    field.querySelector(".note").textContent = message || field.dataset.hint;
    input.setAttribute("aria-invalid", message !== "");
    return message;
  };

  const terms = form.elements.terms;
  const termsLabel = document.getElementById("check-terms");
  const TERMS_MESSAGE = "Debes aceptar los términos y condiciones.";

  const checkTerms = () => {
    const message = terms.checked ? "" : TERMS_MESSAGE;
    termsLabel.classList.toggle("field--error", message !== "");
    return message;
  };

  fields.forEach((f) => {
    const input = f.querySelector("input");
    input.addEventListener("blur", () => {
      if (input.value !== "") checkField(input);
    });
    input.addEventListener("input", () => {
      if (f.classList.contains("field--error")) checkField(input);
    });
  });
  terms.addEventListener("change", checkTerms);

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const errors = fields
      .map((f) => checkField(f.querySelector("input")))
      .concat(checkTerms())
      .filter(Boolean);

    if (errors.length > 0) {
      openModal({
        type: "error",
        title: "Revisa el formulario",
        text: "Hay datos que corregir antes de continuar:",
        items: errors,
      });
      return;
    }
    const wantsNews = form.elements.news.checked;

    form.reset();
    fields.forEach((f) => {
      f.classList.remove("field--error");
      f.querySelector(".note").textContent = f.dataset.hint;
    });
    openModal({
      type: "success",
      title: "¡Registro completado!",
      text: wantsNews ? MESSAGE_NEWS : MESSAGE_NO_NEWS,
    });
  });
}
