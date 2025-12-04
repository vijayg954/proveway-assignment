const boxes = document.querySelectorAll(".box");
const totalAmount = document.getElementById("totalAmount");

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    boxes.forEach((b) => b.classList.remove("active"));
    box.classList.add("active");
    box.querySelector("input[type='radio']").checked = true;

    const priceText = box.querySelector(".price").textContent;

    totalAmount.textContent = priceText;
  });
});
