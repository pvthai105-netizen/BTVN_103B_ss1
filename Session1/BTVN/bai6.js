let nameBook = prompt("Tên sách");
let soThuTu = prompt("Số thứ tự của sách trong thư viện");
let maSach = "LIB" + "-" + nameBook.toUpperCase() + "-" + soThuTu;

console.log(`Tên sách gốc: ${nameBook}`);
console.log(`Mã sách sau khi chuẩn hóa: ${maSach}`);

