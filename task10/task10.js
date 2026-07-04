
function cartTotal(price1, price2, price3) {
  let total = price1 + price2 + price3;
  return total;
}

function showCartTotal() {

  let totalAmount = cartTotal(150, 200, 135);
  let output = "Total Amount : " + totalAmount;
  document.getElementById("output").innerHTML = output;
}