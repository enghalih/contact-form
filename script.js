const DEBUG = false;
const form = document.getElementById("form");

form?.addEventListener("submit", (e) => {
  e.preventDefault();

  const datas = Object.fromEntries(new FormData(form));

  if (!validated(datas)) return;

  const toast = document.getElementById("toast");

  toast.style.opacity = 1;

  setTimeout(() => {
    toast.style.opacity = 0;
  }, 3000);

  debug(datas);
});

function validated(datas) {
  const { firstName, lastName, email, queryType, message, agreement } = datas;

  document.getElementById("query-type").classList.toggle("error", !queryType);
  document.getElementById("agreement").classList.toggle("error", !agreement);

  const datasKeys = Object.keys(datas);
  datasKeys.forEach((key) => {
    const element =
      document.querySelector(`.text-field:has(input[name="${key}"]`) ||
      document.querySelector(`.checkbox-container:has(input[name="${key}"]`) ||
      document.querySelector(`.text-field:has(textarea[name="${key}"]`);
    debug(element);
    element.classList.toggle("error", !datas[key].trim());
  });

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  document.querySelector(`.text-field:has(input[name="email"]`).classList.toggle("error", !isEmailValid);

  if (
    !(
      firstName &&
      lastName &&
      isEmailValid &&
      queryType &&
      message &&
      agreement
    )
  ) {
    return false;
  }

  return true;
}

function debug(...content) {
  if (!DEBUG) return;

  console.log(content);
}
