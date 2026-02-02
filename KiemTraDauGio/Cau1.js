let number = 30;

if (number > 0) {
    if (number % 2 === 0) {
        console.log(`Số ${number} là số chẵn.`);
    } else {
        console.log(`Số ${number} là số lẻ.`);
    }

    for (let i = 1; i <= number; i++) {
        console.log(i);
    }
} else {
    console.log("Giá trị number không hợp lệ để tạo dãy số.");
}
