// ===== KALKULATOR WYCEN ELEKTRYCZNYCH - GŁÓWNA LOGIKA =====

// Globalna aplikacja
const app = {
  // Stan aplikacji
  state: {
    currentEstimate: [],
    estimateId: null,
    settings: {
      company: {
        name: 'Visteco Sp. z o.o.',
        nip: '',
        address: '',
        phone: '',
        email: '',
        website: ''
      },
      pricing: {
        materialMarkup: 30,
        laborRate: 80,
        vatRate: 23,
        discount: 0
      }
    },
    currentCategory: null
  },

  // Inicjalizacja
  init() {
    console.log('🚀 Inicjalizacja aplikacji...');
    
    // Załaduj ustawienia
    this.loadSettings();
    
    // Render kategorii
    this.renderCategories();
    
    // Render szablonów
    this.renderTemplates();
    
    // Załaduj historię
    this.renderHistory();
    
    // Event listenery
    this.setupEventListeners();
    
    // Kalkulator kabli
    if (typeof cableCalc !== 'undefined') {
      cableCalc.init();
    }
    
    console.log('✅ Aplikacja gotowa!');
  },

  // Event listeners
  setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', (e) => {
        const page = item.dataset.page;
        this.navigateTo(page);
      });
    });

    // Menu toggle (mobile)
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    if (menuToggle) {
      menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('visible');
      });
    }

    // Material search
    const materialSearch = document.getElementById('materialSearch');
    if (materialSearch) {
      materialSearch.addEventListener('input', (e) => {
        this.filterMaterials(e.target.value);
      });
    }

    // Settings inputs
    this.bindSettingsInputs();
  },

  // Nawigacja
  navigateTo(pageName) {
    // Ukryj wszystkie strony
    document.querySelectorAll('.page').forEach(page => {
      page.classList.remove('active');
    });

    // Pokaż wybraną
    const page = document.getElementById(`page-${pageName}`);
    if (page) {
      page.classList.add('active');
    }

    // Update nav items
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active');
      if (item.dataset.page === pageName) {
        item.classList.add('active');
      }
    });

    // Update page title
    const titles = {
      'new-estimate': 'Nowa wycena',
      'templates': 'Szablony',
      'history': 'Historia',
      'cable-calculator': 'Kalkulator kabli',
      'materials': 'Baza materiałów',
      'company-settings': 'Dane firmy',
      'pricing-settings': 'Ceny i narzuty'
    };
    document.getElementById('pageTitle').textContent = titles[pageName] || 'Wyceny PRO';

    // Zamknij sidebar na mobile
    if (window.innerWidth < 1024) {
      document.getElementById('sidebar').classList.remove('visible');
    }
  },

  // Render kategorii
  renderCategories() {
    const grid = document.getElementById('categoriesGrid');
    if (!grid) return;

    grid.innerHTML = '';
    
    Object.keys(materialsDatabase).forEach(categoryKey => {
      const category = materialsDatabase[categoryKey];
      
      const card = document.createElement('button');
      card.className = 'category-card';
      card.innerHTML = `
        <span class="category-icon">${category.icon}</span>
        <div class="category-name">${category.name}</div>
        <div style="font-size: 12px; opacity: 0.9; margin-top: 4px;">${category.items.length} pozycji</div>
      `;
      
      card.addEventListener('click', () => {
        this.showCategoryMaterials(categoryKey);
      });
      
      grid.appendChild(card);
    });
  },

  // Pokaż materiały z kategorii
  showCategoryMaterials(categoryKey) {
    this.state.currentCategory = categoryKey;
    const category = materialsDatabase[categoryKey];
    
    const card = document.getElementById('materialsCard');
    const title = document.getElementById('categoryTitle');
    const tbody = document.getElementById('materialsTableBody');
    
    title.innerHTML = `${category.icon} ${category.name}`;
    tbody.innerHTML = '';
    
    category.items.forEach(material => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <div class="material-name">${material.name}</div>
          <span class="material-knr">${material.knr}</span>
        </td>
        <td>${material.unit}</td>
        <td class="material-price">${material.price.toFixed(2)} zł</td>
        <td>${material.knr.split(' ').pop()}</td>
        <td>${material.labor} h</td>
        <td>
          <button class="btn btn-primary btn-sm" onclick="app.addToEstimate('${material.id}')">
            + Dodaj
          </button>
        </td>
      `;
      tbody.appendChild(tr);
    });
    
    card.style.display = 'block';
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
  },

  // Dodaj do wyceny
  addToEstimate(materialId) {
    // Znajdź materiał
    let material = null;
    let categoryKey = null;
    
    for (const [key, category] of Object.entries(materialsDatabase)) {
      const found = category.items.find(m => m.id === materialId);
      if (found) {
        material = found;
        categoryKey = key;
        break;
      }
    }
    
    if (!material) {
      this.showToast('Nie znaleziono materiału', 'error');
      return;
    }
    
    // Sprawdź czy już jest w wycenie
    const existing = this.state.currentEstimate.find(item => item.materialId === materialId);
    
    if (existing) {
      existing.quantity += 1;
    } else {
      this.state.currentEstimate.push({
        materialId: material.id,
        name: material.name,
        unit: material.unit,
        price: material.price,
        quantity: 1,
        labor: material.labor,
        knr: material.knr,
        category: categoryKey
      });
    }
    
    this.updateEstimate();
    this.showToast(`Dodano: ${material.name}`, 'success');
  },

  // Usuń z wyceny
  removeFromEstimate(index) {
    this.state.currentEstimate.splice(index, 1);
    this.updateEstimate();
    this.showToast('Usunięto pozycję', 'success');
  },

  // Aktualizuj ilość
  updateQuantity(index, quantity) {
    const qty = parseInt(quantity) || 1;
    if (qty < 1) return;
    
    this.state.currentEstimate[index].quantity = qty;
    this.updateEstimate();
  },

  // Przelicz i wyświetl wycenę
  updateEstimate() {
    const container = document.getElementById('estimateContainer');
    const itemsDiv = document.getElementById('estimateItems');
    const summaryDiv = document.getElementById('estimateSummary');
    
    if (this.state.currentEstimate.length === 0) {
      container.style.display = 'none';
      return;
    }
    
    container.style.display = 'block';
    
    // Renderuj pozycje
    itemsDiv.innerHTML = `
      <div class="estimate-item" style="font-weight: 600; background: var(--bg-main); border-bottom: 2px solid var(--border);">
        <div>Nazwa</div>
        <div>Ilość</div>
        <div>Cena jedn.</div>
        <div>Wartość</div>
        <div>Robocizna</div>
        <div></div>
      </div>
    `;
    
    this.state.currentEstimate.forEach((item, index) => {
      const itemTotal = item.price * item.quantity;
      const laborCost = item.labor * item.quantity * this.state.settings.pricing.laborRate;
      
      const div = document.createElement('div');
      div.className = 'estimate-item';
      div.innerHTML = `
        <div>
          <div style="font-weight: 500;">${item.name}</div>
          <div style="font-size: 12px; color: var(--text-secondary); margin-top: 2px;">${item.knr}</div>
        </div>
        <div>
          <input type="number" class="qty-input" value="${item.quantity}" min="1" 
                 onchange="app.updateQuantity(${index}, this.value)">
          ${item.unit}
        </div>
        <div style="font-weight: 600;">${item.price.toFixed(2)} zł</div>
        <div style="font-weight: 600; color: var(--success);">${itemTotal.toFixed(2)} zł</div>
        <div style="color: var(--text-secondary);">
          ${item.labor}h × ${item.quantity} = ${laborCost.toFixed(2)} zł
        </div>
        <div>
          <button class="remove-btn" onclick="app.removeFromEstimate(${index})">×</button>
        </div>
      `;
      itemsDiv.appendChild(div);
    });
    
    // Oblicz sumy
    const totals = this.calculateTotals();
    
    // Renderuj podsumowanie
    summaryDiv.innerHTML = `
      <div class="summary-row">
        <span class="summary-label">Materiały netto:</span>
        <span class="summary-value">${totals.materialsNet.toFixed(2)} zł</span>
      </div>
      <div class="summary-row">
        <span class="summary-label">Narzut (${this.state.settings.pricing.materialMarkup}%):</span>
        <span class="summary-value">${totals.markup.toFixed(2)} zł</span>
      </div>
      <div class="summary-row">
        <span class="summary-label">Robocizna (${totals.totalLaborHours.toFixed(2)}h × ${this.state.settings.pricing.laborRate} zł/h):</span>
        <span class="summary-value">${totals.labor.toFixed(2)} zł</span>
      </div>
      <div class="summary-row">
        <span class="summary-label">Netto razem:</span>
        <span class="summary-value">${totals.netTotal.toFixed(2)} zł</span>
      </div>
      ${this.state.settings.pricing.discount > 0 ? `
        <div class="summary-row">
          <span class="summary-label">Rabat (${this.state.settings.pricing.discount}%):</span>
          <span class="summary-value" style="color: var(--danger);">-${totals.discount.toFixed(2)} zł</span>
        </div>
      ` : ''}
      <div class="summary-row">
        <span class="summary-label">VAT (${this.state.settings.pricing.vatRate}%):</span>
        <span class="summary-value">${totals.vat.toFixed(2)} zł</span>
      </div>
      <div class="summary-row total">
        <span>SUMA BRUTTO:</span>
        <span>${totals.grossTotal.toFixed(2)} zł</span>
      </div>
    `;
    
    // Scroll do wyceny
    setTimeout(() => {
      container.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }, 100);
  },

  // Oblicz sumy
  calculateTotals() {
    const materialsNet = this.state.currentEstimate.reduce((sum, item) => 
      sum + (item.price * item.quantity), 0
    );
    
    const markup = materialsNet * (this.state.settings.pricing.materialMarkup / 100);
    
    const totalLaborHours = this.state.currentEstimate.reduce((sum, item) => 
      sum + (item.labor * item.quantity), 0
    );
    const labor = totalLaborHours * this.state.settings.pricing.laborRate;
    
    const netTotal = materialsNet + markup + labor;
    
    const discount = netTotal * (this.state.settings.pricing.discount / 100);
    const afterDiscount = netTotal - discount;
    
    const vat = afterDiscount * (this.state.settings.pricing.vatRate / 100);
    const grossTotal = afterDiscount + vat;
    
    return {
      materialsNet,
      markup,
      labor,
      totalLaborHours,
      netTotal,
      discount,
      vat,
      grossTotal
    };
  },

  // Zapisz wycenę
  saveEstimate() {
    if (this.state.currentEstimate.length === 0) {
      this.showToast('Dodaj pozycje do wyceny!', 'error');
      return;
    }
    
    const id = this.state.estimateId || Date.now().toString();
    const totals = this.calculateTotals();
    
    const estimate = {
      id,
      date: new Date().toISOString(),
      items: this.state.currentEstimate,
      totals,
      settings: JSON.parse(JSON.stringify(this.state.settings))
    };
    
    // Zapisz w localStorage
    const estimates = this.getEstimates();
    const existingIndex = estimates.findIndex(e => e.id === id);
    
    if (existingIndex >= 0) {
      estimates[existingIndex] = estimate;
    } else {
      estimates.push(estimate);
    }
    
    localStorage.setItem('estimates', JSON.stringify(estimates));
    this.state.estimateId = id;
    
    this.showToast('Wycena zapisana!', 'success');
    this.renderHistory();
  },

  // Pobierz zapisane wyceny
  getEstimates() {
    try {
      return JSON.parse(localStorage.getItem('estimates') || '[]');
    } catch {
      return [];
    }
  },

  // Wyczyść wycenę
  clearEstimate() {
    if (this.state.currentEstimate.length === 0) return;
    
    if (confirm('Czy na pewno chcesz wyczyścić wycenę?')) {
      this.state.currentEstimate = [];
      this.state.estimateId = null;
      this.updateEstimate();
      this.showToast('Wycena wyczyszczona', 'success');
    }
  },

  // Załaduj wycenę z historii
  loadEstimate(id) {
    const estimates = this.getEstimates();
    const estimate = estimates.find(e => e.id === id);
    
    if (!estimate) {
      this.showToast('Nie znaleziono wyceny', 'error');
      return;
    }
    
    this.state.currentEstimate = estimate.items;
    this.state.estimateId = estimate.id;
    this.updateEstimate();
    this.navigateTo('new-estimate');
    this.showToast('Wczytano wycenę', 'success');
  },

  // Render historii
  renderHistory() {
    const list = document.getElementById('historyList');
    if (!list) return;
    
    const estimates = this.getEstimates().sort((a, b) => 
      new Date(b.date) - new Date(a.date)
    );
    
    if (estimates.length === 0) {
      list.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📋</div>
          <div class="empty-state-text">Brak zapisanych wycen</div>
        </div>
      `;
      return;
    }
    
    list.innerHTML = '';
    
    estimates.forEach(estimate => {
      const date = new Date(estimate.date);
      const dateStr = date.toLocaleDateString('pl-PL', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
      
      const div = document.createElement('div');
      div.className = 'history-item';
      div.innerHTML = `
        <div class="history-header">
          <div>
            <div class="history-date">📅 ${dateStr}</div>
            <div class="history-details">${estimate.items.length} pozycji</div>
          </div>
          <div class="history-total">${estimate.totals.grossTotal.toFixed(2)} zł</div>
        </div>
        <div style="display: flex; gap: 8px; margin-top: 12px;">
          <button class="btn btn-primary btn-sm" onclick="app.loadEstimate('${estimate.id}')">
            📝 Wczytaj
          </button>
          <button class="btn btn-secondary btn-sm" onclick="app.deleteEstimate('${estimate.id}')">
            🗑️ Usuń
          </button>
        </div>
      `;
      list.appendChild(div);
    });
  },

  // Usuń wycenę
  deleteEstimate(id) {
    if (!confirm('Czy na pewno chcesz usunąć tę wycenę?')) return;
    
    const estimates = this.getEstimates().filter(e => e.id !== id);
    localStorage.setItem('estimates', JSON.stringify(estimates));
    this.renderHistory();
    this.showToast('Wycena usunięta', 'success');
  },

  // Render szablonów
  renderTemplates() {
    const grid = document.getElementById('templatesGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    Object.entries(projectTemplates).forEach(([key, template]) => {
      const card = document.createElement('div');
      card.className = 'template-card';
      card.innerHTML = `
        <div class="template-name">${template.name}</div>
        <div class="template-description">${template.description}</div>
        <div class="template-items-count">📦 ${template.items.length} pozycji</div>
      `;
      
      card.addEventListener('click', () => {
        this.loadTemplate(key);
      });
      
      grid.appendChild(card);
    });
  },

  // Załaduj szablon
  loadTemplate(templateKey) {
    const template = projectTemplates[templateKey];
    if (!template) return;
    
    this.state.currentEstimate = [];
    
    template.items.forEach(templateItem => {
      // Znajdź materiał
      for (const category of Object.values(materialsDatabase)) {
        const material = category.items.find(m => m.id === templateItem.materialId);
        if (material) {
          this.state.currentEstimate.push({
            materialId: material.id,
            name: material.name,
            unit: material.unit,
            price: material.price,
            quantity: templateItem.quantity,
            labor: material.labor,
            knr: material.knr
          });
          break;
        }
      }
    });
    
    this.updateEstimate();
    this.navigateTo('new-estimate');
    this.showToast(`Załadowano szablon: ${template.name}`, 'success');
  },

  // Export do Excel
  exportToExcel() {
    if (this.state.currentEstimate.length === 0) {
      this.showToast('Dodaj pozycje do wyceny!', 'error');
      return;
    }
    
    const totals = this.calculateTotals();
    
    // Przygotuj dane
    const data = [];
    
    // Nagłówek
    data.push([this.state.settings.company.name]);
    data.push([`Wycena z dnia: ${new Date().toLocaleDateString('pl-PL')}`]);
    data.push([]);
    
    // Tabela pozycji
    data.push(['Lp.', 'Nazwa', 'Jedn.', 'Ilość', 'Cena jedn.', 'Wartość', 'KNR', 'Robocizna']);
    
    this.state.currentEstimate.forEach((item, index) => {
      const itemTotal = item.price * item.quantity;
      const laborCost = item.labor * item.quantity * this.state.settings.pricing.laborRate;
      
      data.push([
        index + 1,
        item.name,
        item.unit,
        item.quantity,
        `${item.price.toFixed(2)} zł`,
        `${itemTotal.toFixed(2)} zł`,
        item.knr,
        `${laborCost.toFixed(2)} zł`
      ]);
    });
    
    // Podsumowanie
    data.push([]);
    data.push(['', '', '', '', '', 'Materiały netto:', '', `${totals.materialsNet.toFixed(2)} zł`]);
    data.push(['', '', '', '', '', `Narzut (${this.state.settings.pricing.materialMarkup}%):`, '', `${totals.markup.toFixed(2)} zł`]);
    data.push(['', '', '', '', '', 'Robocizna:', '', `${totals.labor.toFixed(2)} zł`]);
    data.push(['', '', '', '', '', 'Netto razem:', '', `${totals.netTotal.toFixed(2)} zł`]);
    if (this.state.settings.pricing.discount > 0) {
      data.push(['', '', '', '', '', `Rabat (${this.state.settings.pricing.discount}%):`, '', `-${totals.discount.toFixed(2)} zł`]);
    }
    data.push(['', '', '', '', '', `VAT (${this.state.settings.pricing.vatRate}%):`, '', `${totals.vat.toFixed(2)} zł`]);
    data.push(['', '', '', '', '', 'SUMA BRUTTO:', '', `${totals.grossTotal.toFixed(2)} zł`]);
    
    // Utwórz workbook
    const ws = XLSX.utils.aoa_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Wycena');
    
    // Pobierz plik
    const date = new Date().toISOString().split('T')[0];
    XLSX.writeFile(wb, `wycena-${date}.xlsx`);
    
    this.showToast('Wyeksportowano do Excel!', 'success');
  },

  // Export do PDF
  exportToPDF() {
    window.print();
    this.showToast('Użyj opcji "Zapisz jako PDF" w oknie drukowania', 'success');
  },

  // Wyślij emailem
  emailEstimate() {
    if (this.state.currentEstimate.length === 0) {
      this.showToast('Dodaj pozycje do wyceny!', 'error');
      return;
    }
    
    const totals = this.calculateTotals();
    
    let body = `Wycena instalacji elektrycznej\n\n`;
    body += `${this.state.settings.company.name}\n`;
    body += `Data: ${new Date().toLocaleDateString('pl-PL')}\n\n`;
    
    body += `Pozycje:\n`;
    this.state.currentEstimate.forEach((item, i) => {
      body += `${i+1}. ${item.name} - ${item.quantity} ${item.unit} × ${item.price} zł = ${(item.price * item.quantity).toFixed(2)} zł\n`;
    });
    
    body += `\nSuma brutto: ${totals.grossTotal.toFixed(2)} zł\n`;
    
    const subject = `Wycena instalacji elektrycznej - ${new Date().toLocaleDateString('pl-PL')}`;
    
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  },

  // Ustawienia
  loadSettings() {
    try {
      const saved = localStorage.getItem('settings');
      if (saved) {
        this.state.settings = JSON.parse(saved);
        this.applySettings();
      }
    } catch (e) {
      console.error('Błąd ładowania ustawień:', e);
    }
  },

  saveSettings() {
    localStorage.setItem('settings', JSON.stringify(this.state.settings));
  },

  applySettings() {
    // Company
    const fields = ['companyName', 'companyNIP', 'companyAddress', 'companyPhone', 'companyEmail', 'companyWebsite'];
    fields.forEach(field => {
      const el = document.getElementById(field);
      const key = field.replace('company', '').toLowerCase();
      if (el && this.state.settings.company[key]) {
        el.value = this.state.settings.company[key];
      }
    });

    // Pricing
    const pricing = ['materialMarkup', 'laborRate', 'vatRate', 'discount'];
    pricing.forEach(field => {
      const el = document.getElementById(field);
      if (el && this.state.settings.pricing[field] !== undefined) {
        el.value = this.state.settings.pricing[field];
      }
    });
  },

  bindSettingsInputs() {
    // Company
    const companyFields = ['companyName', 'companyNIP', 'companyAddress', 'companyPhone', 'companyEmail', 'companyWebsite'];
    companyFields.forEach(field => {
      const el = document.getElementById(field);
      if (el) {
        el.addEventListener('change', () => {
          const key = field.replace('company', '').toLowerCase();
          this.state.settings.company[key] = el.value;
        });
      }
    });

    // Pricing
    const pricingFields = ['materialMarkup', 'laborRate', 'vatRate', 'discount'];
    pricingFields.forEach(field => {
      const el = document.getElementById(field);
      if (el) {
        el.addEventListener('change', () => {
          this.state.settings.pricing[field] = parseFloat(el.value) || 0;
          this.updateEstimate(); // Przelicz na nowo
        });
      }
    });
  },

  saveCompanySettings() {
    this.saveSettings();
    this.showToast('Dane firmy zapisane!', 'success');
  },

  savePricingSettings() {
    this.saveSettings();
    this.updateEstimate(); // Przelicz wycenę
    this.showToast('Ustawienia cen zapisane!', 'success');
  },

  // Filtrowanie materiałów
  filterMaterials(query) {
    if (!query) {
      this.showCategoryMaterials(this.state.currentCategory);
      return;
    }

    const tbody = document.getElementById('materialsTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';
    let found = 0;

    Object.values(materialsDatabase).forEach(category => {
      category.items.forEach(material => {
        if (material.name.toLowerCase().includes(query.toLowerCase()) ||
            material.knr.toLowerCase().includes(query.toLowerCase())) {
          
          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td>
              <div class="material-name">${material.name}</div>
              <span class="material-knr">${material.knr}</span>
            </td>
            <td>${material.unit}</td>
            <td class="material-price">${material.price.toFixed(2)} zł</td>
            <td>${material.knr.split(' ').pop()}</td>
            <td>${material.labor} h</td>
            <td>
              <button class="btn btn-primary btn-sm" onclick="app.addToEstimate('${material.id}')">
                + Dodaj
              </button>
            </td>
          `;
          tbody.appendChild(tr);
          found++;
        }
      });
    });

    document.getElementById('materialsCard').style.display = found > 0 ? 'block' : 'none';
    document.getElementById('categoryTitle').textContent = `Wyniki wyszukiwania (${found})`;
  },

  // Toast notifications
  showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <span class="toast-icon">${type === 'success' ? '✅' : '❌'}</span>
      <span class="toast-message">${message}</span>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
      toast.remove();
    }, 3000);
  },

  // Modal
  showModal(title, body, onConfirm) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = body;
    document.getElementById('modalConfirm').onclick = () => {
      onConfirm();
      this.closeModal();
    };
    document.getElementById('modalOverlay').classList.add('active');
  },

  closeModal() {
    document.getElementById('modalOverlay').classList.remove('active');
  }
};

// ===== KALKULATOR KABLI =====
const cableCalc = {
  canvas: null,
  ctx: null,
  points: [],
  isDrawing: false,
  scale: 10, // 1 piksel = 10cm

  init() {
    this.canvas = document.getElementById('cableCanvas');
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d');
    
    // Responsywność
    const updateSize = () => {
      const container = this.canvas.parentElement;
      this.canvas.width = Math.min(800, container.clientWidth - 48);
      this.canvas.height = 600;
      this.redraw();
    };
    
    updateSize();
    window.addEventListener('resize', updateSize);

    // Event listeners
    this.canvas.addEventListener('click', (e) => this.addPoint(e));
    this.canvas.addEventListener('mousemove', (e) => this.showPreview(e));
  },

  addPoint(e) {
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    this.points.push({ x, y });
    this.redraw();
    this.updateLength();
  },

  showPreview(e) {
    if (this.points.length === 0) return;
    
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    this.redraw();
    
    const lastPoint = this.points[this.points.length - 1];
    
    this.ctx.strokeStyle = '#94a3b8';
    this.ctx.setLineDash([5, 5]);
    this.ctx.beginPath();
    this.ctx.moveTo(lastPoint.x, lastPoint.y);
    this.ctx.lineTo(x, y);
    this.ctx.stroke();
    this.ctx.setLineDash([]);
  },

  redraw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Siatka
    this.ctx.strokeStyle = '#e2e8f0';
    this.ctx.lineWidth = 1;
    
    for (let x = 0; x < this.canvas.width; x += 50) {
      this.ctx.beginPath();
      this.ctx.moveTo(x, 0);
      this.ctx.lineTo(x, this.canvas.height);
      this.ctx.stroke();
    }
    
    for (let y = 0; y < this.canvas.height; y += 50) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(this.canvas.width, y);
      this.ctx.stroke();
    }
    
    // Linie kabla
    if (this.points.length > 1) {
      this.ctx.strokeStyle = '#1e40af';
      this.ctx.lineWidth = 3;
      this.ctx.lineCap = 'round';
      this.ctx.lineJoin = 'round';
      
      this.ctx.beginPath();
      this.ctx.moveTo(this.points[0].x, this.points[0].y);
      
      for (let i = 1; i < this.points.length; i++) {
        this.ctx.lineTo(this.points[i].x, this.points[i].y);
      }
      
      this.ctx.stroke();
    }
    
    // Punkty
    this.points.forEach((point, i) => {
      this.ctx.fillStyle = '#10b981';
      this.ctx.beginPath();
      this.ctx.arc(point.x, point.y, 6, 0, Math.PI * 2);
      this.ctx.fill();
      
      this.ctx.fillStyle = '#0f172a';
      this.ctx.font = '12px Inter';
      this.ctx.fillText(`P${i + 1}`, point.x + 10, point.y - 10);
    });
  },

  updateLength() {
    let totalLength = 0;
    
    for (let i = 1; i < this.points.length; i++) {
      const dx = this.points[i].x - this.points[i-1].x;
      const dy = this.points[i].y - this.points[i-1].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      totalLength += dist;
    }
    
    // Przelicz piksele na metry
    const meters = (totalLength * this.scale / 100).toFixed(2);
    document.getElementById('cableLength').textContent = meters;
  },

  clearCanvas() {
    this.points = [];
    this.redraw();
    this.updateLength();
  },

  undo() {
    this.points.pop();
    this.redraw();
    this.updateLength();
  }
};

// Inicjalizacja po załadowaniu DOM
document.addEventListener('DOMContentLoaded', () => {
  app.init();
});
