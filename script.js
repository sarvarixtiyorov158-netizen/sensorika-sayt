document.addEventListener("DOMContentLoaded", () => {
    const studentsRow = document.getElementById("students-row");

    if (studentsRow) {
        // If user is not logged in, do not render any student data
        const raw = localStorage.getItem('loggedUser');
        const user = raw ? JSON.parse(raw) : null;
        if (!user || !user.username) {
            studentsRow.innerHTML = `<div class="col-12"><div class="alert alert-warning">Ma'lumotlarni ko'rish uchun iltimos tizimga kiring.</div></div>`;
            return;
        }

        Students.forEach(student => {
            let col3 = document.createElement("div");
            col3.classList.add("col");
            
            col3.innerHTML = `
                <a style="text-decoration: none; color: inherit;" href="singlePage.html?id=${student.id}">
                    <div class="card h-100 shadow-sm">
                        <div class="row g-0">
                            <div class="col-md-4 d-flex align-items-center">
                                <img src="${student.rasm}" class="img-fluid rounded-start ms-2 sharp-img thumb-200" alt="O'quvchi rasmi" loading="lazy">
                            </div>
                            <div class="col-md-8">
                                <div class="card-body">
                                    <p class="card-text text-muted mb-1">${student.kurs}</p>
                                    <h5 class="card-title">${student.fio}</h5>
                                    <p class="card-text text-secondary small">${student.group}</p>
                                    <p class="card-text text-primary fw-bold mb-0">O'quvchi haqida -></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </a>
            `;
            studentsRow.append(col3);
        });
    }
});

// Extracted render function so other scripts can call it after updates
function renderStudents() {
    const studentsRow = document.getElementById("students-row");
    if (!studentsRow) return;

    // If user is not logged in, prompt to login
    const raw = localStorage.getItem('loggedUser');
    const user = raw ? JSON.parse(raw) : null;
    if (!user || !user.username) {
        studentsRow.innerHTML = `<div class="col-12"><div class="alert alert-warning">Ma'lumotlarni ko'rish uchun iltimos tizimga kiring.</div></div>`;
        return;
    }

    studentsRow.innerHTML = '';
    Students.forEach(student => {
        let col3 = document.createElement("div");
        col3.classList.add("col");
        
        // Determine if current user is teacher to show admin controls
        const rawUser = localStorage.getItem('loggedUser');
        const currentUser = rawUser ? JSON.parse(rawUser) : null;
        const isTeacher = currentUser && currentUser.role === 'ustoz';

        col3.innerHTML = `
            <div class="card h-100 shadow-sm">
                <div class="row g-0">
                    <div class="col-md-4 d-flex align-items-center">
                        <img src="${student.rasm}" class="img-fluid rounded-start ms-2" alt="O'quvchi rasmi">
                    </div>
                    <div class="col-md-8">
                        <div class="card-body">
                            <p class="card-text text-muted mb-1">${student.kurs}</p>
                            <h5 class="card-title">${student.fio}</h5>
                            <p class="card-text text-secondary small">${student.group}</p>
                            <p class="card-text text-primary fw-bold mb-0"><a href="singlePage.html?id=${student.id}">O'quvchi haqida -></a></p>
                        </div>
                        ${isTeacher ? `
                        <div class="card-footer bg-transparent d-flex gap-2 p-3">
                            <button class="btn btn-sm btn-outline-primary" data-edit-id="${student.id}">Tahrirlash</button>
                            <button class="btn btn-sm btn-outline-danger" data-delete-id="${student.id}">O'chirish</button>
                        </div>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
        studentsRow.append(col3);

        // Attach admin button handlers if teacher
        if (isTeacher) {
            const editBtn = col3.querySelector(`[data-edit-id="${student.id}"]`);
            const delBtn = col3.querySelector(`[data-delete-id="${student.id}"]`);

            if (editBtn) {
                editBtn.addEventListener('click', () => {
                    // Prefill modal with student data and open in edit mode
                    const modalEl = document.getElementById('adminModal');
                    if (!modalEl) return;
                    // set hidden id
                    const idInput = document.getElementById('stu_id');
                    if (idInput) idInput.value = student.id;
                    document.getElementById('stu_fio').value = student.fio || '';
                    document.getElementById('stu_group').value = student.group || '';
                    document.getElementById('stu_kurs').value = student.kurs || '';
                    document.getElementById('stu_rasm').value = student.rasm || '';
                    const modal = new bootstrap.Modal(modalEl);
                    modal.show();
                });
            }

            if (delBtn) {
                delBtn.addEventListener('click', () => {
                    const ok = window.confirm("Ishonchingiz komilmi? O'quvchi ma'lumotlari butunlay o'chiriladi.");
                    if (!ok) return;
                    deleteStudent(student.id);
                });
            }
        }
    });

    // After DOM updated, try to enhance thumbnails with canvas sharpening where allowed
    try {
        const thumbs = document.querySelectorAll('.thumb-200.sharp-img');
        thumbs.forEach(img => {
            // best-effort: attempt canvas-based unsharp mask; skip if cross-origin blocks it
            tryApplyCanvasSharpen(img);
        });
    } catch (e) {
        // ignore
    }
}

// Best-effort sharpening using canvas (unsharp mask-like). May be blocked by CORS.
function tryApplyCanvasSharpen(imgEl) {
    if (!(imgEl instanceof HTMLImageElement)) return;
    if (!imgEl.complete) {
        imgEl.addEventListener('load', () => tryApplyCanvasSharpen(imgEl), { once: true });
        return;
    }
    // create canvas
    try {
        const w = 200, h = 200;
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d');
        // draw image into canvas centered and cropped
        ctx.drawImage(imgEl, 0, 0, w, h);
        // get image data
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;
        // simple unsharp: add high-frequency by enhancing difference from blurred
        // create a very small box blur quickly
        const blurred = new Uint8ClampedArray(data.length);
        const radius = 1;
        for (let y = 0; y < h; y++) {
            for (let x = 0; x < w; x++) {
                let r = 0, g = 0, b = 0, a = 0, count = 0;
                for (let yy = Math.max(0, y - radius); yy <= Math.min(h - 1, y + radius); yy++) {
                    for (let xx = Math.max(0, x - radius); xx <= Math.min(w - 1, x + radius); xx++) {
                        const idx = (yy * w + xx) * 4;
                        r += data[idx]; g += data[idx+1]; b += data[idx+2]; a += data[idx+3];
                        count++;
                    }
                }
                const di = (y * w + x) * 4;
                blurred[di] = r / count;
                blurred[di+1] = g / count;
                blurred[di+2] = b / count;
                blurred[di+3] = a / count;
            }
        }

        // unsharp amount
        const amount = 0.6; // lower to keep natural
        for (let i = 0; i < data.length; i += 4) {
            const r = data[i], g = data[i+1], b = data[i+2];
            const br = blurred[i], bg = blurred[i+1], bb = blurred[i+2];
            data[i] = clamp(r + amount * (r - br));
            data[i+1] = clamp(g + amount * (g - bg));
            data[i+2] = clamp(b + amount * (b - bb));
            // alpha left as-is
        }

        ctx.putImageData(imageData, 0, 0);
        // replace image src with data URL
        try {
            const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
            imgEl.src = dataUrl;
        } catch (e) {
            // possibly CORS; fallback is CSS only
        }
    } catch (e) {
        // silent failback
    }
}

function clamp(v) { return v < 0 ? 0 : v > 255 ? 255 : v; }

// Add a new student to Students with automatic id and persist
function addStudent({ fio, group, kurs, rasm }) {
    if (!fio) return null;
    // compute next id as max existing id + 1
    const maxId = Students.reduce((m, s) => Math.max(m, s.id || 0), 0);
    const newId = maxId + 1;
    const newStudent = { id: newId, fio, group, kurs, rasm };
    Students.push(newStudent);
    try {
        if (typeof saveStudentsToStorage === 'function') saveStudentsToStorage();
    } catch (e) {
        // ignore
    }
    // re-render if on page
    try { renderStudents(); } catch (e) {}
    return newStudent;
}

// Update an existing student by id
function updateStudent(id, { fio, group, kurs, rasm }) {
    const idx = Students.findIndex(s => s.id === Number(id));
    if (idx === -1) return null;
    if (typeof fio !== 'undefined') Students[idx].fio = fio;
    if (typeof group !== 'undefined') Students[idx].group = group;
    if (typeof kurs !== 'undefined') Students[idx].kurs = kurs;
    if (typeof rasm !== 'undefined') Students[idx].rasm = rasm;
    try {
        if (typeof saveStudentsToStorage === 'function') saveStudentsToStorage();
    } catch (e) {}
    try { renderStudents(); } catch (e) {}
    return Students[idx];
}

// Delete student by id
function deleteStudent(id) {
    const idx = Students.findIndex(s => s.id === Number(id));
    if (idx === -1) return false;
    Students.splice(idx, 1);
    try { if (typeof saveStudentsToStorage === 'function') saveStudentsToStorage(); } catch (e) {}
    try { renderStudents(); } catch (e) {}
    return true;
}

// Add a new user (admin-only) and persist
function addUser({ username, password, role }) {
    if (!username || !password) return null;
    if (typeof Users === 'undefined' || !Array.isArray(Users)) return null;
    // ensure username unique
    if (Users.find(u => u.username === username)) return null;
    const maxId = Users.reduce((m, u) => Math.max(m, u.id || 0), 0);
    const newId = maxId + 1;
    const newUser = { id: newId, username: username, password: password, role: role || 'student' };
    Users.push(newUser);
    try {
        if (typeof saveUsersToStorage === 'function') saveUsersToStorage();
    } catch (e) {}
    return newUser;
}

// Initialize render on load
document.addEventListener('DOMContentLoaded', () => renderStudents());