
function makePayment(callback) {
  let output = "Payment Processing...<br>";
  document.getElementById("output").innerHTML = output;


  setTimeout(() => {
    callback();
  }, 2000);
}

function paymentSuccess() {
  let output = document.getElementById("output").innerHTML;
  output += "Payment Successful";
  document.getElementById("output").innerHTML = output;
}