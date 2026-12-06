// Tên "ngăn chứa" tài khoản trong bộ nhớ của trình duyệt.
const TEN_KHOA_TAI_KHOAN = "cinemaAccounts";

// Hàm này đọc danh sách tài khoản đã lưu trong trình duyệt.
function layDanhSachTaiKhoan() {
    // Lấy dữ liệu dạng chữ từ localStorage theo tên ngăn ở trên.
    const duLieu = localStorage.getItem(TEN_KHOA_TAI_KHOAN);

    // Nếu đã có dữ liệu thì đổi chữ JSON thành danh sách JavaScript.
    // Nếu chưa có dữ liệu thì trả về danh sách rỗng [].
    return duLieu ? JSON.parse(duLieu) : [];
}

// Hàm này chạy khi người dùng gửi form đăng nhập.
function xuLyDangNhap(event) {
    // Ngăn trình duyệt tự tải lại trang khi gửi form.
    event.preventDefault();  

    // Lấy email người dùng nhập, bỏ khoảng trắng đầu/cuối và đổi thành chữ thường.
    const email = document.getElementById("email").value.trim().toLowerCase();

    // Lấy mật khẩu người dùng nhập.
    const matKhau = document.getElementById("matkhau").value;

    // Đọc danh sách tài khoản đã đăng ký trước đó.
    const danhSachTaiKhoan = layDanhSachTaiKhoan();

    // Tìm một tài khoản có email VÀ mật khẩu cùng khớp với dữ liệu nhập.
    const taiKhoanHopLe = danhSachTaiKhoan.find(function (taiKhoan) {
        return taiKhoan.email === email && taiKhoan.password === matKhau;
    });

    // Nếu không tìm thấy tài khoản phù hợp thì báo lỗi.
    if (!taiKhoanHopLe) {
        // Hiện thông báo bên dưới form đăng nhập.
        document.getElementById("form-message").textContent =
            "Email hoặc mật khẩu không đúng. Nếu chưa có tài khoản, hãy đăng ký trước.";

        // Dừng hàm tại đây, không chuyển người dùng sang trang chủ.
        return;
    }

    // Nếu tìm thấy tài khoản phù hợp thì chuyển sang trang chủ.
    window.location.href = "trangchu.html"; 
    
}

// Hàm này chạy khi người dùng gửi form đăng ký.
function xuLyDangKy(event) {
    // Ngăn trình duyệt tự tải lại trang khi gửi form.
    event.preventDefault();

    // Lấy tên người dùng nhập và bỏ khoảng trắng đầu/cuối.
    const ten = document.getElementById("ten").value.trim();

    // Lấy email, bỏ khoảng trắng đầu/cuối và đổi thành chữ thường.
    const email = document.getElementById("email").value.trim().toLowerCase();

    // Lấy mật khẩu người dùng nhập.
    const matKhau = document.getElementById("matkhau").value;

    // Đọc các tài khoản hiện có để kiểm tra email có bị dùng rồi không.
    const danhSachTaiKhoan = layDanhSachTaiKhoan();

    // Kiểm tra xem danh sách có tài khoản nào dùng email này chưa.
    const emailDaTonTai = danhSachTaiKhoan.some(function (taiKhoan) {
        return taiKhoan.email === email;
    });

    // Nếu email đã tồn tại thì báo lỗi và dừng đăng ký.
    if (emailDaTonTai) {
        // Hiện thông báo để người dùng biết cần đăng nhập thay vì đăng ký lại.
        document.getElementById("form-message").textContent =
            "Email này đã được đăng ký. Hãy đăng nhập bằng tài khoản đó.";
        return;
    }

    // Thêm tài khoản mới vào danh sách.
    danhSachTaiKhoan.push({
        name: ten, // Lưu tên người dùng.
        email: email, // Lưu email.
        password: matKhau // Lưu mật khẩu.
    });

    // Đổi danh sách thành chữ JSON rồi lưu vào bộ nhớ trình duyệt.
    localStorage.setItem(TEN_KHOA_TAI_KHOAN, JSON.stringify(danhSachTaiKhoan));

    // Đăng ký xong thì chuyển người dùng về trang chủ.
    window.location.href = "trangchu.html";
}

// Tìm form đăng nhập trên trang hiện tại.
const formDangNhap = document.getElementById("login-form");

// Tìm form đăng ký trên trang hiện tại.
const formDangKy = document.getElementById("register-form");

// Nếu đang ở trang có form đăng nhập thì gắn hàm xử lý đăng nhập vào form.
if (formDangNhap) {
    formDangNhap.addEventListener("submit", xuLyDangNhap);
}

// Nếu đang ở trang có form đăng ký thì gắn hàm xử lý đăng ký vào form.
if (formDangKy) {
    formDangKy.addEventListener("submit", xuLyDangKy);
}
