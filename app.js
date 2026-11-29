const API_KEY = '7ed08af517d451b8625b5ab427593623';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_URL = 'https://image.tmdb.org/t/p/w500';

// Các vùng giao diện chính
const authSection = document.getElementById('authSection');
const homeSection = document.getElementById('homeSection');
const loginBox = document.getElementById('loginBox');
const registerBox = document.getElementById('registerBox');

// Chuyển đổi qua lại giữa Đăng nhập và Đăng ký
document.getElementById('showRegister').addEventListener('click', (e) => {
    e.preventDefault();
    loginBox.classList.add('hidden');
    registerBox.classList.remove('hidden');
    document.getElementById('loginError').textContent = '';
});

document.getElementById('showLogin').addEventListener('click', (e) => {
    e.preventDefault();
    registerBox.classList.add('hidden');
    loginBox.classList.remove('hidden');
    document.getElementById('regError').textContent = '';
});

// Hàm cập nhật màn hình theo trạng thái đăng nhập
function updateView() {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        authSection.classList.add('hidden');
        homeSection.classList.remove('hidden');
        document.getElementById('welcomeUser').textContent = `Xin chào, ${currentUser}`;
        fetchMovies(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=vi-VN`);
    } else {
        homeSection.classList.add('hidden');
        authSection.classList.remove('hidden');
        loginBox.classList.remove('hidden');
        registerBox.classList.add('hidden');
    }
}

// Xử lý Đăng ký
document.getElementById('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('regUsername').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    const errorEl = document.getElementById('regError');

    if (password !== confirmPassword) {
        errorEl.textContent = 'Mật khẩu xác nhận không khớp!';
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.some(u => u.username === username)) {
        errorEl.textContent = 'Tên đăng nhập đã tồn tại!';
        return;
    }

    users.push({ username, password });
    localStorage.setItem('users', JSON.stringify(users));

    alert('Đăng ký thành công! Vui lòng đăng nhập.');
    document.getElementById('registerForm').reset();
    registerBox.classList.add('hidden');
    loginBox.classList.remove('hidden');
});

// Xử lý Đăng nhập
document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;
    const errorEl = document.getElementById('loginError');

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const validUser = users.find(u => u.username === username && u.password === password);

    if (validUser) {
        localStorage.setItem('currentUser', username);
        document.getElementById('loginForm').reset();
        errorEl.textContent = '';
        updateView(); // Bay thẳng ra giao diện trang chủ
    } else {
        errorEl.textContent = 'Sai tên đăng nhập hoặc mật khẩu!';
    }
});

// Xử lý Đăng xuất
document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('currentUser');
    updateView();
});

// Gọi API lấy danh sách phim
async function fetchMovies(url) {
    try {
        const res = await fetch(url);
        const data = await res.json();
        renderMovies(data.results);
    } catch (error) {
        console.error('Lỗi tải phim:', error);
    }
}

function renderMovies(movies) {
    const movieGrid = document.getElementById('movieGrid');
    movieGrid.innerHTML = '';

    movies.forEach(movie => {
        const poster = movie.poster_path 
            ? IMG_URL + movie.poster_path 
            : 'https://via.placeholder.com/500x750?text=No+Image';

        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `
            <img src="${poster}" alt="${movie.title}">
            <div class="movie-info">
                <div class="movie-title" title="${movie.title}">${movie.title}</div>
                <div class="movie-meta">
                    <span>${movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}</span>
                    <span class="rating">⭐ ${movie.vote_average.toFixed(1)}</span>
                </div>
            </div>
        `;
        card.addEventListener('click', () => showMovieDetail(movie));
        movieGrid.appendChild(card);
    });
}

// Tìm kiếm phim
document.getElementById('searchBtn').addEventListener('click', () => {
    const query = document.getElementById('searchInput').value.trim();
    if (query) {
        document.getElementById('sectionTitle').textContent = `Kết quả tìm kiếm: "${query}"`;
        fetchMovies(`${BASE_URL}/search/movie?api_key=${API_KEY}&language=vi-VN&query=${encodeURIComponent(query)}`);
    } else {
        document.getElementById('sectionTitle').textContent = 'Phim Thịnh Hành';
        fetchMovies(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=vi-VN`);
    }
});

// Modal chi tiết phim
const modal = document.getElementById('movieModal');
function showMovieDetail(movie) {
    const poster = movie.poster_path 
        ? IMG_URL + movie.poster_path 
        : 'https://via.placeholder.com/500x750?text=No+Image';

    document.getElementById('modalBody').innerHTML = `
        <img src="${poster}" alt="${movie.title}">
        <div class="modal-details">
            <h2>${movie.title}</h2>
            <p><strong>Ngày phát hành:</strong> ${movie.release_date || 'Đang cập nhật'}</p>
            <p><strong>Đánh giá:</strong> ⭐ ${movie.vote_average.toFixed(1)} / 10 (${movie.vote_count} lượt)</p>
            <p><strong>Nội dung:</strong> ${movie.overview || 'Chưa có mô tả tiếng Việt cho phim này.'}</p>
        </div>
    `;
    modal.style.display = 'flex';
}

document.getElementById('closeModal').addEventListener('click', () => modal.style.display = 'none');
window.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
});

// Khởi chạy kiểm tra trạng thái ngay khi mở trang
updateView();
