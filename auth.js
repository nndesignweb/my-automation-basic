/**
 * AUTH SYSTEM MODULE (FIXED V.2)
 * แก้ไขชื่อ ID ให้ตรงกับหน้าจอ sidebar.html เป๊ะๆ
 */

const AUTH = (function() {
    // 🔴 อย่าลืมเปลี่ยน URL ตรงนี้เป็นของ Web App Google Script ของคุณเอง
    const ENDPOINT = 'https://script.google.com/macros/s/AKfycbzKCN2hW1hY2x-Ec0NblteSti1rEg_Z4qS8jAK-r2np-LwQqoP5L8EDl_q-eTpyScePCw/exec';
    
    // ตั้งค่าชื่อ ID ให้ตรงกับ HTML (นี่คือจุดที่แก้ครับ)
    const UI = {
        overlay: 'login-overlay',      // ตรงกับ <div id="login-overlay">
        btn: 'btn-login',              // ตรงกับ <button id="btn-login">
        input: 'license-key',          // ตรงกับ <input id="license-key">
        msg: 'login-status',           // ตรงกับ <div id="login-status">
        displayId: 'device-id-display' // ตรงกับ <span id="device-id-display">
    };

    // Helper: สร้างหรือดึง Device ID
    function getDeviceID() {
        let did = localStorage.getItem('pp_did');
        if (!did) {
            did = 'DEV-' + Math.random().toString(36).substr(2, 9).toUpperCase() + Date.now().toString(36);
            localStorage.setItem('pp_did', did);
        }
        return did;
    }

    // Helper: แสดงแจ้งเตือน
    function notify(msg, type) {
        if (typeof showToast === 'function') {
            showToast(msg, type);
        } else {
            console.log(`[${type}] ${msg}`);
            if(type === 'error') alert(msg);
        }
    }

    // Core: ฟังก์ชันเช็ค Server
    async function checkLicense(key, deviceId, isAutoLogin = false) {
        const overlayEl = document.getElementById(UI.overlay);
        const btnEl = document.getElementById(UI.btn);
        const msgEl = document.getElementById(UI.msg);

        try {
            const url = `${ENDPOINT}?key=${encodeURIComponent(key)}&deviceId=${encodeURIComponent(deviceId)}`;
            
            const response = await fetch(url, {
                method: 'GET',
                redirect: 'follow',
				credentials: 'omit'  // <--- 🔴 เพิ่มบรรทัดนี้เข้าไปครับ ช่วยแก้ปัญหา Network Error ได้ 90%
            });

            const data = await response.json();

            if (data.success) {
                // ✅ ผ่าน
                localStorage.setItem('pp_license', key);
                if (overlayEl) overlayEl.style.display = 'none';
                if (!isAutoLogin) notify(`ยืนยันสำเร็จ: ${data.expire}`, 'success');
            } else {
                // ❌ ไม่ผ่าน
                if (isAutoLogin) {
                    if (overlayEl) overlayEl.style.display = 'flex';
                } else {
                    if (msgEl) {
                        msgEl.textContent = "❌ " + data.message;
                        msgEl.style.color = '#ef4444';
                    }
                    notify(data.message, 'error');
                    
                    if (btnEl) {
                        btnEl.innerHTML = "เข้าสู่ระบบ";
                        btnEl.disabled = false;
                    }
                }
            }
        } catch (error) {
            console.error("Auth Error:", error);
            if (!isAutoLogin) {
                if (msgEl) msgEl.textContent = "❌ เชื่อมต่อ Server ไม่ได้";
                if (btnEl) {
                    btnEl.innerHTML = "เข้าสู่ระบบ";
                    btnEl.disabled = false;
                }
                alert("เชื่อมต่อ Server ไม่ได้ กรุณาเช็คอินเทอร์เน็ต");
            }
        }
    }

    // Public Methods
    return {
        init: function() {
            console.log("AUTH System Starting...");
            
            const deviceId = getDeviceID();
            const idDisplay = document.getElementById(UI.displayId);
            if(idDisplay) idDisplay.textContent = deviceId;

            // 1. ลอง Auto Login
            const savedKey = localStorage.getItem('pp_license');
            if (savedKey) {
                console.log("Found saved key, checking...");
                checkLicense(savedKey, deviceId, true);
            }

            // 2. ผูกปุ่มกด Login (แบบปลอดภัย)
            const btnLogin = document.getElementById(UI.btn);
            if (btnLogin) {
                // ล้าง Event เก่าทิ้งก่อนกันพลาด
                const newBtn = btnLogin.cloneNode(true);
                btnLogin.parentNode.replaceChild(newBtn, btnLogin);
                
                newBtn.addEventListener('click', () => {
                    const input = document.getElementById(UI.input);
                    if (!input) {
                         alert("Error: ไม่พบช่องกรอกรหัส (ID: " + UI.input + ")");
                         return;
                    }
                    
                    const key = input.value.trim();
                    if (!key) {
                        alert('กรุณากรอกรหัส License Key');
                        return;
                    }

                    newBtn.innerHTML = "กำลังตรวจสอบ...";
                    newBtn.disabled = true;
                    
                    // เรียกฟังก์ชันตรวจสอบ
                    checkLicense(key, deviceId, false);
                });
                console.log("Login button attached.");
            } else {
                console.error("ไม่พบปุ่ม Login (ID: " + UI.btn + ")");
            }
        }
    };
})();