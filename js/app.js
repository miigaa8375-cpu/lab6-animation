// Лаб 9: validation-ийг санал хүсэлтийн form-той холбох

const feedbackForm = document.getElementById("feedback-form");

if (feedbackForm) {
  const fields = {
    name: document.getElementById("feedback-name"),
    email: document.getElementById("feedback-email"),
    password: document.getElementById("feedback-password"),
    message: document.getElementById("feedback-message")
  };

  const validators = {
    name: validateName,
    email: validateEmail,
    password: validatePassword,
    message: validateMessage
  };

  function showFieldResult(fieldName) {
    const field = fields[fieldName];
    const result = validators[fieldName](field.value);
    const error = document.getElementById(fieldName + "-error");

    field.classList.toggle("invalid", !result.valid);
    field.classList.toggle("valid", result.valid);
    field.setAttribute("aria-invalid", String(!result.valid));
    error.textContent = result.message;

    if (result.valid) field.value = result.value;
    return result.valid;
  }

  Object.keys(fields).forEach(function (fieldName) {
    fields[fieldName].addEventListener("blur", function () {
      showFieldResult(fieldName);
    });
    fields[fieldName].addEventListener("input", function () {
      if (fields[fieldName].classList.contains("invalid")) {
        showFieldResult(fieldName);
      }
    });
  });

  feedbackForm.addEventListener("submit", function (event) {
    event.preventDefault();
    let isFormValid = true;

    Object.keys(fields).forEach(function (fieldName) {
      if (!showFieldResult(fieldName)) isFormValid = false;
    });

    const status = document.getElementById("form-status");
    if (isFormValid) {
      status.textContent = "Таны санал хүсэлт амжилттай шалгагдлаа!";
      status.className = "form-status success";
      feedbackForm.reset();
      Object.keys(fields).forEach(function (fieldName) {
        fields[fieldName].classList.remove("valid", "invalid");
        fields[fieldName].removeAttribute("aria-invalid");
        document.getElementById(fieldName + "-error").textContent = "";
      });
    } else {
      status.textContent = "Улаанаар тэмдэглэсэн талбаруудыг шалгана уу.";
      status.className = "form-status error";
    }
  });

  feedbackForm.addEventListener("reset", function () {
    window.setTimeout(function () {
      Object.keys(fields).forEach(function (fieldName) {
        fields[fieldName].classList.remove("valid", "invalid");
        fields[fieldName].removeAttribute("aria-invalid");
        document.getElementById(fieldName + "-error").textContent = "";
      });
      const status = document.getElementById("form-status");
      status.textContent = "";
      status.className = "form-status";
    }, 0);
  });
}
