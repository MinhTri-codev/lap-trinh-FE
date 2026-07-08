const student = {
    studentId: "0306241331",
    fullName: "Thạch Minh Trí",
    age: 20,
};
const { fullName, age } = student;
console.log(`Sinh viên: ${fullName} - Tuổi: ${age}`);
const updatedStudent = { ...student, phone: "09xxxxxxxx" };
console.log("Dữ liệu mới:", updatedStudent);

const fs = require("fs").promises;
const processData = async () => {
    try {
        console.log("Đang đọc dữ liệu từ tập tin...");

        const rawData = await fs.readFile('./data.json', 'utf-8');
        const products = JSON.parse(rawData);
        console.log("Đọc thành công! Tổng số sản phẩm:", products.length);

        // Lọc các sản phẩm thuộc danh mục "Gear"
        const productGear = products.filter(product => product.category === "Gear");
        console.log("Các sản phẩm thuộc danh mục 'Gear':", productGear);

        // Tạo ra một mảng mới chỉ chứa tên sản phẩm
        const productNames = products.map(product => product.name);
        console.log("Danh sách tên sản phẩm:", productNames);

        // Tính tổng giá của tất cả các sản phẩm
        const totalPrice = products.reduce((total, product) => total + product.price, 0);
        console.log("Tổng giá của tất cả các sản phẩm:", totalPrice);
    }
    catch (err)
    {
        console.error("Lỗi khi đọc dữ liệu:", err.message);
    }
};
processData();