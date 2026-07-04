
function salary(basic, hra, bonus) {
  return basic + hra + bonus;
}

function showSalary() {

  let totalSalary = salary(40000, 12000, 6000);
  let output = "Total Salary : " + totalSalary;
  document.getElementById("output").innerHTML = output;
}