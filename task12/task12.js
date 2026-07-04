
function foodBill(food) {
  return function(drinks) {
    return function(dessert) {
      return food + drinks + dessert;
    };
  };
}

function showFoodBill() {

  let total = foodBill(200)(100)(80);
  let output = "Total Bill : " + total;
  document.getElementById("output").innerHTML = output;
}