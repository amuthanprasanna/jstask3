function showProfile() {
  let output = "";

  if (true) {
    var company = "Stackly";             
    let designation = "MERN Developer";   
    const salary = 50000;                 

    output += "Inside block:<br>";
    output += "Company: " + company + "<br>";
    output += "Designation: " + designation + "<br>";
    output += "Salary: " + salary + "<br><br>";
  }

  output += "Outside block:<br>";

  output += "Company: " + company + "<br>";

  try {
    output += "Designation: " + designation + "<br>";
  } catch (error) {
    output += "Designation Error: " + error.message + "<br>";
  }

  try {
    output += "Salary: " + salary + "<br>";
  } catch (error) {
    output += "Salary Error: " + error.message + "<br>";
  }

  document.getElementById("output").innerHTML = output;
}