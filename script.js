function convertSpeed() {
    let value = parseFloat(document.getElementById("speedValue").value)
   let unit = document.getElementById("unit").value;
   let resultText = "";

   if (unit === "ms") {
    resultText = value * 3.6 + "km/h";
   } else {
    resultText = (value / 3.6) + "m/s";
   }

   document.getElementById("result").innerText = "Result: " + resultText;    
}