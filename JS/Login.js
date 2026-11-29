document.addEventListener("DOMContentLoaded", () => { // Chạy khi HTML tải xong
    const form = document.getElementById("login-form"); // Lấy form đăng nhập

    form.addEventListener("submit", (event) => { // Bắt sự kiện khi bấm Login / Enter
        event.preventDefault(); // Chặn load lại trang

        const username = form.elements.username.value.trim(); // Lấy tên đăng nhập, xóa khoảng trắng đầu/cuối
        const password = form.elements.password.value; // Lấy mật khẩu

        if (!username || !password) { // Kiểm tra bỏ trống
            alert("Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.");
            return;
        }

        const savedData = localStorage.getItem("userData"); // Đọc dữ liệu user đã lưu
        const userData = savedData ? JSON.parse(savedData) : null; // Chuyển JSON sang object

        const isSavedUserValid = // Kiểm tra khớp tài khoản đã đăng ký
            userData &&
            username === userData.username &&
            password === userData.password;
        const isAdminValid = // Kiểm tra khớp tài khoản admin
            username === "admin" && password === "admin9999";

        if (isSavedUserValid || isAdminValid) { // Đăng nhập đúng
            alert("Đăng nhập thành công!");
            window.location.href = "moviefilm.html"; // Chuyển sang trang phim
        } else { // Sai thông tin
            alert("Tên đăng nhập hoặc mật khẩu không đúng.");
        }
    });
});