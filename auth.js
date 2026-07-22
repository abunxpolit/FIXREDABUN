// ===== AUTH FUNCTIONS =====

async function login() {
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!username || !password) {
        showToast('Mohon isi semua field', 'error');
        return;
    }

    showLoading(true);
    const btn = document.getElementById('loginBtn');
    btn.disabled = true;
    btn.querySelector('.btn-content').innerHTML = '⏳ Loading...';

    try {
        const data = await apiCall('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ username, password })
        });

        setToken(data.token);
        setUser(data.user);
        showToast('Login berhasil! Selamat datang 👋', 'success');
        setTimeout(() => {
            window.location.href = '/dashboard.html';
        }, 500);
    } catch (error) {
        showToast(error.message, 'error');
    } finally {
        showLoading(false);
        btn.disabled = false;
        btn.querySelector('.btn-content').innerHTML = `
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"/>
            </svg>
            Login
        `;
    }
}

async function register() {
    const name = document.getElementById('registerName').value.trim();
    const username = document.getElementById('registerUsername').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;

    if (!name || !username || !email || !password) {
        showToast('Mohon isi semua field', 'error');
        return;
    }

    if (password.length < 6) {
        showToast('Password minimal 6 karakter', 'error');
        return;
    }

    if (username.length < 3) {
        showToast('Username minimal 3 karakter', 'error');
        return;
    }

    if (!validateEmail(email)) {
        showToast('Format email tidak valid', 'error');
        return;
    }

    showLoading(true);
    const btn = document.getElementById('registerBtn');
    btn.disabled = true;
    btn.querySelector('.btn-content').innerHTML = '⏳ Loading...';

    try {
        await apiCall('/auth/register', {
            method: 'POST',
            body: JSON.stringify({ name, username, email, password })
        });

        showToast('Registrasi berhasil! Silakan login.', 'success');
        showLogin();
        document.getElementById('loginUsername').value = username;
    } catch (error) {
        showToast(error.message, 'error');
    } finally {
        showLoading(false);
        btn.disabled = false;
        btn.querySelector('.btn-content').innerHTML = `
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/>
            </svg>
            Daftar
        `;
    }
}

async function loginWithGoogle() {
    showToast('Fitur Google Login sedang dalam pengembangan', 'info');
    // Untuk production, integrasikan dengan Firebase Auth atau OAuth2
    // Sementara ini fallback ke login biasa
    
    // Simulasi login Google dengan email
    const email = prompt('Masukkan email Google Anda untuk login:');
    if (!email) return;

    if (!validateEmail(email)) {
        showToast('Email tidak valid', 'error');
        return;
    }

    showLoading(true);
    try {
        const data = await apiCall('/auth/google', {
            method: 'POST',
            body: JSON.stringify({ email, name: email.split('@')[0] })
        });

        setToken(data.token);
        setUser(data.user);
        showToast('Login Google berhasil! 👋', 'success');
        setTimeout(() => {
            window.location.href = '/dashboard.html';
        }, 500);
    } catch (error) {
        showToast(error.message, 'error');
    } finally {
        showLoading(false);
    }
}

function showRegister() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
}

function showLogin() {
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('loginForm').style.display = 'block';
}

function logout() {
    removeToken();
    removeUser();
    showToast('Logout berhasil', 'info');
    setTimeout(() => {
        window.location.href = '/';
    }, 300);
}

function checkAuth() {
    const token = getToken();
    const user = getUser();
    if (!token || !user) {
        window.location.href = '/';
    }
    return user;
}

// ===== ENTER KEY SUPPORT =====
document.addEventListener('DOMContentLoaded', () => {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const loginForm = document.getElementById('loginForm');
            const registerForm = document.getElementById('registerForm');
            if (loginForm.style.display !== 'none') {
                login();
            } else if (registerForm.style.display !== 'none') {
                register();
            }
        }
    });
});