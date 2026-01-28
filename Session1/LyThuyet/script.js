// console.log("HELLO WORDL");
// Khai báo biến chỉ cần từ khóa let & const
let name = "Thái";

let name_02;

let age = 20;

const PI = 3.14;

// PI = 3.1415;

name = "Dev";

console.log(name);

let name_03;

console.log(name_03);

name_03 = "CNTT4";

console.log(name_03);

console.log("Kiểu dữ liệu của name là: " + typeof name );

name = 20;

console.log("Kiểu dữ liệu của name là: " + typeof name );

let isChecked = true;

console.log("Kiểu dữ liệu của isChecked là: " + typeof isChecked );

let fullName = "Thái Phạm"

console.log("full Name:" + fullName);

// alert("HELLO WORLD");

// let fullNamePrompt = prompt("Xin chào bạn tên là gì:");

// console.log("Xin chào " + fullNamePrompt);

// let num_01 = 10;
// let num_02 = "20";

// console.log(`Tổng 2 số là ${num_01 + num_02}`);
// console.log(`Tổng 2 số là ${num_01 - num_02}`);
// console.log(`Tổng 2 số là ${num_01 * num_02}`);
// console.log(`Tổng 2 số là ${num_01 / num_02}`);

let num_01 = "10";
let num_02 = 20;
let num_03 = 2;
let num_04 = "2";

let sum = num_01 + num_02 / num_03 + num_04
console.log(`Tổng các số là ${sum}`);

let newSum = Number(sum);
console.log(`Tổng các số là ${newSum} Kiểu dữ liệu là ${typeof(newSum)}`)

console.log(`Tổng 2 số là ${num_01 + num_02}`);
console.log(`Tổng 2 số là ${num_01 - num_02}`);
console.log(`Tổng 2 số là ${num_01 * num_02}`);
console.log(`Tổng 2 số là ${num_01 / num_02}`);


name_03 = "     DeMo   ";
console.log(`Ten moi viet hoa la: ${name_03.toLocaleUpperCase().trim()} `);
console.log(`Ten moi viet thuong la: ${name_03.toLocaleLowerCase().trim()} `);

console.log(`Chi so o nam o vi tri: ${name_03.charAt()} `);
console.log(`So Pi la: ${Math.pow(2, 3)} `);




