function atmMachine() {
  let output = "";
  try {
    output += "Account Balance (var) before declaration: " + accountBalanceVar + "<br>";
  } catch (error) {
    output += "Var Error: " + error.message + "<br>";
  }

  var accountBalanceVar = 1000; 
  output += "Account Balance (var) after declaration: " + accountBalanceVar + "<br><br>";

  try {
    output += "Account Balance (let) before declaration: " + accountBalanceLet + "<br>";
  } catch (error) {
    output += "Let Error: " + error.message + "<br>";
  }

  let accountBalanceLet = 2000; 
  output += "Account Balance (let) after declaration: " + accountBalanceLet + "<br><br>";

  try {
    output += "Account Balance (const) before declaration: " + accountBalanceConst + "<br>";
  } catch (error) {
    output += "Const Error: " + error.message + "<br>";
  }

  const accountBalanceConst = 3000; 
  output += "Account Balance (const) after declaration: " + accountBalanceConst + "<br>";

  document.getElementById("output").innerHTML = output;
}