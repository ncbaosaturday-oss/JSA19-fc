document.addEventListener("DOMContentLoaded", () => { // Chạy khi HTML tải xong
    const form = document.getElementById("register-form"); // Lấy form đăng ký

    form.addEventListener("submit", (event) => { // Bắt sự kiện gửi form
        event.preventDefault(); // Chặn load lại trang

        const username = form.elements.username.value.trim().normalize("NFC"); // Lấy tên, xóa khoảng trắng và chuẩn hóa dấu
        const password = form.elements.password.value; // Lấy mật khẩu
        const email = form.elements.email.value.trim(); // Lấy email, xóa khoảng trắng đầu/cuối

        if (username.length < 3) { // Tên phải >= 3 ký tự
            alert("Tên phải có ít nhất 3 ký tự.");
            return;
        }

        const namePattern = /^[\p{Script=Latin}\p{M}]+(?:[ '-][\p{Script=Latin}\p{M}]+)*$/u; // Regex chữ cái, dấu cách, gạch nối, nháy đơn
        const vietnameseDiacriticPattern = /[ăâđêôơưáàảãạấầẩẫậắằẳẵặéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i; // Regex có dấu tiếng Việt

        if (!namePattern.test(username) || !vietnameseDiacriticPattern.test(username)) { // Kiểm tra định dạng tên & dấu tiếng Việt
            alert("Tên phải đúng chính tả.");
            return;
        }

        if (password.length < 6) { // Mật khẩu phải >= 6 ký tự
            alert("Mật khẩu phải có ít nhất 6 ký tự.");
            return;
        }

        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/; // Regex kiểm tra email

        if (!emailPattern.test(email)) { // Email sai định dạng
            alert("Email không hợp lệ.");
            return;
        }

        const userData = { username, password, email }; // Gom thông tin người dùng
        localStorage.setItem("userData", JSON.stringify(userData)); // Lưu vào localStorage dạng chuỗi JSON

        alert("Đăng ký thành công!");
        window.location.href = "Login.html"; // Chuyển sang trang đăng nhập
    });
});