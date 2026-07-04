function employeeLogin() {
  var companyName = "Stackly IT"; // Accessible outside the block

  let output = "";

  if (true) {
    let employeeId = "EMP123";    
    const password = "securePass";

    output += "Inside block:<br>";
    output += "Company Name: " + companyName + "<br>";
    output += "Employee ID: " + employeeId + "<br>";
    output += "Password: " + password + "<br>";
  }

  output += "<br>Outside block:<br>";
  output += "Company Name: " + companyName + "<br>";

  try {
    output += "Employee ID: " + employeeId + "<br>";
  } catch (error) {
    output += "Employee ID Error: " + error.message + "<br>";
  }

  try {
    output += "Password: " + password + "<br>";
  } catch (error) {
    output += "Password Error: " + error.message + "<br>";
  }

  document.getElementById("output").innerHTML = output;
}