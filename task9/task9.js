
function calculateTotal() {
  let totalMarks = 485;
  return totalMarks;
}

function showResult() {

  let result = calculateTotal();
  let output = "Total Marks : " + result;
  document.getElementById("output").innerHTML = output;
}