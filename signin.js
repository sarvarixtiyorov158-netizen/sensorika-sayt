// signin.js - local authentication using Users array from database.js
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('signinForm');
    if (!form) return;

    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const errEl = document.getElementById('err');

    function showError(msg) {
        if (!errEl) return;
        errEl.textContent = msg;
        errEl.style.display = 'block';
    }

    function clearError() {
        if (!errEl) return;
        errEl.textContent = '';
        errEl.style.display = 'none';
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        clearError();
        const u = usernameInput.value.trim();
        const p = passwordInput.value;

        if (!u) {
            showError("Iltimos, foydalanuvchi nomini kiriting.");
            return;
        }

        // Ensure Users is available from database.js
        if (typeof Users === 'undefined' || !Array.isArray(Users)) {
            showError("Tizim xatosi: foydalanuvchilar ma'lumotlari yuklanmadi.");
            return;
        }

        const matched = Users.find(user => user.username === u && user.password === p);
        if (!matched) {
            showError("Username yoki parol noto'g'ri. Iltimos qaytadan urinib ko'ring.");
            return;
        }

        // Successful login: store minimal info in localStorage
        const payload = { username: matched.username, role: matched.role };
        localStorage.setItem('loggedUser', JSON.stringify(payload));

        // safe redirect after login
        const redirect = localStorage.getItem('redirectAfterLogin');
        if (redirect) {
            try {
                // Allow only relative redirects within the app
                if (redirect.includes('singlePage.html') || redirect === 'index.html' || /^\/?.+\.html$/.test(redirect)) {
                    localStorage.removeItem('redirectAfterLogin');
                    window.location.href = redirect;
                    return;
                }
            } catch (e) {
                // fallthrough
            }
        }

        window.location.href = 'index.html';
    });
    
    // Registration flow
    const showRegisterBtn = document.getElementById('showRegisterBtn');
    const registerForm = document.getElementById('registerForm');
    const cancelRegister = document.getElementById('cancelRegister');
    const registerSubmit = document.getElementById('registerSubmit');

    if (showRegisterBtn && registerForm) {
        showRegisterBtn.addEventListener('click', () => {
            registerForm.style.display = '';
            form.style.display = 'none';
            clearError();
        });
    }

    // Auto-open register or focus login based on query parameter ?mode=
    try {
        const params = new URLSearchParams(window.location.search || '');
        const mode = params.get('mode');
        if (mode === 'register' && registerForm) {
            registerForm.style.display = '';
            form.style.display = 'none';
        } else if (mode === 'login' && usernameInput) {
            usernameInput.focus();
        }
    } catch (e) { /* ignore */ }

    if (cancelRegister && registerForm) {
        cancelRegister.addEventListener('click', () => {
            registerForm.style.display = 'none';
            form.style.display = '';
            const regErr = document.getElementById('reg_err');
            if (regErr) regErr.style.display = 'none';
        });
    }

    if (registerSubmit && registerForm) {
        registerSubmit.addEventListener('click', () => {
            const first = document.getElementById('reg_firstname')?.value.trim() || '';
            const last = document.getElementById('reg_lastname')?.value.trim() || '';
            const age = parseInt(document.getElementById('reg_age')?.value || '0', 10) || 0;
            const birthday = document.getElementById('reg_birthday')?.value || '';
            const googleEmail = (document.getElementById('reg_google_email')?.value || '').trim();
            const password = document.getElementById('reg_password')?.value || '';
            const regErr = document.getElementById('reg_err');

            if (!first || !last) {
                if (regErr) { regErr.textContent = "Iltimos ism va familiyani to'ldiring."; regErr.style.display = 'block'; }
                return;
            }
            if (!password) {
                if (regErr) { regErr.textContent = "Iltimos parol belgilang."; regErr.style.display = 'block'; }
                return;
            }

            // Generate a username: firstname + lastname + short random number, ensure uniqueness
            let base = (first + last).toLowerCase().replace(/[^a-z0-9]/g, '');
            if (!base) base = 'user';
            let username = base;
            let suffix = 1;
            while (typeof Users !== 'undefined' && Users.find(u => u.username === username)) {
                username = base + suffix;
                suffix++;
            }

            const newUser = {
                id: Date.now(),
                username: username,
                password: password,
                role: 'student',
                firstname: first,
                lastname: last,
                age: age,
                birthday: birthday,
                google: googleEmail || null
            };

            // Persist: push to Users array and save to localStorage if helper exists
            if (typeof Users === 'undefined') {
                if (regErr) { regErr.textContent = "Tizim xatosi: Users ro'yxati mavjud emas."; regErr.style.display = 'block'; }
                return;
            }

            Users.push(newUser);
            try {
                if (typeof saveUsersToStorage === 'function') saveUsersToStorage();
            } catch (e) {
                // ignore
            }

            // If user provided Google email, simulate verification via confirm dialog
            if (googleEmail) {
                const ok = window.confirm(`Google hisob (${googleEmail}) bilan bog'lanishni tasdiqlaysizmi? (OK = haqiqiy)`);
                if (!ok) {
                    if (regErr) { regErr.textContent = "Google hisob tekshirilmadi. Ro'yxatdan o'tish bekor qilindi."; regErr.style.display = 'block'; }
                    return;
                }
            }

            // Successful registration: log the user in
            localStorage.setItem('loggedUser', JSON.stringify({ username: newUser.username, role: newUser.role }));

            // Redirect to index
            window.location.href = 'index.html';
        });
    }
});