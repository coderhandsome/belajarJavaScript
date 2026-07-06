// Mendeklarasikan function
function convertCelsiusToFahrenheit(celsius) {
    // Menghitung konversi dari Celsius ke Fahrenheit
    var fahrenheit = (celsius * 9/5) + 32;
    return fahrenheit;
}

// Memanggil function dan menampilkan hasil konversi
var celsiusValue = 25;
var fahrenheitValue = convertCelsiusToFahrenheit(celsiusValue);
console.log(celsiusValue + "°C is equal to " + fahrenheitValue + "°F");