// Registratsiya va login funksiyalari
document.addEventListener('DOMContentLoaded', function() {
    // TELEFON RAQAMINI AVTOMATIK FORMATLASH - YANGI FORMAT: XX XXX XXXX
    const phoneInput = document.getElementById('phone');
    
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            // Faqat raqamlarni saqlash
            let value = this.value.replace(/\D/g, '');
            
            // 9 ta raqamgacha cheklash (O'zbekiston raqamlari 9 ta)
            if (value.length > 9) {
                value = value.substring(0, 9);
            }
            
            // YANGI FORMAT: XX XXX XXXX (2-3-4 format)
            let formatted = '';
            if (value.length > 0) {
                formatted = value.substring(0, 2);
            }
            if (value.length > 2) {
                formatted += ' ' + value.substring(2, 5);
            }
            if (value.length > 5) {
                formatted += ' ' + value.substring(5, 9);
            }
            
            this.value = formatted;
            
            // Rahbarni yangilash
            const phoneHint = document.querySelector('.phone-hint');
            if (phoneHint) {
                phoneHint.textContent = `9 ta raqam kiriting: XX XXX XXXX formatida (${value.length}/9)`;
                
                // Agar 9 ta raqam bo'lsa, tekshirish
                if (value.length === 9) {
                    const validPrefixes = ['90', '91', '93', '94', '95', '97', '98', '99', '33', '50', '55', '77', '88'];
                    const prefix = value.substring(0, 2);
                    if (validPrefixes.includes(prefix)) {
                        phoneHint.textContent = '✓ Telefon raqami to\'g\'ri formatda (9 ta raqam)';
                        phoneHint.style.color = '#4caf50';
                    } else {
                        phoneHint.textContent = 'Telefon raqami noto\'g\'ri operator kodi bilan boshlanadi';
                        phoneHint.style.color = '#f44336';
                    }
                }
            }
        });
        
        // Backspace va Delete uchun probellarni o'tkazib yuborish
        phoneInput.addEventListener('keydown', function(e) {
            if (e.key === 'Backspace' || e.key === 'Delete') {
                const cursorPos = this.selectionStart;
                const value = this.value;
                
                if (e.key === 'Backspace' && cursorPos > 0 && value.charAt(cursorPos - 1) === ' ') {
                    e.preventDefault();
                    this.setSelectionRange(cursorPos - 1, cursorPos - 1);
                }
                
                if (e.key === 'Delete' && cursorPos < value.length && value.charAt(cursorPos) === ' ') {
                    e.preventDefault();
                    this.setSelectionRange(cursorPos + 1, cursorPos + 1);
                }
            }
        });
        
        // Pasted text uchun
        phoneInput.addEventListener('paste', function(e) {
            e.preventDefault();
            const pastedData = e.clipboardData.getData('text').replace(/\D/g, '');
            
            if (pastedData.length > 0) {
                // YANGI FORMAT: XX XXX XXXX
                let formatted = '';
                if (pastedData.length > 0) {
                    formatted = pastedData.substring(0, 2);
                }
                if (pastedData.length > 2) {
                    formatted += ' ' + pastedData.substring(2, 5);
                }
                if (pastedData.length > 5) {
                    formatted += ' ' + pastedData.substring(5, 9);
                }
                
                this.value = formatted;
                
                // Kursor oxiriga
                setTimeout(() => {
                    this.setSelectionRange(formatted.length, formatted.length);
                }, 0);
            }
        });
        
        // Input boshlang'ich placeholder'ni to'g'ri formatda ko'rsatish
        phoneInput.setAttribute('placeholder', '90 123 4567');
    }
    
    // REGISTRATSIYA FORMASI
    const registrationForm = document.getElementById('registrationForm');
    const loginLink = document.getElementById('loginLink');
    
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const phoneInput = document.getElementById('phone');
            const name = document.getElementById('name').value;
            const region = document.getElementById('region').value;
            
            // Telefon raqamini tozalash
            let phone = phoneInput.value.replace(/\s/g, '');
            
            // TEKSHIRISH: 9 TA RAQAM BO'LISHI KERAK
            if (!phone || phone.length !== 9) {
                alert(`Iltimos, to'liq 9 ta raqam kiriting! Siz ${phone.length} ta kiritdingiz. Masalan: 901234567`);
                phoneInput.focus();
                phoneInput.select();
                return;
            }
            
            // Operator kodini tekshirish
            const validPrefixes = ['90', '91', '93', '94', '95', '97', '98', '99', '33', '50', '55', '77', '88'];
            const prefix = phone.substring(0, 2);
            
            if (!validPrefixes.includes(prefix)) {
                alert('Iltimos, to\'g\'ri O\'zbekiston telefon raqamini kiriting! (90, 91, 93, 94, 95, 97, 98, 99, 33, 50, 55, 77, 88 bilan boshlanishi kerak)');
                phoneInput.focus();
                phoneInput.select();
                return;
            }
            
            // To'liq telefon raqamini yasash
            const fullPhone = '+998' + phone;
            
            // Tasdiqlash kodi yaratish
            const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
            
            // Ma'lumotlarni saqlash
            const userData = {
                phone: fullPhone,
                name: name || 'Foydalanuvchi',
                region: region || 'Belgilanmagan',
                registrationStep: 'verification',
                verificationCode: verificationCode
            };
            
            // SessionStorage ga saqlash
            sessionStorage.setItem('agrovision_registration_data', JSON.stringify(userData));
            
            // Tasdiqlash modalini ochish
            const modal = document.getElementById('verificationModal');
            const phoneDisplay = document.getElementById('verificationPhoneNumber');
            const codeDisplay = document.getElementById('generatedCode');
            
            if (modal && phoneDisplay && codeDisplay) {
                phoneDisplay.textContent = fullPhone;
                codeDisplay.textContent = verificationCode;
                modal.style.display = 'flex';
                
                // Countdown timer boshlash
                startCountdownTimer();
                
                // Birinchi inputga focus
                setTimeout(() => {
                    const firstInput = document.querySelector('.verification-code-inputs input[data-index="0"]');
                    if (firstInput) firstInput.focus();
                }, 100);
                
                // Kodni alert qilish
                alert(`Tasdiqlash kodi yuborildi: ${verificationCode}`);
            }
        });
    }
    
    // Login linki
    if (loginLink) {
        loginLink.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Kirish funksiyasi tez orada qo\'shiladi. Hozircha ro\'yxatdan o\'ting.');
        });
    }
    
    // TASDIQLASH FORMASI
    const verificationForm = document.getElementById('verificationForm');
    if (verificationForm) {
        verificationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            verifyCode();
        });
        
        // KOD INPUTLARINI BOSHQARISH
        const codeInputs = document.querySelectorAll('.verification-code-inputs input');
        
        codeInputs.forEach(input => {
            input.addEventListener('input', function(e) {
                const index = parseInt(this.getAttribute('data-index'));
                
                // Faqat raqam qabul qilish
                this.value = this.value.replace(/[^0-9]/g, '');
                
                if (this.value.length === 1) {
                    this.classList.add('filled');
                    
                    // Keyingi inputga o'tish
                    if (index < 5) {
                        const nextInput = document.querySelector(`.verification-code-inputs input[data-index="${index + 1}"]`);
                        if (nextInput) nextInput.focus();
                    }
                } else {
                    this.classList.remove('filled');
                }
                
                // Yashirin kodni yangilash
                updateHiddenCode();
            });
            
            input.addEventListener('keydown', function(e) {
                const index = parseInt(this.getAttribute('data-index'));
                
                if (e.key === 'Backspace') {
                    if (this.value === '' && index > 0) {
                        const prevInput = document.querySelector(`.verification-code-inputs input[data-index="${index - 1}"]`);
                        if (prevInput) {
                            prevInput.focus();
                            prevInput.value = '';
                            prevInput.classList.remove('filled');
                            updateHiddenCode();
                        }
                    }
                }
            });
            
            // Paste qilish
            input.addEventListener('paste', function(e) {
                e.preventDefault();
                const pastedData = e.clipboardData.getData('text');
                
                if (pastedData.length === 6 && /^\d+$/.test(pastedData)) {
                    const digits = pastedData.split('');
                    codeInputs.forEach((input, idx) => {
                        input.value = digits[idx] || '';
                        input.classList.add('filled');
                    });
                    
                    // Oxirgi inputga focus
                    codeInputs[5].focus();
                    updateHiddenCode();
                }
            });
        });
    }
    
    // Dashboard va boshqa sahifalar uchun
    setupDashboard();
    setupNavigation();
    
    // Batafsil va Barchasini ko'rish tugmalari
    const batafsilButtons = document.querySelectorAll('.btn');
    batafsilButtons.forEach(button => {
        if (button.textContent.includes('Batafsil') || button.textContent.includes('Barchasini ko\'rish')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                alert('Bu tugma ' + this.textContent + ' sahifasiga olib boradi!');
                // Haqiqiy sahifaga o'tish uchun:
                // if (this.textContent.includes('Batafsil')) {
                //     window.location.href = 'tahlillar.html';
                // } else if (this.textContent.includes('Barchasini ko\'rish')) {
                //     window.location.href = 'ai-tavsiyalari.html';
                // }
            });
        }
    });
});

// YANGI FORMAT MISOLLARI:
// 901234567 → 90 123 4567
// 911112222 → 91 111 2222
// 972345678 → 97 234 5678

// Format: XX XXX XXXX (2-3-4 = 9 ta raqam)

// Yashirin kod inputini yangilash
function updateHiddenCode() {
    const codeInputs = document.querySelectorAll('.verification-code-inputs input');
    const hiddenCodeInput = document.getElementById('verificationCode');
    
    let fullCode = '';
    codeInputs.forEach(input => fullCode += input.value || '');
    if (hiddenCodeInput) hiddenCodeInput.value = fullCode;
}

// Kodni qayta yuborish
function resendVerificationCode() {
    const registrationData = JSON.parse(sessionStorage.getItem('agrovision_registration_data'));
    
    if (!registrationData) {
        alert('Xatolik yuz berdi. Iltimos, qayta urinib ko\'ring.');
        return;
    }
    
    const newVerificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    registrationData.verificationCode = newVerificationCode;
    sessionStorage.setItem('agrovision_registration_data', JSON.stringify(registrationData));
    
    const codeDisplay = document.getElementById('generatedCode');
    if (codeDisplay) codeDisplay.textContent = newVerificationCode;
    
    const codeInputs = document.querySelectorAll('.verification-code-inputs input');
    codeInputs.forEach(input => {
        input.value = '';
        input.classList.remove('filled');
    });
    
    if (codeInputs[0]) codeInputs[0].focus();
    updateHiddenCode();
    startCountdownTimer();
    
    alert(`Yangi tasdiqlash kodi yuborildi: ${newVerificationCode}`);
}

// Qayta yuborish vaqtini hisoblash
function startCountdownTimer() {
    const resendBtn = document.getElementById('resendBtn');
    const countdownTimer = document.getElementById('countdownTimer');
    
    if (!resendBtn || !countdownTimer) return;
    
    resendBtn.disabled = true;
    resendBtn.style.opacity = '0.5';
    resendBtn.style.cursor = 'not-allowed';
    
    let seconds = 60;
    
    const countdownInterval = setInterval(() => {
        seconds--;
        countdownTimer.textContent = seconds;
        
        if (seconds <= 0) {
            clearInterval(countdownInterval);
            resendBtn.disabled = false;
            resendBtn.style.opacity = '1';
            resendBtn.style.cursor = 'pointer';
            countdownTimer.textContent = '';
        }
    }, 1000);
}

// Tasdiqlash kodini tekshirish
function verifyCode() {
    const enteredCode = document.getElementById('verificationCode').value;
    const registrationData = JSON.parse(sessionStorage.getItem('agrovision_registration_data'));
    
    if (!registrationData || !registrationData.verificationCode) {
        alert('Xatolik yuz berdi. Iltimos, qayta urinib ko\'ring.');
        return;
    }
    
    if (enteredCode.length !== 6) {
        alert('Iltimos, 6 xonali kodni kiriting.');
        return;
    }
    
    if (enteredCode === registrationData.verificationCode) {
        // Kod to'g'ri, ro'yxatdan o'tish
        const userData = {
            phone: registrationData.phone,
            name: registrationData.name,
            region: registrationData.region,
            registeredAt: new Date().toISOString(),
            verified: true
        };
        
        localStorage.setItem('agrovision_user', JSON.stringify(userData));
        sessionStorage.removeItem('agrovision_registration_data');
        
        const modal = document.getElementById('verificationModal');
        if (modal) modal.style.display = 'none';
        
        alert('Muvaffaqiyatli ro\'yxatdan o\'tdingiz! Dashboard sahifasiga yo\'naltirilmoqdasiz...');
        
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
        
    } else {
        alert('Noto\'g\'ri tasdiqlash kodi. Iltimos, qayta urinib ko\'ring.');
        
        const codeInputs = document.querySelectorAll('.verification-code-inputs input');
        codeInputs.forEach(input => {
            input.value = '';
            input.classList.remove('filled');
        });
        
        if (codeInputs[0]) codeInputs[0].focus();
        updateHiddenCode();
    }
}

// Dashboard sozlamalari
function setupDashboard() {
    // Farm info - PROGRESS BAR AYLANMASLIGI
    const farmProgress = document.querySelector('.progress');
    if (farmProgress) {
        // Faqat bir marta 65% qiymatini o'rnating
        farmProgress.style.width = '65%';
        const progressPercent = document.querySelector('.progress-percent');
        if (progressPercent) progressPercent.textContent = '65%';
    }
    
    // Kartochkalar uchun dinamik ma'lumotlar
    updateDashboardCards();
}

// Dashboard kartochkalarini yangilash
function updateDashboardCards() {
    // Sensorlar soni - DAIMIY QILISH
    const sensorCount = document.querySelector('.sensor-count');
    if (sensorCount) {
        // Faqat bir marta 17 qiymatini o'rnating
        sensorCount.textContent = '17';
    }
    
    // Harorat - DAIMIY QILISH
    const temperature = document.querySelector('.temperature-value');
    if (temperature) {
        // Faqat bir marta 23.1 qiymatini o'rnating
        temperature.textContent = '23.1';
    }
}

// Dark Mode sozlamalari - O'CHIRILDI
function setupDarkMode() {
    // Dark mode o'chirildi
    return;
}

// Navigatsiya sozlamalari
function setupNavigation() {
    // Faol sahifani aniqlash
    const currentPage = window.location.pathname.split('/').pop();
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        const link = item.getAttribute('data-page');
        if (link === currentPage || (currentPage === '' && link === 'dashboard.html')) {
            item.classList.add('active');
        }
        
        // Nav item bosilganda
        item.addEventListener('click', function(e) {
            const page = this.getAttribute('data-page');
            if (page && !this.classList.contains('active')) {
                window.location.href = page;
            }
        });
    });
    
    // Chiqish tugmasi
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('Hisobingizdan chiqishni istaysizmi?')) {
                localStorage.removeItem('agrovision_user');
                window.location.href = 'index.html';
            }
        });
    }
}

// Modal funksiyalari
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'flex';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

// Sahifa yuklanganda foydalanuvchini tekshirish
function checkUserAuth() {
    const userData = localStorage.getItem('agrovision_user');
    const currentPage = window.location.pathname.split('/').pop();
    
    // Agar foydalanuvchi ro'yxatdan o'tmagan bo'lsa va dashboard sahifasida bo'lsa
    if (!userData && currentPage !== 'index.html' && currentPage !== '') {
        window.location.href = 'index.html';
        return;
    }
    
    // Agar foydalanuvchi ro'yxatdan o'tgan bo'lsa va asosiy sahifada bo'lsa
    if (userData && (currentPage === 'index.html' || currentPage === '')) {
        window.location.href = 'dashboard.html';
        return;
    }
    
    // Foydalanuvchi ma'lumotlarini ko'rsatish
    if (userData) {
        const user = JSON.parse(userData);
        const userNameElements = document.querySelectorAll('.user-name');
        const userPhoneElements = document.querySelectorAll('.user-phone');
        
        userNameElements.forEach(el => {
            el.textContent = user.name;
        });
        
        userPhoneElements.forEach(el => {
            el.textContent = user.phone;
        });
        
        // Avatar
        const avatarElements = document.querySelectorAll('.avatar');
        avatarElements.forEach(el => {
            el.textContent = user.name.charAt(0).toUpperCase();
        });
        
        // Agar viloyat tanlangan bo'lsa
        if (user.region && user.region !== 'Belgilanmagan') {
            const farmLocation = document.querySelector('.farm-location');
            if (farmLocation) {
                farmLocation.textContent = user.region + ' viloyati';
            }
        }
    }
}

// Sahifa yuklanganda foydalanuvchini tekshirish
window.addEventListener('load', checkUserAuth);

// Sensorlar uchun dinamik ma'lumotlar (simulyatsiya)
function simulateSensorData() {
    const sensorElements = document.querySelectorAll('.sensor-value');
    
    sensorElements.forEach(element => {
        const sensorType = element.getAttribute('data-type');
        let currentValue = parseFloat(element.textContent) || 0;
        let change = 0;
        
        switch(sensorType) {
            case 'temperature':
                change = (Math.random() * 0.3) - 0.15;
                break;
            case 'humidity':
                change = (Math.random() * 0.5) - 0.25;
                break;
            case 'soil':
                change = (Math.random() * 0.2) - 0.1;
                break;
            case 'ph':
                change = (Math.random() * 0.05) - 0.025;
                break;
        }
        
        const newValue = Math.max(0, currentValue + change);
        element.textContent = newValue.toFixed(sensorType === 'ph' ? 2 : 1);
        
        // Rangni o'zgartirish (qizil/sariq/yashil)
        if (sensorType === 'temperature') {
            if (newValue > 30) element.style.color = '#ff4444';
            else if (newValue > 25) element.style.color = '#ffaa00';
            else element.style.color = '#44cc44';
        } else if (sensorType === 'humidity') {
            if (newValue < 40) element.style.color = '#ff4444';
            else if (newValue < 60) element.style.color = '#ffaa00';
            else element.style.color = '#44cc44';
        }
    });
}

// Agar sensorlar sahifasida bo'lsa, ma'lumotlarni yangilash
if (window.location.pathname.includes('sensorlar.html')) {
    setInterval(simulateSensorData, 3000);
    simulateSensorData(); // Boshlang'ich qiymat
}

// Xavfsizlik funksiyalari
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const toggleButton = input.parentElement.querySelector('.password-toggle');
    
    if (input.type === 'password') {
        input.type = 'text';
        toggleButton.innerHTML = '<i class="fas fa-eye-slash"></i>';
    } else {
        input.type = 'password';
        toggleButton.innerHTML = '<i class="fas fa-eye"></i>';
    }
}

// Parol kuchliligini tekshirish
document.getElementById('newPassword')?.addEventListener('input', function() {
    const password = this.value;
    const strengthBar = document.getElementById('passwordStrength');
    const strengthText = document.getElementById('passwordStrengthText');
    
    let strength = 0;
    let color = '#f44336';
    let text = 'Zaif';
    
    // Parol uzunligi
    if (password.length >= 8) strength += 25;
    if (password.length >= 12) strength += 25;
    
    // Har xil belgilar
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 15;
    if (/[^A-Za-z0-9]/.test(password)) strength += 10;
    
    // Rang va matnni belgilash
    if (strength >= 75) {
        color = '#4caf50';
        text = 'Kuchli';
    } else if (strength >= 50) {
        color = '#ff9800';
        text = 'O\'rtacha';
    } else if (strength >= 25) {
        color = '#ff9800';
        text = 'Zaif';
    }
    
    if (strengthBar) {
        strengthBar.style.width = strength + '%';
        strengthBar.style.backgroundColor = color;
    }
    
    if (strengthText) {
        strengthText.textContent = 'Parol kuchliligi: ' + text;
        strengthText.style.color = color;
    }
});

// Parol formasi
document.getElementById('passwordForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (newPassword !== confirmPassword) {
        alert('Yangi parollar mos kelmadi!');
        return;
    }
    
    if (newPassword.length < 8) {
        alert('Parol kamida 8 ta belgidan iborat bo\'lishi kerak!');
        return;
    }
    
    // Simulyatsiya: Parolni yangilash
    alert('Parol muvaffaqiyatli yangilandi!');
    this.reset();
    
    // Parol kuchliligini qayta tiklash
    const strengthBar = document.getElementById('passwordStrength');
    const strengthText = document.getElementById('passwordStrengthText');
    if (strengthBar) strengthBar.style.width = '0%';
    if (strengthText) {
        strengthText.textContent = 'Parol kuchliligi';
        strengthText.style.color = 'var(--text-light)';
    }
});

// 2FA sozlamalari
document.getElementById('twoFactorEnabled')?.addEventListener('change', function() {
    const enabled = this.checked;
    const setupDiv = document.getElementById('twoFactorSetup');
    const backupDiv = document.getElementById('backupCodes');
    
    if (enabled) {
        if (setupDiv) setupDiv.style.display = 'block';
        if (backupDiv) backupDiv.style.display = 'block';
        alert('Ikki bosqichli autentifikatsiya yoqildi. QR kodni skanerlang.');
    } else {
        if (setupDiv) setupDiv.style.display = 'none';
        if (backupDiv) backupDiv.style.display = 'none';
        alert('Ikki bosqichli autentifikatsiya o\'chirildi.');
    }
});

function verify2FACode() {
    const code = document.getElementById('verificationCode').value;
    
    if (code.length !== 6) {
        alert('Kod 6 xonali bo\'lishi kerak!');
        return;
    }
    
    // Simulyatsiya: Kodni tekshirish
    alert('Kod muvaffaqiyatli tasdiqlandi! Ikki bosqichli autentifikatsiya faollashtirildi.');
}

// Sessiyalarni boshqarish
function endSession(sessionId) {
    if (confirm('Bu sessiyani tugatishni istaysizmi?')) {
        const sessionItem = document.querySelector(`.session-item:nth-child(${sessionId})`);
        if (sessionItem) {
            sessionItem.style.opacity = '0.5';
            setTimeout(() => {
                sessionItem.remove();
                alert('Sessiya muvaffaqiyatli tugatildi.');
            }, 300);
        }
    }
}

function endAllSessions() {
    if (confirm('Barcha sessiyalarni tugatishni istaysizmi? Hozirgi sessiyangiz bundan mustasno.')) {
        const sessionItems = document.querySelectorAll('.session-item');
        sessionItems.forEach(item => {
            if (!item.querySelector('.session-details')?.textContent.includes('Hozir faol')) {
                item.remove();
            }
        });
        alert('Barcha boshqa sessiyalar tugatildi.');
    }
}

// Integratsiyalar funksiyalari
function toggleAPIKey(inputId) {
    const input = document.getElementById(inputId);
    const toggleButton = input.parentElement.querySelector('.btn-icon');
    
    if (input.type === 'password') {
        input.type = 'text';
        toggleButton.innerHTML = '<i class="fas fa-eye-slash"></i>';
    } else {
        input.type = 'password';
        toggleButton.innerHTML = '<i class="fas fa-eye"></i>';
    }
}

function testMarketIntegration() {
    const resultDiv = document.getElementById('marketTestResult');
    resultDiv.textContent = 'Test amalga oshirilmoqda...';
    resultDiv.style.backgroundColor = '#ff9800';
    resultDiv.style.color = 'white';
    
    setTimeout(() => {
        resultDiv.textContent = '✓ Ulanish muvaffaqiyatli amalga oshirildi';
        resultDiv.style.backgroundColor = '#4caf50';
        resultDiv.style.color = 'white';
    }, 2000);
}

function copyTelegramCode() {
    const code = '/connect 8A3B9C7D2E';
    navigator.clipboard.writeText(code);
    alert('Kod buferga nusxalandi!');
}

function saveTelegramChat() {
    const chatId = document.getElementById('telegramChatId').value;
    if (chatId) {
        alert(`Chat ID saqlandi: ${chatId}`);
    } else {
        alert('Chat ID kiritilmadi. Bot standart guruhga xabar yuboradi.');
    }
}

// API boshqaruvi
function copyAPIKey(keyType) {
    const key = keyType === 'main' 
        ? 'sk_live_8A3B9C7D2E4F5G6H7I8J9K0L'
        : 'sk_test_1A2B3C4D5E6F7G8H9I0J';
    
    navigator.clipboard.writeText(key);
    alert('API kaliti buferga nusxalandi!');
}

function regenerateAPIKey(keyType) {
    if (confirm(`Haqiqatan ham "${keyType}" API kalitini yangilamoqchimisiz?`)) {
        alert('API kaliti yangilandi! Eski kalit endi ishlamaydi.');
    }
}

function revokeAPIKey(keyType) {
    if (confirm(`Haqiqatan ham "${keyType}" API kalitini bekor qilmoqchimisiz?`)) {
        alert('API kaliti bekor qilindi!');
    }
}

function generateNewAPIKey() {
    const name = prompt('Yangi API kaliti uchun nom kiriting:', 'Yangi kalit');
    if (name) {
        alert(`"${name}" nomli yangi API kaliti yaratildi!`);
    }
}

// Tizim sozlamalari funksiyalari
document.getElementById('themeColor')?.addEventListener('input', function() {
    const colorValue = document.getElementById('themeColorValue');
    if (colorValue) {
        colorValue.textContent = this.value;
        colorValue.style.color = this.value;
    }
});

function cleanupData() {
    const period = document.getElementById('cleanupPeriod').value;
    if (confirm(`${period} kundan eski ma'lumotlarni o'chirishni istaysizmi?`)) {
        alert('Ma\'lumotlar tozalanmoqda...');
        setTimeout(() => {
            alert(`${period} kundan eski ma'lumotlar muvaffaqiyatli o'chirildi.`);
        }, 2000);
    }
}

function exportData() {
    const format = document.getElementById('exportFormat').value;
    alert(`${format.toUpperCase()} formatida ma'lumotlar eksport qilinmoqda...`);
    
    // Simulyatsiya: Fayl yuklab olish
    setTimeout(() => {
        alert('Ma\'lumotlar muvaffaqiyatli eksport qilindi va yuklab olindi.');
        
        // JSON formatida namuna ma'lumot
        const data = {
            exportDate: new Date().toISOString(),
            format: format,
            data: {
                profile: JSON.parse(localStorage.getItem('agrovision_user_profile') || '{}'),
                settings: {
                    farm: JSON.parse(localStorage.getItem('agrovision_farm_settings') || '{}'),
                    notifications: JSON.parse(localStorage.getItem('agrovision_notification_settings') || '{}'),
                    ai: JSON.parse(localStorage.getItem('agrovision_ai_settings') || '{}')
                }
            }
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `agrovision_export_${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }, 2000);
}

// Fayl import qilish
document.getElementById('importFile')?.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            try {
                const data = JSON.parse(event.target.result);
                alert('Ma\'lumotlar muvaffaqiyatli import qilindi!');
                console.log('Imported data:', data);
            } catch (error) {
                alert('Faylni o\'qishda xatolik yuz berdi. Iltimos, to\'g\'ri formatda fayl tanlang.');
            }
        };
        reader.readAsText(file);
    }
});

function checkForUpdates() {
    alert('Yangilanishlar tekshirilmoqda...');
    setTimeout(() => {
        alert('Sizning platformangiz eng so\'nggi versiyada. Yangilanishlar mavjud emas.');
    }, 2000);
}

function clearCache() {
    if (confirm('Barcha keshlarni tozalashni istaysizmi?')) {
        localStorage.removeItem('agrovision_cache');
        alert('Keshlar muvaffaqiyatli tozalandi!');
    }
}

function restartServices() {
    if (confirm('Barcha tizim servislarni qayta ishga tushirishni istaysizmi? Bu vaqtincha xizmatlarni to\'xtatishi mumkin.')) {
        alert('Servislar qayta ishga tushirilmoqda...');
        setTimeout(() => {
            alert('Barcha servislar muvaffaqiyatli qayta ishga tushirildi!');
        }, 3000);
    }
}

function resetSystemSettings() {
    if (confirm('Barcha tizim sozlamalarini standart qiymatlarga qaytarishni istaysizmi?')) {
        // Til va boshqa sozlamalarni standart holatga keltirish
        const elements = [
            { id: 'systemLanguage', value: 'uz' },
            { id: 'systemTimezone', value: '+5' },
            { id: 'systemCurrency', value: 'UZS' },
            { id: 'systemUnits', value: 'metric' },
            { id: 'dateFormat', value: 'dd.mm.yyyy' },
            { id: 'timeFormat', value: '24' },
            { id: 'themeMode', value: 'auto' },
            { id: 'themeColor', value: '#1a5c36' },
            { id: 'fontSize', value: 'medium' },
            { id: 'animationSpeed', value: 'normal' },
            { id: 'dashboardLayout', value: 'grid' },
            { id: 'dataDensity', value: 'comfortable' }
        ];
        
        elements.forEach(item => {
            const element = document.getElementById(item.id);
            if (element) element.value = item.value;
        });
        
        const themeColorValue = document.getElementById('themeColorValue');
        if (themeColorValue) themeColorValue.textContent = '#1a5c36';
        
        alert('Barcha tizim sozlamalari standart qiymatlarga qaytarildi.');
    }
}

function saveSystemSettings() {
    const systemSettings = {
        language: document.getElementById('systemLanguage')?.value || 'uz',
        timezone: document.getElementById('systemTimezone')?.value || '+5',
        currency: document.getElementById('systemCurrency')?.value || 'UZS',
        units: document.getElementById('systemUnits')?.value || 'metric',
        dateFormat: document.getElementById('dateFormat')?.value || 'dd.mm.yyyy',
        timeFormat: document.getElementById('timeFormat')?.value || '24',
        themeMode: document.getElementById('themeMode')?.value || 'auto',
        themeColor: document.getElementById('themeColor')?.value || '#1a5c36',
        fontSize: document.getElementById('fontSize')?.value || 'medium',
        animationSpeed: document.getElementById('animationSpeed')?.value || 'normal',
        dashboardLayout: document.getElementById('dashboardLayout')?.value || 'grid',
        dataDensity: document.getElementById('dataDensity')?.value || 'comfortable',
        retentionSensor: document.getElementById('retentionSensor')?.value || '90',
        retentionImages: document.getElementById('retentionImages')?.value || '180',
        retentionLogs: document.getElementById('retentionLogs')?.value || '30',
        savedAt: new Date().toISOString()
    };
    
    localStorage.setItem('agrovision_system_settings', JSON.stringify(systemSettings));
    alert('Barcha tizim sozlamalari saqlandi!');
}

// Tizim sozlamalarini yuklash
window.addEventListener('load', function() {
    const savedSystemSettings = localStorage.getItem('agrovision_system_settings');
    if (savedSystemSettings) {
        const systemSettings = JSON.parse(savedSystemSettings);
        
        const elements = [
            { id: 'systemLanguage', value: systemSettings.language },
            { id: 'systemTimezone', value: systemSettings.timezone },
            { id: 'systemCurrency', value: systemSettings.currency },
            { id: 'systemUnits', value: systemSettings.units },
            { id: 'dateFormat', value: systemSettings.dateFormat },
            { id: 'timeFormat', value: systemSettings.timeFormat },
            { id: 'themeMode', value: systemSettings.themeMode },
            { id: 'themeColor', value: systemSettings.themeColor },
            { id: 'fontSize', value: systemSettings.fontSize },
            { id: 'animationSpeed', value: systemSettings.animationSpeed },
            { id: 'dashboardLayout', value: systemSettings.dashboardLayout },
            { id: 'dataDensity', value: systemSettings.dataDensity },
            { id: 'retentionSensor', value: systemSettings.retentionSensor },
            { id: 'retentionImages', value: systemSettings.retentionImages },
            { id: 'retentionLogs', value: systemSettings.retentionLogs }
        ];
        
        elements.forEach(item => {
            const element = document.getElementById(item.id);
            if (element && item.value) element.value = item.value;
        });
        
        const themeColorValue = document.getElementById('themeColorValue');
        if (themeColorValue && systemSettings.themeColor) {
            themeColorValue.textContent = systemSettings.themeColor;
        }
    }
});