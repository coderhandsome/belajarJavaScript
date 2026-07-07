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

// Hoisting function
// Function declaration dapat dipanggil sebelum dideklarasikan karena hoisting
console.log(convertFahrenheitToCelsius(77)); // Output: 25

function convertFahrenheitToCelsius(fahrenheit) {
    // Menghitung konversi dari Fahrenheit ke Celsius
    var celsius = (fahrenheit - 32) * 5/9;
    return celsius;
}

// Memanggil function dan menampilkan hasil konversi
var fahrenheitValue2 = 77;
var celsiusValue2 = convertFahrenheitToCelsius(fahrenheitValue2);
console.log(fahrenheitValue2 + "°F is equal to " + celsiusValue2 + "°C");

// Note
// Parameter function adalah variabel yang digunakan untuk menerima nilai saat function dipanggil. Parameter dapat memiliki nilai default jika tidak diberikan saat pemanggilan function.
// Argument adalah nilai yang diberikan saat memanggil function. Argument akan diteruskan ke parameter function untuk digunakan dalam proses di dalam function. Argument ini bisa berupa nilai literal, variabel, atau hasil dari ekspresi lainnya.

