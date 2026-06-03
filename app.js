// State Management for Aura Precision wealth dashboard
const state = {
  balances: {
    liquidAssets: 1248590.20,
    creditLimit: 75000.00,
    managedPortfolio: 3489120.55
  },
  transactions: [
    { id: 'tx_001', description: 'Zurich Bullion Vault Refinancing', date: '2026-06-02', category: 'Commodities', status: 'Completed', type: 'outflow', reference: 'CH-SWIFT-9031', amount: 150000.00 },
    { id: 'tx_002', description: 'Genevieve Black Dividend Settlement', date: '2026-05-28', category: 'Trust Disbursement', status: 'Completed', type: 'inflow', reference: 'CH-INCOMING-8812', amount: 45000.00 },
    { id: 'tx_003', description: 'Vanguard Advisory Trust Allocation', date: '2026-05-20', category: 'Asset Management', status: 'Completed', type: 'outflow', reference: 'CH-SWIFT-4938', amount: 80000.00 },
    { id: 'tx_004', description: 'Julius Sterling Private Fund Dividend', date: '2026-05-15', category: 'Equity Inflow', status: 'Completed', type: 'inflow', reference: 'US-WIRE-1044', amount: 24500.00 },
    { id: 'tx_005', description: 'Gstaad Estate Operations Retainer', date: '2026-05-10', category: 'Real Estate', status: 'Completed', type: 'outflow', reference: 'CH-SWIFT-1209', amount: 12500.00 },
    { id: 'tx_006', description: 'Apex Growth Equity Distribution', date: '2026-05-02', category: 'Equity Inflow', status: 'Completed', type: 'inflow', reference: 'CH-INCOMING-7711', amount: 98000.00 }
  ],
  cards: {
    mainCard: {
      number: '4000 1290 8820 9012',
      holder: 'Alexander Black',
      expiry: '08/31',
      isLocked: false,
      intlEnabled: true,
      atmEnabled: true,
      webEnabled: true,
      limit: 75000
    }
  },
  chartData: {
    growth: [1150000, 1180000, 1160000, 1210000, 1230000, 1248590],
    balance: [1200000, 1205000, 1195000, 1220000, 1222000, 1240000],
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
  },
  pendingTransfer: null
};

// SVG Icon Helper utilizing DOMParser to avoid innerHTML assignments
function createTxIcon(type) {
  const svgString = type === 'inflow' 
    ? `<svg style="width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2" viewBox="0 0 24 24"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`
    : `<svg style="width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2" viewBox="0 0 24 24"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>`;
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgString, 'image/svg+xml');
  return doc.documentElement;
}

// Format Currency
function formatCurrency(val) {
  return '$' + val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Display Toast Alert
function showToast(message, type = 'success') {
  const toast = document.getElementById('app-toast-alert');
  const messageLbl = document.getElementById('toast-message-lbl');
  const iconBox = document.getElementById('toast-icon-box');
  
  messageLbl.textContent = message;
  iconBox.replaceChildren();
  
  // Custom secure svg creation for toasts
  let svgString = '';
  if (type === 'success') {
    svgString = `<svg class="toast-icon success" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`;
  } else if (type === 'error') {
    svgString = `<svg class="toast-icon error" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;
  } else {
    svgString = `<svg class="toast-icon info" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
  }
  
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgString, 'image/svg+xml');
  iconBox.appendChild(doc.documentElement);
  
  toast.classList.add('active');
  setTimeout(() => {
    toast.classList.remove('active');
  }, 4000);
}

// Routing / View Switching System
function switchView(viewId) {
  const views = document.querySelectorAll('.app-view');
  views.forEach(v => v.classList.remove('active'));

  const activeView = document.getElementById(`view-${viewId}`);
  if (activeView) {
    activeView.classList.add('active');
  }

  // Update navigation items state
  const navItems = document.querySelectorAll('.nav-links .nav-item');
  navItems.forEach(item => {
    item.classList.remove('active');
    if (item.id === `nav-${viewId}`) {
      item.classList.add('active');
    }
  });

  window.scrollTo(0, 0);
  
  // Re-draw SVGs to ensure correct rendering size
  if (viewId === 'overview') {
    drawOverviewChart();
  } else if (viewId === 'analytics') {
    drawLargeAnalyticsChart();
  }
}

// Render dynamic dashboard balances
function updateBalancesUI() {
  document.getElementById('total-assets-value').textContent = formatCurrency(state.balances.liquidAssets);
  document.getElementById('credit-limit-value').textContent = formatCurrency(state.balances.creditLimit);
  document.getElementById('portfolio-value').textContent = formatCurrency(state.balances.managedPortfolio);
}

// Draw dynamic vector charts
function drawOverviewChart() {
  const svg = document.getElementById('overview-chart-canvas');
  if (!svg) return;

  const dataG = state.chartData.growth;
  const dataB = state.chartData.balance;
  
  // Calculate bounds
  const minVal = 1100000;
  const maxVal = 1300000;
  const height = 240;
  const width = 700;
  const padding = 20;

  // Map values to coordinates
  const pointsG = dataG.map((val, index) => {
    const x = padding + (index * (width - 2 * padding)) / (dataG.length - 1);
    const y = height - padding - ((val - minVal) * (height - 2 * padding)) / (maxVal - minVal);
    return `${x},${y}`;
  });

  const pointsB = dataB.map((val, index) => {
    const x = padding + (index * (width - 2 * padding)) / (dataB.length - 1);
    const y = height - padding - ((val - minVal) * (height - 2 * padding)) / (maxVal - minVal);
    return `${x},${y}`;
  });

  const pathG = document.getElementById('chart-growth-line');
  const pathB = document.getElementById('chart-balance-line');

  if (pathG) pathG.setAttribute('d', `M ${pointsG.join(' L ')}`);
  if (pathB) pathB.setAttribute('d', `M ${pointsB.join(' L ')}`);

  // Interactive mouse tracking tooltip setup
  setupChartHoverTracking(svg, 'chart-tooltip-bubble', dataG, minVal, maxVal, width, height, padding);
}

function drawLargeAnalyticsChart() {
  const svg = document.getElementById('analytics-large-chart-canvas');
  if (!svg) return;

  const dataG = state.chartData.growth;
  const dataB = state.chartData.balance;
  
  const minVal = 1100000;
  const maxVal = 1300000;
  const height = 320;
  const width = 1000;
  const padding = 30;

  const pointsG = dataG.map((val, index) => {
    const x = padding + (index * (width - 2 * padding)) / (dataG.length - 1);
    const y = height - padding - ((val - minVal) * (height - 2 * padding)) / (maxVal - minVal);
    return `${x},${y}`;
  });

  const pointsB = dataB.map((val, index) => {
    const x = padding + (index * (width - 2 * padding)) / (dataB.length - 1);
    const y = height - padding - ((val - minVal) * (height - 2 * padding)) / (maxVal - minVal);
    return `${x},${y}`;
  });

  const pathG = document.getElementById('analytics-chart-primary');
  const pathB = document.getElementById('analytics-chart-secondary');

  if (pathG) pathG.setAttribute('d', `M ${pointsG.join(' L ')}`);
  if (pathB) pathB.setAttribute('d', `M ${pointsB.join(' L ')}`);

  setupChartHoverTracking(svg, 'analytics-chart-tooltip', dataG, minVal, maxVal, width, height, padding);
}

function setupChartHoverTracking(svg, tooltipId, data, minVal, maxVal, width, height, padding) {
  const tooltip = document.getElementById(tooltipId);
  if (!tooltip) return;

  svg.onmousemove = function(e) {
    const rect = svg.getBoundingClientRect();
    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;
    
    // Scale standard coordinate coordinates
    const scaleX = width / rect.width;
    const svgX = clientX * scaleX;
    
    // Calculate closest index
    const steps = data.length - 1;
    const stepSize = (width - 2 * padding) / steps;
    let closestIndex = Math.round((svgX - padding) / stepSize);
    closestIndex = Math.max(0, Math.min(steps, closestIndex));
    
    // Exact value and coordinates
    const val = data[closestIndex];
    const x = padding + (closestIndex * stepSize) / scaleX;
    const y = (height - padding - ((val - minVal) * (height - 2 * padding)) / (maxVal - minVal)) / scaleX;

    tooltip.style.opacity = '1';
    tooltip.style.left = `${clientX + 10}px`;
    tooltip.style.top = `${clientY - 40}px`;
    tooltip.textContent = `${state.chartData.labels[closestIndex]}: ${formatCurrency(val)}`;
  };

  svg.onmouseleave = function() {
    tooltip.style.opacity = '0';
  };
}

// Render ledger lists (XSS prevention using textContent)
function renderLedger(containerId, list) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.replaceChildren(); // Safe clearing
  
  if (list.length === 0) {
    const emptyRow = document.createElement('div');
    emptyRow.className = 'list-row';
    emptyRow.style.justifyContent = 'center';
    emptyRow.style.padding = '32px';
    
    const textSpan = document.createElement('span');
    textSpan.className = 'body-lg';
    textSpan.style.color = 'var(--on-surface-variant)';
    textSpan.textContent = 'No matching transactions found.';
    
    emptyRow.appendChild(textSpan);
    container.appendChild(emptyRow);
    return;
  }

  list.forEach(tx => {
    const row = document.createElement('div');
    row.className = 'list-row';

    // Detail Col
    const descCol = document.createElement('div');
    descCol.className = 'row-desc';

    const iconDiv = document.createElement('div');
    iconDiv.className = `row-icon ${tx.type === 'inflow' ? 'icon-inflow' : 'icon-outflow'}`;
    iconDiv.appendChild(createTxIcon(tx.type));

    const textDiv = document.createElement('div');
    textDiv.className = 'list-detail';
    
    const descText = document.createElement('div');
    descText.style.fontWeight = '600';
    descText.textContent = tx.description;
    
    const subText = document.createElement('div');
    subText.className = 'list-subtext';
    subText.textContent = `${tx.date} • ${tx.category}`;

    textDiv.appendChild(descText);
    textDiv.appendChild(subText);
    descCol.appendChild(iconDiv);
    descCol.appendChild(textDiv);

    // Type/Status Col
    const typeCol = document.createElement('div');
    typeCol.className = 'list-detail';
    const statusChip = document.createElement('span');
    statusChip.className = `chip ${tx.status === 'Completed' ? 'chip-success' : tx.status === 'Pending' ? 'chip-warning' : 'chip-primary'}`;
    statusChip.textContent = tx.status;
    typeCol.appendChild(statusChip);

    // Reference Col
    const refCol = document.createElement('div');
    refCol.className = 'list-detail mono-tech';
    refCol.textContent = tx.reference;

    // Amount Col
    const valCol = document.createElement('div');
    valCol.className = `list-value mono-tech ${tx.type === 'inflow' ? 'positive' : 'negative'}`;
    valCol.textContent = `${tx.type === 'inflow' ? '+' : '-'}${formatCurrency(tx.amount)}`;

    row.appendChild(descCol);
    row.appendChild(typeCol);
    row.appendChild(refCol);
    row.appendChild(valCol);

    container.appendChild(row);
  });
}

// Filter and sort ledger transactions
function applyLedgerFilters() {
  const query = document.getElementById('ledger-search-input').value.toLowerCase();
  const typeFilter = document.getElementById('ledger-type-select').value;
  const sortBy = document.getElementById('ledger-sort-select').value;

  let filtered = [...state.transactions];

  // Description Search
  if (query) {
    filtered = filtered.filter(tx => tx.description.toLowerCase().includes(query));
  }

  // Type filter
  if (typeFilter !== 'all') {
    filtered = filtered.filter(tx => tx.type === typeFilter);
  }

  // Sorting
  if (sortBy === 'date-desc') {
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  } else if (sortBy === 'date-asc') {
    filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
  } else if (sortBy === 'amount-desc') {
    filtered.sort((a, b) => b.amount - a.amount);
  }

  renderLedger('ledger-list-elements', filtered);
}

// Masking and secure card details ephemeral reveal (PII Masking)
let cardRevealTimeout = null;
function handleCardReveal(revealBtnId, textSpanId, isCardsPage = false) {
  const revealBtn = document.getElementById(revealBtnId);
  const textSpan = document.getElementById(textSpanId);
  if (!revealBtn || !textSpan) return;

  const cardObj = state.cards.mainCard;
  const isCurrentlyMasked = textSpan.textContent.includes('•');

  if (isCurrentlyMasked) {
    // Reveal details securely
    textSpan.textContent = cardObj.number;
    revealBtn.replaceChildren();
    
    // Change eye icon to slash-eye
    const eyeSlash = `<svg style="width: 14px; height: 14px;" viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;
    const doc = new DOMParser().parseFromString(eyeSlash, 'image/svg+xml');
    revealBtn.appendChild(doc.documentElement);
    
    showToast('PII Revealed ephemerally. Auto-masking in 5s.', 'info');

    // Reset previous timer
    if (cardRevealTimeout) clearTimeout(cardRevealTimeout);
    
    cardRevealTimeout = setTimeout(() => {
      // Re-mask card number
      textSpan.textContent = '•••• •••• •••• 9012';
      revealBtn.replaceChildren();
      
      const eyeIcon = `<svg style="width: 14px; height: 14px;" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
      const docMask = new DOMParser().parseFromString(eyeIcon, 'image/svg+xml');
      revealBtn.appendChild(docMask.documentElement);
    }, 5000);
  } else {
    // Manual mask trigger
    if (cardRevealTimeout) clearTimeout(cardRevealTimeout);
    textSpan.textContent = '•••• •••• •••• 9012';
    revealBtn.replaceChildren();
    
    const eyeIcon = `<svg style="width: 14px; height: 14px;" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
    const docMask = new DOMParser().parseFromString(eyeIcon, 'image/svg+xml');
    revealBtn.appendChild(docMask.documentElement);
  }
}

// Modal handling
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
  }
}

// Init Function
document.addEventListener('DOMContentLoaded', () => {
  // Update state UI elements initially
  updateBalancesUI();
  
  // Render transactions ledger previews
  renderLedger('overview-ledger-list', state.transactions.slice(0, 3));
  renderLedger('ledger-list-elements', state.transactions);

  // Initial draw of graphs
  drawOverviewChart();

  // Navigation click listeners
  const routingLinks = [
    { trigger: 'link-overview', view: 'overview' },
    { trigger: 'link-analytics', view: 'analytics' },
    { trigger: 'link-cards', view: 'cards' },
    { trigger: 'link-ledger', view: 'ledger' },
    { trigger: 'link-advisory', view: 'advisory' }
  ];

  routingLinks.forEach(route => {
    const el = document.getElementById(route.trigger);
    if (el) {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        switchView(route.view);
        
        // Mobile sidebar close helper
        document.getElementById('app-sidebar').classList.remove('active');
      });
    }
  });

  // Sidebar toggle for mobile/tablet drawer
  const toggleBtn = document.getElementById('sidebar-toggle-btn');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      document.getElementById('app-sidebar').classList.add('active');
    });
  }

  // Click outside sidebar to close drawer on mobile
  document.addEventListener('click', (e) => {
    const sidebar = document.getElementById('app-sidebar');
    const toggle = document.getElementById('sidebar-toggle-btn');
    if (window.innerWidth <= 800 && sidebar.classList.contains('active')) {
      if (!sidebar.contains(e.target) && !toggle.contains(e.target)) {
        sidebar.classList.remove('active');
      }
    }
  });

  // Overview go-to-ledger button redirect
  const oGoLedger = document.getElementById('overview-go-ledger-btn');
  if (oGoLedger) {
    oGoLedger.addEventListener('click', () => switchView('ledger'));
  }

  // Card details secure toggles listeners
  const ccRevealOverview = document.getElementById('cc-reveal-btn');
  if (ccRevealOverview) {
    ccRevealOverview.addEventListener('click', () => handleCardReveal('cc-reveal-btn', 'cc-number-masked'));
  }

  const ccRevealCardsPage = document.getElementById('cards-page-cc-reveal');
  if (ccRevealCardsPage) {
    ccRevealCardsPage.addEventListener('click', () => handleCardReveal('cards-page-cc-reveal', 'cards-page-cc-number', true));
  }

  // Dynamic quick-transfer custom recipient toggles
  const recipientSelect = document.getElementById('transfer-recipient');
  const customRecipBox = document.getElementById('custom-recipient-container');
  if (recipientSelect && customRecipBox) {
    recipientSelect.addEventListener('change', () => {
      if (recipientSelect.value === 'custom') {
        customRecipBox.style.display = 'flex';
      } else {
        customRecipBox.style.display = 'none';
      }
    });
  }

  // Swift Transfer Execution Setup
  const transferForm = document.getElementById('quick-transfer-form');
  if (transferForm) {
    transferForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const recipientVal = recipientSelect.value;
      const customVal = document.getElementById('transfer-recipient-custom').value;
      const amountVal = parseFloat(document.getElementById('transfer-amount').value);

      if (amountVal <= 0 || isNaN(amountVal)) {
        showToast('Invalid settlement amount.', 'error');
        return;
      }

      if (amountVal > state.balances.liquidAssets) {
        showToast('Insufficient liquid collateral.', 'error');
        return;
      }

      let displayRecipient = '';
      if (recipientVal === 'custom') {
        if (!customVal) {
          showToast('Please enter an IBAN address.', 'error');
          return;
        }
        // Mask custom IBAN for PII safety
        displayRecipient = customVal.length > 8 ? `IBAN: •••• •••• ${customVal.slice(-4)}` : customVal;
      } else {
        const optionText = recipientSelect.options[recipientSelect.selectedIndex].text;
        displayRecipient = optionText;
      }

      // Save transfer details temporarily in state
      state.pendingTransfer = {
        recipient: displayRecipient,
        amount: amountVal
      };

      // Set values inside modal securely
      document.getElementById('modal-field-recipient').textContent = displayRecipient;
      document.getElementById('modal-field-amount').textContent = formatCurrency(amountVal);

      // Open authorizing modal
      openModal('transfer-confirm-modal');
    });
  }

  // Modal Cancel and Close button bindings
  const mCloseBtn = document.getElementById('modal-close-btn');
  if (mCloseBtn) {
    mCloseBtn.addEventListener('click', () => {
      closeModal('transfer-confirm-modal');
      state.pendingTransfer = null;
    });
  }

  const mCancelBtn = document.getElementById('modal-cancel-btn');
  if (mCancelBtn) {
    mCancelBtn.addEventListener('click', () => {
      closeModal('transfer-confirm-modal');
      state.pendingTransfer = null;
    });
  }

  // Modal Confirm Transaction Execution
  const mConfirmBtn = document.getElementById('modal-confirm-btn');
  if (mConfirmBtn) {
    mConfirmBtn.addEventListener('click', () => {
      if (!state.pendingTransfer) return;

      const { recipient, amount } = state.pendingTransfer;

      // Adjust Liquid Assets state balance
      state.balances.liquidAssets -= amount;
      updateBalancesUI();

      // Log transaction record
      const newTx = {
        id: `tx_${Date.now()}`,
        description: `SWIFT: ${recipient}`,
        date: new Date().toISOString().split('T')[0],
        category: 'Outflow Transfer',
        status: 'Pending',
        type: 'outflow',
        reference: `CH-SWIFT-${Math.floor(1000 + Math.random() * 9000)}`,
        amount: amount
      };

      // Insert at head
      state.transactions.unshift(newTx);

      // Refresh listings
      renderLedger('overview-ledger-list', state.transactions.slice(0, 3));
      renderLedger('ledger-list-elements', state.transactions);

      // Add to growth chart data (simulate asset movement)
      state.chartData.growth.push(state.balances.liquidAssets);
      state.chartData.labels.push('Now');
      drawOverviewChart();

      // Reset Quick Transfer Form inputs
      if (transferForm) transferForm.reset();
      if (customRecipBox) customRecipBox.style.display = 'none';

      // Clean up modal states
      closeModal('transfer-confirm-modal');
      state.pendingTransfer = null;

      // Alert toast message
      showToast(`Settled ${formatCurrency(amount)} successfully.`, 'success');
    });
  }

  // Spend limit sliders label dynamics
  const limitSlider = document.getElementById('card-spend-limit');
  const limitLabel = document.getElementById('limit-slider-label');
  if (limitSlider && limitLabel) {
    limitSlider.addEventListener('input', () => {
      const val = parseInt(limitSlider.value);
      limitLabel.textContent = formatCurrency(val).split('.')[0]; // remove decimal cents
    });
  }

  // Card configuration security toggles alerts
  const cardToggles = [
    { id: 'card-lock-toggle', msg: 'Primary Card Locked', alertVal: true },
    { id: 'card-intl-toggle', msg: 'International Transactions Authorized', alertVal: false },
    { id: 'card-controls-lock', msg: 'POS Terminals Locked', alertVal: true },
    { id: 'card-controls-atm', msg: 'ATM Withdrawals Configured', alertVal: false },
    { id: 'card-controls-web', msg: 'Online E-commerce Configured', alertVal: false }
  ];

  cardToggles.forEach(toggleObj => {
    const el = document.getElementById(toggleObj.id);
    if (el) {
      el.addEventListener('change', () => {
        const isChecked = el.checked;
        const msg = isChecked 
          ? (toggleObj.alertVal ? toggleObj.msg : `${toggleObj.msg} enabled`)
          : (toggleObj.alertVal ? `${toggleObj.msg} disabled` : `${toggleObj.msg} disabled`);
        showToast(msg, isChecked ? 'success' : 'info');
      });
    }
  });

  // Reset cards configs button
  const resetCardsBtn = document.getElementById('reset-card-configs-btn');
  if (resetCardsBtn) {
    resetCardsBtn.addEventListener('click', () => {
      // Restore standard card values in UI
      const spendLim = document.getElementById('card-spend-limit');
      if (spendLim) {
        spendLim.value = 75000;
        limitLabel.textContent = '$75,000';
      }
      
      const togglesToReset = [
        { id: 'card-controls-lock', val: false },
        { id: 'card-controls-atm', val: true },
        { id: 'card-controls-web', val: true }
      ];

      togglesToReset.forEach(t => {
        const field = document.getElementById(t.id);
        if (field) field.checked = t.val;
      });

      showToast('Card configuration restored to Elite terms.', 'success');
    });
  }

  // Ledger filter connections
  const ledgerSearch = document.getElementById('ledger-search-input');
  if (ledgerSearch) ledgerSearch.addEventListener('input', applyLedgerFilters);

  const ledgerType = document.getElementById('ledger-type-select');
  if (ledgerType) ledgerType.addEventListener('change', applyLedgerFilters);

  const ledgerSort = document.getElementById('ledger-sort-select');
  if (ledgerSort) ledgerSort.addEventListener('change', applyLedgerFilters);

  // Advisory consult initiate call simulation
  const advCallBtn = document.getElementById('advisory-consult-btn');
  if (advCallBtn) {
    advCallBtn.addEventListener('click', () => {
      showToast('Initiating private voice connection to Zurich Office...', 'info');
      setTimeout(() => {
        showToast('Secure channel established. Ready for verification.', 'success');
      }, 2500);
    });
  }

  // Advisory Booking Submission
  const bookingForm = document.getElementById('advisory-booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const dateVal = document.getElementById('booking-date').value;
      const timeVal = document.getElementById('booking-time').value;
      
      showToast(`Advisory session booked for ${dateVal} in the ${timeVal}.`, 'success');
      bookingForm.reset();
    });
  }

  // Global search mock feedback
  const globSearch = document.getElementById('global-search-input');
  if (globSearch) {
    globSearch.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        const query = globSearch.value.trim();
        if (query) {
          showToast(`Search results for "${query}" completed.`, 'info');
          // Navigate to ledger page with filter applied to mock search relevance
          switchView('ledger');
          if (ledgerSearch) {
            ledgerSearch.value = query;
            applyLedgerFilters();
          }
        }
      }
    });
  }

  // Shortcut pills routing
  const advShortcut = document.getElementById('advisory-shortcut-btn');
  if (advShortcut) {
    advShortcut.addEventListener('click', () => switchView('advisory'));
  }

  const profTrigger = document.getElementById('user-profile-trigger');
  if (profTrigger) {
    profTrigger.addEventListener('click', () => {
      showToast('Alexander Black Profile Settings - Read-Only Node', 'info');
    });
  }
});
