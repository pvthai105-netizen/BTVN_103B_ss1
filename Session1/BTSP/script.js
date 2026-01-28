let nameBook = prompt("Nhập tên sách:");
let authorName = prompt("Nhập tên tác giả:");
let yeaPublication = prompt("Năm xuất bản:");
let priceBook = prompt("Giá tiền một cuốn sách:");
let quantityImported = prompt("Số lượng nhập kho:");

let baKyTuDau = authorName.slice(0, 3).toUpperCase();
let baSoBatky = Math.floor(Math.random() * 1000) + 1;
let maSach = baKyTuDau + yeaPublication + "-" + baSoBatky;
let bookAge = 2026 - Number(yeaPublication);
let suggestedShelves = Math.floor(Math.random() * 10) + 1 ;

console.log(`Mã sách: ${maSach}`);

console.log(`Tên sách: ${nameBook}`);

console.log(`Tác giả: ${authorName.toUpperCase()}`);

console.log(`Năm xuất bản: ${yeaPublication}`);

console.log(`Tuổi sách: ${bookAge} năm`);

console.log(`Tổng giá trị: ${priceBook * quantityImported} VNĐ`);

console.log(`Ngăn kệ gợi ý: Kệ số ${suggestedShelves}`);
