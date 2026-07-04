
function withdraw(callback) {
  let output = "Processing...<br>";
  document.getElementById("output").innerHTML = output;

  setTimeout(() => {
    callback();
  }, 2000);
}

function transactionSuccess() {
  let output = document.getElementById("output").innerHTML;
  output += "Transaction Successful";
  document.getElementById("output").innerHTML = output;
}