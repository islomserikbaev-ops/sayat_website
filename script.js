const hoursInput = document.getElementById("hours");
const rateInput = document.getElementById("rate");
const taxInput = document.getElementById("tax");

function formatMoney(value) {
  return new Intl.NumberFormat("kk-KZ", { maximumFractionDigits: 0 }).format(value) + " ₸";
}

function calculateSalary() {
  const hours = Number(hoursInput.value);
  const rate = Number(rateInput.value);
  const taxRate = Number(taxInput.value);

  if (![hours, rate, taxRate].every(Number.isFinite) ||
      hours < 0 || rate < 0 || taxRate < 0 || taxRate > 100) {
    alert("Мәндерді дұрыс енгізіңіз. Салық 0 мен 100 аралығында болуы керек.");
    return;
  }

  const gross = hours * rate;
  const tax = gross * taxRate / 100;
  const net = gross - tax;

  document.getElementById("grossSalary").textContent = formatMoney(gross);
  document.getElementById("taxAmount").textContent = formatMoney(tax);
  document.getElementById("netSalary").textContent = formatMoney(net);
  document.getElementById("hoursResult").textContent = hours + " сағат";
}

document.getElementById("calculateBtn").addEventListener("click", calculateSalary);
[hoursInput, rateInput, taxInput].forEach(input => {
  input.addEventListener("keydown", event => {
    if (event.key === "Enter") calculateSalary();
  });
});

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

calculateSalary();
