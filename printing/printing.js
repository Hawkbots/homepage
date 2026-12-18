// HawkBots Printing: order form helpers (the shared ../script.js handles nav, reveal and glitch).
(() => {
  // "Order a Shirt/Hoodie" buttons preselect the item in the order form
  const itemSelect = document.getElementById("f-item");
  document.querySelectorAll("[data-item]").forEach((btn) => {
    btn.addEventListener("click", () => { if (itemSelect) itemSelect.value = btn.dataset.item; });
  });

  // Order form: build a readable email instead of a raw form post
  const form = document.getElementById("order-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const d = new FormData(form);
      const subject = `HawkBots Printing order: ${d.get("item")} x${d.get("quantity")}`;
      const body = `Name: ${d.get("name")}\nItem: ${d.get("item")}\nQuantity: ${d.get("quantity")}\n\n${d.get("message")}`;
      window.location.href = `mailto:ovhsrobotics@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }
})();
