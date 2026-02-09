// 1. Ma'lumotlar bazasi
let users = JSON.parse(localStorage.getItem('users')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let generatedCode;

const BOT_TOKEN = "8070350134:AAFKjnhj5lvQOFDj17VLIK6iyy1NCUn8dxQ";
const ADMIN_ID = "6197258045";
const SERVICE_ID = 'service_zqrp35z'; 
const TEMPLATE_ID = 'template_br82woh';

(function() { emailjs.init("mtDSRYmXUa314mUlh"); })();

// 2. UI Funksiyalari
function updateUI() {
    const userAccount = document.getElementById('userAccount');
    const authModal = document.getElementById('authModal');
    if (currentUser) {
        if (authModal) authModal.style.display = 'none';
        if (userAccount) userAccount.style.display = 'block';
        document.getElementById('userAvatar').src = currentUser.avatar || `https://ui-avatars.com/api/?name=${currentUser.name}&background=ffcc00&color=000`;
    } else {
        if (authModal) authModal.style.display = 'flex';
        if (userAccount) userAccount.style.display = 'none';
    }
}

function toggleAuth() {
    const loginF = document.getElementById('loginForm');
    const regF = document.getElementById('registerForm');
    loginF.style.display = loginF.style.display === 'none' ? 'block' : 'none';
    regF.style.display = regF.style.display === 'none' ? 'block' : 'none';
}

// 3. Telegram orqali ro'yxatdan o'tish (Siz so'ragan asosiy funksiya)
function registerViaTelegram() {
    const name = document.getElementById('regName').value.trim();
    const user = document.getElementById('regUsername').value.trim();
    const pass = document.getElementById('regPass').value;

    if (!name || !user || !pass) {
        alert("Ism, Username va Parolni to'ldiring!");
        return;
    }

    const rawData = `${name}:${user}:${pass}`;
    // UTF-8 xavfsiz Base64 kodlash
    const encodedData = btoa(unescape(encodeURIComponent(rawData))); 

    window.open(`https://t.me/takeurcode_bot?start=${encodedData}`, '_blank');
    
    document.getElementById('regStep1').style.display = 'none';
    document.getElementById('regStep2').style.display = 'block';
    
    localStorage.setItem('pendingUser', JSON.stringify({name, username: user, password: pass}));
}

// 4. Email orqali ro'yxatdan o'tish (OTP)
async function sendOTP(isResend = false) {
    const email = document.getElementById('regEmail').value.trim();
    const name = document.getElementById('regName').value.trim();
    if (!email || !name) return alert("Email va Ismni kiriting!");

    generatedCode = Math.floor(100000 + Math.random() * 900000);
    
    try {
        await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
            to_email: email,
            name: name,
            otp_code: generatedCode
        });
        alert("Kod yuborildi!");
        document.getElementById('regStep1').style.display = 'none';
        document.getElementById('regStep2').style.display = 'block';
    } catch (e) { alert("Xato!"); }
}

function confirmRegister() {
    const code = document.getElementById('verifyCode').value;
    
    // Agar foydalanuvchi Telegram orqali o'tgan bo'lsa (pendingUser bor bo'lsa)
    const pendingUser = JSON.parse(localStorage.getItem('pendingUser'));

    if (pendingUser) {
        // Telegram kodi 5 xonali ekanligini tekshiramiz (chunki bot 5 xonali yuboradi)
        if (code.length === 5) {
            finishRegistration(pendingUser);
        } else {
            alert("Bot bergan 5 xonali kodni kiriting!");
        }
    } else if (code == generatedCode) {
        // Bu Email orqali o'tgandagi tekshiruv
        const newUser = {
            name: document.getElementById('regName').value,
            username: document.getElementById('regUsername').value,
            email: document.getElementById('regEmail').value,
            password: document.getElementById('regPass').value,
            avatar: ""
        };
        finishRegistration(newUser);
    } else {
        alert("Kod xato!");
    }
}

// Ro'yxatdan o'tishni yakunlash uchun yordamchi funksiya
function finishRegistration(userData) {
    users.push(userData);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(userData));
    localStorage.removeItem('pendingUser'); // Tozalash
    alert("Tabriklaymiz, ro'yxatdan o'tdingiz!");
    location.reload();
}

// Login
function login() {
    const u = document.getElementById('loginUser').value;
    const p = document.getElementById('loginPass').value;
    const found = users.find(user => (user.username === u || user.email === u) && user.password === p);
    if (found) {
        currentUser = found;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateUI();
    } else { alert("Xato!"); }
}

// 1. Ma'lumotlar bazasi
const lectureList = [
    "s3mZIUBz1uI", "HQH3j9K5zN0", "PiKwSoo12aY", 
    "ZZLG-BOnNVs", "XrTB5qQYInw", "0DDLK8jf0pM"
];

const videoList = [
    "M6eRdwx2Zpk", "t8HgVu_yKlQ", "GCkWJ-eikOE", "4Q7HDUGhvu4", "On499yScXQE",
    "mP5Ep3dr4Oo", "Sh3e3dfcmoA", "2LFpbmm-aEI", "Jq-F54kDMyE", "huLs1EG3tpo",
    "7Mi9R9XXtnI", "FW__Z5d24Ng", "E4EII8fGJIg", "gLmfHchsQGo", "194XXzMkLG0",
    "ak1hFF1F8VM", "1_3TCYpFBro", "t5jYy83VOLE", "Cbp_CN0FXcg", "DrePbh3Cr_4",
    "laosqUbdl58", "LyCCB6PnTKU", "MZwLWaZ85QU", "GQGTfaW38oM", "2rW1wPR9Br0",
    "dhh2xgkt7yo", "LwVc_ciduBY", "Cp6dMJVI9IE", "JQVtiPSsdbA", "jL377aHZ_vc",
    "nU4i5RlD0So", "9eZtqxsjV54", "ql1FtH8C1Fg", "mLkRETCpg_o", "SkZnpRMIjN4",
    "GH8c5aXhuGc", "QIlqzcd-rNM", "3UvtaNZZysE", "h6iYlUe9FHU", "dy-R_PpfHd8",
    "Nydxzx4ImRQ", "o7hzvuS9-bw", "3mqfEbrTGnc", "MOH32M-75Ug", "Q1dwyi1bEv0",
    "xcXrt-YCbVw", "DKNSl3wpBjI", "tOmQ8bjSoA8", "izmKnBVMN3E", "nMhJvpTlcUo",
    "9ID4tl4AU30", "e_c3XGr3ukg", "Vt_y5N-PGsw", "SfSz_hm4oew", "WlMMiVy2kXs",
    "rmcRrswBrOU", "FpBC5wPCnJk", "crFfzlzJkWA", "bP5S5iTmnOI", "7cb2yxztAGE",
    "QeA7lnmeIak", "AiEe9rmTsHw", "gIk1ZX64fE0", "fQGTIN5C34A", "J0lTghoHVAo",
    "1cPdX0TOxas", "ZSTuIVxbrMQ", "hb50vjBH2Hg", "ia11SvEQTZI", "r5EhXmXWDCI",
    "xikU2a6zW5c", "u8328jXPOS8", "yCtnJayx_qc", "4g7d4bKogPk", "3bF5QdhTS-E",
    "cIqB-AjKRY4", "V0EbURsj1Rc", "CNpJKRKlHbY", "tyrp_ebfNcU", "oEv_UhsRhG0",
    "-vUTxk1GAq0", "pSXeEycZchY", "C8DcNJjmeFA", "iuqrEvD6Sa0", "qYyv6kLkB6Q",
    "IhK147foKfM", "30In0Djx_a0", "skTnL_Py74g", "BRC7rd-4s3w", "fvYRWUcrPC4",
    "Cer3n_aV9uA", "D0UQhOj3TUk", "j0NHBSmoQpA", "2d7fgCpEkiI", "PjgaL7OgVKo",
    "ZFdoveKW1Ak", "qWSxcbsAZbM", "XfRJ1mELHFk", "9VEfFLXYyzw", "kYXH6fw8aHw",
    "ob0JnMX3H_U", "Woh0SmBtjFo", "8SmxCrRp40A", "YAsYEenrUx8", "BmC9Kn7jZjk", 
    "mSqEKLfdWyA", "cJupp8L9tuQ", "NJL2CFIsoVM", "zQRRN1HMjF8", "LCfMSMtgLQo", 
    "FrFrhkKr74Q", "7iVVv58Lrrs", "faw5tCt83EU", "VmkD-b2fUH4"
];

// Nechta video ko'rsatilganini kuzatish uchun obyekt
let counts = { recitations: 0, lectures: 0 };
const itemsPerPage = 12; // Bir marta bosganda nechta video chiqishi

// Universal video yuklash funksiyasi
function loadContent(type) {
    const isRec = type === 'recitations';
    const list = isRec ? videoList : lectureList;
    const container = document.getElementById(isRec ? 'videoContainer' : 'lecturesContainer');
    const btn = document.getElementById(isRec ? 'loadMoreBtn' : 'loadMoreLecturesBtn');
    
    const start = counts[type];
    const end = start + itemsPerPage;
    const itemsToShow = list.slice(start, end);

    itemsToShow.forEach(id => {
        const div = document.createElement('div');
        div.className = 'video-card';
        div.innerHTML = `
            <div class="iframe-container">
                <iframe src="https://www.youtube.com/embed/${id}" frameborder="0" allowfullscreen loading="lazy"></iframe>
            </div>`;
        container.appendChild(div);
    });

    counts[type] = end;

    // Agar videolar tugasa, "Yana ko'rish" tugmasini yashirish
    if (end >= list.length && btn) {
        btn.style.display = 'none';
    }
}

// --- Profil Funksiyalari ---

function openProfileModal() {
    const modal = document.getElementById('profileModal');
    if (currentUser) {
        document.getElementById('editName').value = currentUser.name || "";
        document.getElementById('profilePreview').src = currentUser.avatar || `https://ui-avatars.com/api/?name=${currentUser.name}&background=ffcc00&color=000`;
        modal.style.display = 'flex';
    }
}

function closeProfileModal() {
    document.getElementById('profileModal').style.display = 'none';
}

// Rasm yuklanganda ko'rish (preview)
// Fayl tanlanganda uni profil oynasida ko'rsatish
function previewImage(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            // Profil modalidagi preview rasmiga o'rnatish
            document.getElementById('profilePreview').src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
}

function saveProfile() {
    const newName = document.getElementById('editName').value.trim();
    const newPass = document.getElementById('editPass').value.trim();
    const newAvatar = document.getElementById('profilePreview').src;

    if (!currentUser) return; // Xavfsizlik uchun

    // Ma'lumotlarni yangilash
    if (newName) currentUser.name = newName;
    if (newPass) currentUser.password = newPass;
    currentUser.avatar = newAvatar; // Base64 formatdagi rasmni saqlaydi

    // Umumiy ro'yxatda yangilash
    const userIndex = users.findIndex(u => u.username === currentUser.username);
    if (userIndex !== -1) {
        users[userIndex] = { ...currentUser };
        localStorage.setItem('users', JSON.stringify(users));
    }

    // Joriy foydalanuvchini yangilash
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    alert("Profil muvaffaqiyatli saqlandi!");
    location.reload(); 
}

function logout() {
    localStorage.removeItem('currentUser');
    location.reload();
}

// Modal oynadan tashqariga bosilganda yopish
window.onclick = function(event) {
    const authModal = document.getElementById('authModal');
    const profileModal = document.getElementById('profileModal');
    if (event.target == authModal) authModal.style.display = "none";
    if (event.target == profileModal) profileModal.style.display = "none";
}

// Bo'limlarni almashtirish funksiyasi
function showSection(id) {
    // Bo'limlarni ko'rsatish/yashirish
    document.getElementById('recitations').style.display = id === 'recitations' ? 'block' : 'none';
    document.getElementById('lectures').style.display = id === 'lectures' ? 'block' : 'none';
    
    // Tugmalarni aktiv qilish
    document.getElementById('btn-recitations').classList.toggle('active', id === 'recitations');
    document.getElementById('btn-lectures').classList.toggle('active', id === 'lectures');

    // Agar bo'lim hali yuklanmagan bo'lsa, birinchi qismni yuklash
    if (counts[id] === 0) {
        loadContent(id);
    }
}

// Sahifa yuklanganda ishlidigan qism
window.onload = () => { 
    if (typeof updateUI === "function") updateUI(); // Profil qismini yangilash
    showSection('recitations'); // Dastlab qiroatlarni ko'rsatish
};