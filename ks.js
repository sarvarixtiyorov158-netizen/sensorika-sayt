document.addEventListener("DOMContentLoaded", () => {
    const studentsRow = document.getElementById("students-row");

    if (studentsRow) {
        // If user is not logged in, do not render any student data
        const raw = localStorage.getItem('loggedUser');
        const user = raw ? JSON.parse(raw) : null;
        if (!user || !user.username) {
            studentsRow.innerHTML = `<div class="col-12"><div class="alert alert-warning">Ma'lumotlarni ko'rish uchun iltimos tizimga Google orqali kiring.</div></div>`;
            return;
        }

        Students.forEach(student => {

            if(student.kurs == "Kompyuter Savodxonligi"){

            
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
                                    <p class="card-text text-primary fw-bold mb-0"><a href="singlePage.html?id=${student.id}">O'quvchi haqida -></a></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </a>
            `;
            studentsRow.append(col3);
       } });
    }
});