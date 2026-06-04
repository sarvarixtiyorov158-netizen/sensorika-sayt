const Students = [
    // === Prompt Engineering ===
    {
        id: 1,
        fio: "OLIMOV SHOXRUZ",
        group: "Prompt engineering 1-guruh bitiruvchisi",
        kurs: "Prompt Engineering",
        rasm: "https://sensorika.academy/uploads/posts/2025-12/thumbs/1765343257_1765343197165.png"
    },
    {
        id: 2,
        fio: "YUNUSOV JAHONGIR",
        group: "Prompt engineering 1-guruh bitiruvchisi",
        kurs: "Prompt Engineering",
        rasm: "https://sensorika.academy/uploads/posts/2025-05/medium/1747379425_photo_26_2025-05-16_11-58-16.jpg"
    },
    {
        id: 3,
        fio: "SHOKIROV SHOHRUX",
        group: "Prompt engineering 1-guruh bitiruvchisi",
        kurs: "Prompt Engineering",
        rasm: "https://sensorika.academy/uploads/posts/2025-05/medium/1747379661_photo_44_2025-05-16_11-58-16.jpg"
    },
    {
        id: 4,
        fio: "XAMROYEV BEHRUZ",
        group: "Prompt engineering 1-guruh bitiruvchisi",
        kurs: "Prompt Engineering",
        rasm: "https://sensorika.academy/uploads/posts/2025-05/medium/1747379551_photo_42_2025-05-16_11-58-16.jpg"
    },
    {
        id: 5,
        fio: "HALIMOV MUHAMMADALI",
        group: "Prompt engineering 1-guruh bitiruvchisi",
        kurs: "Prompt Engineering",
        rasm: "https://sensorika.academy/uploads/posts/2025-05/medium/1747379175_photo_20_2025-05-16_11-58-16.jpg"
    },

    // Kompyuter savodxonligi 
    {
        id: 6,
        fio: "ISM SHARIF KIRITING",
        group: "Kompyuter savodxonligi kursi bitiruvchisi",
        kurs: "Kompyuter savodxonligi",
        rasm: "https://sensorika.academy/uploads/posts/2026-05/photo_3_2026-05-07_17-17-58.webp",
    },
    {
        id: 7,
        fio: "ISM SHARIF KIRITING",
        group: "Kompyuter savodxonligi kursi bitiruvchisi",
        kurs: "Kompyuter savodxonligi",
        rasm: "https://sensorika.academy/uploads/posts/2026-05/photo_14_2026-05-07_17-11-32.webp",
    },
    {
        id: 8,
        fio: "ISM SHARIF KIRITING",
        group: "Kompyuter savodxonligi kursi bitiruvchisi",
        kurs: "Kompyuter savodxonligi",
        rasm: "https://sensorika.academy/uploads/posts/2026-05/photo_23_2026-05-07_17-11-32.webp",
    },
    {
        id: 9,
        fio: "ISM SHARIF KIRITING",
        group: "Kompyuter savodxonligi kursi bitiruvchisi",
        kurs: "Kompyuter savodxonligi",
        rasm: "https://sensorika.academy/uploads/posts/2026-05/photo_32_2026-05-07_17-11-32.webp",
    },
    {
        id: 10,
        fio: "ISM SHARIF KIRITING",
        group: "Kompyuter savodxonligi kursi bitiruvchisi",
        kurs: "Kompyuter savodxonligi",
        rasm: "https://sensorika.academy/uploads/posts/2026-05/photo_29_2026-05-07_17-11-32.webp",
    },

    {
        id: 11,
        fio: "KEYINGI O'QUVCHI",
        group: "Frontend dasturlash kursi bitiruvchisi",
        kurs: "Frontend Dasturlash",
        rasm: "https://sensorika.academy/uploads/posts/2026-05/thumbs/photo_4_2026-05-23_08-49-20.webp",
    },
    {
        id: 12,
        fio: "KEYINGI O'QUVCHI",
        group: "Frontend dasturlash kursi bitiruvchisi",
        kurs: "Frontend Dasturlash",
        rasm: "https://sensorika.academy/uploads/posts/2025-05/medium/1748090502_photo_40_2025-05-24_17-12-48.jpg",
    },
    {
        id: 13,
        fio: "KEYINGI O'QUVCHI",
        group: "Frontend dasturlash kursi bitiruvchisi",
        kurs: "Frontend Dasturlash",
        rasm: "https://sensorika.academy/uploads/posts/2025-06/medium/1750413950_photo_37_2025-06-20_12-13-49.jpg",
    },
    {
        id: 14,
        fio: "KEYINGI O'QUVCHI",
        group: "Frontend dasturlash kursi bitiruvchisi",
        kurs: "Frontend Dasturlash",
        rasm: "https://sensorika.academy/uploads/posts/2025-04/medium/1745643837_photo_22_2025-04-26_09-50-03.jpg",
    },
    {
        id: 15,
        fio: "KEYINGI O'QUVCHI",
        group: "Frontend dasturlash kursi bitiruvchisi",
        kurs: "Frontend Dasturlash",
        rasm: "https://sensorika.academy/uploads/posts/2024-02/medium/1709050754_img_20240227_154302_803-kopirovat.jpg",
    }
];

// Persisted students helper: save/load Students to localStorage
function saveStudentsToStorage() {
    try {
        localStorage.setItem('savedStudents', JSON.stringify(Students));
    } catch (e) {
        // ignore storage errors
    }
}

try {
    const storedStudents = localStorage.getItem('savedStudents');
    if (storedStudents) {
        const parsedStudents = JSON.parse(storedStudents);
        if (Array.isArray(parsedStudents)) {
            parsedStudents.forEach(s => {
                // add only if id not present
                if (!Students.find(x => x.id === s.id)) {
                    Students.push(s);
                }
            });
        }
    }
} catch (e) {
    // ignore parse errors
}



Users = [
    {
        id: 1,
        username: "ustoz",
        password: "ustoz123",
        role: "ustoz",
        google:"ustoz@gmail.com"
    },
    {
        id: 2,
        username: "sarvar",
        password: "sarvar123",
        role: "student",
        google:"sarvar@gmail.com"
    },
]

// Persisted users helper: merge any saved users from localStorage
function saveUsersToStorage() {
    try {
        localStorage.setItem('savedUsers', JSON.stringify(Users));
    } catch (e) {
        // ignore storage errors
    }
}

try {
    const stored = localStorage.getItem('savedUsers');
    if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
            parsed.forEach(u => {
                // add only if username not present
                if (!Users.find(x => x.username === u.username)) {
                    Users.push(u);
                }
            });
        }
    }
} catch (e) {
    // ignore parse errors
}