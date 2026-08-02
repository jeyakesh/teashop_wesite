const itemPrices = {
  "Classic Tea - Rs. 20": 20,
  "Ginger Tea - Rs. 25": 25,
  "Masala Tea - Rs. 30": 30,
  "Samosa - Rs. 18": 18,
  "Vada - Rs. 15": 15,
  "Biscuit Pack - Rs. 12": 12
};

const billingForm = document.getElementById("billing-form");

if (billingForm) {
  billingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const customer = document.getElementById("customer").value.trim() || "Walk-in Guest";
    const item = document.getElementById("item").value;
    const quantity = Number(document.getElementById("quantity").value) || 1;
    const payment = document.getElementById("payment").value;
    const subtotal = itemPrices[item] * quantity;
    const service = 5;
    const total = subtotal + service;

    document.getElementById("bill-customer").textContent = customer;
    document.getElementById("bill-item").textContent = item.replace(/ - Rs\.\s\d+/, "");
    document.getElementById("bill-quantity").textContent = String(quantity);
    document.getElementById("bill-payment").textContent = payment;
    document.getElementById("bill-subtotal").textContent = `Rs. ${subtotal}`;
    document.getElementById("bill-service").textContent = `Rs. ${service}`;
    document.getElementById("bill-total").textContent = `Rs. ${total}`;
  });
}

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const note = document.getElementById("contact-note");
    note.textContent = "Thanks for your message. Nalla Kadai will get back to you soon.";
    contactForm.reset();
  });
}
