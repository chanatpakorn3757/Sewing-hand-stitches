document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. ระบบเปลี่ยน THEME ร่วมกันทั้งเครือข่าย SEIKO
  // ==========================================
  const themes = [
    { id: 'abyssal',  label: 'ABYSSAL' },
    { id: 'phosphor', label: 'PHOSPHOR' },
    { id: 'amber',    label: 'AMBER CRT' },
    { id: 'titanium', label: 'TITANIUM' }
  ];

  let currentThemeIdx = 0;
  const savedThemeId = localStorage.getItem('seiko_labs_theme');
  if (savedThemeId) {
    const idx = themes.findIndex(t => t.id === savedThemeId);
    if (idx !== -1) currentThemeIdx = idx;
  }

  function applyTheme(idx) {
    const t = themes[idx];
    document.documentElement.setAttribute('data-theme', t.id);
    document.getElementById('themeLabel').textContent = t.label;
    localStorage.setItem('seiko_labs_theme', t.id);
    if (typeof drawCanvas === 'function') drawCanvas();
  }

  document.getElementById('themeBtn').addEventListener('click', () => {
    currentThemeIdx = (currentThemeIdx + 1) % themes.length;
    applyTheme(currentThemeIdx);
  });

  // ==========================================
  // 2. ข้อมูลเทคนิคการเย็บผ้าทั้ง 4 รูปแบบ
  // ==========================================
  const stitchData = {
    basting_even: {
      name: 'การเนาเท่ากัน (Even Basting)',
      english: 'Even Basting Stitch',
      purpose: 'ใช้ยึดผ้า 2 ชิ้นให้ติดกันชั่วคราวก่อนนำไปเย็บจักรหรือด้นถอยหลัง โดยเฉพาะบริเวณที่ต้องรับน้ำหนักหรือโค้งเว้า เช่น รอบวงแขน ตะเข็บข้างลำตัว',
      threadTip: 'ควรใช้ด้ายสีตัดกับสีผ้า (เช่น ผ้าขาวใช้ด้ายสีชมพูหรือฟ้า) เพื่อให้มองเห็นและเลาะออกได้ง่ายหลังเย็บจริงเสร็จ',
      steps: [
        'ขมวดปมปลายด้าย แทงเข็มขึ้นจากด้านล่าง (ด้านผิด) ทะลุขึ้นด้านบนของผ้าที่จุดเริ่มต้น (ขวาสุด)',
        'วัดระยะไปทางซ้ายประมาณ 1 ซม. แทงเข็มลงด้านล่าง แล้วตักผ้าขึ้นด้านบนในระยะ 1 ซม. เท่ากัน',
        'ดึงด้ายให้ตึงพอดี ไม่รั้งจนผ้าเกิดรอยย่น และไม่หย่อนจนผ้าเลื่อนหลุด',
        'เดินเข็มขึ้น-ลงเป็นช่วงยาวเท่าๆ กันไปทางซ้ายเรื่อยๆ จนสุดแนวผ้า',
        'เมื่อสุดแนว ให้เย็บถอยหลังย้ำ 1–2 ครั้งสั้นๆ เพื่อยึดด้ายชั่วคราว (ไม่ขมวดปมแน่นเกินไปเพื่อให้เลาะง่าย)'
      ],
      frontStitches: [
        { x1: 560, x2: 495 },
        { x1: 430, x2: 365 },
        { x1: 300, x2: 235 },
        { x1: 170, x2: 105 }
      ],
      backStitches: [
        { x1: 495, x2: 430 },
        { x1: 365, x2: 300 },
        { x1: 235, x2: 170 },
        { x1: 105, x2: 65 }
      ],
      needlePos: [
        { x: 560, y: 155, dir: 'up' },
        { x: 495, y: 175, dir: 'down' },
        { x: 430, y: 155, dir: 'up' },
        { x: 365, y: 175, dir: 'down' },
        { x: 300, y: 155, dir: 'up' },
        { x: 105, y: 175, dir: 'down' }
      ]
    },
    basting_uneven: {
      name: 'การเนาไม่เท่ากัน (Uneven Basting)',
      english: 'Uneven Basting Stitch',
      purpose: 'ใช้เนาแนวเส้นตรงยาวๆ ที่ไม่ต้องรับแรงดึงมาก หรือใช้เนาทำเครื่องหมายแนวเส้นกลิ้ง (กึ่งกลางตัวเสื้อ ชายกระโปรง)',
      threadTip: 'ด้านหน้าผ้าจะเป็นเส้นด้ายช่วงยาว (1.5–2 ซม.) ส่วนด้านหลังผ้าจะเป็นฝีเข็มสั้นๆ (0.3–0.5 ซม.) ทำให้เย็บได้รวดเร็ว',
      steps: [
        'ขมวดปมปลายด้าย แทงเข็มจากด้านล่างทะลุขึ้นด้านบนของผ้าทางขวามือ',
        'ข้ามระยะด้านบนไปทางซ้ายยาวประมาณ 1.5–2 ซม. แล้วแทงเข็มลงด้านล่าง',
        'ตักผ้าด้านล่างขึ้นด้านบนเป็นช่วงสั้นๆ เพียง 0.3–0.5 ซม.',
        'ทำซ้ำสลับกัน (บนยาว - ล่างสั้น) ไปจนตลอดแนวเส้นตรง',
        'จบแนวด้วยการแทงย้ำสั้นๆ เพื่อให้ง่ายต่อการดึงด้ายออกในภายหลัง'
      ],
      frontStitches: [
        { x1: 570, x2: 475 },
        { x1: 445, x2: 350 },
        { x1: 320, x2: 225 },
        { x1: 195, x2: 100 }
      ],
      backStitches: [
        { x1: 475, x2: 445 },
        { x1: 350, x2: 320 },
        { x1: 225, x2: 195 },
        { x1: 100, x2: 75 }
      ],
      needlePos: [
        { x: 570, y: 155, dir: 'up' },
        { x: 475, y: 175, dir: 'down' },
        { x: 445, y: 155, dir: 'up' },
        { x: 350, y: 175, dir: 'down' },
        { x: 320, y: 155, dir: 'up' },
        { x: 100, y: 175, dir: 'down' }
      ]
    },
    backstitch: {
      name: 'การด้นถอยหลัง (Backstitch)',
      english: 'Backstitch (Permanent Seam)',
      purpose: 'เป็นการเย็บถาวรที่แข็งแรงที่สุดในการเย็บด้วยมือ ใช้เย็บตะเข็บเสื้อผ้าแทนจักรเย็บผ้า ซ่อมแซมรอยขาด หรือติดซิป',
      threadTip: 'ใช้ด้ายสีเดียวกับผ้า ฝีเข็มแต่ละช่วงควรสั้นและสม่ำเสมอ (ประมาณ 2–3 มม.) เพื่อความแน่นหนาและเรียบเนียน',
      steps: [
        'แทงเข็มขึ้นจากด้านล่างที่จุด A (ห่างจากริมขวา 1 ช่วงฝีเข็ม)',
        'แทงเข็มย้อนถอยหลังไปทางขวาลงที่จุดเริ่มต้น (จุด 0) แล้วดึงด้ายให้ตึงเกิดฝีเข็มแรก',
        'แทงเข็มจากด้านล่างทะลุขึ้นมาทางซ้ายที่จุด B (ห่างจากจุด A ไปข้างหน้า 1 ช่วงฝีเข็ม)',
        'แทงเข็มย้อนถอยหลังลงไปในรูเดิมของจุด A ทำให้เส้นด้ายด้านบนเรียงต่อกันเป็นเส้นตรงไร้ช่องว่าง',
        'ทำซ้ำโดยแทงทะลุไปข้างหน้า 1 ช่วง แล้วแทงย้อนลงรูเดิมด้านหลังจนสุดแนว จากนั้นผูกปมด้านหลังผ้า'
      ],
      frontStitches: [
        { x1: 525, x2: 565 },
        { x1: 485, x2: 525 },
        { x1: 445, x2: 485 },
        { x1: 405, x2: 445 },
        { x1: 365, x2: 405 },
        { x1: 325, x2: 365 }
      ],
      backStitches: [
        { x1: 565, x2: 485 },
        { x1: 525, x2: 445 },
        { x1: 485, x2: 405 },
        { x1: 445, x2: 365 },
        { x1: 405, x2: 325 }
      ],
      needlePos: [
        { x: 525, y: 155, dir: 'up' },
        { x: 565, y: 175, dir: 'down' },
        { x: 485, y: 155, dir: 'up' },
        { x: 525, y: 175, dir: 'down' },
        { x: 445, y: 155, dir: 'up' },
        { x: 325, y: 175, dir: 'down' }
      ]
    },
    slipstitch: {
      name: 'การสอยซ่อนด้าย (Slip Stitch / Blind Hem)',
      english: 'Slip Stitch (Invisible Hemming)',
      purpose: 'ใช้สอยชายกระโปรง ชายกางเกง ปลายแขนเสื้อ หรือริมผ้าเช็ดหน้า เพื่อให้ชายผ้าติดแน่นโดยมองไม่เห็นรอยด้ายด้านหน้า',
      threadTip: 'เวลาสะกิดผ้าชั้นล่าง ให้เกี่ยวเส้นใยผ้าเพียง 1–2 เส้น (อย่าแทงทะลุลึก) จะช่วยให้ด้านหน้าไม่เห็นรอยบุ๋มหรือเส้นด้าย',
      steps: [
        'พับริมผ้าขึ้น 2 ทบให้เรียบร้อย ซ่อนปมด้ายไว้ด้านในสันทบผ้าพับ แล้วแทงเข็มออกจากสันทบพับ',
        'ใช้ปลายเข็มสะกิดเส้นด้ายของผ้าชิ้นล่างตรงจุดที่ตรงกับแนวเข็ม เพียง 1–2 เส้นใย',
        'สอดปลายเข็มกลับเข้าไปในสันทบของผ้าพับ แล้วดันเข็มไปทางซ้ายประมาณ 0.5–0.8 ซม.',
        'ดึงเข็มและด้ายขึ้นเบาๆ (ไม่ดึงตึงจนผ้าจีบ) จะเห็นว่าเส้นด้ายซ่อนอยู่ภายในสันทบผ้า',
        'สะกิดผ้าล่าง 1–2 เส้นสลับกับสอดเข็มในสันทบพับไปเรื่อยๆ จนรอบชายผ้า แล้วผูกปมซ่อนใต้พับ'
      ],
      frontStitches: [
        { x1: 530, x2: 526 },
        { x1: 455, x2: 451 },
        { x1: 380, x2: 376 },
        { x1: 305, x2: 301 },
        { x1: 230, x2: 226 }
      ],
      backStitches: [
        { x1: 530, x2: 455, hiddenFold: true },
        { x1: 455, x2: 380, hiddenFold: true },
        { x1: 380, x2: 305, hiddenFold: true },
        { x1: 305, x2: 230, hiddenFold: true },
        { x1: 230, x2: 165, hiddenFold: true }
      ],
      needlePos: [
        { x: 530, y: 165, dir: 'up' },
        { x: 528, y: 185, dir: 'pick' },
        { x: 455, y: 165, dir: 'fold' },
        { x: 453, y: 185, dir: 'pick' },
        { x: 380, y: 165, dir: 'fold' },
        { x: 228, y: 185, dir: 'pick' }
      ]
    }
  };

  // ==========================================
  // 3. STATE & CANVAS RENDERER
  // ==========================================
  let currentStitchKey = 'basting_even';
  let currentStep = 0;
  let showBackSide = false;
  let autoTimer = null;

  const stitchCanvas = document.getElementById('stitchCanvas');
  const ctx = stitchCanvas.getContext('2d');
  const stitchTag = document.getElementById('stitchTag');
  const stepBadge = document.getElementById('stepBadge');
  const stepInstructionBox = document.getElementById('stepInstructionBox');
  const techniqueDetailsCard = document.getElementById('techniqueDetailsCard');

  function renderInspector() {
    const data = stitchData[currentStitchKey];
    stitchTag.textContent = `เทคนิค: ${data.name}`;

    techniqueDetailsCard.innerHTML = `
      <div class="card-kicker">${data.english}</div>
      <h2>${data.name}</h2>
      <div class="detail-block">
        <h4>วัตถุประสงค์การใช้งาน</h4>
        <p>${data.purpose}</p>
      </div>
      <div class="detail-block">
        <h4>เทคนิคการเลือกด้ายและน้ำหนักมือ</h4>
        <p>${data.threadTip}</p>
      </div>
      <div class="detail-block">
        <h4>ลำดับขั้นตอนการปฏิบัติ (5 ขั้นตอน)</h4>
        <ul>
          ${data.steps.map((s, idx) => `<li style="margin-bottom:5px; ${idx + 1 === currentStep ? 'color:var(--accent); font-weight:bold;' : ''}">${s}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  function updateStepUI() {
    const data = stitchData[currentStitchKey];
    const maxSteps = data.frontStitches.length;
    stepBadge.textContent = `ฝีเข็มที่ ${currentStep} / ${maxSteps} (${showBackSide ? 'ด้านหลังผ้า' : 'ด้านหน้าผ้า'})`;

    if (currentStep === 0) {
      stepInstructionBox.innerHTML = `<strong>พร้อมเริ่มต้น:</strong> กดปุ่ม <strong>"▶ เย็บขั้นถัดไป"</strong> เพื่อดูจังหวะการแทงเข็มและการเดินเส้นด้ายทีละฝีเข็ม`;
    } else {
      const stepText = data.steps[Math.min(currentStep - 1, data.steps.length - 1)];
      stepInstructionBox.innerHTML = `<strong>จังหวะที่ ${currentStep}:</strong> ${stepText}`;
    }

    renderInspector();
    drawCanvas();
  }

  function drawCanvas() {
    const w = stitchCanvas.width;
    const h = stitchCanvas.height;
    ctx.clearRect(0, 0, w, h);

    const data = stitchData[currentStitchKey];
    const isLight = document.documentElement.getAttribute('data-theme') === 'titanium';

    // 1. วาดผืนผ้า (Fabric Base)
    const fabX = 50;
    const fabY = 75;
    const fabW = 560;
    const fabH = 195;

    ctx.fillStyle = showBackSide
      ? (isLight ? '#cbd5e1' : '#1e293b')
      : (isLight ? '#e2e8f0' : '#0f1f3d');
    ctx.beginPath();
    ctx.roundRect(fabX, fabY, fabW, fabH, 12);
    ctx.fill();

    ctx.strokeStyle = isLight ? '#64748b' : '#38bdf8';
    ctx.lineWidth = 2;
    ctx.stroke();

    // ลายทอผ้า (Weave Texture)
    ctx.strokeStyle = isLight ? 'rgba(15,23,42,0.06)' : 'rgba(255,255,255,0.04)';
    ctx.lineWidth = 1;
    for (let x = fabX + 16; x < fabX + fabW; x += 16) {
      ctx.beginPath();
      ctx.moveTo(x, fabY);
      ctx.lineTo(x, fabY + fabH);
      ctx.stroke();
    }
    for (let y = fabY + 16; y < fabY + fabH; y += 16) {
      ctx.beginPath();
      ctx.moveTo(fabX, y);
      ctx.lineTo(fabX + fabW, y);
      ctx.stroke();
    }

    // ถ้าเป็น "การสอยซ่อนด้าย" วาดแถบพับชายผ้า (Hem Fold)
    if (currentStitchKey === 'slipstitch') {
      ctx.fillStyle = isLight ? 'rgba(2,132,199,0.14)' : 'rgba(56,189,248,0.14)';
      ctx.fillRect(fabX, fabY, fabW, 92);
      ctx.strokeStyle = '#38bdf8';
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(fabX, fabY + 92);
      ctx.lineTo(fabX + fabW, fabY + 92);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('▲ ส่วนพับชายผ้า (สันทบผ้าพับ)', fabX + 14, fabY + 24);
      ctx.fillText('▼ ตัวผ้าชิ้นล่าง (สะกิดเพียง 1–2 เส้นใย)', fabX + 14, fabY + 180);
    }

    // ป้ายกำกับด้านผ้า & ทิศทางการเย็บ (ขวา -> ซ้าย)
    ctx.fillStyle = isLight ? '#0f172a' : '#f8fafc';
    ctx.font = 'bold 13px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(
      showBackSide ? 'มุมมอง: ด้านหลังผ้า (ด้านผิด / Wrong Side)' : 'มุมมอง: ด้านหน้าผ้า (ด้านถูก / Right Side)',
      fabX,
      54
    );

    ctx.textAlign = 'right';
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('ทิศทางการเย็บ: ขวา ◀━━ ซ้าย', fabX + fabW, 54);

    // แนวเส้นเนา/เส้นเย็บสมมติ
    const seamY = 168;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(fabX + 20, seamY);
    ctx.lineTo(fabX + fabW - 20, seamY);
    ctx.stroke();
    ctx.setLineDash([]);

    // 2. วาดเส้นด้ายตามจำนวนฝีเข็ม (currentStep)
    const threadColor = isLight ? '#db2777' : '#f472b6';
    const frontList = data.frontStitches.slice(0, currentStep);
    const backList = data.backStitches.slice(0, currentStep);

    if (!showBackSide) {
      // วาดรอยด้ายใต้ผ้าเป็นเส้นประจางๆ
      ctx.strokeStyle = 'rgba(244, 114, 182, 0.25)';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([4, 4]);
      backList.forEach(st => {
        ctx.beginPath();
        ctx.moveTo(st.x1, seamY + 5);
        ctx.lineTo(st.x2, seamY + 5);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // วาดเส้นด้ายบนหน้าผ้าชัดเจน
      ctx.strokeStyle = threadColor;
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      frontList.forEach(st => {
        ctx.beginPath();
        ctx.moveTo(st.x1, seamY);
        ctx.lineTo(st.x2, seamY);
        ctx.stroke();

        // จุดรูเข็ม
        drawPinHole(st.x1, seamY);
        drawPinHole(st.x2, seamY);
      });
    } else {
      // มุมมองด้านหลังผ้า (แสดงเส้นด้ายด้านหลังเด่นชัด)
      ctx.strokeStyle = threadColor;
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      backList.forEach(st => {
        ctx.beginPath();
        ctx.moveTo(st.x1, seamY);
        ctx.lineTo(st.x2, seamY - (st.hiddenFold ? 14 : 0));
        ctx.stroke();

        drawPinHole(st.x1, seamY);
        drawPinHole(st.x2, seamY);
      });
    }

    // 3. วาดเข็มเย็บผ้า ณ ตำแหน่งปัจจุบัน
    const nIdx = Math.min(currentStep, data.needlePos.length - 1);
    const nPos = data.needlePos[nIdx];
    drawNeedle(nPos.x, nPos.y, nPos.dir);

    // Legend ด้านล่าง Canvas
    ctx.fillStyle = isLight ? '#334155' : '#94a3b8';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('● เส้นทึบสีชมพู = เส้นด้ายที่ปรากฏบนด้านที่มอง   |   --- เส้นประจาง = เส้นด้ายที่ซ่อนอยู่ด้านตรงข้าม', fabX, 305);
  }

  function drawPinHole(x, y) {
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(x, y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawNeedle(x, y, dir) {
    ctx.save();
    ctx.translate(x, y);
    const angle = dir === 'down' ? 0.55 : -0.65;
    ctx.rotate(angle);

    // ตัวเข็มโลหะ
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(44, -26);
    ctx.stroke();

    // รูเข็มและหางด้าย
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(36, -24, 6, 3);

    ctx.strokeStyle = '#f472b6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(40, -23);
    ctx.quadraticCurveTo(60, -10, 52, 16);
    ctx.stroke();

    ctx.restore();
  }

  // ==========================================
  // 4. EVENT CONTROLS
  // ==========================================
  document.querySelectorAll('.st-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      stopAutoPlay();
      document.querySelectorAll('.st-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentStitchKey = btn.dataset.stitch;
      currentStep = 0;
      updateStepUI();
    });
  });

  document.getElementById('nextStepBtn').addEventListener('click', () => {
    stopAutoPlay();
    const maxSteps = stitchData[currentStitchKey].frontStitches.length;
    currentStep = currentStep < maxSteps ? currentStep + 1 : 0;
    updateStepUI();
  });

  const autoPlayBtn = document.getElementById('autoPlayBtn');
  function stopAutoPlay() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
    autoPlayBtn.textContent = '▶▶ เล่นอัตโนมัติ';
  }

  autoPlayBtn.addEventListener('click', () => {
    if (autoTimer) {
      stopAutoPlay();
      return;
    }
    autoPlayBtn.textContent = '❚❚ หยุดชั่วคราว';
    autoTimer = setInterval(() => {
      const maxSteps = stitchData[currentStitchKey].frontStitches.length;
      currentStep = currentStep < maxSteps ? currentStep + 1 : 0;
      updateStepUI();
    }, 900);
  });

  document.getElementById('flipSideBtn').addEventListener('click', (e) => {
    showBackSide = !showBackSide;
    e.target.textContent = showBackSide ? '🔄 กลับดูด้านหน้าผ้า' : '🔄 พลิกดูด้านหลังผ้า';
    updateStepUI();
  });

  document.getElementById('resetStitchBtn').addEventListener('click', () => {
    stopAutoPlay();
    currentStep = 0;
    updateStepUI();
  });

  // ==========================================
  // 5. แบบทดสอบสถานการณ์ (6 ข้อ)
  // ==========================================
  const quizItems = [
    {
      q: '1. นักเรียนต้องการยึดตะเข็บกระโปรง 2 ชิ้นให้ตรงกันชั่วคราวก่อนนำไปเย็บจักร ควรเลือกใช้วิธีใด?',
      opts: ['การเนา (Basting)', 'การด้นถอยหลัง (Backstitch)', 'การสอยซ่อนด้าย (Slip Stitch)', 'การเย็บแบบลูกโซ่'],
      ans: 0,
      exp: 'ถูกต้อง: การเนาเป็นการเย็บชั่วคราวด้วยฝีเข็มห่างเพื่อยึดผ้าให้ตรงแนว และสามารถเลาะออกได้ง่ายหลังเย็บจักรเสร็จ'
    },
    {
      q: '2. ตะเข็บเป้ากางเกงนักเรียนปริขาดและไม่มีจักรเย็บผ้า ควรซ่อมแซมด้วยวิธีใดจึงจะแข็งแรงทนทานที่สุด?',
      opts: ['การเนาเท่ากัน', 'การเนาไม่เท่ากัน', 'การด้นถอยหลัง', 'การสอยพันริม'],
      ans: 2,
      exp: 'ถูกต้อง: การด้นถอยหลังให้ฝีเข็มเรียงต่อกันแน่นหนาคล้ายฝีเข็มจักร สามารถรับแรงดึงบริเวณเป้ากางเกงได้ดีที่สุด'
    },
    {
      q: '3. การพับเก็บชายกระโปรงนักเรียนหรือชายกางเกงสแล็ค โดยไม่ต้องการให้เห็นรอยเส้นด้ายด้านนอก ควรใช้วิธีใด?',
      opts: ['การด้นตะลุย', 'การสอยซ่อนด้าย', 'การเนาไม่เท่ากัน', 'การคัทเวิร์ค'],
      ans: 1,
      exp: 'ถูกต้อง: การสอยซ่อนด้ายจะสะกิดเส้นด้ายผ้าด้านล่างเพียง 1–2 เส้นแล้วสอดเข็มซ่อนในสันทบผ้าพับ ทำให้มองไม่เห็นรอยด้ายด้านหน้า'
    },
    {
      q: '4. เหตุใดในการเนาผ้าจึงนิยมใช้ด้ายสีตัดกับสีของผ้าที่จะเย็บ?',
      opts: ['เพื่อให้ลวดลายสวยงาม', 'เพื่อให้มองเห็นแนวเส้นด้ายและเลาะออกได้ง่ายไม่หลงเหลือ', 'เพราะด้ายสีตัดกันมีความเหนียวมากกว่า', 'เพื่อป้องกันผ้าหดตัว'],
      ans: 1,
      exp: 'ถูกต้อง: การเนาต้องเลาะด้ายออกเมื่อเย็บจริงเสร็จ ด้ายสีตัดกับผ้าจะช่วยให้มองเห็นและดึงออกได้ครบทุกเส้น'
    },
    {
      q: '5. ข้อใดอธิบายลักษณะของ "การด้นถอยหลัง" ได้ถูกต้อง?',
      opts: ['แทงเข็มไปข้างหน้าเป็นช่วงยาวสลับสั้น', 'แทงเข็มย้อนกลับลงรูเดิมด้านหลัง แล้วแทงทะลุไปข้างหน้า 2 ช่วง', 'สะกิดผ้าล่าง 1 เส้นแล้วสอดในสันทบพับ', 'แทงเข็มขึ้นลงในรูเดิมซ้ำๆ'],
      ans: 1,
      exp: 'ถูกต้อง: การแทงเข็มย้อนลงรูเดิมด้านหลังทำให้ด้านหน้าเกิดเส้นด้ายต่อเนื่องไม่มีช่องว่าง'
    },
    {
      q: '6. เมื่อเย็บผ้าด้วยมือจนสุดแนวแล้ว ขั้นตอนสุดท้ายก่อนตัดด้ายคือข้อใด?',
      opts: ['ดึงเข็มออกแล้วตัดด้ายทันที', 'แทงเข็มสะกิดผ้าซ้ำที่เดิม 2 ครั้ง คล้องด้ายผูกปมให้แน่นแล้วจึงตัด', 'จุดไฟลนปลายด้าย', 'มัดปมไว้ด้านหน้าของผ้า'],
      ans: 1,
      exp: 'ถูกต้อง: การผูกปมย้ำที่เดิมด้านหลังผ้า 2 ครั้งช่วยล็อกไม่ให้ฝีเข็มที่เย็บไว้หลุดรุ่ย'
    }
  ];

  const quizContainer = document.getElementById('quizContainer');
  const quizScoreBadge = document.getElementById('quizScoreBadge');
  let quizScore = 0;

  quizItems.forEach((item, qIdx) => {
    const box = document.createElement('div');
    box.className = 'quiz-item';

    const qTitle = document.createElement('div');
    qTitle.className = 'quiz-q';
    qTitle.textContent = item.q;
    box.appendChild(qTitle);

    const optsDiv = document.createElement('div');
    optsDiv.className = 'quiz-opts';

    const expDiv = document.createElement('div');
    expDiv.className = 'quiz-exp hidden';
    expDiv.textContent = item.exp;

    item.opts.forEach((optText, oIdx) => {
      const btn = document.createElement('button');
      btn.className = 'q-opt';
      btn.textContent = optText;
      btn.addEventListener('click', () => {
        if (box.dataset.answered === '1') return;
        box.dataset.answered = '1';

        const allBtns = optsDiv.querySelectorAll('.q-opt');
        allBtns[item.ans].classList.add('correct');
        if (oIdx === item.ans) {
          quizScore++;
          quizScoreBadge.textContent = `คะแนน: ${quizScore} / ${quizItems.length}`;
        } else {
          btn.classList.add('wrong');
        }
        expDiv.classList.remove('hidden');
      });
      optsDiv.appendChild(btn);
    });

    box.appendChild(optsDiv);
    box.appendChild(expDiv);
    quizContainer.appendChild(box);
  });

  // สลับโหมด
  const modeTabs = document.querySelectorAll('.m-tab');
  const modeSections = document.querySelectorAll('.mode-section');
  modeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      modeTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const target = 'mode-' + tab.dataset.mode;
      modeSections.forEach(sec => sec.classList.toggle('hidden', sec.id !== target));
    });
  });

  // เริ่มต้นทำงาน
  applyTheme(currentThemeIdx);
  updateStepUI();
});
