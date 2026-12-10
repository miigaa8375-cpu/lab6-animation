// Лаб 9: form validation функцүүд

function validateName(value) {
  const cleanValue = value.trim();
  if (cleanValue.length === 0) return { valid: false, value: cleanValue, message: "Нэрээ оруулна уу." };
  if (cleanValue.length < 2 || cleanValue.length > 50) return { valid: false, value: cleanValue, message: "Нэр 2–50 тэмдэгт байх ёстой." };
  if (/[0-9]/.test(cleanValue)) return { valid: false, value: cleanValue, message: "Нэр тоо агуулах ёсгүй." };
  return { valid: true, value: cleanValue, message: "" };
}

function validateEmail(value) {
  if (value.length === 0) return { valid: false, value, message: "Цахим шуудангаа оруулна уу." };
  if (/\s/.test(value)) return { valid: false, value, message: "Цахим шуудан зай агуулах ёсгүй." };
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(value)) return { valid: false, value, message: "Имэйл хаяг нэр@домэйн.өргөтгөл хэлбэртэй байна." };
  return { valid: true, value, message: "" };
}

function validatePassword(value) {
  if (value.length < 8) return { valid: false, value, message: "Нууц үг дор хаяж 8 тэмдэгт байна." };
  if (/\s/.test(value)) return { valid: false, value, message: "Нууц үг хоосон зай агуулах ёсгүй." };
  if (!/[A-Za-zА-Яа-яЁёӨөҮү]/.test(value) || !/[0-9]/.test(value)) {
    return { valid: false, value, message: "Нууц үг үсэг болон тоо агуулсан байна." };
  }
  return { valid: true, value, message: "" };
}

function validateMessage(value) {
  const cleanValue = value.trim();
  if (cleanValue.length < 10 || cleanValue.length > 500) {
    return { valid: false, value: cleanValue, message: "Санал хүсэлт 10–500 тэмдэгт байх ёстой." };
  }
  return { valid: true, value: cleanValue, message: "" };
}
