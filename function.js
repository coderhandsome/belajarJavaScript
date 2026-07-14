// Mendeklarasikan function
function convertCelsiusToFahrenheit(celsius) {
  // Menghitung konversi dari Celsius ke Fahrenheit
  var fahrenheit = (celsius * 9) / 5 + 32;
  return fahrenheit;
}

// =================== Memanggil function ===================

// Memanggil function dan menampilkan hasil konversi
var celsiusValue = 25;
var fahrenheitValue = convertCelsiusToFahrenheit(celsiusValue);
console.log(celsiusValue + "°C is equal to " + fahrenheitValue + "°F");

// =================== Hoisting function ===================

// Hoisting function
// Function declaration dapat dipanggil sebelum dideklarasikan karena hoisting
console.log(convertFahrenheitToCelsius(77)); // Output: 25

function convertFahrenheitToCelsius(fahrenheit) {
  // Menghitung konversi dari Fahrenheit ke Celsius
  var celsius = ((fahrenheit - 32) * 5) / 9;
  return celsius;
}

// Memanggil function dan menampilkan hasil konversi
var fahrenheitValue2 = 77;
var celsiusValue2 = convertFahrenheitToCelsius(fahrenheitValue2);
console.log(fahrenheitValue2 + "°F is equal to " + celsiusValue2 + "°C");

// =================== Parameter dan Argument ===================

// Note
// Parameter function adalah variabel yang digunakan untuk menerima nilai saat function dipanggil. Parameter dapat memiliki nilai default jika tidak diberikan saat pemanggilan function.
// Argument adalah nilai yang diberikan saat memanggil function. Argument akan diteruskan ke parameter function untuk digunakan dalam proses di dalam function. Argument ini bisa berupa nilai literal, variabel, atau hasil dari ekspresi lainnya.

// =================== Default Parameter===================

// Default Parameter
function convertCelsiusToFahrenheitP2(temperature) {
  const temperatureInFahrenheit = (9 / 5) * temperature + 32;
  console.log("Hasil konversi:", temperatureInFahrenheit);
}

convertCelsiusToFahrenheitP2();

/* Output:
Hasil konversi: NaN

Output jika memanggil function tanpa memberi argument tergantung pada pada 
proses yang terjadi di dalam function body. Misalnya, output akan bernilai NaN 
jika proses yang ada di dalam function body adalah perhitungan, karena saat proses 
kalkulasi salah satu operan (yang merupakan argument saat pemanggilan function) bukan 
bertipe number atau numerik, melainkan undefined.
*/

function convertCelsiusToFahrenheitP3(temperature) {
  if (temperature !== undefined) { //conditional statement untuk mengecek apakah argument diberikan atau tidak, jika tidak diberikan proses kalkulasi tidak akan dijalankan.
      const temperatureInFahrenheit = 9 / 5 * temperature + 32;
      return temperatureInFahrenheit;
  }
}
let hasilKalkulas = convertCelsiusToFahrenheitP3(10); // Output: 50
console.log(convertCelsiusToFahrenheitP3()); // Output: 50

// Menggunakan sintanksis assignment operator untuk memberikan nilai default pada parameter function
function convertCelsiusToFahrenheitP4(temperature = 50) {
  const temperatureInFahrenheit = (9 / 5) * temperature + 32;
  return temperatureInFahrenheit;
}
// Memanggil function tanpa memberikan argument akan menggunakan nilai default parameter function
console.log(convertCelsiusToFahrenheitP4()); // Output: 122
// Mengubah nilai argument saat memanggil function akan mengubah nilai default parameter function
console.log(convertCelsiusToFahrenheitP4(10)); // Output: 50

// =================== Return Value ===================
function sumNumbers(a, b) {
  const result = a + b;
  return result;
}
const result = console.log('5 + 10 = ' + sumNumbers(5, 10));
console.log(result); // Output: 15

/* Jika function tidak memiliki return statement, maka function akan mengembalikan nilai undefined secara default.  
Function yang memiliki return statement akan mengembalikan nilai yang ditentukan dalam return statement. Nilai ini dapat digunakan di luar function, misalnya untuk disimpan dalam variabel atau digunakan sebagai argumen untuk function lain. */

// Function akan terhenti eksekusinya saat return statement dijalankan, sehingga kode setelah return statement tidak akan dieksekusi. 
function generateGreetingWorldMessage() {
  return "Hello, World!";
  console.log("This line will not be executed."); // Kode ini tidak akan dieksekusi
}

// =================== Function Expression ===================
/* Function expression adalah function yang didefinisikan sebagai ekspresi.
Function expression dapat disimpan dalam variabel, array, atau objek. 
Function expression tidak memiliki nama (anonymous function) dan tidak 
dapat dipanggil sebelum didefinisikan karena tidak mengalami hoisting. */

const sumNumbersExpression = function(a, b) {
  return a + b;
};
console.log(sumNumbersExpression(5, 10)); // Output: 15

// Menjadi First-Class Citizen
/* Function expression dapat digunakan sebagai first-class citizen, artinya function dapat diperlakukan seperti nilai lainnya. 
Function expression dapat disimpan dalam variabel, array, atau objek, dan dapat diteruskan sebagai argumen ke function lain atau dikembalikan sebagai nilai dari function lain. */

function multiply(a, b) {
  return a * b;
}

function calculate(operation, a, b) {
  return operation(a, b);
}

const resultNum = calculate(multiply, 5, 10);
console.log(resultNum); // Output: 50 

// Closure
/* Function expression dapat membentuk closure, yaitu kemampuan function untuk mengakses variabel dari lingkup luar (outer scope) meskipun function tersebut dieksekusi di lingkup yang berbeda. 
Closure memungkinkan function untuk "mengingat" variabel dari lingkup luar saat function tersebut didefinisikan. */
function createCounter() {
  let count = 0; // Variabel count berada di lingkup luar (outer scope) dari function increment 
  return function increment() {
    count++;
    return count;
  };
}
const counter = createCounter();
console.log(counter()); // Output: 1
console.log(counter()); // Output: 2
console.log(counter()); // Output: 3

// Membuat instance baru dari counter
const counter2 = createCounter();
console.log(counter2()); // Output: 1
console.log(counter2()); // Output: 2
console.log(counter2()); // Output: 3

// Higher-Order Function
/* Function expression dapat digunakan sebagai higher-order function, yaitu function yang menerima function lain sebagai argumen atau mengembalikan function lain sebagai nilai. 
Higher-order function memungkinkan kita untuk membuat fungsi yang lebih fleksibel dan dapat digunakan kembali. */
// 1. Ini fungsi biasa (akan digunakan sebagai callback)
function sapaHalo(nama) {
  return `Halo, ${nama}!`;
}

// 2. Ini adalah Higher-Order Function karena menerima fungsi lain ('aksi') sebagai argumen
function prosesPengguna(namaPengguna, aksi) {
  console.log("Memproses data...");
  return aksi(namaPengguna); // Menjalankan fungsi yang dikirim
}

// 3. Cara memanggilnya: kita oper fungsi 'sapaHalo' ke dalam 'prosesPengguna'
const hasil = prosesPengguna("Budi", sapaHalo);
console.log(hasil); 
// Output:
// Memproses data...
// Halo, Budi!


// =================== Arrow Function ===================
/* Arrow function adalah sintaksis yang lebih ringkas untuk menulis function expression. 
Arrow function menggunakan tanda panah (=>) untuk mendefinisikan function. 
Arrow function tidak memiliki binding untuk this, arguments, super, atau new.target. */
const sumNumbersArrow = (a, b) => a + b;
console.log(sumNumbersArrow(5, 10)); // Output: 15