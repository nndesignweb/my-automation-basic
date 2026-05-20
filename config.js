// PROMPT&PLAY Ai Configuration

const CONFIG = {
  // Delay settings (in milliseconds)
  delays: {
    // เพิ่ม action ทั่วไปเป็น 3-5 วินาที
    actionMin: 3000,
    actionMax: 5000,

    // เพิ่มเวลารอหลัง Crop/Save นานขึ้น เผื่อรูปใหญ่
    afterConfirmMin: 8000,
    afterConfirmMax: 12000,
  },

  // Automation step delays
  automation: {
    afterGeneratePrompt: { min: 5000, max: 8000 },
    
    // 🟡 สำคัญ: รอหลังกรอก Prompt นานขึ้น (เดิม 2 วิ -> 5-8 วิ)
    afterFillPrompt: { min: 5000, max: 8000 }, 

    // รอหลังอัพภาพเสร็จ
    afterUploadImage: { min: 10000, max: 15000 },

    // รอสร้างวิดีโอ (นานๆ เลย)
    afterClickCreate: { min: 120000, max: 180000 }, 

    betweenDownloads: { min: 5000, max: 8000 },
  },

  // Banana Automation Delays (Images)
  bananaAutomation: {
    afterGeneratePrompt: { min: 5000, max: 8000 },
    afterFillPrompt: { min: 4000, max: 6000 },
    afterUploadImage: { min: 10000, max: 15000 }, 
    
    // 🟡 สำคัญ: สร้างภาพเสร็จ ให้รอนานขึ้นอีก เพื่อให้รูปโหลดครบ 4 รูป
    afterClickCreate: { min: 45000, max: 60000 }, 

    betweenDownloads: { min: 3000, max: 5000 },
  },

  // Selectors (เหมือนเดิม)
  selectors: {
    uploadButton: '#__next > div.sc-c7ee1759-1.crzReP > div > div > div.sc-b0c0bd7-1.kvzLFA > div > div.sc-897c0dbb-0.eHacXb > div.sc-77366d4e-0.eaiEre > div > div > div.sc-408537d4-0.eBSqXt > div:nth-child(1) > div > div:nth-child(1) > button',
    confirmButton: '#radix-\\:r1d\\: > div.sc-5983bb27-4.hUNtLL > div > button.sc-c177465c-1.gdArnN.sc-5983bb27-7.csgOts',
    confirmButtonAlt: 'button.sc-5983bb27-7.csgOts',
    textArea: 'PINHOLE_TEXT_AREA_ELEMENT_ID'
  }
};