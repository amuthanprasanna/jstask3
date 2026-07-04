
const showTemperature = (city, temperature) => {
  let output = city + " Temperature is " + temperature + "°C";
  document.getElementById("output").innerHTML = output;
};