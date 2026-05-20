// ============================================
// 🔓 UNLOCKED VERSION (ปลดล็อกระบบ Login)
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    
    // ✅ 1. เริ่มระบบป้องกัน (ใส่บรรทัดนี้บรรทัดแรก!)
    // ถ้าไฟล์ auth.js โหลดมาแล้ว มันจะทำงานทันที
    if (typeof AUTH !== 'undefined') {
        AUTH.init();
    } else {
        console.error("ไม่พบไฟล์ auth.js");
    }

    // ... (โค้ดเดิมของคุณ: ปลดล็อกหน้าจอ, setup modal ฯลฯ) ...
    // หมายเหตุ: โค้ดเดิมที่เขียนว่า "ปลดล็อกหน้าจอ Login" (overlay.style.display='none')
    // คุณอาจจะต้องลบทิ้ง หรือ ย้ายไปไว้ใน auth.js แทน เพื่อไม่ให้มันตีกัน

	
	
	
	


    // 2. ตั้งค่า Settings Modal
    setupSettingsModal();
    
    // 3. เริ่มระบบ Banana (Images)
    if(document.getElementById('banana-upload-zone')) {
        bananaSetupUploadZone();
        bananaSetupEventListeners();
        bananaUpdateImageCount();
    }
    // 4. เริ่มระบบ Model Upload
    if(document.getElementById('model-upload-zone')) {
        modelSetupUploadZone();
    }

    // 5. เริ่มระบบ Video
    if(document.getElementById('video-upload-zone')) {
        videoSetupUploadZone();
        videoSetupEventListeners();
        videoUpdateImageCount();
    }
    


    // 🟢 เปลี่ยนเลขเวอร์ชันตรงนี้ครับ
    console.log("System Ready: V4.0.0 (Stable)"); 
});




// 🟢 ตั้งค่าเริ่มต้น: ปิดการดาวน์โหลดอัตโนมัติ (Turbo Mode Default)
    const bananaCheck = document.getElementById('banana-auto-download-checkbox');
    if (bananaCheck) bananaCheck.checked = false; // false = ไม่ติ๊ก

    const videoCheck = document.getElementById('video-auto-download-checkbox');
    if (videoCheck) videoCheck.checked = false;   // false = ไม่ติ๊ก


// ================================================= */
// 🔥 จุดแก้ที่ 2: ฟังก์ชัน Helper (ต้องมี ไม่งั้นปุ่ม Start พัง)
// ================================================= */

function getAutomationDelay(key) {
    const defaults = {
        actionMin: 5000, actionMax: 8000,      // เพิ่มจาก 2วิ-4วิ เป็น 5วิ-8วิ
        afterUploadImage: 7000,                // 🟢 จังหวะรอหลังอัปโหลดรูป เพิ่มเป็น 7 วิ
        afterFillPrompt: 6000,                 // จังหวะรอหลังพิมพ์ข้อความ เพิ่มเป็น 6 วิ
        afterClickCreate: 18000,               // รอหลังกดสร้าง เพิ่มเป็น 18 วิ
        betweenDownloads: 5000,                // รอระหว่างโหลดรูป เพิ่มเป็น 5 วิ
        afterConfirmMin: 8000, afterConfirmMax: 12000
    };
    if (typeof CONFIG !== 'undefined' && CONFIG.delays) {
        return CONFIG.delays[key] || defaults[key] || 6000; // ค่า Default ปรับเป็น 6 วิ
    }
    return defaults[key] || 6000;
}

function isQuotaExceededError(message) {
    if (!message) return false;
    const msg = message.toLowerCase();
    return msg.includes('quota') || msg.includes('limit') || msg.includes('exceeded') || msg.includes('429');
}

function showQuotaExceededModal() {
    const modal = document.getElementById('quota-modal');
    if (modal) modal.classList.add('show');
}

function parseYAMLToPlainText(text) {
    if(!text) return "";
    if (!text.includes(':')) return text;
    return text.split('\n').map(line => line.includes(':') ? line.split(':')[1].trim() : line).join(' ');
}




// --- ฟังก์ชันหลอก (Dummy) เพื่อไม่ให้โค้ดเก่า Error ---
// ใส่ไว้เฉยๆ เพื่อให้โปรแกรมไม่ฟ้อง Error ว่าหาฟังก์ชันไม่เจอ
async function checkLicenseStatus() { return true; }
async function activateLicense() { 
    const overlay = document.getElementById('login-overlay');
    if (overlay) overlay.style.display = 'none';
}
async function verifyWithServer() { return true; }
function getDeviceId() { return "UNLOCKED-DEVICE"; }

// ------------------------------------------------------------------
// 👇 ด้านล่างนี้คือโค้ดเดิมของคุณ (TAB SWITCHING LOGIC) ปล่อยไว้เหมือนเดิม...
// ------------------------------------------------------------------



// ============================================
// TAB SWITCHING LOGIC (Compact V5)
// ============================================
const tabButtons = document.querySelectorAll('.segment-btn');
const tabContents = document.querySelectorAll('.tab-pane');

function switchTab(tabName) {
  // 1. ปุ่ม
  tabButtons.forEach(btn => {
    if (btn.dataset.tab === tabName) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // 2. เนื้อหา
  tabContents.forEach(content => {
    if (content.id === `tab-content-${tabName}`) {
      content.classList.add('active');
    } else {
      content.classList.remove('active');
    }
  });
}

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    switchTab(btn.dataset.tab);
  });
});




// ============================================
// SHARED UTILITIES
// ============================================

// Show toast notification
function showToast(message, type = 'success') {
  const existingToast = document.querySelector('.toast');
  if (existingToast) {
    existingToast.remove();
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Get Gemini API Key
function getGeminiApiKey() {
  return localStorage.getItem('gemini_api_key') || '';
}

// Settings Modal Elements (Shared)
const btnSettings = document.getElementById('btn-settings');
const settingsModal = document.getElementById('settings-modal');
const closeSettingsBtn = document.getElementById('close-settings');
const cancelSettingsBtn = document.getElementById('btn-cancel-settings');
const saveSettingsBtn = document.getElementById('btn-save-settings');
const geminiApiKeyInput = document.getElementById('gemini-api-key');

// Quota Modal Elements
const quotaModal = document.getElementById('quota-modal');
const closeQuotaModalBtn = document.getElementById('close-quota-modal');
const btnCloseQuotaModal = document.getElementById('btn-close-quota-modal');









const veo3AspectRatioSelect = document.getElementById('veo3-aspect-ratio');

// Setup Settings Modal
function setupSettingsModal() {
  btnSettings.addEventListener('click', openSettingsModal);
  closeSettingsBtn.addEventListener('click', closeSettingsModal);
  cancelSettingsBtn.addEventListener('click', closeSettingsModal);
  saveSettingsBtn.addEventListener('click', saveSettings);

  settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) {
      closeSettingsModal();
    }
  });
}

function openSettingsModal() {
  const savedApiKey = localStorage.getItem('gemini_api_key') || '';
  geminiApiKeyInput.value = savedApiKey;
  const savedAspectRatio = localStorage.getItem('veo3_aspect_ratio') || '9:16';
  veo3AspectRatioSelect.value = savedAspectRatio;
  settingsModal.classList.add('show');
}

function closeSettingsModal() {
  settingsModal.classList.remove('show');
}

function saveSettings() {
  const apiKey = geminiApiKeyInput.value.trim();
  const aspectRatio = veo3AspectRatioSelect.value;
  localStorage.setItem('gemini_api_key', apiKey);
  localStorage.setItem('veo3_aspect_ratio', aspectRatio);
  closeSettingsModal();
  showToast('Settings saved!', 'success');
}

// ============================================
// VIDEO PROMPT&PLAY MODULE
// ============================================

// DOM Elements (Video Tab - prefix: video-)
const videoUploadZone = document.getElementById('video-upload-zone');
const videoFileInput = document.getElementById('video-file-input');
const videoImageCount = document.getElementById('video-image-count');
const videoClearImagesBtn = document.getElementById('video-clear-images');
const videoStatusText = document.getElementById('video-status-text');
const videoBtnAutomation = document.getElementById('video-btn-automation');
const videoDownloadCountAuto = document.getElementById('video-download-count-auto');
const videoBtnStop = document.getElementById('video-btn-stop');
const videoRoundCountSelect = document.getElementById('video-round-count');
const videoCustomRoundInput = document.getElementById('video-custom-round-input');
const videoRoundInfo = document.getElementById('video-round-info');
const videoProductNameInput = document.getElementById('video-product-name');
const videoLogContainer = document.getElementById('video-log-container');
const videoLogClearBtn = document.getElementById('video-log-clear');
// [ส่วนเพิ่มใหม่] ตัวแปรสำหรับเลือกเสียง/สำเนียง
const videoVoiceStyleSelect = document.getElementById('video-voice-style-select');
const videoRandomVoiceCheckbox = document.getElementById('video-random-voice-checkbox');

// Store uploaded images (Video)
let videoUploadedImages = [];
let videoCurrentImageIndex = 0;
let videoIsAutomationRunning = false;
let videoShouldStopAutomation = false;
let videoStatusTimeoutId = null;
let videoLogs = [];


// Video PROMPT&PLAY: Setup upload zone events
function videoSetupUploadZone() {
  videoUploadZone.addEventListener('click', () => {
    videoFileInput.click();
  });

  videoFileInput.addEventListener('change', (e) => {
    videoHandleFiles(e.target.files);
  });

  videoUploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    videoUploadZone.classList.add('dragover');
  });

  videoUploadZone.addEventListener('dragleave', (e) => {
    e.preventDefault();
    videoUploadZone.classList.remove('dragover');
  });

  videoUploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    videoUploadZone.classList.remove('dragover');
    videoHandleFiles(e.dataTransfer.files);
  });
}

// ============================================
// VIDEO IMAGE PREVIEW SYSTEM (เพิ่มใหม่)
// ============================================
const videoPreviewContainer = document.getElementById('video-preview-container');

// ฟังก์ชันจัดการไฟล์ที่อัปโหลด (Video)
function videoHandleFiles(files) {
  const imageFiles = Array.from(files).filter(file => file.type.startsWith('image/'));

  imageFiles.forEach(file => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const imageData = {
        id: Date.now() + Math.random(),
        name: file.name,
        size: file.size,
        type: file.type,
        dataUrl: e.target.result
      };
      videoUploadedImages.push(imageData);
      videoUpdateImageCount(); // เรียกอัปเดตหน้าจอ
    };
    reader.readAsDataURL(file);
  });

  videoFileInput.value = '';
}

// ฟังก์ชันลบรูปทั้งหมด (Video)
function videoClearAllImages() {
  videoUploadedImages = [];
  videoUpdateImageCount();
  videoUpdateStatus('All images cleared');
}

// ฟังก์ชันลบทีละรูป (Video)
function videoRemoveOneImage(index) {
  videoUploadedImages.splice(index, 1);
  videoUpdateImageCount();
}

// ฟังก์ชันอัปเดตหน้าจอและแสดงรูปตัวอย่าง (Video)
function videoUpdateImageCount() {
  // 1. อัปเดตตัวเลข
  videoImageCount.textContent = videoUploadedImages.length;

  // 2. จัดการปุ่ม Clear All
  if (videoUploadedImages.length > 0) {
    if(videoClearImagesBtn) videoClearImagesBtn.style.display = 'flex';
  } else {
    if(videoClearImagesBtn) videoClearImagesBtn.style.display = 'none';
  }

  // 3. อัปเดตข้อมูลรอบ
  videoUpdateRoundInfo();

  // 4. สร้างรูปตัวอย่าง (Render Previews)
  if (videoPreviewContainer) {
    videoPreviewContainer.innerHTML = ''; // เคลียร์ของเก่า

    videoUploadedImages.forEach((img, index) => {
      const item = document.createElement('div');
      item.className = 'preview-item'; // ใช้ Style เดียวกับหน้า Banana

      const imgEl = document.createElement('img');
      imgEl.src = img.dataUrl;
      imgEl.title = img.name;

      // ปุ่มลบ
      const delBtn = document.createElement('button');
      delBtn.className = 'preview-remove-btn';
      delBtn.innerHTML = '✕';
      delBtn.onclick = () => videoRemoveOneImage(index);

      item.appendChild(imgEl);
      item.appendChild(delBtn);
      videoPreviewContainer.appendChild(item);
    });
  }
}


// Video PROMPT&PLAY: Update round info display
function videoUpdateRoundInfo() {
  const imageTotal = videoUploadedImages.length;
  const selectValue = videoRoundCountSelect?.value || '1';

  if (selectValue === 'custom') {
    if (typeof videoCustomRoundInput !== 'undefined' && videoCustomRoundInput) videoCustomRoundInput.style.display = 'block';
    if (typeof videoRoundInfo !== 'undefined' && videoRoundInfo) videoRoundInfo.style.display = 'none';
  } else {
    if (typeof videoCustomRoundInput !== 'undefined' && videoCustomRoundInput) videoCustomRoundInput.style.display = 'none';
    if (typeof videoRoundInfo !== 'undefined' && videoRoundInfo) videoRoundInfo.style.display = 'none'; 
  }

  const roundsPerImage = videoGetRoundsPerImage();
  const totalRounds = imageTotal * roundsPerImage;

  if (typeof videoRoundInfo !== 'undefined' && videoRoundInfo) {
      if (imageTotal === 0) {
        videoRoundInfo.textContent = `เลือก ${roundsPerImage} รอบต่อภาพ`;
      } else {
        videoRoundInfo.textContent = `${imageTotal} ภาพ × ${roundsPerImage} รอบ = ${totalRounds} รอบทั้งหมด`;
      }
  }
}

// Video PROMPT&PLAY: Get rounds per image
function videoGetRoundsPerImage() {
  const selectValue = videoRoundCountSelect.value;
  if (selectValue === 'custom') {
    const customValue = parseInt(videoCustomRoundInput.value);
    return customValue > 0 ? customValue : 1;
  }
  return parseInt(selectValue);
}

// Video PROMPT&PLAY: Add log entry
function videoAddLog(message, type = 'info') {
  const timestamp = new Date().toLocaleTimeString('th-TH');
  const logEntry = {
    time: timestamp,
    message: message,
    type: type
  };
  
  videoLogs.push(logEntry);
  
  // Keep only last 500 logs
  if (videoLogs.length > 500) {
    videoLogs = videoLogs.slice(-500);
  }
  
  // Update UI
  videoUpdateLogDisplay();
  
  // Also log to console
  const consoleMethod = type === 'error' ? 'error' : type === 'warning' ? 'warn' : 'log';
  console[consoleMethod](`[${timestamp}] ${message}`);
}

// Video PROMPT&PLAY: Update log display
function videoUpdateLogDisplay() {
  if (!videoLogContainer) return;
  
  if (videoLogs.length === 0) {
    videoLogContainer.innerHTML = '<div class="log-empty">ยังไม่มี log</div>';
    return;
  }
  
  const logHTML = videoLogs.map(log => {
    let typeClass = 'log-entry-info';
    if (log.type === 'error') typeClass = 'log-entry-error';
    else if (log.type === 'success') typeClass = 'log-entry-success';
    else if (log.type === 'warning') typeClass = 'log-entry-warning';
    else if (log.type === 'step') typeClass = 'log-entry-step';
    
    return `<div class="log-entry ${typeClass}">
      <span class="log-entry-time">[${log.time}]</span>
      <span class="log-entry-message">${log.message}</span>
    </div>`;
  }).join('');
  
  videoLogContainer.innerHTML = logHTML;
  
  // Auto scroll to bottom
  videoLogContainer.scrollTop = videoLogContainer.scrollHeight;
}

// Video NPROMPT&PLAY: Clear logs
function videoClearLogs() {
  videoLogs = [];
  videoUpdateLogDisplay();
}

// Video PROMPT&PLAY: Update status
function videoUpdateStatus(message, persistent = false) {
  if (videoStatusTimeoutId) {
    clearTimeout(videoStatusTimeoutId);
    videoStatusTimeoutId = null;
  }

  videoStatusText.textContent = message;
  
  // Add to log
  videoAddLog(message, persistent ? 'step' : 'info');

  if (!videoIsAutomationRunning && !persistent) {
    videoStatusTimeoutId = setTimeout(() => {
      videoStatusText.textContent = 'Ready to use';
    }, 3000);
  }
}

// Video PROMPT&PLAY: Setup event listeners
function videoSetupEventListeners() {
  videoClearImagesBtn.addEventListener('click', videoClearAllImages);
  videoBtnAutomation.addEventListener('click', videoRunAutomation);
  videoBtnStop.addEventListener('click', videoStopAutomation);
  videoRoundCountSelect.addEventListener('change', videoUpdateRoundInfo);
  videoCustomRoundInput.addEventListener('input', videoUpdateRoundInfo);

  
  // Log clear button
  if (videoLogClearBtn) {
    videoLogClearBtn.addEventListener('click', videoClearLogs);
  }
}

// Video PROMPT&PLAY: Handle test fill - fills prompt result into target element
async function videoHandleTestFill() {
  const generatedPrompt = videoPromptResult.textContent;

  if (!generatedPrompt || generatedPrompt.includes('กำลังวิเคราะห์') || generatedPrompt.startsWith('Error:')) {
    showToast('กรุณาสร้าง Prompt ก่อน', 'error');
    return;
  }

  // Parse YAML to extract only values (without field names)
  const parsedPrompt = parseYAMLToPlainText(generatedPrompt, true);

  videoUpdateStatus('Filling prompt...');

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    const result = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (textToFill) => {
        const targetElement = document.getElementById('PINHOLE_TEXT_AREA_ELEMENT_ID');

        if (targetElement) {
          targetElement.focus();

          if (targetElement.tagName === 'INPUT' || targetElement.tagName === 'TEXTAREA') {
            targetElement.value = textToFill;
            targetElement.dispatchEvent(new Event('input', { bubbles: true }));
            targetElement.dispatchEvent(new Event('change', { bubbles: true }));
          } else if (targetElement.isContentEditable) {
            targetElement.textContent = textToFill;
            targetElement.dispatchEvent(new Event('input', { bubbles: true }));
          } else {
            targetElement.textContent = textToFill;
          }

          return { success: true, message: 'Prompt filled successfully!' };
        } else {
          return { success: false, message: 'Element #PINHOLE_TEXT_AREA_ELEMENT_ID not found' };
        }
      },
      args: [parsedPrompt]
    });

    if (result && result[0]) {
      const { success, message } = result[0].result;
      videoUpdateStatus(message);
      showToast(message, success ? 'success' : 'error');
    }
  } catch (error) {
    videoUpdateStatus(`Error: ${error.message}`);
    showToast('Failed to fill text', 'error');
  }
}

// Video PROMPT&PLAY: Handle test upload - uploads images to target element
async function videoHandleTestUpload() {
  if (videoUploadedImages.length === 0) {
    videoUpdateStatus('No images to upload');
    showToast('Please add images first', 'error');
    return;
  }

  videoUpdateStatus('Uploading images...');

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    const imagesData = videoUploadedImages.map(img => ({
      name: img.name,
      type: img.type,
      dataUrl: img.dataUrl
    }));

    // Get delay settings from config
    const actionDelay = getActionDelay();
    const confirmDelay = getActionDelay();
    const afterConfirmDelay = getAfterConfirmDelay();

    const aspectRatio = getVeo3AspectRatio();
    const result = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (images, delays, aspectRatio) => {
        // Helper function to get random delay
        function getRandomDelay(min, max) {
          return Math.floor(Math.random() * (max - min + 1)) + min;
        }

        return new Promise((resolve) => {
          // Upload button selector (directly click the button)
          const uploadBtnSelector = '#__next > div.sc-c7ee1759-1.crzReP > div > div > div.sc-b0c0bd7-1.kvzLFA > div > div.sc-897c0dbb-0.eHacXb > div.sc-77366d4e-0.eaiEre > div > div > div.sc-408537d4-0.eBSqXt > div:nth-child(1) > div > div:nth-child(1) > button';
          const uploadBtn = document.querySelector(uploadBtnSelector);

          if (!uploadBtn) {
            resolve({ success: false, message: 'Upload button not found' });
            return;
          }

          // Click upload button
          uploadBtn.click();

          // Wait for file input to appear (2-3 seconds random)
          const fileInputDelay = getRandomDelay(delays.actionMin, delays.actionMax);
          setTimeout(() => {
            const fileInputs = document.querySelectorAll('input[type="file"]');
            let targetInput = null;

            // Find file input that accepts images
            for (const input of fileInputs) {
              if (input.accept && input.accept.includes('image')) {
                targetInput = input;
                break;
              }
            }

            if (!targetInput && fileInputs.length > 0) {
              targetInput = fileInputs[fileInputs.length - 1];
            }

            if (targetInput) {
              // Convert base64 images to File objects
              const dataTransfer = new DataTransfer();

              images.forEach((img) => {
                const byteString = atob(img.dataUrl.split(',')[1]);
                const mimeType = img.type;
                const ab = new ArrayBuffer(byteString.length);
                const ia = new Uint8Array(ab);
                for (let i = 0; i < byteString.length; i++) {
                  ia[i] = byteString.charCodeAt(i);
                }
                const blob = new Blob([ab], { type: mimeType });
                const file = new File([blob], img.name, { type: mimeType });
                dataTransfer.items.add(file);
              });

              targetInput.files = dataTransfer.files;

              // Trigger events
              targetInput.dispatchEvent(new Event('change', { bubbles: true }));
              targetInput.dispatchEvent(new Event('input', { bubbles: true }));

              // Wait for upload to process, then open orientation dropdown (2-3 seconds random)
              const orientationClickDelay = getRandomDelay(delays.actionMin, delays.actionMax);
              setTimeout(() => {
                // Determine which orientation to select based on aspect ratio
                const isPortrait = aspectRatio === '9:16';
                const targetOrientation = isPortrait ? 'Portrait' : 'Landscape';
                const targetCropIcon = isPortrait ? 'crop_9_16' : 'crop_16_9';

                // Step 2.5: Click orientation dropdown button (find current orientation button)
                let orientationBtn = null;
                const allButtons = document.querySelectorAll('button');

                // Find the button that matches the current orientation (usually Landscape button is shown by default)
                for (const btn of allButtons) {
                  const text = btn.textContent || '';
                  const hasLandscape = text.includes('Landscape');
                  const hasCropIcon = btn.querySelector('i[class*="crop_16_9"]') || text.includes('crop_16_9');

                  if (hasLandscape && hasCropIcon && btn.getAttribute('role') !== 'combobox') {
                    orientationBtn = btn;
                    break;
                  }
                }

                // If not found, try to find button near "Crop and Save"
                if (!orientationBtn) {
                  const cropAndSaveBtn = Array.from(allButtons).find(btn => btn.textContent.includes('Crop and Save'));
                  if (cropAndSaveBtn) {
                    const parent = cropAndSaveBtn.parentElement;
                    if (parent) {
                      const siblingBtns = parent.querySelectorAll('button');
                      for (const btn of siblingBtns) {
                        if ((btn.textContent.includes('Landscape') || btn.textContent.includes('Portrait')) && btn !== cropAndSaveBtn) {
                          orientationBtn = btn;
                          break;
                        }
                      }
                    }
                  }
                }

                if (orientationBtn) {
                  orientationBtn.click();
                  console.log('Orientation dropdown opened');
                } else {
                  console.log('Orientation button not found');
                }

                // Wait for dropdown to open, then select target orientation (2-3 seconds random)
                const selectOrientationDelay = getRandomDelay(delays.actionMin, delays.actionMax);
                setTimeout(() => {
                  let targetOption = null;

                  // Method 1: Find any clickable element with target orientation text
                  const allElements = document.querySelectorAll('div, button, span, li, a');
                  for (const el of allElements) {
                    const text = el.textContent || '';
                    // Check if this element directly contains target orientation (not nested)
                    if (text.trim() === targetOrientation || (text.includes(targetOrientation) && !text.includes(isPortrait ? 'Landscape' : 'Portrait') && text.length < 20)) {
                      const rect = el.getBoundingClientRect();
                      if (rect.width > 0 && rect.height > 0) {
                        targetOption = el;
                        break;
                      }
                    }
                  }

                  // Method 2: Find by crop icon in dropdown
                  if (!targetOption) {
                    const cropIcons = document.querySelectorAll('i');
                    for (const icon of cropIcons) {
                      if (icon.textContent && icon.textContent.includes(targetCropIcon)) {
                        targetOption = icon.closest('button') || icon.closest('div[role]') || icon.parentElement;
                        if (targetOption) break;
                      }
                    }
                  }

                  if (targetOption) {
                    targetOption.click();
                    console.log(targetOrientation + ' selected');
                  } else {
                    console.log(targetOrientation + ' option not found in dropdown');
                  }

                  // Wait then click "Crop and Save" button (2-3 seconds random)
                  const confirmClickDelay = getRandomDelay(delays.actionMin, delays.actionMax);
                  setTimeout(() => {
                    // Try multiple selectors for Crop and Save button
                        const confirmSelectors = [
                          '#radix-\\:r1k\\: > div.sc-19de2353-4.boKhUT > div > button.sc-c177465c-1.gdArnN.sc-19de2353-7.jcyPCc',
                          '#radix-\\:r1d\\: > div.sc-5983bb27-4.hUNtLL > div > button.sc-c177465c-1.gdArnN.sc-5983bb27-7.csgOts',
                          'button.sc-19de2353-7.jcyPCc',
                          'button.sc-5983bb27-7.csgOts'
                        ];

                        let confirmBtn = null;
                        for (const sel of confirmSelectors) {
                          try {
                            confirmBtn = document.querySelector(sel);
                            if (confirmBtn) break;
                          } catch(e) {}
                        }

                        // Fallback: find button with text (Crop/Save/บันทึก/เสร็จ/ต่อไป)
                        if (!confirmBtn) {
                          const allButtons = document.querySelectorAll('button');
                          const textCandidates = ['Crop and Save', 'บันทึก', 'ต่อไป', 'เสร็จ', 'Save', 'Confirm'];
                          for (const btn of allButtons) {
                            const text = (btn.textContent || '').trim();
                            if (!text) continue;
                            if (textCandidates.some(t => text.includes(t))) {
                              const rect = btn.getBoundingClientRect();
                              if (rect.width > 0 && rect.height > 0) {
                                confirmBtn = btn;
                                break;
                              }
                            }
                          }
                        }

                        // Final fallback: pick any visible primary button in modal footer
                        if (!confirmBtn) {
                          const candidateBtns = document.querySelectorAll('button');
                          for (const btn of candidateBtns) {
                            const rect = btn.getBoundingClientRect();
                            if (rect.width > 80 && rect.height > 24 && rect.left >= 0 && rect.top >= 0) {
                              confirmBtn = btn;
                              break;
                            }
                          }
                        }

                    if (confirmBtn) {
                      confirmBtn.click();

                      // Wait after confirm (5-8 seconds random)
                      const afterConfirmWait = getRandomDelay(delays.afterConfirmMin, delays.afterConfirmMax);
                      setTimeout(() => {
                        resolve({ success: true, message: `Uploaded ${images.length} image(s) and confirmed!` });
                      }, afterConfirmWait);
                    } else {
                      resolve({ success: true, message: `Uploaded ${images.length} image(s)! (Crop and Save button not found)` });
                    }
                  }, confirmClickDelay);
                }, selectPortraitDelay);
              }, orientationClickDelay);
            } else {
              resolve({ success: false, message: 'File input not found' });
            }
          }, fileInputDelay);
        });
      },
      args: [imagesData, CONFIG.delays, aspectRatio]
    });

    if (result && result[0] && result[0].result) {
      const { success, message } = result[0].result;
      videoUpdateStatus(message);
      showToast(message, success ? 'success' : 'error');
    }
  } catch (error) {
    videoUpdateStatus(`Error: ${error.message}`);
    showToast('Failed to upload images', 'error');
  }
}

// Video PROMPT&PLAY: Handle test create - clicks create button with retry
async function videoHandleTestCreate() {
  videoUpdateStatus('Clicking create button...');

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const maxRetries = 3;
    const retryDelay = 5000; // 5 seconds

    const result = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (maxRetries, retryDelay) => {
        return new Promise((resolve) => {
          const createBtnSelector = '#__next > div.sc-c7ee1759-1.crzReP > div > div > div.sc-b0c0bd7-1.kvzLFA > div > div.sc-897c0dbb-0.eHacXb > div.sc-77366d4e-0.eaiEre > div > div > div.sc-408537d4-0.eBSqXt > div.sc-408537d4-1.eiHkev > button';

          let attempts = 0;

          function tryClickCreate() {
            attempts++;
            const createBtn = document.querySelector(createBtnSelector);

            if (createBtn && !createBtn.disabled) {
              createBtn.click();
              resolve({ success: true, message: `Create button clicked! (attempt ${attempts})` });
            } else if (attempts < maxRetries) {
              // Button not ready, wait and retry
              console.log(`Create button not ready, retrying in 5s... (attempt ${attempts}/${maxRetries})`);
              setTimeout(tryClickCreate, retryDelay);
            } else {
              // Max retries reached
              resolve({ success: false, message: `Create button not clickable after ${maxRetries} attempts` });
            }
          }

          tryClickCreate();
        });
      },
      args: [maxRetries, retryDelay]
    });

    if (result && result[0] && result[0].result) {
      const { success, message } = result[0].result;
      videoUpdateStatus(message);
      showToast(message, success ? 'success' : 'error');
    }
  } catch (error) {
    videoUpdateStatus(`Error: ${error.message}`);
    showToast('Failed to click create button', 'error');
  }
}

// Show toast notification (Shared)
function showToast(message, type = 'success') {
  const existingToast = document.querySelector('.toast');
  if (existingToast) {
    existingToast.remove();
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Video PROMPT&PLAY: Handle test download - hover video, click download button, then select 720p
async function videoHandleTestDownload() {
  videoUpdateStatus('Finding video...');

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    const result = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (delays) => {
        function getRandomDelay(min, max) {
          return Math.floor(Math.random() * (max - min + 1)) + min;
        }

        return new Promise((resolve) => {
          // Step 1: Find video card to hover
          let videoCard = null;

          // Find container with video element
          const videos = document.querySelectorAll('video');
          if (videos.length > 0) {
            // Get parent container of video
            videoCard = videos[0].closest('div[class*="sc-"]');
            if (!videoCard) {
              videoCard = videos[0].parentElement.parentElement.parentElement;
            }
          }

          if (!videoCard) {
            resolve({ success: false, message: 'Video not found' });
            return;
          }

          // Step 2: Hover on video card to show buttons
          videoCard.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
          videoCard.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));

          // Wait for hover buttons to appear
          setTimeout(() => {
            // Step 3: Find and click download button
            const allButtons = document.querySelectorAll('button');
            let downloadBtn = null;

            for (const btn of allButtons) {
              const icon = btn.querySelector('i');
              if (icon && icon.textContent && icon.textContent.trim() === 'download') {
                const rect = btn.getBoundingClientRect();
                if (rect.width > 0 && rect.height > 0) {
                  downloadBtn = btn;
                  break;
                }
              }
            }

            if (!downloadBtn) {
              resolve({ success: false, message: 'Download button not found' });
              return;
            }

            // Click download button
            downloadBtn.click();

            // Step 4: Wait for menu, then click 720p
            const menuDelay = getRandomDelay(delays.actionMin, delays.actionMax);
            setTimeout(() => {
              let option720p = null;

              // Find menuitem with "720p" text
              const menuItems = document.querySelectorAll('[role="menuitem"]');
              for (const item of menuItems) {
                const text = item.textContent || '';
                if (text.includes('720p')) {
                  option720p = item;
                  break;
                }
              }

              if (option720p) {
                option720p.click();
                resolve({ success: true, message: 'Download 720p started!' });
              } else {
                resolve({ success: true, message: 'Download clicked! (720p not found)' });
              }
            }, menuDelay);
          }, 500); // Wait 500ms for hover buttons
        });
      },
      args: [CONFIG.delays]
    });

    if (result && result[0] && result[0].result) {
      const { success, message } = result[0].result;
      videoUpdateStatus(message);
      showToast(message, success ? 'success' : 'error');
    }
  } catch (error) {
    videoUpdateStatus(`Error: ${error.message}`);
    showToast('Failed to click download', 'error');
  }
}

// Video PROMPT&PLAY: Handle test download multi - download selected number of videos
async function videoHandleTestDownloadMulti() {
  const maxDownloads = parseInt(videoDownloadCountAuto?.value || '1');
  videoUpdateStatus(`กำลังเตรียมดาวน์โหลด ${maxDownloads} คลิป...`);

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    // First, get the count of videos
    const countResult = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        const videos = document.querySelectorAll('video');
        return videos.length;
      }
    });

    const videoCount = countResult[0].result;
    if (videoCount === 0) {
      videoUpdateStatus('ไม่พบวิดีโอ');
      showToast('No videos found on page', 'error');
      return;
    }

    const toDownload = Math.min(maxDownloads, videoCount);
    let downloadedCount = 0;

    // Download each video one by one with status updates
    for (let i = 0; i < toDownload; i++) {
      videoUpdateStatus(`กำลังดาวน์โหลดคลิป ${i + 1}/${toDownload}...`);

      const result = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: (videoIndex, delays) => {
          function getRandomDelay(min, max) {
            return Math.floor(Math.random() * (max - min + 1)) + min;
          }

          function sleep(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
          }

          return new Promise(async (resolve) => {
            const videos = document.querySelectorAll('video');
            if (videoIndex >= videos.length) {
              resolve({ success: false, message: 'Video not found' });
              return;
            }

            const video = videos[videoIndex];

            // Get parent container - go up until we find a sizable container
            let videoCard = video;
            for (let j = 0; j < 10; j++) {
              videoCard = videoCard.parentElement;
              if (!videoCard) break;
              const rect = videoCard.getBoundingClientRect();
              if (rect.width > 150 && rect.height > 150) {
                break;
              }
            }

            if (!videoCard) {
              resolve({ success: false, message: 'Video card not found' });
              return;
            }

            // Scroll video into view
            videoCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            await sleep(300);

            // Hover on video card
            videoCard.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true, clientX: 100, clientY: 100 }));
            videoCard.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));

            // Wait for hover buttons to appear
            await sleep(500);

            // Find download button INSIDE this video card
            let downloadBtn = null;
            const buttonsInCard = videoCard.querySelectorAll('button');

            for (const btn of buttonsInCard) {
              const icon = btn.querySelector('i');
              if (icon && icon.textContent && icon.textContent.trim() === 'download') {
                const rect = btn.getBoundingClientRect();
                if (rect.width > 0 && rect.height > 0) {
                  downloadBtn = btn;
                  break;
                }
              }
            }

            // If not found in card, look for visible download button near the video
            if (!downloadBtn) {
              const videoRect = videoCard.getBoundingClientRect();
              const allButtons = document.querySelectorAll('button');

              for (const btn of allButtons) {
                const icon = btn.querySelector('i');
                if (icon && icon.textContent && icon.textContent.trim() === 'download') {
                  const btnRect = btn.getBoundingClientRect();
                  if (btnRect.width > 0 && btnRect.height > 0) {
                    if (btnRect.top >= videoRect.top - 50 &&
                        btnRect.bottom <= videoRect.bottom + 50 &&
                        btnRect.left >= videoRect.left - 50 &&
                        btnRect.right <= videoRect.right + 50) {
                      downloadBtn = btn;
                      break;
                    }
                  }
                }
              }
            }

            if (!downloadBtn) {
              videoCard.dispatchEvent(new MouseEvent('mouseleave', { bubbles: true }));
              resolve({ success: false, message: 'Download button not found' });
              return;
            }

            // Click download button
            downloadBtn.click();

            // Wait for menu to appear
            await sleep(getRandomDelay(delays.actionMin, delays.actionMax));

            // Find and click 720p option
            const menuItems = document.querySelectorAll('[role="menuitem"]');
            let option720p = null;

            for (const item of menuItems) {
              const text = item.textContent || '';
              if (text.includes('720p')) {
                option720p = item;
                break;
              }
            }

            if (option720p) {
              option720p.click();
            }

            // Move mouse away
            videoCard.dispatchEvent(new MouseEvent('mouseleave', { bubbles: true }));

            // Wait before returning
            await sleep(getRandomDelay(delays.afterConfirmMin, delays.afterConfirmMax));

            resolve({ success: true, downloaded: option720p !== null });
          });
        },
        args: [i, CONFIG.delays]
      });

      if (result && result[0] && result[0].result && result[0].result.downloaded) {
        downloadedCount++;
      }

      // Update status after each download
      videoUpdateStatus(`ดาวน์โหลดแล้ว ${downloadedCount}/${toDownload} คลิป`);
    }

    // Final status
    const finalMessage = `ดาวน์โหลดเสร็จ ${downloadedCount}/${toDownload} คลิป!`;
    videoUpdateStatus(finalMessage);
    showToast(finalMessage, downloadedCount > 0 ? 'success' : 'error');

  } catch (error) {
    videoUpdateStatus(`Error: ${error.message}`);
    showToast('Failed to download videos', 'error');
  }
}

// Setup Settings Modal
function setupSettingsModal() {
  // Open modal
  btnSettings.addEventListener('click', openSettingsModal);

  // Close modal
  closeSettingsBtn.addEventListener('click', closeSettingsModal);
  cancelSettingsBtn.addEventListener('click', closeSettingsModal);

  // Save settings
  saveSettingsBtn.addEventListener('click', saveSettings);

  // Close on overlay click
  settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) {
      closeSettingsModal();
    }
  });
}

// Open settings modal
function openSettingsModal() {
  // Load saved API key
  const savedApiKey = localStorage.getItem('gemini_api_key') || '';
  geminiApiKeyInput.value = savedApiKey;

  // Load saved aspect ratio (default to 9:16)
  const savedAspectRatio = localStorage.getItem('veo3_aspect_ratio') || '9:16';
  veo3AspectRatioSelect.value = savedAspectRatio;

  // Show modal
  settingsModal.classList.add('show');
}

// Close settings modal
function closeSettingsModal() {
  settingsModal.classList.remove('show');
}

// Save settings
function saveSettings() {
  const apiKey = geminiApiKeyInput.value.trim();
  const aspectRatio = veo3AspectRatioSelect.value;

  // Save to localStorage
  localStorage.setItem('gemini_api_key', apiKey);
  localStorage.setItem('veo3_aspect_ratio', aspectRatio);

  // Close modal
  closeSettingsModal();

  // Show success message
  showToast('Settings saved!', 'success');
}

// Get Gemini API Key
function getGeminiApiKey() {
  return localStorage.getItem('gemini_api_key') || '';
}

// Get Veo3 Aspect Ratio (default to 9:16)
function getVeo3AspectRatio() {
  return localStorage.getItem('veo3_aspect_ratio') || '9:16';
}

// Parse YAML prompt to extract only values (without field names)
function parseYAMLToPlainText(yamlText, isVideo = true) {
  if (!yamlText || typeof yamlText !== 'string') {
    return yamlText;
  }

  const lines = yamlText.split('\n');
  const values = [];
  let currentField = null;
  let currentValue = [];

  // Fields to extract for video prompt
  const videoFields = ['dialogue', 'emotion', 'voice_type', 'action', 'character', 'setting', 'camera'];
  // Fields to extract for image prompt
  const imageFields = ['emotion', 'action', 'character', 'setting', 'camera', 'style'];
  
  const fieldsToExtract = isVideo ? videoFields : imageFields;

  function finishCurrentField() {
    if (currentField && currentValue.length > 0) {
      const value = currentValue.join(' ').trim();
      // Remove quotes if present
      const cleanValue = value.replace(/^["']|["']$/g, '');
      if (cleanValue) {
        values.push(cleanValue);
      }
      currentValue = [];
      currentField = null;
    }
  }

  for (const line of lines) {
    const trimmedLine = line.trim();
    
    // Skip empty lines and comments
    if (!trimmedLine || trimmedLine.startsWith('#')) {
      if (currentField) {
        // Continue multiline value
        continue;
      }
      continue;
    }

    // Check if line starts with a new field
    let foundField = false;
    for (const field of fieldsToExtract) {
      const fieldRegex = new RegExp(`^${field}\\s*:\\s*(.*)$`, 'i');
      const match = trimmedLine.match(fieldRegex);
      
      if (match) {
        // Finish previous field if any
        finishCurrentField();
        
        // Start new field
        currentField = field;
        const valuePart = match[1].trim();
        if (valuePart) {
          currentValue.push(valuePart);
        }
        foundField = true;
        break;
      }
    }

    // If not a field start, check if it's a continuation of current field
    if (!foundField && currentField) {
      // Check if line is indented (continuation) or starts a new field
      if (trimmedLine.match(/^\s+/) || !trimmedLine.includes(':')) {
        // Continuation of multiline value
        currentValue.push(trimmedLine);
      } else {
        // New field or end of current field
        finishCurrentField();
      }
    }
  }

  // Finish last field
  finishCurrentField();

  // If no values extracted, return original text (fallback)
  if (values.length === 0) {
    return yamlText;
  }

  // Join values with spaces
  return values.join(' ');
}





// ============================================
// AUTOMATION FUNCTIONS
// ============================================

// Video PROMPT&PLAY: Sleep helper with abort check
function videoSleep(ms) {
  return new Promise((resolve, reject) => {
    const checkInterval = 100;
    let elapsed = 0;

    const intervalId = setInterval(() => {
      elapsed += checkInterval;
      if (videoShouldStopAutomation) {
        clearInterval(intervalId);
        reject(new Error('STOPPED'));
      } else if (elapsed >= ms) {
        clearInterval(intervalId);
        resolve();
      }
    }, checkInterval);
  });
}

// Video PROMPT&PLAY: Stop automation
function videoStopAutomation() {
  if (videoIsAutomationRunning) {
    videoShouldStopAutomation = true;
    videoUpdateStatus('กำลังหยุด...');
    showToast('กำลังหยุด Automation...', 'error');
  }
}

// ============================================
// 🎬 VIDEO PROMPT&PLAY: Run Automation (PRO Logic Upgrade)
// ============================================
async function videoRunAutomation() {
  if (videoIsAutomationRunning) {
    showToast('กำลังรันอยู่แล้ว กรุณารอสักครู่', 'error');
    return;
  }

  const productName = videoProductNameInput ? videoProductNameInput.value.trim() : "";

  if (videoUploadedImages.length === 0) {
    showToast('กรุณาอัพโหลดภาพสินค้าก่อน', 'error');
    return;
  }

  videoIsAutomationRunning = true;
  videoShouldStopAutomation = false;
  videoBtnAutomation.disabled = true;
  videoBtnAutomation.innerHTML = '<span><div style="width:16px;height:16px;border:2px solid #fff;border-top:2px solid transparent;border-radius:50%;animation:spin 1s linear infinite;"></div></span> <span>กำลังรัน Video...</span>';
  
  await togglePageLock(true); // ล็อกหน้าจอ

  if (videoBtnStop) videoBtnStop.style.display = 'flex';

  const totalImages = videoUploadedImages.length;
  const downloadCount = parseInt(document.getElementById('video-download-count-auto')?.value || '1');
  const roundsPerImage = videoGetRoundsPerImage();
  const totalRounds = totalImages * roundsPerImage;
  
  let completedRounds = 0;
  let totalDownloaded = 0;

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

   // ============================================
    // STEP 1: ตั้งค่าโหมดวิดีโอและสัดส่วน (ทำรอบเดียว) - อัปเกรดระบบเจาะเกราะ PRO
    // ============================================
    videoUpdateStatus('⚙️ [1/6] กำลังตั้งค่าโหมดวิดีโอและสัดส่วนหน้าจอ...');
    const aspectRatio = getVeo3AspectRatio(); 

    const stepZeroResult = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (ratio) => {
        return new Promise(async (resolve) => {
          try {
              const sleep = (ms) => new Promise(r => setTimeout(r, ms));
              
              function heavyClick(el) {
                  if (!el) return false;
                  el.scrollIntoView({ behavior: 'instant', block: 'center' });
                  el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
                  el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
                  el.click();
                  el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
                  el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
                  return true;
              }

              // 🛑 ฟังก์ชันค้นหาปุ่มแบบเจาะจงขั้นสุด (Geofencing + Blacklist) ดึงมาจากรุ่น PRO
              function findSafeSettingsButton(iconNames, textKeywords = [], blacklist = []) {
                  const allBtns = Array.from(document.querySelectorAll('button, [role="tab"]'));
                  
                  return allBtns.find(btn => {
                      const rect = btn.getBoundingClientRect();
                      // 1. กรองทิ้ง: ปุ่มที่อยู่ชิดซ้ายของหน้าจอเกินไป (เพิ่มระยะเป็น 200px ป้องกันการกดเมนูซ้าย)
                      if (rect.left < 200) return false; 
                      
                      // 2. กรองทิ้ง: แท็กเมนูของโครงสร้างเว็บ
                      if (btn.closest('nav, aside')) return false;

                      const icon = btn.querySelector('i');
                      const iconText = icon ? icon.textContent.trim().toLowerCase() : "";
                      const btnText = (btn.textContent || "").trim().toLowerCase();

                      // 3. 🚨 กรองทิ้ง (Blacklist): ถ้ามีคำต้องห้าม ให้โยนทิ้งทันที
                      const isBad = blacklist.some(word => btnText.includes(word.toLowerCase()));
                      if (isBad) return false;

                      // 4. ตรวจสอบความตรงกัน
                      const matchIcon = iconNames.some(name => iconText === name.toLowerCase());
                      const matchText = textKeywords.some(keyword => btnText.includes(keyword.toLowerCase()));

                      return (matchIcon || matchText) && btn.offsetParent !== null;
                  });
              }

              // 1. หาปุ่มเมนูตั้งค่า
              let settingsBtn = null;
              const allBtns = Array.from(document.querySelectorAll('button'));
              const submitBtn = [...allBtns].reverse().find(b => (b.querySelector('i')?.textContent || "").trim() === 'arrow_forward');
              if (submitBtn && submitBtn.previousElementSibling) {
                  settingsBtn = submitBtn.previousElementSibling;
              }
              if (!settingsBtn) {
                  settingsBtn = findSafeSettingsButton(['tune', 'settings'], ['ตั้งค่า']);
              }
              
              if (!settingsBtn) return resolve({ success: false, msg: '❌ หาปุ่มเมนูตั้งค่าไม่เจอ' });
              
              heavyClick(settingsBtn);
              await sleep(800);
              
              // 2. 🎯 หาแท็บ Video (อัปเกรด: ใส่ Blacklist คำว่า "ดูวิดีโอ", "เครื่องมือสร้างฉาก")
              let videoTab = null;
              for (let check = 0; check < 20; check++) {
                  await sleep(500);
                  videoTab = findSafeSettingsButton(
                      ['videocam', 'play_circle'], 
                      ['วิดีโอ', 'video'], 
                      ['ดูวิดีโอ', 'เครื่องมือสร้างฉาก', 'scene']
                  );
                  if (videoTab) break;
              }

              if (videoTab) { 
                  heavyClick(videoTab); 
                  await sleep(1000); 
              } else { 
                  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', keyCode: 27, bubbles: true }));
                  return resolve({ success: false, msg: '❌ หาแท็บ Video ไม่เจอ (เว็บโหลดช้า)' }); 
              }

              // 3. 🎯 หาแท็บ Frames
              let framesTab = null;
              for (let check = 0; check < 5; check++) {
                  await sleep(300);
                  framesTab = findSafeSettingsButton(['crop_free'], ['เฟรม', 'frames']);
                  if (framesTab) break;
              }
              if (framesTab) { 
                  heavyClick(framesTab); 
                  await sleep(1000); 
              }

              // 4. 🎯 หาแท็บ สัดส่วน
              const targetIcon = (ratio === '9:16') ? 'crop_9_16' : 'crop_16_9';
              const targetText = (ratio === '9:16') ? '9:16' : '16:9';
              let ratioTab = null;
              for (let check = 0; check < 10; check++) {
                  await sleep(300);
                  ratioTab = findSafeSettingsButton([targetIcon], [targetText]);
                  if (ratioTab) break;
              }

              if (ratioTab) { 
                  heavyClick(ratioTab); 
                  await sleep(1000); 
              }

              // กด ESC เพื่อปิดเมนู
              document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', keyCode: 27, bubbles: true }));
              await sleep(800);
              resolve({ success: true, msg: `✅ ตั้งค่า Video + Frames + ${ratio} สำเร็จ` });
       
          } catch (err) { resolve({ success: false, msg: 'Error: ' + err.message }); }
        });
      },
      args: [aspectRatio]
    });

    if (!stepZeroResult[0]?.result?.success) {
        videoAddLog(`${stepZeroResult[0]?.result?.msg}`, 'warning');
        throw new Error("ตั้งค่าโหมดวิดีโอไม่สำเร็จ"); 
    } else {
        videoAddLog(`${stepZeroResult[0]?.result?.msg}`, 'success');
    }
    await videoSleep(2000);

    for (let imgIndex = 0; imgIndex < totalImages; imgIndex++) {
      const currentImage = videoUploadedImages[imgIndex];

      for (let round = 0; round < roundsPerImage; round++) {
        const currentRound = imgIndex * roundsPerImage + round + 1;
        const roundLabel = `[รอบ ${currentRound}/${totalRounds}]`;

        if (videoShouldStopAutomation) throw new Error('STOPPED');

        try {
          // ============================================
          // 🟢 PRE-CHECK: Snapshot จำวิดีโอเดิม
          // ============================================
          videoUpdateStatus(`${roundLabel} [2/6] กำลังจดจำวิดีโอเดิมบนหน้าจอ...`);
          const preCheckResult = await chrome.scripting.executeScript({
              target: { tabId: tab.id },
              func: () => Array.from(document.querySelectorAll('video')).map(v => v.src).filter(src => src && src.startsWith('http'))
          });
          const oldVideoSrcs = preCheckResult[0]?.result || [];

          // ============================================
          // 🟢 เตรียม Prompt (6 สไตล์ + สำเนียงเสียง แบบจัดเต็ม!)
          // ============================================
          videoUpdateStatus(`${roundLabel} [3/6] กำลังเตรียม Prompt...`);
      
	// ============================================
          // 🛡️ กฎเหล็กขั้นสูงสุด (แยกระบบคนปกติ กับ เมืองจิ๋ว)
          // ============================================
          const bgProtection = " [CRITICAL IMAGE FIDELITY: The background setting, environment, and overall colors MUST remain exactly 100% IDENTICAL to the original uploaded image. Do NOT change or hallucinate a new background.]";
          const textProtection = " [CRITICAL TEXT RULE: Any text, logo, or typography in the image MUST remain 100% perfectly FROZEN, static, and legible. Alternatively, you may completely remove the text. Absolutely NO gibberish, NO alien language, NO morphing or floating letters.]";
          
         // 🏃‍♂️ กฎสำหรับโหมดปกติ (คนถือสินค้าได้)
          const normalAnimationRule = " [ANIMATION: The character moves and interacts with the [product] naturally. The [product] can move seamlessly along with the character's gestures, but its physical shape, structure, and design MUST remain 100% solid, rigid, and strictly un-morphed. NO melting, NO bending, NO distortion of the product.]";
          
          // 🏙️ กฎสำหรับเมืองจิ๋ว (ห้ามมีคนตัวใหญ่ สินค้าห้ามขยับ)
          const miniatureAnimationRule = " [ANIMATION: ONLY the tiny miniature people move naturally. The giant [product] MUST remain completely static, grounded, solid, and 100% un-morphed. Absolutely NO normal-sized humans, NO giant hands in the frame.]";
          
          // 📦 กฎสำหรับสินค้าล้วน (ไม่มีคน ไม่มีมือ) - เพิ่มใหม่
          const productOnlyAnimationRule = " [ANIMATION: Elegant and smooth camera movement around the product. The [product] MUST remain completely static, grounded, solid, and 100% un-morphed. Absolutely NO HUMANS, NO hands, NO body parts in the frame.]";

          const normalSafetyRules = bgProtection + textProtection + normalAnimationRule;
          const miniatureSafetyRules = bgProtection + textProtection + miniatureAnimationRule;
          const productOnlySafetyRules = bgProtection + textProtection + productOnlyAnimationRule; // เพิ่มใหม่

          // ============================================
          // 🟢 เตรียม Prompt (10 สไตล์)
          // ============================================
          const videoTemplates = {
            'ugc': "Cinematic smartphone selfie-style. Authentic UGC review. The character is speaking directly to the viewer with a friendly vibe. Focus on natural mouth movements. Authentic and unscripted motion. " + normalSafetyRules,
            'sales': "Energetic commercial style. The character is delivering a confident sales pitch, enthusiastically presenting the [product] to the camera. " + normalSafetyRules,
            'problem': "The character acts out a scene of relief, transitioning from a concerned expression to a reassuring smile. Sincere and helpful tone. " + normalSafetyRules,
            'funny': "The character is telling a funny story with a cheerful expression, laughter, and playful body movement. Lively speaking animation. " + normalSafetyRules,
            'friend': "The character leans in slightly to share a secret recommendation. Soft, trustworthy facial expressions and sincere eye contact. Smooth and subtle movements. " + normalSafetyRules,
            'miniature_vdo': "Extreme close-up macro tilt-shift photography. Sharp focus on the highly detailed [product] to show premium quality. Tiny miniature people are moving naturally and fluidly, interacting around the base of the product to tell a creative story. Extremely smooth and slow camera pan. " + miniatureSafetyRules,
            'closing_fomo': "Fast-paced dynamic closing shot. The character is pointing excitedly at the [product], emphasizing a limited-time offer. Wide-eyed, enthusiastic expression showing 'you need this right now'. " + normalSafetyRules,
            'closing_guarantee': "Premium professional sign-off. The character gives a confident, reassuring nod next to the [product], projecting absolute certainty and premium quality. Elegant and persuasive posture. " + normalSafetyRules,
            
            // 🟢 9. สินค้าขยับ (ไร้เสียง) - เพิ่มใหม่
            'product_movement': "Premium aesthetic product videography. Slow, elegant, and smooth camera pan showcasing the [product]'s details. The [product] is the sole focus. ABSOLUTELY NO HUMANS. " + productOnlySafetyRules,
            
            // 🟢 10. สินค้า + เสียงพากย์ - เพิ่มใหม่
            'product_voiceover': "Cinematic commercial product showcase. Smooth camera movement highlighting the premium quality of the [product]. ABSOLUTELY NO HUMANS. Voice Tone: Professional off-screen narrator explaining features clearly. " + productOnlySafetyRules
          };

          const styleSelect = document.getElementById('video-style-select');
          const randomCheckbox = document.getElementById('video-random-style-checkbox');
          let selectedId = styleSelect ? styleSelect.value : 'ugc';
          
          if (randomCheckbox && randomCheckbox.checked) {
              const keys = Object.keys(videoTemplates);
              selectedId = keys[Math.floor(Math.random() * keys.length)];
          }

          let finalPrompt = videoTemplates[selectedId] || videoTemplates['ugc'];
          finalPrompt = productName ? finalPrompt.replace(/\[product\]/g, productName) : finalPrompt.replace(/\[product\]/g, 'the product');

    // =========================================================
          // 🗣️ [NEW] บังคับภาษาพูด หรือ สั่งปิดเสียง (Mute)
          // =========================================================
          const voiceOptions = ['central', 'isan', 'northern']; 
          const voiceSelect = document.getElementById('video-voice-style-select');
          const voiceRandomCb = document.getElementById('video-random-voice-checkbox');
          
          let selectedVoice = voiceSelect ? voiceSelect.value : 'central';
          if (voiceRandomCb && voiceRandomCb.checked) {
              selectedVoice = voiceOptions[Math.floor(Math.random() * voiceOptions.length)];
          }

          // ถ้าเลือกโหมด "สินค้าขยับ (ไร้เสียง)" ให้สั่งห้ามมีเสียง
          if (selectedId === 'product_movement') {
              finalPrompt += `\n\n[CRITICAL AUDIO RULE: This video MUST BE COMPLETELY SILENT. NO voice, NO background music, NO sound effects. 100% MUTE.]`;
          } else {
              // 🗣️ โหมดอื่นๆ ให้พากย์ภาษาไทยตามปกติ (ใช้กฎเหล็กแซนด์วิช ตีกรอบหน้า-หลัง)
              let thaiHeader = "[CRITICAL LANGUAGE OVERRIDE: 100% THAI AUDIO ONLY. NO ENGLISH.] ";
              let thaiFooter = " [STRICT ENFORCEMENT: MUST speak exclusively in fluent Thai language. Absolutely NO English words, NO foreign languages, NO English accents. Must speak with a natural conversational pace.]";
              
              let languageRule = "";
              if (selectedVoice === 'isan') {
                  languageRule = `${thaiHeader}The character is speaking in Isan Thai dialect. [CRITICAL RULE: This is a product review, NOT food. DO NOT use food words like "Saep". Use "Dee E-lee" or "Ngam" instead]${thaiFooter}`;
              } else if (selectedVoice === 'northern') {
                  languageRule = `${thaiHeader}The character is speaking in Northern Thai dialect with a gentle and polite vibe. Strictly speaking ONLY, NO singing${thaiFooter}`;
              } else {
                  languageRule = `${thaiHeader}The character is speaking in standard Thai language${thaiFooter}`;
              }
              
              finalPrompt += `\n\n${languageRule}`;
          }

         // =========================================================
          // 🚫 [NEW] กฎเหล็ก TikTok สำหรับวิดีโอ (Video Safety Rules)
          // =========================================================
          const extraSafetyRules = `
          IMPORTANT RULES (Strictly enforce):
          1. NO Price Mention: Do NOT mention specific prices or currency (no $, no ฿).
          2. NO Guarantees: Do NOT use words like "Guarantee", "100%", "Sure".
          3. NO Medical Claims: Do NOT claim to "Cure" or "Heal". Use "Help improve" instead.
          4. Focus on user experience, feeling, and texture only.
          `;
          finalPrompt += `\n\n${extraSafetyRules}`;

          videoAddLog(`${roundLabel} สไตล์: ${selectedId} | เสียง: ${selectedVoice}`, 'info');

         // ============================================
          // 🟢 STEP 2 & 3: อัพโหลดและเพิ่มลงพรอมต์ (PRO Logic ทะลวง 3 จุด)
          // ============================================
          videoUpdateStatus(`${roundLabel} [2/6] กำลังอัพโหลดและเพิ่มรูปเข้าพรอมต์...`);
          
          const singleImageData = [{
              name: currentImage.name, type: currentImage.type, dataUrl: currentImage.dataUrl
          }];

          const uploadResult = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: (images) => {
              return new Promise(async (resolve) => {
                  try {
                      const sleep = (ms) => new Promise(r => setTimeout(r, ms));
                      
                      // 🎯 ฟังก์ชันที่ 1: สำหรับกดเปิดเมนู 3 จุด (ห้ามมี .click() เดี๋ยวเมนูหุบ)
                      async function triggerClick(el) {
                          if (!el) return;
                          el.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
                          el.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
                          el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
                          el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
                          await sleep(100); 
                          el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
                          el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
                      }

                      // 🎯 ฟังก์ชันที่ 2: สำหรับกดคำสั่งในเมนู (ต้องมี .click() เพื่อยืนยันคำสั่ง)
                      async function actionClick(el) {
                          if (!el) return;
                          el.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
                          el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
                          el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
                          await sleep(100);
                          el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
                          el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
                          el.click(); // ยืนยันการคลิกปุ่มคำสั่ง!
                      }

                      // 1. จำรูปเก่าบนหน้าจอทั้งหมดไว้ก่อน
                      const getFeedImgs = () => Array.from(document.querySelectorAll('img')).filter(img => {
                          const rect = img.getBoundingClientRect();
                          const isHeader = img.closest('header, nav, [role="banner"]');
                          return rect.width > 150 && !isHeader; 
                      });
                      const initialImagesSrc = getFeedImgs().map(img => img.src);

                      // 2. นำรูปไปวาง (Paste) ในช่องแชทหลัก
                      const editor = document.querySelector('[data-slate-editor="true"]') || document.querySelector('[role="textbox"]');
                      if (!editor) return resolve({ success: false, msg: '❌ ไม่พบช่องแชทเพื่อวางรูป' });

                      editor.focus();
                      editor.click();
                      await sleep(500);

                      const dataTransfer = new DataTransfer();
                      images.forEach((img) => {
                          const byteString = atob(img.dataUrl.split(',')[1]);
                          const ab = new ArrayBuffer(byteString.length);
                          const ia = new Uint8Array(ab);
                          for (let i = 0; i < byteString.length; i++) ia[i] = byteString.charCodeAt(i);
                          const file = new File([new Blob([ab], { type: img.type })], img.name, { type: img.type });
                          dataTransfer.items.add(file);
                      });

                      const pasteEvent = new ClipboardEvent('paste', {
                          clipboardData: dataTransfer, bubbles: true, cancelable: true
                      });
                      editor.dispatchEvent(pasteEvent);

                      await sleep(4000); 
                      
                      // รอกดปุ่ม Save/Crop (ถ้ามี)
                      let confirmBtn = null;
                      const confirmTexts = ['Save', 'Confirm', 'Crop and Save', 'บันทึก', 'ยืนยัน', 'เสร็จสิ้น', 'ต่อไป'];
                      for (let check = 0; check < 20; check++) {
                          const currentButtons = document.querySelectorAll('button');
                          confirmBtn = Array.from(currentButtons).find(btn =>
                              confirmTexts.some(t => (btn.textContent || '').includes(t)) && btn.offsetParent !== null
                          );
                          if (confirmBtn) break;
                          await sleep(500);
                      }
                      
                      if (confirmBtn) {
                          confirmBtn.click(); 
                          await sleep(4000); 
                      }

                      // 3. 🎯 ระบบเล็งเป้าและกด 3 จุด
                      let isSuccess = false;

                      for (let w = 0; w < 40; w++) { 
                          await sleep(2000); // รอรูปอัปโหลดเข้า Feed
                          
                          const currentImgs = getFeedImgs();
                          const newImg = currentImgs.find(img => !initialImagesSrc.includes(img.src));

                          if (newImg) {
                              newImg.scrollIntoView({ behavior: 'smooth', block: 'center' });
                              await sleep(1500); 

                              let card = newImg;
                              for(let i = 0; i < 4; i++) {
                                  if(card) {
                                      card.dispatchEvent(new MouseEvent('mouseover', {bubbles: true}));
                                      card.dispatchEvent(new MouseEvent('mouseenter', {bubbles: true}));
                                      card = card.parentElement;
                                  }
                              }
                              await sleep(1000);

                              let dotBtn = null;
                              let container = newImg.parentElement;
                              
                              for (let i = 0; i < 6; i++) {
                                  if (!container) break;
                                  const btns = Array.from(container.querySelectorAll('button'));
                                  dotBtn = btns.find(b => {
                                      const icon = b.querySelector('i');
                                      return icon && (icon.textContent.includes('more_vert') || icon.textContent.includes('more_horiz'));
                                  });
                                  if (dotBtn) break;
                                  container = container.parentElement;
                              }

                              if (!dotBtn) {
                                  const allBtns = Array.from(document.querySelectorAll('button'));
                                  const validDotBtns = allBtns.filter(b => {
                                      const icon = b.querySelector('i');
                                      const rect = b.getBoundingClientRect();
                                      return icon && 
                                             (icon.textContent.includes('more_vert') || icon.textContent.includes('more_horiz')) &&
                                             rect.top > 80; 
                                  });
                                  if (validDotBtns.length > 0) {
                                      const imgRect = newImg.getBoundingClientRect();
                                      validDotBtns.sort((a, b) => {
                                          return Math.abs(a.getBoundingClientRect().top - imgRect.top) - Math.abs(b.getBoundingClientRect().top - imgRect.top);
                                      });
                                      dotBtn = validDotBtns[0];
                                  }
                              }

                              if (dotBtn) {
                                  // 🔥 1. ใช้ triggerClick เปิดเมนู
                                  await triggerClick(dotBtn); 
                                  await sleep(1500); // รอเมนูกางออกแบบนิ่งๆ 1.5 วิ

                                  // 🌐 อัปเกรด V3: ค้นหาย้อนกลับจากล่างขึ้นบน เพื่อให้เจอเมนูที่เพิ่งเปิดล่าสุดก่อน และแบนปุ่ม Upload ด้านบน
                                  const menuItems = Array.from(document.querySelectorAll('[role="menuitem"], button')).reverse();
                                  const addPromptBtn = menuItems.find(m => {
                                      const icon = m.querySelector('i.google-symbols, i');
                                      const iconText = icon ? icon.textContent.trim().toLowerCase() : '';
                                      const txt = (m.textContent || '').replace(/\s+/g, '').toLowerCase();
                                      
                                      const isTargetIcon = iconText === 'add' || iconText === 'input' || iconText === 'add_photo_alternate';
                                      const isTargetText = txt.includes('เพิ่มไปยังพรอมต์') || txt.includes('addtoprompt');
                                      
                                      // 🛑 กันเหนียวขั้นสุด: ต้องไม่มีคำว่า upload หรือ อัปโหลด ในปุ่มนั้นเด็ดขาด
                                      const isNotUploadBtn = !txt.includes('upload') && !txt.includes('อัปโหลด');
                                      
                                      return (isTargetIcon || isTargetText) && isNotUploadBtn && m.offsetParent !== null;
                                  });

                                  if (addPromptBtn) {
                                      // 🔥 2. ใช้ actionClick กดเลือกเมนูพร้อมคำสั่ง .click()
                                      await actionClick(addPromptBtn); 
                                      await sleep(800);
                                      
                                      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', keyCode: 27, bubbles: true }));
                                      isSuccess = true;
                                      break; 
                                  } else {
                                      // ถ้าไม่มีเมนู แสดงว่ารูปยังประมวลผลไม่เสร็จ ให้ปิดหน้าต่างทิ้งแล้วรอวนลูปใหม่
                                      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', keyCode: 27, bubbles: true }));
                                  }
                              }
                          }
                      } 

                      if (isSuccess) {
                          return resolve({ success: true, msg: '✅ กด [เพิ่มไปยังพรอมต์] สำเร็จแล้ว!' });
                      } else {
                          return resolve({ success: false, msg: '❌ หมดเวลารอ หรือกดเมนูไม่ติด' });
                      }

                  } catch (e) { resolve({ success: false, msg: 'Error: ' + e.message }); }
              });
            },
            args: [singleImageData]
          });

          if (!uploadResult[0]?.result?.success) {
              videoAddLog(`⚠️ ${uploadResult[0]?.result?.msg} -> ข้ามรอบนี้`, 'warning');
              throw new Error("นำรูปเข้ากล่องพรอมต์ไม่สำเร็จ"); 
          } else {
              videoAddLog(`${uploadResult[0]?.result?.msg}`, 'success');
          }
          await videoSleep(3000);
        // ============================================
          // 🟢 STEP 3.5: พิมพ์ข้อความ Prompt (เจาะเกราะแบบไม่ลบรูปเก่า)
          // ============================================
          videoUpdateStatus(`${roundLabel} Step 3.5/6: กำลังพิมพ์ Prompt วิดีโอ...`);
          await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: async (text) => {
              const sleep = (ms) => new Promise(r => setTimeout(r, ms));
              const editor = document.querySelector('[role="textbox"]') || document.querySelector('[data-slate-editor="true"]');
              if (editor) {
                editor.scrollIntoView({ behavior: 'instant', block: 'center' });
                editor.focus(); editor.click(); await sleep(300);

                // 1. เลื่อนเคอร์เซอร์ไปท้ายสุด (เพื่อไม่ให้พิมพ์ทับรูปที่เพิ่งแนบไป)
                const selection = window.getSelection();
                if (selection && editor.lastChild) {
                    const range = document.createRange();
                    range.selectNodeContents(editor);
                    range.collapse(false); // ไปท้ายสุด
                    selection.removeAllRanges();
                    selection.addRange(range);
                }
                await sleep(200);

                // 2. เคาะ Spacebar นำหน้า 1 ที กันข้อความติดรูป
                document.execCommand('insertText', false, ' ');
                await sleep(100);

                // 3. วางข้อความ Prompt
                editor.dispatchEvent(new InputEvent('beforeinput', { inputType: 'insertText', data: text, bubbles: true, cancelable: true }));
                const dt = new DataTransfer(); dt.setData('text/plain', text);
                editor.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true, composed: true }));
                await sleep(500);

                // 4. บังคับพิมพ์ถ้าการ Paste ล้มเหลว
                if (!editor.textContent.includes(text.substring(0, 10))) {
                    document.execCommand('insertText', false, text);
                }

                editor.dispatchEvent(new InputEvent('input', { inputType: 'insertText', data: text, bubbles: true, composed: true }));
                editor.dispatchEvent(new Event('change', { bubbles: true }));

                // 5. เคาะ Spacebar ปิดท้ายกระตุ้นให้ปุ่มสร้างทำงาน
                editor.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', code: 'Space', keyCode: 32, bubbles: true }));
                document.execCommand('insertText', false, ' ');
                editor.dispatchEvent(new KeyboardEvent('keyup', { key: ' ', code: 'Space', keyCode: 32, bubbles: true }));
              }
            },
            args: [finalPrompt]
          });
          await videoSleep(2000);

        // ============================================
          // 🟢 STEP 4: กดปุ่มส่งคำสั่งสร้างวิดีโอ (PRO Logic: Tag วิดีโอเก่า)
          // ============================================
          videoUpdateStatus(`${roundLabel} Step 4/5: กำลังกดสร้างวิดีโอ...`);
          
          // 🛡️ ท่าไม้ตายที่ 1: Snapshot วิดีโอเก่าทั้งหมดบนจอ (เก็บทั้งป้ายกาว และ URL เดิม)
          const preCheckVids = await chrome.scripting.executeScript({
              target: { tabId: tab.id },
              func: () => {
                  const vids = document.querySelectorAll('video');
                  vids.forEach(v => v.setAttribute('data-old-vid', 'true'));
                  return Array.from(vids).map(v => v.src || v.currentSrc).filter(Boolean);
              }
          });
         const latestVideoSrcs = preCheckVids[0]?.result || [];

        const createResult = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            world: 'MAIN', // 🔥 ทะลวงเข้า Main World ขั้นสุดยอด
            func: (timeoutMs) => {
              return new Promise((resolve) => {
                  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
                  
                  async function trySubmit() {
                      let attempts = 0;
                      const maxAttempts = Math.floor(timeoutMs / 1000);

                      while (attempts < maxAttempts) {
                          attempts++;
                          
                          const allBtns = Array.from(document.querySelectorAll('button'));
                          let targetBtn = null;

                          for (let i = allBtns.length - 1; i >= 0; i--) {
                              const btn = allBtns[i];
                              const html = (btn.innerHTML || "").toLowerCase();
                              const text = (btn.textContent || "").toLowerCase().trim();

                              const style = window.getComputedStyle(btn);
                              // 🛡️ เช็คให้ชัวร์ว่าปุ่มพร้อมใช้งานจริงๆ (ดัก aria-disabled แบบรุ่นโปร)
                              if (btn.disabled || style.pointerEvents === 'none' || style.opacity === '0' || btn.getAttribute('aria-disabled') === 'true') continue;

                              if (text.includes('nano') || text.includes('pro') || text.includes('อัปเกรด')) continue;
                              if (html.includes('add_circle') || html.includes('add ')) continue;

                              if (html.includes('arrow_forward') || html.includes('send') || text === 'สร้าง' || text === 'create') {
                                  targetBtn = btn;
                                  break;
                              }
                          }

                          if (targetBtn) {
                              targetBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
                              await sleep(500);

                              let success = false;
                              try {
                                  // 🔥 ท่าที่ 1: แฮ็ก React
                                  const reactKey = Object.keys(targetBtn).find(k => k.startsWith('__reactProps'));
                                  if (reactKey && targetBtn[reactKey].onClick) {
                                      targetBtn[reactKey].onClick({ preventDefault: () => {}, stopPropagation: () => {}, nativeEvent: { isTrusted: true }, type: 'click' });
                                      success = true;
                                  } else {
                                      const icon = targetBtn.querySelector('i');
                                      if (icon) {
                                          const iconKey = Object.keys(icon).find(k => k.startsWith('__reactProps'));
                                          if (iconKey && icon[iconKey].onClick) {
                                              icon[iconKey].onClick({ preventDefault: () => {}, stopPropagation: () => {}, nativeEvent: { isTrusted: true }, type: 'click' });
                                              success = true;
                                          }
                                      }
                                  }
                              } catch(e) {}

                              // 🔥 ท่าที่ 2: จำลองเมาส์ยิงพิกัด X, Y ตรงกลางปุ่ม
                              const rect = targetBtn.getBoundingClientRect();
                              const x = rect.left + (rect.width / 2);
                              const y = rect.top + (rect.height / 2);
                              const mouseOpts = { bubbles: true, cancelable: true, view: window, clientX: x, clientY: y };
                              
                              targetBtn.dispatchEvent(new PointerEvent('pointerdown', mouseOpts));
                              targetBtn.dispatchEvent(new MouseEvent('mousedown', mouseOpts));
                              targetBtn.dispatchEvent(new PointerEvent('pointerup', mouseOpts));
                              targetBtn.dispatchEvent(new MouseEvent('mouseup', mouseOpts));
                              targetBtn.click();

                              // 🔥 ท่าที่ 3: กระหน่ำปุ่ม Enter 
                              targetBtn.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true }));
                              
                              const editor = document.querySelector('[data-slate-editor="true"]') || document.querySelector('[role="textbox"]');
                              if (editor) {
                                  editor.focus();
                                  editor.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true }));
                              }

                              return resolve({ success: true, msg: 'กดปุ่มส่งคำสั่งสำเร็จ!' });
                          }
                          
                          await sleep(1000);
                      }
                      
                      resolve({ success: false, msg: 'หาปุ่มส่งคำสั่งไม่เจอ หรือปุ่มยังโหลดไม่เสร็จ' });
                  }
                  
                  trySubmit();
              });
            },
            args: [30000]
          });

          if (!createResult[0]?.result?.success) throw new Error(createResult[0]?.result?.msg);
          videoAddLog(`🖱️ ${roundLabel} ส่งคำสั่งสร้างวิดีโอเรียบร้อย`, 'success');
          await videoSleep(3000);

       // ============================================
          // 🟢 STEP 5 & 6: รอผลลัพธ์ & ดาวน์โหลด (PRO: ซ้ายไปขวา + โหลดครบ)
          // ============================================
          const checkboxEl = document.getElementById('video-auto-download-checkbox');
          const isDownloadEnabled = checkboxEl ? checkboxEl.checked : true;

          if (!isDownloadEnabled) {
              const turboWait = Math.floor(Math.random() * 5000) + 10000; 
              videoUpdateStatus(`🚀 ${roundLabel} Turbo Mode: ส่งคำสั่งแล้ว พักรอ ${Math.floor(turboWait/1000)} วิ...`);
              await videoSleep(turboWait);
              videoAddLog(`⏭️ ส่งคิวใหม่ (ข้ามการดาวน์โหลด)`, 'info');
          } else {
              videoUpdateStatus(`⏳ ${roundLabel} รอ AI เรนเดอร์วิดีโอ (อาจใช้เวลา 1-3 นาที)...`);
              
              const getOldVids = await chrome.scripting.executeScript({
                  target: { tabId: tab.id },
                  func: () => {
                      return Array.from(document.querySelectorAll('video')).map(v => {
                          let src = v.getAttribute('src') || v.currentSrc || v.src || '';
                          if (!src) {
                              const sourceTag = v.querySelector('source');
                              if (sourceTag) src = sourceTag.getAttribute('src') || sourceTag.src || '';
                          }
                          return src;
                      }).filter(src => src !== '');
                  }
              });
              const oldVideoSrcs = getOldVids[0]?.result || [];
              let isFinished = false;

              for(let w=0; w<240; w++) { // รอสูงสุด 8 นาที
                  if (videoShouldStopAutomation) throw new Error('STOPPED');
                  
                  const checkProgress = await chrome.scripting.executeScript({
                      target: { tabId: tab.id },
                      func: (oldSrcs) => {
                          const currentVids = Array.from(document.querySelectorAll('video'));
                          let newCount = 0;
                          
                          for (const v of currentVids) {
                              let src = v.getAttribute('src') || v.currentSrc || v.src || '';
                              if (!src) {
                                  const sourceTag = v.querySelector('source');
                                  if (sourceTag) src = sourceTag.getAttribute('src') || sourceTag.src || '';
                              }
                              if (src && !oldSrcs.includes(src)) newCount++;
                          }
                          
                          const hasProgressBar = document.querySelector('[role="progressbar"]') !== null;
                          const hasLoadingText = Array.from(document.querySelectorAll('button, span, div')).some(el => {
                              const txt = (el.textContent || '').trim().toLowerCase();
                              return txt.includes('กำลังสร้าง') || txt.includes('generating') || /^(\d+%)|(\d+\s*%)$/.test(txt);
                          });
                          const hasLoadingClass = document.querySelector('[class*="loading"], [class*="progress"]') !== null;
                          
                          const isLoading = hasProgressBar || hasLoadingText || hasLoadingClass;
                          return { newVids: newCount, loading: isLoading };
                      },
                      args: [oldVideoSrcs]
                  });
                  
                  const status = checkProgress[0]?.result;
                  
                  if (status && status.newVids > 0 && !status.loading) {
                      videoUpdateStatus(`✅ เจอวิดีโอใหม่ ${status.newVids} คลิป! รอระบบประมวลผลอีก 8 วินาที...`);
                      await videoSleep(8000); 
                      isFinished = true; 
                      break;
                  }
                  
                  if (w % 10 === 0) videoUpdateStatus(`⏳ กำลังเรนเดอร์... (${(w*2)+2}s)`);
                  await videoSleep(2000); // เช็คทุก 2 วิ
              }

              if (!isFinished) {
                  videoUpdateStatus(`⚠️ หมดเวลารอวิดีโอ หรือโหลดไม่ขึ้น`);
                  videoAddLog(`⚠️ ไม่พบวิดีโอใหม่ หรือหมดเวลารอ`, 'warning');
              } else {
                  videoUpdateStatus(`📥 กำลังเตรียมดูดไฟล์วิดีโอที่เพิ่งสร้างเสร็จ...`);
                  
                  const downloadResult = await chrome.scripting.executeScript({
                      target: { tabId: tab.id },
                      func: (oldSrcs) => {
                          return new Promise(async (resolve) => {
                              try {
                                  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
                                  window.scrollTo({ top: 0, behavior: 'smooth' });
                                  await sleep(1500); 
                                  
                                  const allVideos = Array.from(document.querySelectorAll('video'));
                                  const feedVideos = allVideos.filter(vid => !vid.closest('header, nav, [role="textbox"]'));

                                  const newVideos = feedVideos.filter(vid => {
                                      let src = vid.getAttribute('src') || vid.currentSrc || vid.src || '';
                                      if (!src) {
                                          const sourceTag = vid.querySelector('source');
                                          if (sourceTag) src = sourceTag.getAttribute('src') || sourceTag.src || '';
                                      }
                                      return src && !oldSrcs.includes(src);
                                  });

                                  if (newVideos.length === 0) {
                                      return resolve({ success: false, msg: 'ไม่พบวิดีโอใหม่ให้โหลด' });
                                  }

                                  // 🎯 1. เรียงจาก "ซ้ายไปขวา แถวบนสุด"
                                  newVideos.sort((a, b) => {
                                      const rectA = a.getBoundingClientRect();
                                      const rectB = b.getBoundingClientRect();
                                      // ถ้าระดับความสูงต่างกันไม่เกิน 50px ถือว่าอยู่แถวเดียวกัน ให้เรียงซ้ายไปขวา
                                      if (Math.abs(rectA.top - rectB.top) < 50) return rectA.left - rectB.left;
                                      // ถ้าคนละแถว ให้เอาแถวบนก่อน
                                      return rectA.top - rectB.top;
                                  });

                                  // 🎯 2. ปลดล็อกจำนวน! โหลดทุกคลิปที่เพิ่งสร้างเสร็จ (Google สร้าง 2 ก็ดูด 2)
                                  const targetVideos = newVideos;
                                  let downloadedCount = 0;

                                  // 🌐 ดูด MP4 ตรงๆ ลงเครื่อง
                                  for (let i = 0; i < targetVideos.length; i++) {
                                      const targetVideo = targetVideos[i];
                                      
                                      targetVideo.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                      await sleep(1000);

                                      let vidSrc = targetVideo.getAttribute('src') || targetVideo.currentSrc || targetVideo.src;
                                      if (!vidSrc) {
                                          const sourceTag = targetVideo.querySelector('source');
                                          if (sourceTag) vidSrc = sourceTag.getAttribute('src') || sourceTag.src || '';
                                      }

                                      if (vidSrc) {
                                          const absoluteUrl = new URL(vidSrc, window.location.origin).href;
                                          const response = await fetch(absoluteUrl);
                                          if (!response.ok) continue;
                                          
                                          const blob = await response.blob(); 
                                          const blobUrl = window.URL.createObjectURL(blob);

                                          const a = document.createElement('a');
                                          a.style.display = 'none';
                                          a.href = blobUrl;
                                          a.download = `Banana_Video_Auto_${Date.now()}_${i+1}.mp4`; 
                                          
                                          document.body.appendChild(a);
                                          a.click();
                                          await sleep(1000);

                                          document.body.removeChild(a);
                                          window.URL.revokeObjectURL(blobUrl);

                                          downloadedCount++;
                                          await sleep(2000); 
                                      }
                                  }
                                  
                                  if (downloadedCount > 0) {
                                      resolve({ success: true, count: downloadedCount, msg: `ดูดไฟล์วิดีโอใหม่สำเร็จ ${downloadedCount} คลิป!` });
                                  } else {
                                      resolve({ success: false, msg: `หาลิงก์ของวิดีโอใหม่ไม่เจอ (อาจจะโหลดไม่ขึ้น)` });
                                  }
                              } catch (err) {
                                  resolve({ success: false, msg: 'Error: ' + err.message });
                              }
                          });
                      },
                      args: [oldVideoSrcs] // ลบการส่งเป้าหมายจำนวนทิ้งไป
                  });

                  if (downloadResult[0]?.result?.success) {
                      const count = downloadResult[0].result.count || 1;
                      totalDownloaded += count;
                      videoAddLog(`📥 ${downloadResult[0].result.msg}`, 'success');
                  } else {
                      videoAddLog(`⚠️ โหลดอัตโนมัติไม่สำเร็จ: ${downloadResult[0]?.result?.msg}`, 'warning');
                  }
              }
          }

          completedRounds++;
          if (currentRound < totalRounds) await videoSleep(getAutomationDelay('afterFillPrompt', true));

        } catch (roundError) {
          videoUpdateStatus(`❌ ${roundLabel} Error: ${roundError.message}`);
          videoAddLog(`❌ Error: ${roundError.message}`, 'error');
          await videoSleep(2000);
        }
      }
    }

    const finalMessage = `🎉 ทำงานครบ ${completedRounds}/${totalRounds} รอบ! โหลด ${totalDownloaded} คลิป`;
    videoUpdateStatus(finalMessage);
    showToast(finalMessage, 'success');

  } catch (error) {
    if (error.message === 'STOPPED') {
        videoUpdateStatus('หยุดการทำงานแล้ว');
        showToast('หยุด Automation แล้ว', 'error');
    } else {
        videoUpdateStatus(`❌ Error: ${error.message}`);
        showToast('เกิดข้อผิดพลาด: ' + error.message, 'error');
    }
  } finally {
    await togglePageLock(false);
    videoIsAutomationRunning = false;
    videoShouldStopAutomation = false;
    if (videoBtnAutomation) {
        videoBtnAutomation.disabled = false;
        videoBtnAutomation.innerHTML = '<span>✨</span> <span>เริ่มสร้างอัตโนมัติ</span>';
    }
    if (videoBtnStop) videoBtnStop.style.display = 'none';
  }
}

// Get Veo3 Aspect Ratio (default to 9:16)
function getVeo3AspectRatio() {
  return localStorage.getItem('veo3_aspect_ratio') || '9:16';
}

// ============================================
// BANANA PROMPT&PLAY MODULE
// ============================================

// DOM Elements (Banana Tab - prefix: banana-)
const bananaUploadZone = document.getElementById('banana-upload-zone');
const bananaFileInput = document.getElementById('banana-file-input');
const bananaImageCount = document.getElementById('banana-image-count');
const bananaClearImagesBtn = document.getElementById('banana-clear-images');
const bananaStatusText = document.getElementById('banana-status-text');
const bananaBtnAutomation = document.getElementById('banana-btn-automation');
const bananaDownloadCount = document.getElementById('banana-download-count');
const bananaBtnStop = document.getElementById('banana-btn-stop');
const bananaRoundCountSelect = document.getElementById('banana-round-count');
const bananaCustomRoundInput = document.getElementById('banana-custom-round-input');
const bananaRoundInfo = document.getElementById('banana-round-info');
const bananaProductNameInput = document.getElementById('banana-product-name');
const bananaStyleSelect = document.getElementById('banana-style-select');
const bananaRandomStyleCheckbox = document.getElementById('banana-random-style-checkbox');
const bananaLogContainer = document.getElementById('banana-log-container');
const bananaLogClearBtn = document.getElementById('banana-log-clear');

// [ส่วนเพิ่มใหม่] ตัวแปรสำหรับเลือกฉากหลัง (Banana)
const bananaBgSelect = document.getElementById('banana-bg-select');
const bananaRandomBgCheckbox = document.getElementById('banana-random-bg-checkbox');

// Store uploaded images (Banana)
let bananaUploadedImages = [];
let bananaCurrentImageIndex = 0;
let modelUploadedImages = []; // ตัวแปรเก็บรูปนางแบบ
let bananaIsAutomationRunning = false;
let bananaShouldStopAutomation = false;
let bananaStatusTimeoutId = null;
let bananaLogs = [];

// Banana PROMPT&PLAY: Setup upload zone events
function bananaSetupUploadZone() {
  bananaUploadZone.addEventListener('click', () => {
    bananaFileInput.click();
  });

  bananaFileInput.addEventListener('change', (e) => {
    bananaHandleFiles(e.target.files);
  });

  bananaUploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    bananaUploadZone.classList.add('dragover');
  });

  bananaUploadZone.addEventListener('dragleave', (e) => {
    e.preventDefault();
    bananaUploadZone.classList.remove('dragover');
  });

  bananaUploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    bananaUploadZone.classList.remove('dragover');
    bananaHandleFiles(e.dataTransfer.files);
  });
}

// ============================================
// IMAGE MANAGEMENT (แก้ไข: แสดงรูป + ลบทีละรูป)
// ============================================
const bananaPreviewContainer = document.getElementById('banana-preview-container');

// ฟังก์ชันอัปเดตหน้าจอ (เรียกใช้เมื่อมีการเพิ่มหรือลบรูป)
function bananaUpdateImageCount() {
  // 1. อัปเดตตัวเลข
  bananaImageCount.textContent = bananaUploadedImages.length;

  // 2. จัดการปุ่ม Clear All
  if (bananaUploadedImages.length > 0) {
    bananaClearImagesBtn.style.display = 'flex';
  } else {
    bananaClearImagesBtn.style.display = 'none';
  }

  bananaUpdateRoundInfo(); // อัปเดตจำนวนรอบ

  // 3. สร้างรูปตัวอย่าง (Render Previews)
  renderBananaPreviews();
}

// ฟังก์ชันวาดรูปตัวอย่าง
function renderBananaPreviews() {
  if (!bananaPreviewContainer) return;
  bananaPreviewContainer.innerHTML = ''; // เคลียร์ของเก่า

  bananaUploadedImages.forEach((img, index) => {
    const item = document.createElement('div');
    item.className = 'preview-item';

    // สร้างรูปภาพ
    const imgEl = document.createElement('img');
    imgEl.src = img.dataUrl;
    imgEl.title = img.name;

    // สร้างปุ่มลบ (X)
    const delBtn = document.createElement('button');
    delBtn.className = 'preview-remove-btn';
    delBtn.innerHTML = '✕';
    delBtn.onclick = () => bananaRemoveOneImage(index); // เรียกฟังก์ชันลบ

    item.appendChild(imgEl);
    item.appendChild(delBtn);
    bananaPreviewContainer.appendChild(item);
  });
}

// ฟังก์ชันลบทีละรูป
function bananaRemoveOneImage(index) {
  // ลบออกจาก Array ตามตำแหน่ง index
  bananaUploadedImages.splice(index, 1);
  // อัปเดตหน้าจอใหม่
  bananaUpdateImageCount();
}

// ฟังก์ชันจัดการไฟล์ที่อัปโหลด
function bananaHandleFiles(files) {
  const imageFiles = Array.from(files).filter(file => file.type.startsWith('image/'));

  imageFiles.forEach(file => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const imageData = {
        id: Date.now() + Math.random(),
        name: file.name,
        size: file.size,
        type: file.type,
        dataUrl: e.target.result
      };
      bananaUploadedImages.push(imageData);
      // เรียกฟังก์ชันอัปเดต (ซึ่งจะไปวาดรูปให้เอง)
      bananaUpdateImageCount();
    };
    reader.readAsDataURL(file);
  });

  bananaFileInput.value = '';
}

// ฟังก์ชันลบรูปทั้งหมด
function bananaClearAllImages() {
  bananaUploadedImages = [];
  bananaUpdateImageCount(); // หน้าจอจะเคลียร์รูปออกหมดเอง
  bananaUpdateStatus('All images cleared');
}


// ==========================================
// MODEL UPLOAD FUNCTIONS (เพิ่มใหม่)
// ==========================================
const modelUploadZone = document.getElementById('model-upload-zone');
const modelFileInput = document.getElementById('model-file-input');
const modelImageCount = document.getElementById('model-image-count');
const modelCounterDiv = document.getElementById('model-image-counter');
const modelClearBtn = document.getElementById('model-clear-images');

function modelSetupUploadZone() {
  if(!modelUploadZone) return;

  modelUploadZone.addEventListener('click', () => modelFileInput.click());

  modelFileInput.addEventListener('change', (e) => {
    modelHandleFiles(e.target.files);
  });

  // Drag & Drop Effect
  modelUploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    modelUploadZone.style.borderColor = '#e65100';
    modelUploadZone.style.backgroundColor = '#fff3e0';
  });

  modelUploadZone.addEventListener('dragleave', (e) => {
    e.preventDefault();
    modelUploadZone.style.borderColor = '#ff9800';
    modelUploadZone.style.backgroundColor = '';
  });

  modelUploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    modelUploadZone.style.borderColor = '#ff9800';
    modelUploadZone.style.backgroundColor = '';
    modelHandleFiles(e.dataTransfer.files);
  });
  
  if(modelClearBtn) {
      modelClearBtn.addEventListener('click', () => {
          modelUploadedImages = [];
          modelUpdateUI();
      });
  }
}

function modelHandleFiles(files) {
  const imageFiles = Array.from(files).filter(file => file.type.startsWith('image/'));
  if(imageFiles.length > 0) {
      const file = imageFiles[0]; // รับแค่รูปเดียวล่าสุด
      const reader = new FileReader();
      reader.onload = (e) => {
        modelUploadedImages = [{
          name: file.name,
          type: file.type,
          dataUrl: e.target.result
        }];
        modelUpdateUI();
      };
      reader.readAsDataURL(file);
  }
  modelFileInput.value = '';
}


// ============================================
// MODEL PREVIEW SYSTEM (ระบบแสดงรูปนางแบบ)
// ============================================
const modelPreviewContainer = document.getElementById('model-preview-container');



// ============================================
// MODEL UPDATE UI (Fixed: Render to Grid)
// ============================================
function modelUpdateUI() {
    // 1. หา Container ที่จะวางรูป
    const container = document.getElementById('model-preview-container');
    const countBadge = document.getElementById('model-image-count');
    const uploadText = document.querySelector('#model-upload-zone .upload-text');
    const clearBtn = document.getElementById('model-clear-images');

    if (!container) return;
    container.innerHTML = ''; // เคลียร์ของเก่า

    if (modelUploadedImages.length > 0) {
        // อัปเดต UI ปุ่มอัพโหลด
        if(countBadge) { countBadge.textContent = '1'; countBadge.style.display = 'inline-block'; }
        if(uploadText) uploadText.textContent = "เปลี่ยนรูปนางแบบ";
        if(clearBtn) clearBtn.classList.remove('hidden');

        // 2. สร้างการ์ดรูปภาพ (ใช้ class preview-item เพื่อรับค่า CSS 60px)
        const item = document.createElement('div');
        item.className = 'preview-item'; 

        const img = document.createElement('img');
        img.src = modelUploadedImages[0].dataUrl;

        const delBtn = document.createElement('button');
        delBtn.className = 'preview-remove-btn';
        delBtn.innerHTML = '✕';
        delBtn.onclick = () => {
            modelUploadedImages = [];
            modelUpdateUI();
        };

        item.appendChild(img);
        item.appendChild(delBtn);
        
        // 3. ยัดลงใน Grid ด้านล่างปุ่ม
        container.appendChild(item);

    } else {
        // กรณีไม่มีรูป (Reset)
        if(countBadge) countBadge.style.display = 'none';
        if(uploadText) uploadText.textContent = "เพิ่มรูปนางแบบ (Ref)";
        if(clearBtn) clearBtn.classList.add('hidden');
    }
}







// Banana PROMPT&PLAY: Update round info display
function bananaUpdateRoundInfo() {
  const imageTotal = bananaUploadedImages.length;
  const selectValue = bananaRoundCountSelect?.value || '1';

  if (selectValue === 'custom') {
    if (typeof bananaCustomRoundInput !== 'undefined' && bananaCustomRoundInput) bananaCustomRoundInput.style.display = 'block';
    if (typeof bananaRoundInfo !== 'undefined' && bananaRoundInfo) bananaRoundInfo.style.display = 'none';
  } else {
    if (typeof bananaCustomRoundInput !== 'undefined' && bananaCustomRoundInput) bananaCustomRoundInput.style.display = 'none';
    if (typeof bananaRoundInfo !== 'undefined' && bananaRoundInfo) bananaRoundInfo.style.display = 'none';
  }

  const roundsPerImage = bananaGetRoundsPerImage();
  const totalRounds = imageTotal * roundsPerImage;

  if (typeof bananaRoundInfo !== 'undefined' && bananaRoundInfo) {
      if (imageTotal === 0) {
        bananaRoundInfo.textContent = `เลือก ${roundsPerImage} รอบต่อภาพ`;
      } else {
        bananaRoundInfo.textContent = `${imageTotal} ภาพ × ${roundsPerImage} รอบ = ${totalRounds} รอบทั้งหมด`;
      }
  }
}

// Banana PROMPT&PLAY: Get rounds per image
function bananaGetRoundsPerImage() {
  const selectValue = bananaRoundCountSelect.value;
  if (selectValue === 'custom') {
    const customValue = parseInt(bananaCustomRoundInput.value);
    return customValue > 0 ? customValue : 1;
  }
  return parseInt(selectValue);
}

// Banana PROMPT&PLAY: Add log entry
function bananaAddLog(message, type = 'info') {
  const timestamp = new Date().toLocaleTimeString('th-TH');
  const logEntry = {
    time: timestamp,
    message: message,
    type: type
  };
  
  bananaLogs.push(logEntry);
  
  // Keep only last 500 logs
  if (bananaLogs.length > 500) {
    bananaLogs = bananaLogs.slice(-500);
  }
  
  // Update UI
  bananaUpdateLogDisplay();
  
  // Also log to console
  const consoleMethod = type === 'error' ? 'error' : type === 'warning' ? 'warn' : 'log';
  console[consoleMethod](`[${timestamp}] ${message}`);
}

// Banana PROMPT&PLAY: Update log display
function bananaUpdateLogDisplay() {
  if (!bananaLogContainer) return;
  
  if (bananaLogs.length === 0) {
    bananaLogContainer.innerHTML = '<div class="log-empty">ยังไม่มี log</div>';
    return;
  }
  
  const logHTML = bananaLogs.map(log => {
    let typeClass = 'log-entry-info';
    if (log.type === 'error') typeClass = 'log-entry-error';
    else if (log.type === 'success') typeClass = 'log-entry-success';
    else if (log.type === 'warning') typeClass = 'log-entry-warning';
    else if (log.type === 'step') typeClass = 'log-entry-step';
    
    return `<div class="log-entry ${typeClass}">
      <span class="log-entry-time">[${log.time}]</span>
      <span class="log-entry-message">${log.message}</span>
    </div>`;
  }).join('');
  
  bananaLogContainer.innerHTML = logHTML;
  
  // Auto scroll to bottom
  bananaLogContainer.scrollTop = bananaLogContainer.scrollHeight;
}

// Banana PROMPT&PLAY: Clear logs
function bananaClearLogs() {
  bananaLogs = [];
  bananaUpdateLogDisplay();
}

// Banana PROMPT&PLAY: Update status
function bananaUpdateStatus(message) {
  if (bananaStatusTimeoutId) {
    clearTimeout(bananaStatusTimeoutId);
    bananaStatusTimeoutId = null;
  }

  bananaStatusText.textContent = message;
  
  // Add to log
  bananaAddLog(message, 'info');

  if (!bananaIsAutomationRunning) {
    bananaStatusTimeoutId = setTimeout(() => {
      bananaStatusText.textContent = 'Ready to use';
    }, 3000);
  }
}

// Banana PROMPT&PLAY: Get Style Prompts


// Banana PROMPT&PLAY: Get Random Style ID


// Banana PROMPT&PLAY: Get UGC System Prompt (Image Prompt)


// Banana PROMPT&PLAY: Call Gemini API with retry for overloaded errors


// Banana PROMPT&PLAY: Call Gemini API




// Banana PROMPT&PLAY: Sleep helper with abort check
function bananaSleep(ms) {
  return new Promise((resolve, reject) => {
    const checkInterval = 100;
    let elapsed = 0;

    const intervalId = setInterval(() => {
      elapsed += checkInterval;
      if (bananaShouldStopAutomation) {
        clearInterval(intervalId);
        reject(new Error('STOPPED'));
      } else if (elapsed >= ms) {
        clearInterval(intervalId);
        resolve();
      }
    }, checkInterval);
  });
}

// Banana PROMPT&PLAY: Stop automation
function bananaStopAutomation() {
  if (bananaIsAutomationRunning) {
    bananaShouldStopAutomation = true;
    bananaUpdateStatus('กำลังหยุด...');
    showToast('กำลังหยุด Automation...', 'error');
  }
}

// Banana PROMPT&PLAY: Get generated images from page
async function bananaGetGeneratedImages() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    const result = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        const images = [];
        
        // Method 1: Find images in common containers (grids, galleries)
        const containers = document.querySelectorAll('[class*="grid"], [class*="gallery"], [class*="image"], [class*="result"]');
        for (const container of containers) {
          const imgs = container.querySelectorAll('img');
          for (const img of imgs) {
            const rect = img.getBoundingClientRect();
            if (rect.width >= 200 && rect.height >= 200) {
              const src = img.src || img.getAttribute('src') || img.getAttribute('data-src');
              if (src && !src.includes('icon') && !src.includes('avatar') && !src.includes('logo')) {
                images.push({
                  src: src,
                  width: rect.width,
                  height: rect.height
                });
              }
            }
          }
        }
        
        // Method 2: Find all large images on page
        if (images.length === 0) {
          const allImgs = document.querySelectorAll('img');
          for (const img of allImgs) {
            const rect = img.getBoundingClientRect();
            // Look for images that are reasonably large (generated images are usually 512x512 or larger)
            if (rect.width >= 200 && rect.height >= 200 && rect.width <= 2000 && rect.height <= 2000) {
              const src = img.src || img.getAttribute('src') || img.getAttribute('data-src');
              if (src && !src.includes('icon') && !src.includes('avatar') && !src.includes('logo')) {
                // Check if we already have this image
                const exists = images.some(i => i.src === src);
                if (!exists) {
                  images.push({
                    src: src,
                    width: rect.width,
                    height: rect.height
                  });
                }
              }
            }
          }
        }
        
        // Remove duplicates
        const uniqueImages = [];
        const seenSrcs = new Set();
        for (const img of images) {
          if (!seenSrcs.has(img.src)) {
            seenSrcs.add(img.src);
            uniqueImages.push(img);
          }
        }
        
        return uniqueImages.slice(0, 10); // Limit to 10 images
      }
    });
    
    return result[0]?.result || [];
  } catch (error) {
    console.error('Error getting generated images:', error);
    return [];
  }
}

// Banana PROMPT&PLAY: Convert image URL to data URL
async function bananaConvertImageToDataUrl(imageUrl) {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    const result = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (url) => {
        return new Promise((resolve) => {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.onload = function() {
            const canvas = document.createElement('canvas');
            canvas.width = this.width;
            canvas.height = this.height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(this, 0, 0);
            try {
              const dataUrl = canvas.toDataURL('image/png');
              resolve(dataUrl);
            } catch (e) {
              resolve(null);
            }
          };
          img.onerror = () => resolve(null);
          img.src = url;
        });
      },
      args: [imageUrl]
    });
    
    return result[0]?.result || null;
  } catch (error) {
    console.error('Error converting image:', error);
    return null;
  }
}





// ============================================
// 🍌➡🎬 BANANA TO VIDEO AUTOMATION (V.Snapshot & Diff)
// ============================================
async function bananaToVideoAutomation() {
  // ... (ส่วนเช็คสถานะและล็อคปุ่มด้านบน เหมือนเดิม) ...
  if (bananaIsAutomationRunning || videoIsAutomationRunning) {
    showToast('กำลังรันอยู่แล้ว กรุณารอสักครู่', 'error');
    return;
  }
  bananaIsAutomationRunning = true;
  bananaBtnAutomation.disabled = true;
  bananaBtnAutomation.innerHTML = '<span class="loading"></span> <span>กำลังเตรียมข้อมูล...</span>';

  try {
    await togglePageLock(true);
    const productName = bananaProductNameInput ? bananaProductNameInput.value.trim() : "";

    // ... (ส่วน Config และ Check Image เดิม ... ให้คงไว้) ...
    // (ข้ามมาที่จุดสำคัญเลยนะครับ)

    // ==========================================
    // 🔴 STEP 1: Snapshot (จำรูปเดิมที่มีอยู่ก่อนสร้าง)
    // ==========================================
    bananaUpdateStatus('🎬 [1/2] กำลังจดจำรายการรูปภาพเดิม...');
    
    // 1. ดึงรูปทั้งหมดที่มีอยู่ตอนนี้
    const existingImages = await bananaGetGeneratedImages();
    // 2. เก็บ URL เข้า Set เพื่อการค้นหาที่รวดเร็ว
    const initialSrcs = new Set(existingImages.map(img => img.src));
    
    bananaAddLog(`📊 เดิมมีรูปอยู่: ${existingImages.length} รูป`, 'info');

    // คำนวณจำนวนรูปที่คาดหวัง (Target)
    const roundsPerImg = bananaGetRoundsPerImage();
    const totalUploads = bananaUploadedImages.length > 0 ? bananaUploadedImages.length : 1;
    // รูปที่ควรจะงอกมาใหม่ = จำนวนรูปอัพโหลด * รอบ
    const expectedNewCount = totalUploads * roundsPerImg; 

    // ==========================================
    // STEP 2: สั่งสร้างภาพ (Run Banana Automation)
    // ==========================================
    bananaUpdateStatus(`🎬 [1/2] กำลังสั่งสร้างภาพ ${expectedNewCount} รูป...`);

    // ปลดล็อคชั่วคราวเพื่อให้ฟังก์ชันสร้างภาพทำงาน
    bananaIsAutomationRunning = false; 
    
    await new Promise((resolve, reject) => {
      const checkCompletion = setInterval(() => {
        if (!bananaIsAutomationRunning) {
          clearInterval(checkCompletion);
          resolve();
        }
      }, 1000);
      
      // เรียกฟังก์ชันสร้างภาพ
      bananaHandleAutomation().catch((error) => {
        clearInterval(checkCompletion);
        reject(error);
      });
    });

    // กลับมาล็อคสถานะ
    bananaIsAutomationRunning = true;
    bananaBtnAutomation.disabled = true;

    // ==========================================
    // 🔴 STEP 3: Smart Wait (รอจนกว่าจะเจอรูปใหม่ครบ)
    // ==========================================
    
    // รอเบื้องต้น 10 วิ ให้เว็บเริ่มโหลด
    const initialWait = 10000; 
    bananaUpdateStatus(`🎬 [1.5/2] สร้างเสร็จแล้ว... รอรูปใหม่โหลดเข้าแกลเลอรี่ (${initialWait/1000}s)...`);
    await new Promise(r => setTimeout(r, initialWait));

    let newGeneratedImages = [];
    let retryCount = 0;
    const maxRetries = 120; // รอได้นานสุด 2 นาที (เผื่อเน็ตช้า)

    bananaUpdateStatus(`🎬 [1.5/2] กำลังสแกนหารูปใหม่ ${expectedNewCount} รูป...`);

    while (retryCount < maxRetries) {
        // 1. ดึงรูปปัจจุบันทั้งหมด
        const currentImages = await bananaGetGeneratedImages();
        
        // 2. กรองเอาเฉพาะรูปที่ "ไม่อยู่" ในรายการเดิม (initialSrcs)
        // และต้องเป็นรูปจริงๆ (ไม่ใช่ icon/placeholder)
        newGeneratedImages = currentImages.filter(img => 
            !initialSrcs.has(img.src) && 
            img.src.startsWith('http') && 
            !img.src.includes('placeholder')
        );
        
        const foundCount = newGeneratedImages.length;
        
        // 3. เช็คยอด: ถ้าเจอครบตามจำนวนที่สั่ง (หรือมากกว่า)
        if (foundCount >= expectedNewCount) {
             console.log(`[Banana2Video] เจอรูปใหม่ครบแล้ว! (${foundCount} รูป)`);
             break; // ออกจากลูปการรอ
        }

        retryCount++;
        bananaUpdateStatus(`⏳ รอรูปใหม่... เจอแล้ว ${foundCount}/${expectedNewCount} รูป (${retryCount}/${maxRetries})`);
        
        // รอ 1 วินาที แล้วเช็คใหม่
        await new Promise(r => setTimeout(r, 1000));
    }

    if (newGeneratedImages.length === 0) {
      throw new Error('หมดเวลารอ! ไม่พบรูปใหม่ที่สร้างเสร็จ (อาจเกิด Error หรือโหลดไม่ทัน)');
    }
    
    // แจ้งเตือนถ้ารูปมาไม่ครบ แต่จะทำงานต่อเท่าที่มี
    if (newGeneratedImages.length < expectedNewCount) {
        bananaAddLog(`⚠️ เจอรูปใหม่แค่ ${newGeneratedImages.length} รูป (จากที่หวัง ${expectedNewCount}) จะทำวิดีโอเท่าที่มี`, 'warning');
    } else {
        bananaAddLog(`✅ ได้รูปใหม่ครบถ้วน: ${newGeneratedImages.length} รูป`, 'success');
    }

    // ==========================================
    // STEP 4: Convert & Prepare for Video
    // ==========================================
    bananaUpdateStatus(`🎬 [2/2] กำลังส่ง ${newGeneratedImages.length} รูปใหม่ไปทำวิดีโอ...`);
    
    // เคลียร์รูปเก่าในแท็บ Video ทิ้งให้หมด
    videoUploadedImages = []; 

    for (let i = 0; i < newGeneratedImages.length; i++) {
      const img = newGeneratedImages[i];
      let dataUrl = img.src;
      
      // แปลง URL เป็น Base64 ถ้าจำเป็น
      if (!dataUrl.startsWith('data:')) {
        dataUrl = await bananaConvertImageToDataUrl(img.src);
        if (!dataUrl) continue;
      }
      
      videoUploadedImages.push({
        id: Date.now() + Math.random() + i,
        name: `generated_new_${i + 1}.png`,
        type: 'image/png',
        dataUrl: dataUrl
      });
    }

    if (videoUploadedImages.length === 0) throw new Error('เกิดข้อผิดพลาดในการดึงไฟล์ภาพ');

    // อัพเดตหน้าจอแท็บ Video
    if(typeof videoUpdateImageCount === 'function') videoUpdateImageCount(); 

    // ... (ส่วน Step 5 และ Step 6 เหมือนเดิม) ...

    // ==========================================
    // STEP 5: Switch Tab & Set Mode
    // ==========================================
    // (โค้ดเดิมของคุณที่เปลี่ยนแท็บและกดปุ่ม Frames to Video...)
    const videoTab = document.querySelector('[data-tab="video"]');
    if (videoTab) {
      videoTab.click();
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    // ... (โค้ดเปลี่ยนโหมด Frames to Video เดิมของคุณ) ...
    // ...
    
    // ==========================================
    // STEP 6: Run Video Automation
    // ==========================================
    bananaUpdateStatus('🎬 [2/2] เริ่มสร้างวิดีโออัตโนมัติ...');
    await videoRunAutomation();

    bananaUpdateStatus('🎬 เสร็จสิ้นภารกิจ! สร้างภาพและวิดีโอครบถ้วน');
    showToast('All Done! สร้างงานเสร็จทั้งหมดแล้ว', 'success');

  } catch (error) {
    console.error(error);
    bananaUpdateStatus(`❌ Error: ${error.message}`);
    showToast('เกิดข้อผิดพลาด: ' + error.message, 'error');
  } finally {
    // จบงาน
    await togglePageLock(false);
    bananaIsAutomationRunning = false;
    bananaBtnAutomation.disabled = false;
    bananaBtnAutomation.innerHTML = '<span>✨</span> <span>เริ่มสร้างอัตโนมัติ</span>';
    if (bananaBtnStop) bananaBtnStop.style.display = 'none';
  }
}


// Helper: นับจำนวนรูปบนหน้าเว็บ (เพื่อเอาไว้เทียบ)
async function bananaCountImagesOnPage() {
    try {
        const imgs = await bananaGetGeneratedImages();
        return imgs.length;
    } catch(e) { return 0; }
}





// Banana PROMPT&PLAY: Setup event listeners
function bananaSetupEventListeners() {
  bananaClearImagesBtn.addEventListener('click', bananaClearAllImages);
 bananaBtnAutomation.addEventListener('click', async () => {
      // เรียกใช้การสร้างภาพปกติทันที
      await bananaHandleAutomation();
  });
  
  bananaBtnStop.addEventListener('click', bananaStopAutomation);
  bananaRoundCountSelect.addEventListener('change', bananaUpdateRoundInfo);
  bananaCustomRoundInput.addEventListener('input', bananaUpdateRoundInfo);


  
  // Log clear button
  if (bananaLogClearBtn) {
    bananaLogClearBtn.addEventListener('click', bananaClearLogs);
  }
}

// Banana PROMPT&PLAY: Handle Automation (similar to Video but for images)
// Banana PROMPT&PLAY: Handle Automation (similar to Video but for images)
async function bananaHandleAutomation() {
  // ดึงค่ามาเฉยๆ (เว้นว่างได้)
  const productName = bananaProductNameInput.value.trim();

  if (bananaUploadedImages.length === 0) {
    showToast('กรุณาอัพโหลดภาพสินค้าก่อน', 'error');
    return;
  }

  const maxDownloads = parseInt(bananaDownloadCount.value);
  const roundsPerImage = bananaGetRoundsPerImage();
  const totalImages = bananaUploadedImages.length;
  const totalRounds = totalImages * roundsPerImage;

  bananaIsAutomationRunning = true;
  bananaShouldStopAutomation = false;
  bananaBtnAutomation.disabled = true;
  // ✅ 1. สั่งล็อกหน้าจอทันทีที่เริ่ม
  await togglePageLock(true);
  
  const originalBtnContent = bananaBtnAutomation.innerHTML;
  bananaBtnAutomation.innerHTML = '<span class="loading"></span> <span>กำลังทำงาน...</span>';

  if (bananaBtnStop) {
    bananaBtnStop.style.display = 'flex';
  }

  let completedRounds = 0;
  let totalDownloaded = 0;

  // Clear logs and start new session
  bananaClearLogs();
  bananaAddLog('🚀 เริ่มสร้างภาพอัตโนมัติ', 'step');
  bananaAddLog(`📊 ข้อมูล: ${totalImages} ภาพ × ${roundsPerImage} รอบ = ${totalRounds} รอบทั้งหมด`, 'info');
  bananaAddLog(`📥 จะดาวน์โหลด ${maxDownloads} ภาพต่อรอบ`, 'info');

  try {
    // ============================================
    // STEP 0: สลับโหมดและตั้งค่าหน้าจอ (แบบรุ่น PRO - อัปเกรดค้นหาด้วยไอคอน)
    // ============================================
    bananaUpdateStatus('⚙️ [0/5] กำลังตั้งค่าโหมดรูปภาพและสัดส่วนหน้าจอ...');
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    const aspectRatio = getVeo3AspectRatio(); 

    const stepZeroResult = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (ratio) => {
        return new Promise(async (resolve) => {
          try {
              const sleep = (ms) => new Promise(r => setTimeout(r, ms));
              function heavyClick(el) {
                  if (!el) return false;
                  el.scrollIntoView({ behavior: 'instant', block: 'center' });
                  el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
                  el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
                  el.click();
                  el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
                  el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
                  return true;
              }

              // ฟังก์ชันค้นหาปุ่ม Tab จากชื่อไอคอน
              function findTabByIcon(iconName) {
                  const tabs = Array.from(document.querySelectorAll('button[role="tab"]'));
                  return tabs.find(tab => {
                      const icon = tab.querySelector('i.google-symbols');
                      return icon && icon.textContent.trim() === iconName;
                  });
              }

              // 1. หาปุ่มเมนูตั้งค่า
              let settingsBtn = null;
              const allBtns = Array.from(document.querySelectorAll('button'));
              const submitBtn = [...allBtns].reverse().find(b => (b.querySelector('i')?.textContent || "").trim() === 'arrow_forward');
              if (submitBtn && submitBtn.previousElementSibling) {
                  settingsBtn = submitBtn.previousElementSibling;
              }
              if (!settingsBtn) return resolve({ success: false, msg: '❌ หาปุ่มเมนูตั้งค่าไม่เจอ' });
              
              heavyClick(settingsBtn);
              
              // 2. รอเมนูตั้งค่าเปิดและหาแท็บ Image (ค้นหาด้วยไอคอน image)
              let imageTab = null;
              for (let check = 0; check < 20; check++) {
                  await sleep(500);
                  imageTab = findTabByIcon('image');
                  if (imageTab) break;
              }

              if (imageTab) { 
                  heavyClick(imageTab); 
                  await sleep(1000); 
              } else { 
                  return resolve({ success: false, msg: '❌ เมนูตั้งค่าเปิดช้าเกินไป หรือหาแท็บ Image ไม่เจอ' }); 
              }

              // 3. หาแท็บ สัดส่วน (Portrait = crop_9_16, Landscape = crop_16_9)
              const targetIcon = (ratio === '9:16') ? 'crop_9_16' : 'crop_16_9';
              let ratioTab = null;
              for (let check = 0; check < 10; check++) {
                  await sleep(300);
                  ratioTab = findTabByIcon(targetIcon);
                  if (ratioTab) break;
              }

              if (ratioTab) { 
                  heavyClick(ratioTab); 
                  await sleep(1000); 
              }

              // กด ESC เพื่อปิดเมนู
              document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', keyCode: 27, bubbles: true }));
              await sleep(800);
              resolve({ success: true, msg: `✅ ตั้งค่า Image + ${ratio} สำเร็จ` });
       
          } catch (err) { resolve({ success: false, msg: 'Error: ' + err.message }); }
        });
      },
      args: [aspectRatio]
    });
    
    if (!stepZeroResult[0]?.result?.success) {
        bananaAddLog(`⚙️ ${stepZeroResult[0]?.result?.msg || 'Error'}`, 'warning');
    } else {
        bananaAddLog(`⚙️ ${stepZeroResult[0]?.result?.msg}`, 'success');
    }
    
    await bananaSleep(2000);
	
    for (let imgIndex = 0; imgIndex < totalImages; imgIndex++) {
      const currentImage = bananaUploadedImages[imgIndex];

      for (let round = 0; round < roundsPerImage; round++) {
        const currentRound = imgIndex * roundsPerImage + round + 1;
        const roundLabel = `[รอบ ${currentRound}/${totalRounds}]`;

        try {
          // ============================================
          // 🟢 STEP 1: เตรียม Prompt (UGC & Neutral)
          // ============================================
          bananaUpdateStatus(`🤖 ${roundLabel} [1/5] กำลังเตรียมข้อมูลและ Prompt...`);

          // 1. Product Guard: ล็อกสเปกสินค้าขั้นสุด (กันละลาย/เพี้ยน)
          const productGuard = " The [product] MUST remain 100% PERFECTLY UNCHANGED, solid, and un-morphed (Keep original logo, text, packaging, shape, color).";
          // 2. Text Vibe: ตัวหนังสือโปรโมท
          const thaiTextVibe = "TEXT: High-impact Thai typography for marketing. The overall visual style MUST be modern global fashion, NOT traditional.";

          const styleTemplates = {
              'ugc_text': `Raw smartphone photo, social media review. Model presents [product] lively. Energetic "Must-Have" vibe. Not a boring studio pose.${productGuard}\n${thaiTextVibe} Add fun doodles/arrows.\nNegative Prompt: "studio pose, formal standing, robot holding, boring ad, stiff hands, distorted product, melting product, changing face."`,
              'ugc_clean': `Raw candid lifestyle smartphone photo. Model interacting with [product] naturally. "Caught in the moment" vibe, unposed, real skin texture.${productGuard}\nCLEAN VISUAL: No text, no graphics, no watermark.\nNegative Prompt: "posing for camera, staring at camera, studio lighting, stiff hands, text, watermark, logo, 3d, fake, distorted product, melting product."`,
              'ultimate_promo': `Commercial advertisement poster. The character is standing and confidently holding the [product] in an ultimate promotional style. High impact, eye-catching visual.${productGuard}\n${thaiTextVibe}\nNegative Prompt: "distorted product, melting product, changing face, cartoon, 3d, illustration, low quality, boring pose, simple text."`,
              'premium': `High-end professional studio photography. The model is elegantly posing with [product] in a clean, modern studio setting. Perfect studio lighting, sharp focus, premium commercial shot.${productGuard}\n${thaiTextVibe}\nNegative Prompt: "messy, outdoor, noisy, poor lighting, distorted product, melting product, low quality, casual, snapshot."`,
              'live': `Live commerce selling atmosphere. Charismatic host presenting [product] close to camera. Bright beauty lighting. Blurred cozy room background.${productGuard}\n${thaiTextVibe}\nNegative Prompt: "tripod, light stand, studio equipment, ui, chat box, dark, distorted product, melting product."`,
              'model': `Professional fashion ad. Model posing elegantly with [product]. Studio lighting.${productGuard}\n${thaiTextVibe}\nNegative Prompt: "distorted product, melting product, changing face, messy, ugly, selfie, plain text."`,
              'caricature': `Hyper-realistic caricature. Model has exaggerated proportions (large head, small body). Wearing outfit matching [product] style. Standing & holding [product]. Real photo manipulation, not cartoon.${productGuard}\n${thaiTextVibe}\nNegative Prompt: "cartoon, 3d render, illustration, painting, doll, sketch, anime, distorted product, melting product."`,
              'miniature': `Extreme close-up macro tilt-shift photography of a detailed miniature diorama. The diorama's landscape, terrain, and theme MUST dynamically adapt to perfectly match the [product]'s nature, ingredients, and vibe. Sharp focus on the highly detailed [product] to show premium quality. Tiny miniature people/vehicles are interacting around the base of the product to tell a creative story. Realistic cinematic lighting. Absolutely NO normal-sized humans, NO giant hands in the frame.${productGuard}\n${thaiTextVibe}\nNegative Prompt: "normal scale, giant people, giant hands, human holding product, life-size, blurry, 2d illustration, painting, cartoon, distorted product, melting product, repetitive boring city."`,
              'wearing': `Fashion editorial or candid lifestyle photography. The model is elegantly WEARING, DRESSING in, or actively USING the [product]. Show how it looks when worn or applied naturally on the body. Do NOT just hold it flat in hands.${productGuard}\n${thaiTextVibe}\nNegative Prompt: "holding in hands, floating product, stiff pose, distorted product, melting product, changing face, plain text."`,
              'product_only': `Premium aesthetic product photography. The [product] is the sole focus, beautifully placed in the scene. ABSOLUTELY NO HUMANS, no models, no hands, no body parts in the frame. High-end commercial lighting and sharp focus on the product's details.${productGuard}\n${thaiTextVibe}\nNegative Prompt: "human, person, man, woman, hands, fingers, face, body, character, model, distorted product, melting product."`
          };
		  
          let selectedStyleId = bananaStyleSelect ? bananaStyleSelect.value : 'ugc_text';
          let styleName = "UGC/ตามที่เลือก";

          if (bananaRandomStyleCheckbox && bananaRandomStyleCheckbox.checked) {
              const keys = Object.keys(styleTemplates);
              const randomIndex = Math.floor(Math.random() * keys.length);
              selectedStyleId = keys[randomIndex];
              styleName = `สุ่มได้: ${selectedStyleId}`;
          }

          let generatedPrompt = styleTemplates[selectedStyleId] || styleTemplates['ugc_text'];
          generatedPrompt = productName ? generatedPrompt.replace(/\[product\]/g, productName) : generatedPrompt.replace(/\[product\]/g, "the product");
		  
          // ฉากหลัง (BG)
          let bgPromptAdder = "";
          const selectedBgKey = bananaBgSelect ? bananaBgSelect.value : 'ai_match';
          if (selectedBgKey === 'ai_match') {
              bgPromptAdder = " The background is a setting that naturally fits the product context and usage perfectly. Harmonious environment.";
          } else {
              const bgMap = {
                  'living_room': "cozy living room",
                  'bedroom': "relaxing bedroom",
                  'cafe': "trendy cafe",
                  'outdoor': "beautiful outdoor nature",
                  'studio': "clean solid color studio background"
              };
              if(bgMap[selectedBgKey]) bgPromptAdder = ` The scene is set in a ${bgMap[selectedBgKey]}.`;
          }
          generatedPrompt += bgPromptAdder;

          // ชุดอัจฉริยะ (Outfit)
          const outfitsByScene = {
              'living_room': ["casual comfortable loungewear", "soft knit sweater and relaxed pants", "modern casual home attire", "cozy pajama style outfit"],
              'bedroom': ["soft silk pajamas", "comfortable morning robe", "casual oversized t-shirt", "relaxed sleepwear"],
              'cafe': ["trendy smart casual outfit", "stylish street fashion", "chic cafe attire", "modern minimalistic clothing"],
              'outdoor': ["casual outdoor fashion", "light and airy summer dress", "activewear suitable for nature", "natural linen clothing"],
              'studio': ["professional smart attire", "clean solid color clothing", "elegant minimalist fashion", "sophisticated modern look"],
              'ai_match': ["modern fashion that fits the context", "clean and stylish attire", "smart casual clothing"]
          };
          const currentSceneKey = (typeof selectedBgKey !== 'undefined') ? selectedBgKey : 'ai_match';
          const availableOutfits = outfitsByScene[currentSceneKey] || outfitsByScene['ai_match'];
          const randomOutfit = availableOutfits[Math.floor(Math.random() * availableOutfits.length)];
          const outfitPrompt = `, wearing ${randomOutfit}. Clothing color MUST CONTRAST with the product (Do NOT wear the same color).`;

          if (selectedStyleId !== 'product_only' && selectedStyleId !== 'miniature') {
              generatedPrompt += outfitPrompt;
          }

          // กฎเหล็กแฟชั่นอินเตอร์
          const imageSafetyRules = `Visual Rules: Strictly modern international lifestyle. NO traditional thai dress, NO thai patterns, NO ancient or cultural clothing.\nText Rules: NO prices, numbers, $, ฿, "Sale", "Discount", "100%". NO medical claims. Keep text clean (Brand/Product name only).`;
          generatedPrompt += `\n\n${imageSafetyRules}`;

          bananaAddLog(`🎨 ${roundLabel} สไตล์: ${selectedStyleId} | ฉาก: ${selectedBgKey}`, 'info');

          // แปลง Prompt สำหรับก๊อปปี้
          const parsedPrompt = parseYAMLToPlainText(generatedPrompt, false);

          // ============================================
          // 🟢 STEP 2: อัปโหลดภาพสินค้า (PRO PASTE METHOD - สลับขึ้นมาก่อน)
          // ============================================
          bananaUpdateStatus(`🤖 ${roundLabel} [2/5] กำลังแนบภาพสินค้า...`);

          const singleImageData = [{
            name: currentImage.name, type: currentImage.type, dataUrl: currentImage.dataUrl
          }];
          const currentAspectRatio = getVeo3AspectRatio();

          const uploadResult = await chrome.scripting.executeScript({
              target: { tabId: tab.id },
              func: (images, ratio) => {
                  return new Promise(async (resolve) => {
                      const sleep = (ms) => new Promise(r => setTimeout(r, ms));
                      const isPortrait = ratio === '9:16';

                      // 1. กดตั้งค่าสัดส่วนภาพ
                      const tabs = document.querySelectorAll('button[role="tab"]');
                      for (const t of tabs) {
                          const txt = (t.textContent || '').trim().toLowerCase();
                          const icon = t.querySelector('i.google-symbols');
                          const iconName = icon ? icon.textContent.trim() : '';
                          if (isPortrait && (txt.includes('แนวตั้ง') || txt.includes('portrait') || iconName === 'crop_9_16')) { t.click(); break; }
                          if (!isPortrait && (txt.includes('แนวนอน') || txt.includes('landscape') || iconName === 'crop_16_9')) { t.click(); break; }
                      }
                      await sleep(1000);

                      // 2. หาช่องพิมพ์ข้อความ (ช่องแชท)
                      const editor = document.querySelector('[data-slate-editor="true"]') || document.querySelector('[role="textbox"]');
                      if (!editor) return resolve({ success: false, message: 'ไม่พบช่องแชทเพื่อวางรูป' });

                      editor.scrollIntoView({ behavior: 'instant', block: 'center' });
                      editor.focus(); editor.click(); await sleep(500);

                      // 3. จำลองการ Copy รูป แล้ว Paste ลงช่องแชทตรงๆ
                      const dataTransfer = new DataTransfer();
                      images.forEach((img) => {
                          const byteString = atob(img.dataUrl.split(',')[1]);
                          const mimeType = img.type;
                          const ab = new ArrayBuffer(byteString.length);
                          const ia = new Uint8Array(ab);
                          for (let i = 0; i < byteString.length; i++) ia[i] = byteString.charCodeAt(i);
                          const file = new File([new Blob([ab], { type: mimeType })], img.name, { type: mimeType });
                          dataTransfer.items.add(file);
                      });

                      const pasteEvent = new ClipboardEvent('paste', { clipboardData: dataTransfer, bubbles: true, cancelable: true, composed: true });
                      editor.dispatchEvent(pasteEvent);

                      await sleep(4000);

                      // 4. หากเว็บเด้งหน้าต่าง Crop ให้กด Save/ยืนยัน
                      let confirmBtn = null;
                      const confirmTexts = ['Save', 'Confirm', 'Crop and Save', 'บันทึก', 'ยืนยัน', 'เสร็จสิ้น', 'ต่อไป'];
                      for (let check = 0; check < 15; check++) {
                          const currentButtons = document.querySelectorAll('button');
                          confirmBtn = Array.from(currentButtons).find(btn =>
                              confirmTexts.some(t => (btn.textContent || '').includes(t)) && btn.offsetParent !== null
                          );
                          if (confirmBtn) break;
                          await sleep(500);
                      }
                      if (confirmBtn) { confirmBtn.click(); await sleep(3000); }

                      resolve({ success: true, message: 'อัปโหลดสำเร็จ' });
                  });
              },
              args: [singleImageData, currentAspectRatio]
          });

          if (!uploadResult[0]?.result?.success) {
            throw new Error(`[Step 2/5] แนบภาพสินค้าล้มเหลว: ${uploadResult[0]?.result?.message}`);
          }
          
          bananaUpdateStatus(`🤖 ${roundLabel} [2/5] แนบสินค้าเสร็จ รอประมวลผล...`);
          await bananaSleep(5000); 

          // ============================================
          // 🟢 STEP 2.5: อัปโหลดรูปนางแบบ (PRO PASTE METHOD)
          // ============================================
          if (typeof modelUploadedImages !== 'undefined' && modelUploadedImages.length > 0) {
              bananaUpdateStatus(`🤖 ${roundLabel} [2.5/5] กำลังแนบรูปนางแบบ...`);
              const modelData = [{
                  name: modelUploadedImages[0].name, type: modelUploadedImages[0].type, dataUrl: modelUploadedImages[0].dataUrl
              }];

              const uploadModelResult = await chrome.scripting.executeScript({
                  target: { tabId: tab.id },
                  func: (images) => {
                      return new Promise(async (resolve) => {
                          const sleep = (ms) => new Promise(r => setTimeout(r, ms));
                          const editor = document.querySelector('[data-slate-editor="true"]') || document.querySelector('[role="textbox"]');
                          if (!editor) return resolve({ success: false, message: 'ไม่พบช่องแชท' });

                          editor.scrollIntoView({ behavior: 'instant', block: 'center' });
                          editor.focus(); editor.click(); await sleep(500);

                          const dataTransfer = new DataTransfer();
                          images.forEach((img) => {
                              const byteString = atob(img.dataUrl.split(',')[1]);
                              const mimeType = img.type;
                              const ab = new ArrayBuffer(byteString.length);
                              const ia = new Uint8Array(ab);
                              for (let i = 0; i < byteString.length; i++) ia[i] = byteString.charCodeAt(i);
                              const file = new File([new Blob([ab], { type: mimeType })], img.name, { type: mimeType });
                              dataTransfer.items.add(file);
                          });

                          const pasteEvent = new ClipboardEvent('paste', { clipboardData: dataTransfer, bubbles: true, cancelable: true, composed: true });
                          editor.dispatchEvent(pasteEvent);

                          await sleep(4000); 
                          
                          let confirmBtn = null;
                          const confirmTexts = ['Save', 'Confirm', 'Crop and Save', 'บันทึก', 'ยืนยัน', 'เสร็จสิ้น', 'ต่อไป'];
                          for (let check = 0; check < 10; check++) {
                              const currentButtons = document.querySelectorAll('button');
                              confirmBtn = Array.from(currentButtons).find(btn =>
                                  confirmTexts.some(t => (btn.textContent || '').includes(t)) && btn.offsetParent !== null
                              );
                              if (confirmBtn) break;
                              await sleep(500);
                          }
                          if (confirmBtn) { confirmBtn.click(); await sleep(3000); }

                          resolve({ success: true, message: 'แนบรูปนางแบบสำเร็จ' });
                      });
                  },
                  args: [modelData]
              });

              if (!uploadModelResult[0]?.result?.success) {
                  bananaAddLog(`⚠️ ${roundLabel} [2.5/5] ${uploadModelResult[0]?.result?.message}`, 'warning');
              } else {
                  bananaUpdateStatus(`🤖 ${roundLabel} [2.5/5] แนบรูปนางแบบเรียบร้อย!`);
                  await bananaSleep(4000); 
              }
          }

          // ============================================
          // 🟢 STEP 3: พิมพ์ Prompt ปิดท้าย (หลังใส่รูปเสร็จแล้ว)
          // ============================================
          bananaUpdateStatus(`🤖 ${roundLabel} [3/5] กำลังป้อนข้อความ Prompt ปิดท้าย...`);

          const fillResult = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: async (text) => {
                const sleep = (ms) => new Promise(r => setTimeout(r, ms));
                let editor = document.querySelector('[data-slate-editor="true"]') || document.querySelector('[role="textbox"]');

                if (editor) {
                    editor.scrollIntoView({ behavior: 'instant', block: 'center' });
                    editor.blur(); await sleep(100);
                    editor.focus(); editor.click(); await sleep(300);

                    // ⚠️ เลื่อนเคอร์เซอร์ไปท้ายสุด ป้องกันการพิมพ์ทับรูปที่เพิ่งอัปโหลด
                    const selection = window.getSelection();
                    if (selection && editor.lastChild) {
                        const range = document.createRange();
                        range.selectNodeContents(editor);
                        range.collapse(false); // ไปท้ายสุด
                        selection.removeAllRanges();
                        selection.addRange(range);
                    }
                    await sleep(200);

                    // เคาะ Spacebar ก่อนพิมพ์ 1 ที
                    document.execCommand('insertText', false, ' ');
                    await sleep(100);

                    // ยัดข้อความ
                    editor.dispatchEvent(new InputEvent('beforeinput', { inputType: 'insertText', data: text, bubbles: true, cancelable: true }));
                    const dt = new DataTransfer(); dt.setData('text/plain', text);
                    editor.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true, composed: true }));
                    await sleep(500);

                    if (!editor.textContent.includes(text.substring(0, 10))) {
                        document.execCommand('insertText', false, text);
                    }
                    
                    editor.dispatchEvent(new InputEvent('input', { inputType: 'insertText', data: text, bubbles: true, composed: true }));
                    editor.dispatchEvent(new Event('change', { bubbles: true }));

                    // เคาะ Space ปิดท้าย กระตุ้นให้ปุ่มสร้างสว่าง
                    editor.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', code: 'Space', keyCode: 32, bubbles: true }));
                    document.execCommand('insertText', false, ' ');
                    editor.dispatchEvent(new KeyboardEvent('keyup', { key: ' ', code: 'Space', keyCode: 32, bubbles: true }));

                    editor.blur(); await sleep(150); editor.focus();
                    return { success: true };
                }
                return { success: false, msg: 'หาช่องพิมพ์ Prompt ไม่เจอ' };
            },
            args: [parsedPrompt]
          });

          if (!fillResult[0]?.result?.success) {
              bananaAddLog(`⚠️ พิมพ์ Prompt ไม่เข้า: ${fillResult[0]?.result?.msg}`, 'warning');
          } else {
              bananaAddLog(`⌨️ ป้อน Prompt สำเร็จ พร้อมส่งคำสั่ง!`, 'success');
          }
          await bananaSleep(2000);

          // ============================================
          // 🟢 PRE-CHECK: จดจำรูประบบเดิม (Snapshot รูปเก่า)
          // ============================================
          const preCheckImgResult = await chrome.scripting.executeScript({
              target: { tabId: tab.id },
              func: () => {
                  return Array.from(document.querySelectorAll('img'))
                      .map(img => img.src)
                      .filter(src => src && src.startsWith('http') && !src.includes('avatar') && !src.includes('logo'));
              }
          });
          const initialImageSrcs = preCheckImgResult[0]?.result || [];
          bananaAddLog(`🧐 จำรูปเดิมบนหน้าจอไว้: ${initialImageSrcs.length} รูป (เพื่อแยกรูปใหม่)`, 'info');

        // ============================================
          // 🟢 STEP 4: Click Create Button (MAIN World + Smart Wait)
          // ============================================
          bananaUpdateStatus(`🤖 ${roundLabel} [4/5] รอเว็บประมวลผลรูปภาพสักครู่...`);

          // 🔥 เพิ่มดีเลย์ตรงนี้ 5 วินาที เพื่อให้เว็บ React อัปโหลดรูปให้เสร็จสมบูรณ์ 
          // ก่อนที่จะยิงคำสั่ง Enter ไม่งั้นรูปจะค้างที่ช่องพิมพ์
          await bananaSleep(5000);

          bananaUpdateStatus(`🤖 ${roundLabel} [4/5] กำลังส่งคำสั่งสร้าง...`);

          const createResult = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            world: 'MAIN', 
            func: (timeoutMs) => {
              return new Promise((resolve) => {
                  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
                  
                  async function trySubmit() {
                      let attempts = 0;
                      const maxAttempts = Math.floor(timeoutMs / 1000);

                      while (attempts < maxAttempts) {
                          attempts++;
                          
                          const allBtns = Array.from(document.querySelectorAll('button'));
                          let targetBtn = null;

                          for (let i = allBtns.length - 1; i >= 0; i--) {
                              const btn = allBtns[i];
                              const html = (btn.innerHTML || "").toLowerCase();
                              const text = (btn.textContent || "").toLowerCase().trim();

                              const style = window.getComputedStyle(btn);
                              if (btn.disabled || style.pointerEvents === 'none' || style.opacity === '0') continue;

                              if (text.includes('nano') || text.includes('pro') || text.includes('อัปเกรด')) continue;
                              if (html.includes('add_circle') || html.includes('add ')) continue;

                              if (html.includes('arrow_forward') || html.includes('send') || text === 'สร้าง' || text === 'create') {
                                  targetBtn = btn;
                                  break;
                              }
                          }

                          if (targetBtn) {
                              targetBtn.scrollIntoView({ behavior: 'instant', block: 'center' });
                              await sleep(500); // รอจังหวะหน้าจอเลื่อนนิดนึง

                              let success = false;
                              try {
                                  const reactKey = Object.keys(targetBtn).find(k => k.startsWith('__reactProps'));
                                  if (reactKey && targetBtn[reactKey].onClick) {
                                      targetBtn[reactKey].onClick({ 
                                          preventDefault: () => {}, stopPropagation: () => {}, 
                                          nativeEvent: { isTrusted: true }, type: 'click'
                                      });
                                      success = true;
                                  } else {
                                      const icon = targetBtn.querySelector('i');
                                      if (icon) {
                                          const iconKey = Object.keys(icon).find(k => k.startsWith('__reactProps'));
                                          if (iconKey && icon[iconKey].onClick) {
                                              icon[iconKey].onClick({ 
                                                  preventDefault: () => {}, stopPropagation: () => {}, 
                                                  nativeEvent: { isTrusted: true }, type: 'click'
                                              });
                                              success = true;
                                          }
                                      }
                                  }
                              } catch(e) {
                                  console.error("React Hack Error:", e);
                              }

                              const editor = document.querySelector('[data-slate-editor="true"]') || document.querySelector('[role="textbox"]');
                              if (editor) {
                                  editor.focus();
                                  editor.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true }));
                                  editor.dispatchEvent(new KeyboardEvent('keypress', { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true }));
                                  editor.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true }));
                              }

                              if (!success) targetBtn.click();

                              return resolve({ success: true, message: 'กดปุ่มส่งคำสั่งสำเร็จ!' });
                          }
                          
                          await sleep(1000);
                      }
                      
                      resolve({ success: false, message: 'หาปุ่มส่งคำสั่งไม่เจอ หรือระบบไม่ตอบสนอง' });
                  }
                  
                  trySubmit();
              });
            },
            args: [30000]
          });

          if (!createResult[0]?.result?.success) {
            throw new Error(`[Step 4/5] ส่งคำสั่งล้มเหลว: ${createResult[0]?.result?.message}`);
          }

          bananaAddLog(`✅ ${roundLabel} ส่งคำสั่งพร้อมรูปภาพสำเร็จ!`, 'success');
		  
          // ============================================================
          // 🟢 STEP 5: รอผลลัพธ์ & ดาวน์โหลด (โหลดจากบนลงล่าง + รอ 7-10 วิ)
          // ============================================================
          const autoDownloadCheckbox = document.getElementById('banana-auto-download-checkbox');
          const shouldDownload = autoDownloadCheckbox ? autoDownloadCheckbox.checked : true;

          if (!shouldDownload) {
              const turboWait = Math.floor(Math.random() * 5000) + 10000;
              bananaUpdateStatus(`🚀 Turbo Mode: ส่งคำสั่งแล้ว พักรอ ${Math.floor(turboWait/1000)} วิ...`);
              await bananaSleep(turboWait);
              bananaAddLog(`⏭️ Turbo Mode: ข้ามไปเริ่มภาพถัดไปเพื่อความรวดเร็ว`, 'info');
          } else {
              const targetDownloadCount = parseInt(document.getElementById('banana-download-count')?.value || '4');
              bananaUpdateStatus(`⏳ ${roundLabel} [5/5] เฝ้ารอ AI สร้างภาพ...`);
              
              const dlResult = await chrome.scripting.executeScript({
                  target: { tabId: tab.id },
                  func: async (maxDownloads, oldSrcs) => {
                      function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
                      console.clear();
                      console.log("%c 🚀 โหลดรูประดับ PRO (รอ 100% -> ดีเลย์ 7-10วิ -> โหลดจากด้านบน)...", "color: #00ff00; background: #222; font-size: 14px;");

                      // 1. ตรวจจับการสร้าง
                      let isFinished = false;
                      let idleCount = 0;
                      
                      for (let w = 0; w < 60; w++) { // รอสูงสุด 2 นาที
                          await sleep(2000);

                          const progressEl = Array.from(document.querySelectorAll('div, span')).find(el => /^(\d+%)|(\d+\s*%)$/.test((el.textContent || "").trim()));
                          const hasProgressBar = document.querySelector('[role="progressbar"]') !== null;
                          const hasGeneratingBtn = Array.from(document.querySelectorAll('button')).some(b => {
                              const txt = (b.textContent||'').toLowerCase();
                              return txt.includes('กำลังสร้าง') || txt.includes('generating');
                          });

                          const isWorking = progressEl !== undefined || hasProgressBar || hasGeneratingBtn;

                          if (isWorking) {
                              idleCount = 0;
                              continue; 
                          }

                          const currentImgs = Array.from(document.querySelectorAll('img'));
                          const hasNewImg = currentImgs.some(img => {
                              const rect = img.getBoundingClientRect();
                              return img.src.startsWith('http') && !oldSrcs.includes(img.src) && rect.width > 150;
                          });
                          
                          if (!isWorking && hasNewImg) {
                              isFinished = true;
                              const finalWait = Math.floor(Math.random() * 3000) + 7000; 
                              await sleep(finalWait);
                              break;
                          }

                          if (!isWorking && !hasNewImg) {
                              idleCount++;
                              if (idleCount >= 10) break;
                          }
                      }

                      if (!isFinished) return { count: 0, message: "AI สร้างภาพไม่สำเร็จ หรือหมดเวลารอ" };

                      // 2. เลื่อนขึ้นไปด้านบนสุด
                      window.scrollTo(0, 0);
                      await sleep(1500); 

                      // 3. กวาดหาภาพใหม่
                      const allImgs = Array.from(document.querySelectorAll('img'));
                      let newImages = [];
                      
                      for (const img of allImgs) {
                          const rect = img.getBoundingClientRect();
                          if (rect.width > 150 && rect.height > 150 && img.src && img.src.startsWith('http')) {
                              if (img.src.includes('avatar') || img.src.includes('logo') || img.closest('header, nav, [role="textbox"], [contenteditable="true"]')) continue;
                              
                              let isUploaded = false;
                              let parent = img.parentElement;
                              for(let k = 0; k < 8; k++) {
                                  if(!parent) break;
                                  const txt = (parent.innerText || "").toLowerCase();
                                  if(txt.includes('.jpg') || txt.includes('.png') || txt.includes('.jpeg') || txt.includes('อัปโหลด') || txt.includes('uploaded')) {
                                      isUploaded = true;
                                      break;
                                  }
                                  parent = parent.parentElement;
                              }

                              if (!oldSrcs.includes(img.src) && !isUploaded) {
                                  newImages.push(img);
                              }
                          }
                      }

                      let uniqueNewImages = Array.from(new Set(newImages.map(img => img.src)))
                                                   .map(src => newImages.find(img => img.src === src));

                      if (uniqueNewImages.length === 0) return { count: 0, message: "ไม่พบรูปใหม่สำหรับดาวน์โหลด" };

                      // 4. เรียงลำดับรูปภาพบนลงล่าง
                      uniqueNewImages.sort((a, b) => {
                          const rectA = a.getBoundingClientRect();
                          const rectB = b.getBoundingClientRect();
                          if (Math.abs(rectA.top - rectB.top) < 50) return rectA.left - rectB.left;
                          return rectA.top - rectB.top;
                      });

                      // 5. ตัดเอาเฉพาะรูปตามจำนวนที่ตั้งไว้
                      const imagesToDownload = uniqueNewImages.slice(0, maxDownloads);
                      let downloadedCount = 0;

                      // 6. ดูดภาพลงเครื่อง
                      for (let i = 0; i < imagesToDownload.length; i++) {
                          const img = imagesToDownload[i];
                          img.scrollIntoView({ behavior: 'smooth', block: 'center' });
                          await sleep(500);

                          try {
                              const response = await fetch(img.src);
                              if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
                              
                              const blob = await response.blob();
                              const blobUrl = window.URL.createObjectURL(blob);

                              const a = document.createElement('a');
                              a.style.display = 'none';
                              a.href = blobUrl;
                              a.download = `Banana_Image_${Date.now()}_${i+1}.png`; 
                              
                              document.body.appendChild(a);
                              a.click(); 
                              await sleep(500);
                              
                              document.body.removeChild(a);
                              window.URL.revokeObjectURL(blobUrl);

                              downloadedCount++;
                          } catch (e) { 
                              console.error(`❌ โหลดรูปลำดับที่ ${i + 1} ล้มเหลว:`, e); 
                          }
                          await sleep(1500); 
                      }

                      return { count: downloadedCount };
                  },
                  args: [targetDownloadCount, initialImageSrcs] 
              });

              const result = dlResult[0]?.result || {};
              const count = result.count || 0;
              
              if (count > 0) {
                  totalDownloaded += count;
                  bananaUpdateStatus(`✅ ${roundLabel} เสร็จสิ้น! ดูดภาพใหม่ได้ ${count} รูป`);
                  bananaAddLog(`📥 ดูดภาพสำเร็จ ${count} รูป`, 'success');
              } else {
                  bananaUpdateStatus(`⚠️ ${roundLabel} ไม่ได้โหลด (${result.message})`);
                  bananaAddLog(`⚠️ โหลดไม่สำเร็จ: ${result.message}`, 'warning');
              }
          }
		  
          // จบรอบนี้ เตรียมไปรอบถัดไป
          completedRounds++;
          if (currentRound < totalRounds) await bananaSleep(getAutomationDelay('afterFillPrompt', true));

        } catch (roundError) {
          const errorMsg = `❌ ${roundLabel} Error: ${roundError.message}`;
          bananaUpdateStatus(errorMsg);
          bananaAddLog(errorMsg, 'error');
          bananaAddLog(`📍 หยุดที่: รอบ ${currentRound}/${totalRounds}`, 'error');
          await bananaSleep(2000);
        }
      }
    }

    // --- จบทุกรอบแล้ว ---
    const finalMessage = `🎉 ทำงานครบ ${completedRounds}/${totalRounds} รอบ! ดาวน์โหลดทั้งหมด ${totalDownloaded} ภาพ`;
    bananaUpdateStatus(finalMessage);
    showToast(finalMessage, 'success');

  } catch (error) {
    if (error.message === 'STOPPED') {
      bananaUpdateStatus('หยุดการทำงานแล้ว');
      showToast('หยุด Automation แล้ว', 'error');
    } else {
      if (error.isQuotaExceeded || isQuotaExceededError(error.message)) {
        showQuotaExceededModal();
      }
      const errorMsg = `❌ Error: ${error.message}`;
      bananaUpdateStatus(errorMsg);
      bananaAddLog(errorMsg, 'error');
      bananaAddLog(`📍 หยุดที่: รอบ ${completedRounds + 1}/${totalRounds}`, 'error');
      showToast('เกิดข้อผิดพลาด: ' + error.message, 'error');
    }
  } finally {
    await togglePageLock(false); 
    bananaIsAutomationRunning = false;
    bananaShouldStopAutomation = false;
    bananaBtnAutomation.disabled = false;
    bananaBtnAutomation.innerHTML = '<span>✨</span> <span>เริ่มสร้างอัตโนมัติ</span>';

    if (bananaBtnStop) {
      bananaBtnStop.style.display = 'none';
    }
  }
}

// ============================================
// 🛡️ LOCK SCREEN HELPER (V.3 ปรับสีให้มองเห็นจอชัดขึ้น)
// ============================================
async function togglePageLock(enable) {
    try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if(!tab) return;

        await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: (shouldLock) => {
                const LOCK_ID = 'ai-lock-overlay';
                
                if (shouldLock) {
                    // ถ้ามีอยู่แล้ว ไม่ต้องสร้างซ้ำ
                    if (document.getElementById(LOCK_ID)) return;

                    const div = document.createElement('div');
                    div.id = LOCK_ID;
                    
                    // 🎨 [จุดแก้ที่ 1] CSS: พื้นหลังจางลง (0.2) และลดความเบลอ (1px)
                    div.style.cssText = `
                        position: fixed; inset: 0; z-index: 2147483647;
                        background: rgba(0, 0, 0, 0.15); /* 🟢 ดำจางๆ แค่ 15% (มองเห็นชัด) */
                        backdrop-filter: blur(1px);      /* 🟢 เบลอนิดเดียวพอให้รู้ว่าล็อก */
                        display: flex; flex-direction: column; 
                        align-items: center; justify-content: center;
                        cursor: wait; pointer-events: all; user-select: none;
                        font-family: sans-serif; transition: opacity 0.3s;
                    `;
                    
                    // 🎨 [จุดแก้ที่ 2] ใส่กล่องดำรองหลังข้อความ (จะได้อ่านออก)
                    div.innerHTML = `
                        <div style="background: rgba(20, 20, 25, 0.9); padding: 30px 50px; border-radius: 16px; text-align: center; box-shadow: 0 15px 40px rgba(0,0,0,0.4); border: 1px solid #444;">
                            <div id="lock-icon-wrapper" style="font-size:50px; margin-bottom:15px; cursor:pointer;" title="คลิกรัวๆ 5 ครั้งเพื่อปลดล็อกฉุกเฉิน">🤖</div>
                            <h2 style="margin:0; color:#fff; font-size:22px; font-weight:bold; letter-spacing:0.5px;">AI กำลังทำงาน...</h2>
                            <p style="margin:8px 0 0; color:#a1a1aa; font-size:14px;">ห้ามคลิกเมาส์จนกว่าจะเสร็จ</p>
                            <div style="margin:20px auto 0; width:30px; height:30px; border:3px solid #6366f1; border-top:3px solid transparent; border-radius:50%; animation: spin 1s linear infinite;"></div>
                        </div>
                        <style>@keyframes spin {0% {transform: rotate(0deg);} 100% {transform: rotate(360deg);}}</style>
                    `;
                    
                    document.body.appendChild(div);

                    // 🚨 ระบบปลดล็อกฉุกเฉิน: คลิกรัวๆ 5 ครั้งที่ไอคอน
                    let clicks = 0;
                    const icon = div.querySelector('#lock-icon-wrapper');
                    if(icon) {
                        icon.addEventListener('click', (e) => {
                            e.stopPropagation();
                            clicks++;
                            if(clicks >= 5) {
                                div.style.opacity = '0';
                                setTimeout(() => div.remove(), 300);
                            }
                        });
                    }

                } else {
                    // สั่งปลดล็อก (ลบ element ทิ้ง)
                    const existing = document.getElementById(LOCK_ID);
                    if (existing) {
                        existing.style.opacity = '0';
                        setTimeout(() => existing.remove(), 300);
                    }
                }
            },
            args: [enable]
        });
    } catch (e) {
        console.error("Lock Screen Error:", e);
    }
}

// ============================================
// 🎨 UI ENHANCEMENT: ADD PROGRAM TITLE
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    enhanceLoginUI();
});

function enhanceLoginUI() {
    const overlay = document.getElementById('login-overlay');
    if (!overlay) return;

    // หาตำแหน่งกล่อง .login-box 
    const loginBox = overlay.querySelector('.login-box') || overlay.querySelector('div');
    if (!loginBox) return;

    // เช็คว่ามีหัวข้อหรือยัง ถ้ายังให้สร้างใหม่
    let titleEl = loginBox.querySelector('h1.program-title');
    if (!titleEl) {
        titleEl = document.createElement('h1');
        titleEl.className = 'program-title';
        // 👇 อัปเกรด HTML ภายใน ใส่ Class ใหม่ และเพิ่มป้ายเวอร์ชัน
        titleEl.innerHTML = `
            PROMPT&PLAY 
            <span class="highlight-basic">AUTO GEN BASIC</span>
            <div class="login-version-badge">V.5.2</div>
        `;
        
        // แทรกไว้บนสุดของกล่อง Login
        loginBox.insertBefore(titleEl, loginBox.firstChild);
    }
}

// ============================================
// 🔘 UI: จัดการปุ่มกด (แทน Dropdown)
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    const configOptions = document.querySelectorAll('.config-option');

    configOptions.forEach(btn => {
        btn.addEventListener('click', function() {
            const groupType = this.getAttribute('data-type');
            const value = this.getAttribute('data-value');

            // 1. ลบ class active ออกจากทุกปุ่มในกลุ่มเดียวกัน
            document.querySelectorAll(`.config-option[data-type="${groupType}"]`).forEach(b => {
                b.classList.remove('active');
            });

            // 2. ใส่ class active ให้ปุ่มที่ถูกคลิก
            this.classList.add('active');

            // 3. อัปเดตค่าลงใน input hidden ที่ตรงกัน
            // แมพชื่อกลุ่มกับ ID ของ input hidden ที่เราตั้งไว้
            const inputIdMap = {
                'banana-style': 'banana-style-select',
                'banana-bg': 'banana-bg-select',
                'video-style': 'video-style-select',
                'video-voice': 'video-voice-style-select'
            };

            const hiddenInputId = inputIdMap[groupType];
            if (hiddenInputId) {
                const hiddenInput = document.getElementById(hiddenInputId);
                if (hiddenInput) {
                    hiddenInput.value = value;
                }
            }
        });
    });
});

// =====================================================================
// 🛠️ PATCH แก้ไขบั๊ก (บังคับทับโค้ดเก่าที่ซ้ำซ้อนและพัง)
// =====================================================================

// 1. ป้องกัน Error: setupTabSwitching is not defined
function setupTabSwitching() {
    console.log("Bypassed old tab switching logic.");
}

// 2. ป้องกัน Error: โหมดภาพ (Cannot read properties of null)
function bananaUpdateRoundInfo() {
    try {
        const customInput = document.getElementById('banana-custom-round-input');
        const info = document.getElementById('banana-round-info');
        const select = document.getElementById('banana-round-count');
        
        if (customInput && select) {
            customInput.style.display = (select.value === 'custom') ? 'block' : 'none';
        }
        if (info) {
            info.style.display = 'none'; // ซ่อนไว้อย่างปลอดภัย
        }
    } catch (e) {
        console.error("Patch handled banana error:", e);
    }
}

// 3. ป้องกัน Error: โหมดวิดีโอ (Cannot read properties of null)
function videoUpdateRoundInfo() {
    try {
        const customInput = document.getElementById('video-custom-round-input');
        const info = document.getElementById('video-round-info');
        const select = document.getElementById('video-round-count');
        
        if (customInput && select) {
            customInput.style.display = (select.value === 'custom') ? 'block' : 'none';
        }
        if (info) {
            info.style.display = 'none'; // ซ่อนไว้อย่างปลอดภัย
        }
    } catch (e) {
        console.error("Patch handled video error:", e);
    }
}