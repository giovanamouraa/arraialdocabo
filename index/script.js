
// IMPORTANTE: troque o número abaixo pelo WhatsApp da responsável pela casa.
// Use código do país + DDD + número, somente números. Ex.: 5521999999999
const WHATSAPP_NUMBER = "5521999999999";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#booking-form");
  if (!form) return;

  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
  const checkin = document.querySelector("#checkin");
  const checkout = document.querySelector("#checkout");
  checkin.min = localToday;
  checkout.min = localToday;

  checkin.addEventListener("change", () => {
    if (checkin.value) {
      const nextDay = new Date(checkin.value + "T12:00:00");
      nextDay.setDate(nextDay.getDate() + 1);
      const minCheckout = new Date(nextDay.getTime() - nextDay.getTimezoneOffset() * 60000).toISOString().split("T")[0];
      checkout.min = minCheckout;
      if (checkout.value && checkout.value <= checkin.value) checkout.value = "";
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (checkout.value <= checkin.value) {
      alert("A data de saída precisa ser posterior à data de entrada.");
      return;
    }
    const data = new FormData(form);
    const message = [
      "Olá! Gostaria de consultar a disponibilidade da casa de praia em Arraial.",
      "",
      `Nome: ${data.get("name")}`,
      `Telefone: ${data.get("phone")}`,
      `Entrada: ${data.get("checkin")}`,
      `Saída: ${data.get("checkout")}`,
      `Hóspedes: ${data.get("guests")}`,
      `Observações: ${data.get("notes") || "Nenhuma"}`
    ].join("\\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    if (WHATSAPP_NUMBER === "5521999999999") {
      document.querySelector("#form-message").textContent =
        "Demonstração: antes de publicar, substitua o número de exemplo pelo WhatsApp correto no arquivo script.js.";
    }
    window.open(url, "_blank", "noopener");
  });
});
