// Astra Resource Intelligence Platform - Controller Logic

// 1. Material Intelligence Database
const materialDatabase = {
  lithium: {
    name: "Lithium-Ion Battery",
    icon: "🔋",
    type: "E-Waste / Energy",
    recommendation: {
      action: "Send to Certified Recycler",
      badge: "agency", // diy, sell, agency
      reason: "Lithium Cobalt Oxide chemistry detected. Risk of thermal runaway and toxic heavy metal leakage.",
      envBenefit: "Prevents hazardous leakage. Recovers cobalt, lithium, and copper, mitigating mining impact.",
      safety: "Critical Risk: Avoid manual disassembly. Store in cool, dry, fire-retardant container.",
      economicValue: "₹120"
    },
    score: {
      overall: 78,
      env: 85,
      reusable: 50,
      recovery: 98,
      safety: 30
    },
    recoveryPotential: {
      rate: "98.2%",
      value: "₹240/kg",
      credit: "1.2 kg CO2 Offset"
    },
    valueIntelligence: {
      marketPrice: "₹650 / kg",
      demand: "Very High",
      scarcity: "Critical",
      estRecovery: "₹450 / kg",
      trend: [35, 42, 50, 48, 55, 62, 58, 70, 68, 78] // Price points for sparkline
    },
    opportunity: {
      product: "Refined Cobalt Oxide & Lithium Salts",
      demand: "High",
      score: 84,
      marketOpp: "Electric Vehicle supply chains",
      profitPot: "₹850 / kg raw yield",
      secProduct: "Nickel Sulfate Slurry"
    },
    buyers: [
      { name: "Apex Advanced Materials", rating: "⭐⭐⭐⭐⭐ 4.9", price: "₹670 / kg", verified: true },
      { name: "GreenTech Smelters", rating: "⭐⭐⭐⭐ 4.7", price: "₹650 / kg", verified: true },
      { name: "EcoRecovery Corp", rating: "⭐⭐⭐⭐ 4.5", price: "₹620 / kg", verified: false }
    ],
    collection: "Specialized hazardous transport. Scheduled within 24h."
  },
  copper: {
    name: "Copper Cable",
    icon: "⚡",
    type: "Industrial Scrap",
    recommendation: {
      action: "Direct Sale to Metal Exchange",
      badge: "sell",
      reason: "High-purity industrial grade copper. 100% recyclable with minimal reprocessing energy.",
      envBenefit: "Reduces mining energy footprint by 85% and limits sulfur dioxide emissions.",
      safety: "Low Risk: Safe for manual striping. Standard industrial gloves recommended.",
      economicValue: "₹650"
    },
    score: {
      overall: 96,
      env: 98,
      reusable: 95,
      recovery: 99,
      safety: 90
    },
    recoveryPotential: {
      rate: "99.5%",
      value: "₹680/kg",
      credit: "4.2 kg CO2 Offset"
    },
    valueIntelligence: {
      marketPrice: "₹720 / kg",
      demand: "Very High",
      scarcity: "Medium",
      estRecovery: "₹650 / kg",
      trend: [60, 62, 65, 63, 67, 70, 72, 75, 74, 80]
    },
    opportunity: {
      product: "High-Conductivity Busbars",
      demand: "Very High",
      score: 92,
      marketOpp: "Electrical Infrastructure Grid",
      profitPot: "₹720 / kg refined",
      secProduct: "Secondary Foundry Ingot Stock"
    },
    buyers: [
      { name: "Apex Advanced Materials", rating: "⭐⭐⭐⭐⭐ 4.9", price: "₹680 / kg", verified: true },
      { name: "National Foundry Group", rating: "⭐⭐⭐⭐ 4.8", price: "₹675 / kg", verified: true },
      { name: "Metro Recyclers", rating: "⭐⭐⭐⭐ 4.6", price: "₹650 / kg", verified: false }
    ],
    collection: "Flatbed container pickup. Scheduled within 48h."
  },
  pet: {
    name: "Plastic PET Bottles",
    icon: "🥤",
    type: "Polymer Stream",
    recommendation: {
      action: "Upcycle for Secondary Product",
      badge: "diy",
      reason: "Thermoformable polymer. Readily shreddable and printable at local circular labs.",
      envBenefit: "Prevents ocean pollution and reduces fossil fuel hydrocarbon extraction.",
      safety: "Minimal Risk: Food-grade polymer. Safe for mechanical processing.",
      economicValue: "₹30"
    },
    score: {
      overall: 79,
      env: 75,
      reusable: 82,
      recovery: 85,
      safety: 75
    },
    recoveryPotential: {
      rate: "85.0%",
      value: "₹45/kg",
      credit: "1.8 kg CO2 Offset"
    },
    valueIntelligence: {
      marketPrice: "₹28 / kg",
      demand: "High",
      scarcity: "Low",
      estRecovery: "₹20-30 / kg",
      trend: [18, 20, 22, 21, 23, 25, 24, 27, 26, 30]
    },
    opportunity: {
      product: "Modular Storage Systems",
      demand: "High",
      score: 82,
      marketOpp: "Eco-conscious office interior furniture",
      profitPot: "₹2,400 / modular unit",
      secProduct: "Acoustic Insulation Panels"
    },
    buyers: [
      { name: "PolySphere Textiles", rating: "⭐⭐⭐⭐ 4.8", price: "₹35 / kg", verified: true },
      { name: "CleanPlanet Polymers", rating: "⭐⭐⭐⭐ 4.7", price: "₹30 / kg", verified: true },
      { name: "GreenFiber Industries", rating: "⭐⭐⭐⭐ 4.4", price: "₹28 / kg", verified: false }
    ],
    collection: "Standard municipal bags pickup. Weekly service."
  },
  solar: {
    name: "Solar Panel Core",
    icon: "☀️",
    type: "Silicon Photovoltaic",
    recommendation: {
      action: "Send to Specialized Agency",
      badge: "agency",
      reason: "Intricate layers of silicon cells, copper, and silver grid lines require chemical separation.",
      envBenefit: "Maintains silicon purity in loop, avoiding energy-intensive quartz sand refining.",
      safety: "Medium Risk: Heavy glass panels. Encapsulated heavy metals require certified technicians.",
      economicValue: "₹1,800"
    },
    score: {
      overall: 91,
      env: 92,
      reusable: 80,
      recovery: 95,
      safety: 60
    },
    recoveryPotential: {
      rate: "95.0%",
      value: "₹2,100/unit",
      credit: "12.5 kg CO2 Offset"
    },
    valueIntelligence: {
      marketPrice: "₹2,400 / unit",
      demand: "High",
      scarcity: "High",
      estRecovery: "₹1,800 / unit",
      trend: [70, 75, 74, 82, 80, 88, 86, 92, 90, 96]
    },
    opportunity: {
      product: "High-Purity Silicon Castings",
      demand: "High",
      score: 85,
      marketOpp: "Micro-electronics secondary ingot market",
      profitPot: "₹5,200 / recovered core",
      secProduct: "Silver Paste Paste Extraction"
    },
    buyers: [
      { name: "SolarCycle Technologies", rating: "⭐⭐⭐⭐⭐ 5.0", price: "₹1,950 / unit", verified: true },
      { name: "Heliotron Recovery", rating: "⭐⭐⭐⭐ 4.9", price: "₹1,850 / unit", verified: true },
      { name: "Apex Advanced Materials", rating: "⭐⭐⭐⭐⭐ 4.9", price: "₹1,800 / unit", verified: true }
    ],
    collection: "Specialized fragile logistics transport. Scheduled within 3 days."
  }
};

// 2. Navigation Control
const navItems = document.querySelectorAll('.nav-item');
const pageSections = document.querySelectorAll('.page-section');

navItems.forEach(item => {
  item.addEventListener('click', () => {
    const target = item.getAttribute('data-target');
    
    navItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');
    
    pageSections.forEach(section => {
      section.classList.remove('active');
      if (section.id === target) {
        section.classList.add('active');
      }
    });
  });
});

// 3. Theme Toggle Control (Default Light, Optional Dark)
const themeToggle = document.getElementById('theme-toggle');
const themeIconLight = document.getElementById('theme-icon-light');

// Set light theme as the initial state
document.body.classList.remove('dark-theme');

themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark-theme');
  if (isDark) {
    themeToggle.innerHTML = `
      <svg id="theme-icon-dark" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke-linecap="round"/></svg>
      Light Mode
    `;
  } else {
    themeToggle.innerHTML = `
      <svg id="theme-icon-light" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke-linecap="round"/></svg>
      Dark Mode
    `;
  }
});

// 4. Analysis and Animation Pipeline
const materialCards = document.querySelectorAll('.material-card');
const scannerDisplay = document.getElementById('scanner-display-box');
const scanIcon = document.getElementById('scan-icon');
const scanStatus = document.getElementById('scan-status');
const scanHelpText = document.getElementById('scan-help-text');

const journeyTimelineBlock = document.getElementById('journey-timeline-block');
const dashboardReveal = document.getElementById('dashboard-reveal');

let activeMaterial = null;

materialCards.forEach(card => {
  card.addEventListener('click', () => {
    const matId = card.getAttribute('data-material');
    if (matId && materialDatabase[matId]) {
      materialCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      runAnalysis(matId);
    }
  });
});

// Advanced Input Handlers (Camera & Multi-file)
const fileInput = document.getElementById('file-input');
const browseFilesTrigger = document.getElementById('browse-files-trigger');
const cameraScanTrigger = document.getElementById('camera-scan-trigger');
const dropzone = document.getElementById('scanner-dropzone');

browseFilesTrigger.addEventListener('click', (e) => {
  e.stopPropagation();
  fileInput.click();
});

cameraScanTrigger.addEventListener('click', (e) => {
  e.stopPropagation();
  openCameraModal();
});

dropzone.addEventListener('click', (e) => {
  if (e.target.closest('.dropzone-actions')) return;
  fileInput.click();
});

// Camera Scanner Logic
const cameraModal = document.getElementById('camera-modal');
const closeCameraBtn = document.getElementById('close-camera-btn');
const captureScanBtn = document.getElementById('capture-scan-btn');
const cameraStream = document.getElementById('camera-stream');
const cameraFallback = document.getElementById('camera-fallback');
const cameraStatusText = document.getElementById('camera-status-text');
let activeStream = null;

function openCameraModal() {
  cameraModal.classList.add('active');
  cameraFallback.style.display = 'flex';
  cameraStream.style.display = 'none';
  cameraStatusText.innerText = "Connecting to Optical Lens Stream...";
  
  // Attempt webcam access
  navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
    .then(stream => {
      activeStream = stream;
      cameraStream.srcObject = stream;
      cameraStream.style.display = 'block';
      cameraFallback.style.display = 'none';
    })
    .catch(err => {
      console.warn("Camera access failed, running optical radar simulation.", err);
      cameraStatusText.innerText = "Optical Feed Simulated (Webcam unavailable)";
    });
}

function closeCameraModal() {
  cameraModal.classList.remove('active');
  if (activeStream) {
    activeStream.getTracks().forEach(track => track.stop());
    activeStream = null;
  }
}

closeCameraBtn.addEventListener('click', closeCameraModal);

captureScanBtn.addEventListener('click', () => {
  closeCameraModal();
  const keys = Object.keys(materialDatabase);
  const randKey = keys[Math.floor(Math.random() * keys.length)];
  const matchingCard = document.querySelector(`.material-card[data-material="${randKey}"]`);
  
  if (matchingCard) {
    materialCards.forEach(c => c.classList.remove('active'));
    matchingCard.classList.add('active');
  }
  runAnalysis(randKey);
});

// File Upload Trigger (Single vs Batch)
fileInput.addEventListener('change', (e) => {
  const files = e.target.files;
  if (!files || files.length === 0) return;
  
  if (files.length === 1) {
    const keys = Object.keys(materialDatabase);
    const randKey = keys[Math.floor(Math.random() * keys.length)];
    const matchingCard = document.querySelector(`.material-card[data-material="${randKey}"]`);
    
    if (matchingCard) {
      materialCards.forEach(c => c.classList.remove('active'));
      matchingCard.classList.add('active');
    }
    runAnalysis(randKey);
  } else {
    runBatchAnalysis(files);
  }
});

function runAnalysis(matId) {
  activeMaterial = materialDatabase[matId];
  
  // Hide batch queue panel when running single scan
  document.getElementById('batch-processing-card').style.display = 'none';
  
  // Transition scanner to scanning state
  scannerDisplay.classList.add('scanning');
  scanIcon.innerText = "⚡";
  scanStatus.innerText = `Analyzing Stream: ${activeMaterial.name}`;
  scanHelpText.innerText = "Assessing atomic composition and market indicators...";
  
  // Display journey timeline container
  journeyTimelineBlock.style.display = "block";
  resetJourneyTimeline();
  
  // Hide previous dashboard reveal if any
  dashboardReveal.classList.remove('visible');
  
  // Sequential journey animation flow
  animateJourneySteps(() => {
    // End scanning state
    scannerDisplay.classList.remove('scanning');
    scanIcon.innerText = activeMaterial.icon;
    scanStatus.innerText = "Analysis Complete";
    scanHelpText.innerText = `Identified: ${activeMaterial.name} (Purity verified)`;
    
    // Inject and reveal Bento Dashboard
    populateDashboard(activeMaterial);
  });
}

// Multi-file Batch Queue processor
function runBatchAnalysis(files) {
  journeyTimelineBlock.style.display = 'none';
  const batchCard = document.getElementById('batch-processing-card');
  const batchCountBadge = document.getElementById('batch-count-badge');
  const batchItemsList = document.getElementById('batch-items-list');
  
  batchCard.style.display = 'block';
  batchCountBadge.innerText = `${files.length} Streams Loaded`;
  batchItemsList.innerHTML = '';
  
  dashboardReveal.classList.remove('visible');
  
  const keys = Object.keys(materialDatabase);
  const batchData = [];
  
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const matKey = keys[i % keys.length];
    batchData.push({
      file: file,
      key: matKey,
      material: materialDatabase[matKey],
      progress: 0,
      status: 'pending'
    });
  }

  batchData.forEach((item, index) => {
    const row = document.createElement('div');
    row.className = `batch-item-row`;
    row.id = `batch-item-${index}`;
    row.innerHTML = `
      <div class="batch-item-left">
        <div class="batch-item-status-dot" id="batch-dot-${index}"></div>
        <div class="batch-item-details">
          <span class="batch-item-filename">${item.file.name}</span>
          <span class="batch-item-meta" id="batch-meta-${index}">Queue position: ${index + 1}</span>
        </div>
      </div>
      <div class="batch-item-right">
        <div class="batch-item-progress-container" id="batch-progress-container-${index}" style="display: none;">
          <div class="batch-item-progress-bar" id="batch-progress-bar-${index}"></div>
        </div>
        <span class="batch-item-price-tag" id="batch-price-${index}" style="display: none;">${item.material.recommendation.economicValue}</span>
      </div>
    `;
    
    row.addEventListener('click', () => {
      if (item.status === 'completed') {
        document.querySelectorAll('.batch-item-row').forEach(r => r.classList.remove('active'));
        row.classList.add('active');
        populateDashboard(item.material);
      }
    });
    
    batchItemsList.appendChild(row);
  });
  
  let currentFileIndex = 0;
  
  function processNextFile() {
    if (currentFileIndex >= batchData.length) {
      calculateBatchAggregates(batchData);
      const firstRow = document.getElementById('batch-item-0');
      if (firstRow) {
        firstRow.click();
      }
      return;
    }
    
    const currentItem = batchData[currentFileIndex];
    currentItem.status = 'scanning';
    
    const dot = document.getElementById(`batch-dot-${currentFileIndex}`);
    dot.className = 'batch-item-status-dot scanning';
    
    const meta = document.getElementById(`batch-meta-${currentFileIndex}`);
    meta.innerText = "Analyzing composition...";
    
    const progContainer = document.getElementById(`batch-progress-container-${currentFileIndex}`);
    progContainer.style.display = 'block';
    
    const progBar = document.getElementById(`batch-progress-bar-${currentFileIndex}`);
    
    let progressVal = 0;
    const interval = setInterval(() => {
      progressVal += 10;
      progBar.style.width = `${progressVal}%`;
      
      if (progressVal >= 100) {
        clearInterval(interval);
        
        currentItem.status = 'completed';
        dot.className = 'batch-item-status-dot completed';
        meta.innerText = `Identified: ${currentItem.material.name}`;
        progContainer.style.display = 'none';
        
        const priceTag = document.getElementById(`batch-price-${currentFileIndex}`);
        priceTag.style.display = 'block';
        
        currentFileIndex++;
        processNextFile();
      }
    }, 80);
  }
  
  scannerDisplay.classList.add('scanning');
  scanIcon.innerText = "⚡";
  scanStatus.innerText = "Batch Processing Active";
  scanHelpText.innerText = `Analyzing queue of ${files.length} files...`;
  
  setTimeout(() => {
    scannerDisplay.classList.remove('scanning');
    scanIcon.innerText = "📊";
    scanStatus.innerText = "Queue Finished";
    scanHelpText.innerText = "Select any batch item below to view detailed circular telemetry.";
    processNextFile();
  }, 1000);
}

function calculateBatchAggregates(batchData) {
  let totalValue = 0;
  let scoreSum = 0;
  let totalCO2 = 0;
  let hazardDetected = false;
  
  batchData.forEach(item => {
    const rawVal = item.material.recommendation.economicValue.replace(/[^\d]/g, '');
    totalValue += parseInt(rawVal) || 0;
    scoreSum += item.material.score.overall;
    
    const rawCO2 = item.material.recoveryPotential.credit.replace(/[^\d.]/g, '');
    totalCO2 += parseFloat(rawCO2) || 0;
    
    if (item.key === 'lithium' || item.key === 'solar') {
      hazardDetected = true;
    }
  });
  
  const avgScore = Math.round(scoreSum / batchData.length);
  
  document.getElementById('batch-total-value').innerText = `₹${totalValue}`;
  document.getElementById('batch-avg-score').innerText = `${avgScore} / 100`;
  document.getElementById('batch-total-co2').innerText = `${totalCO2.toFixed(1)} kg`;
  
  const riskEl = document.getElementById('batch-risk-profile');
  if (hazardDetected) {
    riskEl.innerText = "Caution Required";
    riskEl.style.color = 'var(--accent-rose)';
  } else {
    riskEl.innerText = "Optimal";
    riskEl.style.color = 'var(--accent-emerald)';
  }
}

// 5. Journey timeline animations
const journeySteps = ["waste", "analysis", "safety", "value", "recommendation", "impact"];

function resetJourneyTimeline() {
  journeySteps.forEach(step => {
    const el = document.getElementById(`j-step-${step}`);
    el.classList.remove('active', 'completed');
  });
}

function animateJourneySteps(callback) {
  let index = 0;
  
  function nextStep() {
    if (index > 0) {
      const prevEl = document.getElementById(`j-step-${journeySteps[index - 1]}`);
      prevEl.classList.remove('active');
      prevEl.classList.add('completed');
    }
    
    if (index < journeySteps.length) {
      const currentEl = document.getElementById(`j-step-${journeySteps[index]}`);
      currentEl.classList.add('active');
      index++;
      setTimeout(nextStep, 350); // Speed of stepper transitions
    } else {
      setTimeout(callback, 200);
    }
  }
  
  nextStep();
}

// 6. Populate Dashboard Values
function populateDashboard(material) {
  // Decision engine
  document.getElementById('rec-action-title').innerText = material.recommendation.action;
  document.getElementById('rec-reason').innerText = material.recommendation.reason;
  document.getElementById('rec-env-benefit').innerText = material.recommendation.envBenefit;
  document.getElementById('rec-safety').innerText = material.recommendation.safety;
  document.getElementById('rec-economic-val').innerText = material.recommendation.economicValue;
  
  // Option active badge setting
  const optionTypes = ["diy", "sell", "agency"];
  optionTypes.forEach(opt => {
    const badge = document.getElementById(`opt-${opt}`);
    badge.classList.remove('active');
    if (material.recommendation.badge === opt) {
      badge.classList.add('active');
    }
  });

  // Circular economy score
  document.getElementById('circular-score-num').innerText = material.score.overall;
  updateRadialScore(material.score.overall);
  
  // Score metrics progress rows
  const scoreKeys = ["env", "reusable", "recovery", "safety"];
  scoreKeys.forEach(key => {
    document.getElementById(`metric-${key}`).innerText = `${material.score[key]}%`;
    // Delay width change for smooth animation feel
    setTimeout(() => {
      document.getElementById(`fill-${key}`).style.width = `${material.score[key]}%`;
    }, 150);
  });

  // Recovery potential
  document.getElementById('pot-recovery-rate').innerText = material.recoveryPotential.rate;
  document.getElementById('pot-economic-val').innerText = material.recoveryPotential.value;
  document.getElementById('pot-environmental-credit').innerText = material.recoveryPotential.credit;

  // Value intelligence
  document.getElementById('val-market-value').innerText = material.valueIntelligence.marketPrice;
  document.getElementById('val-est-recovery').innerText = material.valueIntelligence.estRecovery;
  
  const demandEl = document.getElementById('val-market-demand');
  demandEl.innerHTML = `
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M5 15l7-7 7 7" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
    ${material.valueIntelligence.demand}
  `;
  demandEl.className = "fin-indicator " + (material.valueIntelligence.demand.includes("Very High") || material.valueIntelligence.demand.includes("High") ? "high" : "medium");

  const scarcityEl = document.getElementById('val-scarcity-level');
  scarcityEl.innerText = material.valueIntelligence.scarcity;
  scarcityEl.className = "fin-indicator " + (material.valueIntelligence.scarcity.includes("Critical") || material.valueIntelligence.scarcity.includes("High") ? "critical" : "medium");

  // Draw Financial Sparkline Chart
  drawSparkline(material.valueIntelligence.trend);

  // Business opportunity
  document.getElementById('opp-potential-product').innerText = material.opportunity.product;
  document.getElementById('opp-score-num').innerText = material.opportunity.score;
  document.getElementById('opp-market-opp').innerText = material.opportunity.marketOpp;
  document.getElementById('opp-profit-pot').innerText = material.opportunity.profitPot;
  document.getElementById('opp-sec-product').innerText = material.opportunity.secProduct;

  // Material Marketplace
  document.getElementById('mkt-collection-services').innerText = material.collection;
  renderMarketplaceBuyers(material.buyers);

  // Display the dashboard panel
  dashboardReveal.classList.add('visible');
}

// 7. Radial Circle Score Animation
function updateRadialScore(score) {
  const circle = document.getElementById('radial-bar');
  const radius = circle.r.baseVal.value;
  const circumference = 2 * Math.PI * radius; // ~439.8
  
  circle.style.strokeDasharray = `${circumference}`;
  const offset = circumference - (score / 100) * circumference;
  
  // Trigger layout refresh for smooth transition
  circle.getBoundingClientRect();
  circle.style.strokeDashoffset = offset;
}

// 8. Custom SVG Sparkline Generator
function drawSparkline(data) {
  const path = document.getElementById('sparkline-path');
  const bg = document.getElementById('sparkline-bg');
  
  const width = 300;
  const height = 100;
  const padding = 10;
  
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  
  const points = data.map((val, index) => {
    const x = padding + (index * (width - 2 * padding)) / (data.length - 1);
    // Invert Y axis for screen coordinate system
    const y = height - padding - ((val - min) * (height - 2 * padding)) / range;
    return { x, y };
  });

  // Build path definition string
  let pathStr = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const cpX = points[i - 1].x + (points[i].x - points[i - 1].x) / 2;
    pathStr += ` C ${cpX} ${points[i - 1].y}, ${cpX} ${points[i].y}, ${points[i].x} ${points[i].y}`;
  }
  
  // Set path
  path.setAttribute('d', pathStr);
  
  // Build background fill path (extending down to bottom of svg container)
  const bgStr = `${pathStr} L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`;
  bg.setAttribute('d', bgStr);
  
  // Reset drawing animation
  path.style.animation = 'none';
  path.getBoundingClientRect(); // trigger reflow
  path.style.animation = 'drawLine 2.5s cubic-bezier(0.16, 1, 0.3, 1) forwards';
}

// 9. Render Marketplace Buyers
function renderMarketplaceBuyers(buyers) {
  const container = document.getElementById('buyers-render-list');
  container.innerHTML = '';
  
  buyers.forEach(buyer => {
    const row = document.createElement('div');
    row.className = 'buyer-row';
    row.innerHTML = `
      <div class="buyer-identity">
        <div class="buyer-logo">🏢</div>
        <div class="buyer-details">
          <span class="buyer-name">${buyer.name}</span>
          <span class="buyer-rating">${buyer.rating}</span>
        </div>
      </div>
      <div class="buyer-valuation">
        <span class="buyer-price">${buyer.price}</span>
        <span class="buyer-verified">${buyer.verified ? 'Verified Bid' : 'Private Bid'}</span>
      </div>
    `;
    container.appendChild(row);
  });
}

// 10. Interactions Alert feedback (Toast Simulation)
function showToast(message) {
  const toast = document.createElement('div');
  toast.style.position = 'fixed';
  toast.style.bottom = '24px';
  toast.style.right = '24px';
  toast.style.backgroundColor = 'var(--text-primary)';
  toast.style.color = 'var(--bg-primary)';
  toast.style.padding = '12px 24px';
  toast.style.borderRadius = '8px';
  toast.style.fontSize = '13px';
  toast.style.fontWeight = '600';
  toast.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
  toast.style.zIndex = '1000';
  toast.style.opacity = '0';
  toast.style.transform = 'translateY(10px)';
  toast.style.transition = 'var(--transition-smooth)';
  
  document.body.appendChild(toast);
  toast.innerText = message;
  
  // Reflow and animate in
  toast.getBoundingClientRect();
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';
  
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => {
      document.body.removeChild(toast);
    }, 400);
  }, 2500);
}

document.getElementById('schedule-pickup-btn').addEventListener('click', () => {
  if (activeMaterial) {
    showToast(`Logistics request submitted for ${activeMaterial.name}. Connecting with verified bidders...`);
  }
});

document.getElementById('direct-trade-btn').addEventListener('click', () => {
  if (activeMaterial) {
    showToast(`Secured trade negotiations initiated for ${activeMaterial.name}.`);
  }
});
