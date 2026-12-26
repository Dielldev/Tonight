function showError(input, message) {
  const group = input.closest(".form-group");
  group.classList.add("error");

  let text = group.querySelector(".error-text");
  if (!text) {
    text = document.createElement("small");
    text.className = "error-text";
    group.appendChild(text);
  }
  text.textContent = message;
}

function clearErrors(form) {
  form.querySelectorAll(".form-group").forEach(function (group) {
    group.classList.remove("error");
  });
  form.querySelectorAll(".error-text").forEach(function (text) {
    text.remove();
  });
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
