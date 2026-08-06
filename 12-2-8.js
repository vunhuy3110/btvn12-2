let age = Number(prompt("Nhập tuổi:"));

if (Number.isInteger(age) && age > 0 && age < 120) {
    console.log(age + " là tuổi hợp lệ.");
} else {
    console.log(age + " không phải là tuổi hợp lệ.");
}