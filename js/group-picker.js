/**
 * Online Stopwatch-inspired Name Picker (Wheel, Slot, Hat, Race)
 * & Random Group Generator — Pre-connected to 8NGS-B2, 9NGS-B1, 9NGS-B2
 */

class GroupPickerStudio {
  constructor() {
    this.mode = 'picker'; // 'picker' | 'groups'
    this.pickerStyle = 'wheel'; // 'wheel' | 'slot' | 'hat' | 'race'
    this.selectedClass = '8NGS-B2';
    this.excludeAbsent = false;
    this.removeWinner = true;
    this.soundEnabled = true;
    this.pool = [];
    this.pickedHistory = [];
    this.lastWinner = null;
    this.isAnimating = false;
    this.wheelAngle = 0;

    // Group generator state
    this.groupClass = '8NGS-B2';
    this.groupExcludeAbsent = false;
    this.splitBy = 'numGroups'; // 'numGroups' | 'groupSize'
    this.groupParam = 6;
    this.markLeader = true;
    this.groups = [];
    this.groupTitles = [];
    this.groupColors = [
      { bg: '#f3e8ff', border: '#9333ea', head: '#7e22ce', text: '#ffffff' },
      { bg: '#dbeafe', border: '#2563eb', head: '#1d4ed8', text: '#ffffff' },
      { bg: '#dcfce7', border: '#16a34a', head: '#15803d', text: '#ffffff' },
      { bg: '#fef3c7', border: '#d97706', head: '#b45309', text: '#ffffff' },
      { bg: '#ffe4e6', border: '#e11d48', head: '#be123c', text: '#ffffff' },
      { bg: '#cffafe', border: '#0891b2', head: '#0e7490', text: '#ffffff' },
      { bg: '#ffedd5', border: '#ea580c', head: '#c2410c', text: '#ffffff' },
      { bg: '#e0e7ff', border: '#4f46e5', head: '#4338ca', text: '#ffffff' },
      { bg: '#fae8ff', border: '#c026d3', head: '#a21caf', text: '#ffffff' },
      { bg: '#ecfccb', border: '#65a30d', head: '#4d7c0f', text: '#ffffff' }
    ];
    this.wheelPalette = [
      '#7c3aed', '#ec4899', '#2563eb', '#10b981',
      '#f59e0b', '#ef4444', '#06b6d4', '#8b5cf6',
      '#f97316', '#14b8a6', '#6366f1', '#84cc16'
    ];
    this.initialized = false;
  }

  esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  init() {
    if (!this.initialized) {
      this.initialized = true;
      this.loadPoolFromClass(this.selectedClass, false);
      const saved = window.appStore && window.appStore.data && window.appStore.data.savedGroups;
      if (saved && saved[this.groupClass] && Array.isArray(saved[this.groupClass].groups)) {
        this.groups = saved[this.groupClass].groups;
        this.groupTitles = saved[this.groupClass].titles || [];
      }
    }
    this.render();
  }

  openMode(modeName, styleName = null, clsName = null) {
    if (modeName) this.mode = modeName;
    if (styleName) this.pickerStyle = styleName;
    if (clsName) {
      this.selectedClass = clsName;
      this.groupClass = clsName;
      this.loadPoolFromClass(clsName, false);
    }
    this.init();
  }

  getClassList() {
    const classes = new Set(((window.appStore && window.appStore.data && window.appStore.data.students) || []).map(s => s.class));
    return classes.size > 0 ? Array.from(classes) : ['8NGS-B2', '9NGS-B1', '9NGS-B2'];
  }

  getStudents(cls, skipAbsent = false) {
    const all = (window.appStore && window.appStore.data && window.appStore.data.students) || [];
    let list = cls === 'ALL' ? all : all.filter(s => s.class === cls);
    if (skipAbsent) {
      const today = new Date().toISOString().slice(0, 10);
      const att = (window.appStore.data.attendance && window.appStore.data.attendance[today]) || {};
      list = list.filter(s => {
        const uid = s.uid || `${s.class}_${s.id}`;
        return att[uid] !== 'A';
      });
    }
    return list;
  }

  loadPoolFromClass(cls, rerender = true) {
    this.selectedClass = cls;
    const students = this.getStudents(cls, this.excludeAbsent);
    this.pool = students.map(s => s.name);
    this.pickedHistory = [];
    this.lastWinner = null;
    if (rerender) this.render();
  }

  toggleExcludeAbsent(checked) {
    this.excludeAbsent = !!checked;
    this.loadPoolFromClass(this.selectedClass, true);
  }

  applyCustomPool() {
    const ta = document.getElementById('gpPoolTextarea');
    if (!ta) return;
    const lines = ta.value.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    this.pool = lines;
    this.lastWinner = null;
    this.render();
    if (window.showNotification) window.showNotification('បានធ្វើបច្ចុប្បន្នភាព', `បញ្ជីឈ្មោះសរុប ${lines.length} នាក់`, 'success');
  }

  clearHistory() {
    this.pickedHistory = [];
    this.render();
  }

  setMode(mode) {
    if (this.isAnimating) return;
    this.mode = mode;
    this.render();
  }

  setPickerStyle(style) {
    if (this.isAnimating) return;
    this.pickerStyle = style;
    this.render();
  }

  playBeep(freq = 720, dur = 0.04, type = 'sine') {
    if (!this.soundEnabled || !window.classroomTools) return;
    window.classroomTools.beep(freq, dur, type);
  }

  celebrate(winnerName) {
    this.lastWinner = winnerName;
    if (this.soundEnabled && window.classroomTools) {
      window.classroomTools.playVictoryTone();
    }
    if (typeof confetti === 'function') {
      confetti({ particleCount: 110, spread: 80, origin: { y: 0.55 } });
    }
    this.pickedHistory.unshift(winnerName);
    if (this.removeWinner) {
      const idx = this.pool.indexOf(winnerName);
      if (idx > -1) this.pool.splice(idx, 1);
    }
    this.renderWinnerBanner(winnerName);
    this.renderPoolSidebar();
    if (this.pickerStyle === 'wheel') this.drawWheel();
  }

  renderWinnerBanner(name) {
    const box = document.getElementById('gpWinnerBanner');
    const txt = document.getElementById('gpWinnerName');
    if (!box || !txt) return;
    if (!name) {
      box.classList.add('hidden');
      return;
    }
    txt.textContent = name;
    box.classList.remove('hidden');
    box.classList.remove('gp-pop');
    void box.offsetWidth;
    box.classList.add('gp-pop');
  }

  toggleFullscreen() {
    const el = document.getElementById('gpStudioShell');
    if (!el) return;
    if (!document.fullscreenElement) {
      if (el.requestFullscreen) el.requestFullscreen();
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
    }
  }

  /* ================== MAIN RENDER ================== */
  render() {
    const root = document.getElementById('groupPickerRoot');
    if (!root) return;

    const classes = this.getClassList();
    const totalAll = ((window.appStore && window.appStore.data && window.appStore.data.students) || []).length;

    root.innerHTML = `
      <div id="gpStudioShell" class="space-y-5 bg-slate-50 dark:bg-slate-900 rounded-2xl">
        <!-- Top Mode Bar -->
        <div class="card-soft p-3 flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" onclick="window.groupPicker.setMode('picker')" class="px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition flex items-center gap-2 ${this.mode === 'picker' ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-purple-50'}">
              <i class="fa-solid fa-dharmachakra"></i> ចាប់ឈ្មោះសិស្ស (Spin Picker)
            </button>
            <button type="button" onclick="window.groupPicker.setMode('groups')" class="px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition flex items-center gap-2 ${this.mode === 'groups' ? 'bg-gradient-to-r from-blue-600 to-emerald-600 text-white shadow-md' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-blue-50'}">
              <i class="fa-solid fa-people-group"></i> ចែកក្រុមសិស្ស (Group Generator)
            </button>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" onclick="window.groupPicker.soundEnabled = !window.groupPicker.soundEnabled; window.groupPicker.render();" class="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-purple-50" title="សំឡេង">
              ${this.soundEnabled ? '🔊 សំឡេង' : '🔇 បិទសំឡេង'}
            </button>
            <button type="button" onclick="window.groupPicker.toggleFullscreen()" class="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-purple-50" title="Fullscreen">
              <i class="fa-solid fa-expand mr-1"></i> Fullscreen
            </button>
          </div>
        </div>

        ${this.mode === 'picker' ? this.renderPickerHTML(classes, totalAll) : this.renderGroupsHTML(classes, totalAll)}
      </div>
    `;

    if (this.mode === 'picker' && this.pickerStyle === 'wheel') {
      this.drawWheel();
    }
    if (this.mode === 'picker' && this.pickerStyle === 'race') {
      this.renderRacePreview();
    }
  }

  /* ================== MODE 1: NAME PICKER ================== */
  renderPickerHTML(classes, totalAll) {
    const styles = [
      { key: 'wheel', icon: '🎡', label: 'កង់បង្វិល (Wheel)' },
      { key: 'slot', icon: '🎰', label: 'ឈ្មោះរំកិល (Reel)' },
      { key: 'hat', icon: '🎩', label: 'មួកវេទមន្ត (Magic Hat)' },
      { key: 'race', icon: '🦆', label: 'ប្រណាំងឈ្មោះ (Race)' }
    ];

    let stageHtml = '';
    if (this.pickerStyle === 'wheel') {
      stageHtml = `
        <div class="relative flex flex-col items-center justify-center py-3">
          <div class="relative flex items-center justify-center">
            <div class="absolute -top-3.5 z-20 w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[26px] border-t-rose-600 drop-shadow-md"></div>
            <canvas id="gpWheelCanvas" width="420" height="420" class="max-w-full rounded-full border-4 border-purple-200 dark:border-purple-700 shadow-xl cursor-pointer" onclick="window.groupPicker.triggerPick()"></canvas>
            <button type="button" onclick="window.groupPicker.triggerPick()" class="absolute w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 text-white font-extrabold text-sm md:text-base shadow-xl border-4 border-white hover:scale-105 active:scale-95 transition z-10">
              SPIN!
            </button>
          </div>
        </div>
      `;
    } else if (this.pickerStyle === 'slot') {
      stageHtml = `
        <div class="flex flex-col items-center justify-center py-8 gap-5">
          <div class="w-full max-w-lg rounded-3xl border-4 border-amber-400 bg-gradient-to-b from-slate-900 via-purple-950 to-slate-900 p-6 shadow-2xl text-center relative overflow-hidden">
            <div class="text-[11px] uppercase tracking-widest text-amber-300 font-bold mb-2">Online Stopwatch · Name Reel</div>
            <div id="gpSlotPrev" class="text-sm text-purple-300/60 h-6 truncate">${this.esc(this.pool[1] || '')}</div>
            <div id="gpSlotMain" class="text-3xl md:text-4xl font-extrabold text-white py-4 px-3 my-1 rounded-2xl bg-white/10 border border-amber-300/40 min-h-[76px] flex items-center justify-center">
              ${this.esc(this.pool[0] || 'គ្មានឈ្មោះសិស្ស')}
            </div>
            <div id="gpSlotNext" class="text-sm text-purple-300/60 h-6 truncate">${this.esc(this.pool[2] || '')}</div>
          </div>
        </div>
      `;
    } else if (this.pickerStyle === 'hat') {
      stageHtml = `
        <div class="flex flex-col items-center justify-center py-8 gap-4">
          <div id="gpHatIcon" class="text-[96px] md:text-[115px] leading-none select-none cursor-pointer transition-transform hover:scale-105" onclick="window.groupPicker.triggerPick()">🎩</div>
          <div id="gpHatCard" class="w-full max-w-md min-h-[78px] rounded-2xl bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-slate-800 dark:to-purple-950/40 border-2 border-dashed border-purple-300 dark:border-purple-700 flex items-center justify-center px-5 py-3 text-center font-extrabold text-2xl text-purple-900 dark:text-purple-100 shadow-inner">
            ${this.lastWinner ? this.esc(this.lastWinner) : 'ចុចប៊ូតុង ឬមួកវេទមន្តដើម្បីចាប់ឈ្មោះ!'}
          </div>
        </div>
      `;
    } else if (this.pickerStyle === 'race') {
      stageHtml = `
        <div class="py-3 space-y-2">
          <div class="flex items-center justify-between text-xs text-slate-500 px-1">
            <span>🏁 ខ្សែប្រណាំងឈ្មោះសិស្ស (Duck Race Style)</span>
            <span class="font-bold text-rose-600">FINISH →</span>
          </div>
          <div id="gpRaceTrack" class="rounded-2xl bg-gradient-to-b from-sky-100 via-sky-50 to-blue-100 dark:from-slate-800 dark:to-slate-900 border-2 border-sky-300 dark:border-slate-700 p-3 space-y-2 min-h-[290px]"></div>
        </div>
      `;
    }

    return `
      <div class="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <!-- Main Stage -->
        <div class="xl:col-span-8 space-y-4">
          <div class="card-soft p-4 md:p-5">
            <!-- Picker Style Tabs -->
            <div class="flex flex-wrap gap-2 mb-4 pb-3 border-b border-slate-100 dark:border-slate-700">
              ${styles.map(s => `
                <button type="button" onclick="window.groupPicker.setPickerStyle('${s.key}')" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${this.pickerStyle === s.key ? 'bg-purple-600 text-white shadow' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-purple-50'}">
                  ${s.icon} ${s.label}
                </button>
              `).join('')}
            </div>

            <!-- Winner Announcement Banner -->
            <div id="gpWinnerBanner" class="${this.lastWinner ? '' : 'hidden'} mb-4 p-4 rounded-2xl bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-300 border-2 border-amber-500 text-center shadow-lg">
              <div class="text-xs font-bold text-amber-900 uppercase tracking-wider">🎉 សិស្សដែលត្រូវបានជ្រើសរើស 🎉</div>
              <div id="gpWinnerName" class="text-2xl md:text-4xl font-extrabold text-purple-900 mt-1">${this.esc(this.lastWinner || '')}</div>
            </div>

            ${stageHtml}

            <!-- Big Action Buttons -->
            <div class="flex flex-wrap items-center justify-center gap-3 mt-4 pt-3 border-t border-slate-100 dark:border-slate-700">
              <button type="button" onclick="window.groupPicker.triggerPick()" class="px-8 py-3 rounded-2xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 hover:opacity-95 text-white font-extrabold text-sm md:text-base shadow-lg shadow-purple-500/30 transition active:scale-95">
                🚀 ចាប់ផ្ដើមចាប់ឈ្មោះ (GO!)
              </button>
              <button type="button" onclick="window.groupPicker.loadPoolFromClass(window.groupPicker.selectedClass, true)" class="px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold text-xs transition">
                <i class="fa-solid fa-rotate-left mr-1"></i> កំណត់បញ្ជីឡើងវិញ
              </button>
            </div>
          </div>
        </div>

        <!-- Right Controls Sidebar -->
        <div class="xl:col-span-4 space-y-4">
          <div class="card-soft p-4 space-y-3" id="gpPoolSidebar">
            ${this.buildPoolSidebarInner(classes, totalAll)}
          </div>
        </div>
      </div>
    `;
  }

  buildPoolSidebarInner(classes, totalAll) {
    return `
      <div>
        <h4 class="font-bold text-xs text-purple-800 dark:text-purple-300 mb-2 flex items-center gap-1.5">
          <i class="fa-solid fa-school"></i> ជ្រើសថ្នាក់សិស្ស (ភ្ជាប់ស្វ័យប្រវត្តិ)
        </h4>
        <div class="grid grid-cols-2 gap-1.5">
          ${classes.map(cls => {
            const cnt = this.getStudents(cls, false).length;
            return `
              <button type="button" onclick="window.groupPicker.loadPoolFromClass('${this.esc(cls)}', true)" class="px-2.5 py-2 rounded-xl text-xs font-bold transition ${this.selectedClass === cls ? 'bg-purple-600 text-white shadow' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-purple-50'}">
                ${this.esc(cls)} (${cnt})
              </button>
            `;
          }).join('')}
          <button type="button" onclick="window.groupPicker.loadPoolFromClass('ALL', true)" class="px-2.5 py-2 rounded-xl text-xs font-bold transition ${this.selectedClass === 'ALL' ? 'bg-purple-600 text-white shadow' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-purple-50'}">
            ទាំងអស់ (${totalAll})
          </button>
        </div>
      </div>

      <div class="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-700">
        <label class="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
          <input type="checkbox" ${this.removeWinner ? 'checked' : ''} onchange="window.groupPicker.removeWinner = this.checked" class="rounded text-purple-600">
          <span>ដកឈ្មោះអ្នកឈ្នះចេញក្រោយចាប់រួច</span>
        </label>
        <label class="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
          <input type="checkbox" ${this.excludeAbsent ? 'checked' : ''} onchange="window.groupPicker.toggleExcludeAbsent(this.checked)" class="rounded text-purple-600">
          <span>ដកសិស្សអវត្តមានថ្ងៃនេះចេញ</span>
        </label>
      </div>

      <div class="pt-2 border-t border-slate-100 dark:border-slate-700">
        <div class="flex items-center justify-between mb-1">
          <label class="text-xs font-bold text-slate-700 dark:text-slate-200">បញ្ជីឈ្មោះនៅសល់ (<span class="text-purple-600">${this.pool.length}</span>)</label>
          <button type="button" onclick="window.groupPicker.applyCustomPool()" class="text-[11px] font-bold text-purple-600 hover:underline">រក្សាទុកការកែ</button>
        </div>
        <textarea id="gpPoolTextarea" rows="7" class="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs leading-relaxed">${this.esc(this.pool.join('\n'))}</textarea>
      </div>

      <div class="pt-2 border-t border-slate-100 dark:border-slate-700">
        <div class="flex items-center justify-between mb-1.5">
          <span class="text-xs font-bold text-slate-700 dark:text-slate-200">ប្រវត្តិឈ្មោះបានចាប់ (${this.pickedHistory.length})</span>
          ${this.pickedHistory.length > 0 ? `<button type="button" onclick="window.groupPicker.clearHistory()" class="text-[11px] text-red-500 hover:underline font-bold">លុប</button>` : ''}
        </div>
        <div class="flex flex-wrap gap-1 max-h-28 overflow-y-auto">
          ${this.pickedHistory.length === 0 ? `<span class="text-[11px] text-slate-400">មិនទាន់មាន</span>` : this.pickedHistory.map((n, i) => `
            <span class="px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-200 text-[11px] font-bold">${this.pickedHistory.length - i}. ${this.esc(n)}</span>
          `).join('')}
        </div>
      </div>
    `;
  }

  renderPoolSidebar() {
    const el = document.getElementById('gpPoolSidebar');
    if (!el) return;
    const classes = this.getClassList();
    const totalAll = ((window.appStore && window.appStore.data && window.appStore.data.students) || []).length;
    el.innerHTML = this.buildPoolSidebarInner(classes, totalAll);
  }

  triggerPick() {
    if (this.isAnimating) return;
    if (this.pool.length === 0) {
      window.showStandardDialog({
        title: 'អស់ឈ្មោះសិស្សក្នុងបញ្ជី',
        text: 'សូមចុច «កំណត់បញ្ជីឡើងវិញ» ដើម្បីផ្ទុកឈ្មោះសិស្សឡើងវិញ!',
        icon: 'info'
      });
      return;
    }
    this.renderWinnerBanner('');
    if (this.pickerStyle === 'wheel') this.spinWheel();
    else if (this.pickerStyle === 'slot') this.spinSlot();
    else if (this.pickerStyle === 'hat') this.drawHat();
    else if (this.pickerStyle === 'race') this.runRace();
  }

  /* ---- Wheel Canvas ---- */
  drawWheel() {
    const canvas = document.getElementById('gpWheelCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    const cx = w / 2, cy = h / 2, r = cx - 8;
    ctx.clearRect(0, 0, w, h);

    if (this.pool.length === 0) {
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#64748b'; ctx.font = 'bold 16px "Kantumruy Pro", sans-serif';
      ctx.textAlign = 'center'; ctx.fillText('គ្មានឈ្មោះសិស្ស', cx, cy);
      return;
    }

    const n = this.pool.length;
    const slice = (Math.PI * 2) / n;
    const fontSize = n > 28 ? 10 : n > 18 ? 11.5 : 13.5;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(this.wheelAngle);

    for (let i = 0; i < n; i++) {
      const a0 = i * slice;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, r, a0, a0 + slice);
      ctx.closePath();
      ctx.fillStyle = this.wheelPalette[i % this.wheelPalette.length];
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      ctx.save();
      ctx.rotate(a0 + slice / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${fontSize}px "Kantumruy Pro", sans-serif`;
      const raw = this.pool[i];
      const lbl = raw.length > 15 ? raw.slice(0, 14) + '…' : raw;
      ctx.fillText(lbl, r - 12, fontSize * 0.35);
      ctx.restore();
    }
    ctx.restore();
  }

  spinWheel() {
    this.isAnimating = true;
    const n = this.pool.length;
    const slice = (Math.PI * 2) / n;
    const winnerIdx = Math.floor(Math.random() * n);
    const fullSpins = (5 + Math.floor(Math.random() * 4)) * Math.PI * 2;
    // Align center of winnerIdx slice with top pointer (1.5 * PI)
    const desired = 1.5 * Math.PI - (winnerIdx * slice + slice / 2);
    const currentMod = ((this.wheelAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const targetMod = ((desired % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const delta = fullSpins + ((targetMod - currentMod + Math.PI * 2) % (Math.PI * 2));
    const startAngle = this.wheelAngle;
    const duration = 4200;
    const startTime = performance.now();
    let lastSliceIdx = -1;

    const frame = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      this.wheelAngle = startAngle + delta * ease;
      this.drawWheel();

      const curSlice = Math.floor((this.wheelAngle) / slice);
      if (curSlice !== lastSliceIdx) {
        this.playBeep(680 + (t * 200), 0.025, 'sine');
        lastSliceIdx = curSlice;
      }

      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        this.isAnimating = false;
        this.celebrate(this.pool[winnerIdx]);
      }
    };
    requestAnimationFrame(frame);
  }

  /* ---- Slot Reel ---- */
  spinSlot() {
    this.isAnimating = true;
    const n = this.pool.length;
    const winnerIdx = Math.floor(Math.random() * n);
    const prevEl = document.getElementById('gpSlotPrev');
    const mainEl = document.getElementById('gpSlotMain');
    const nextEl = document.getElementById('gpSlotNext');
    let step = 0;
    const totalSteps = 28;

    const tick = () => {
      step++;
      const cur = step === totalSteps ? winnerIdx : Math.floor(Math.random() * n);
      if (prevEl) prevEl.textContent = this.pool[(cur - 1 + n) % n];
      if (mainEl) mainEl.textContent = this.pool[cur];
      if (nextEl) nextEl.textContent = this.pool[(cur + 1) % n];
      this.playBeep(step === totalSteps ? 920 : 560, 0.035, 'triangle');

      if (step < totalSteps) {
        const delay = 45 + Math.pow(step / totalSteps, 2.5) * 320;
        setTimeout(tick, delay);
      } else {
        this.isAnimating = false;
        this.celebrate(this.pool[winnerIdx]);
      }
    };
    tick();
  }

  /* ---- Magic Hat ---- */
  drawHat() {
    this.isAnimating = true;
    const hat = document.getElementById('gpHatIcon');
    const card = document.getElementById('gpHatCard');
    const winner = this.pool[Math.floor(Math.random() * this.pool.length)];
    if (hat) hat.classList.add('gp-shake');
    if (card) card.textContent = '✨ កំពុងទាញឈ្មោះពីមួកវេទមន្ត... ✨';
    let ticks = 0;
    const iv = setInterval(() => {
      ticks++;
      this.playBeep(500 + ticks * 40, 0.04, 'sine');
      if (ticks >= 10) {
        clearInterval(iv);
        if (hat) hat.classList.remove('gp-shake');
        if (card) card.textContent = `🎉 ${winner}`;
        this.isAnimating = false;
        this.celebrate(winner);
      }
    }, 150);
  }

  /* ---- Duck / Name Race ---- */
  getRaceLineup() {
    const shuffled = [...this.pool];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, Math.min(8, shuffled.length));
  }

  renderRacePreview(lineup = null) {
    const track = document.getElementById('gpRaceTrack');
    if (!track) return;
    const racers = lineup || this.getRaceLineup();
    const icons = ['🦆', '🐢', '🐇', '🚀', '🦄', '🐸', '🦊', '🐧'];
    this._currentRacers = racers;
    track.innerHTML = racers.length === 0
      ? `<p class="text-center text-xs text-slate-400 py-8">គ្មានឈ្មោះសិស្ស</p>`
      : racers.map((name, i) => `
          <div class="relative h-9 rounded-xl bg-white/80 dark:bg-slate-800/80 border border-sky-200 dark:border-slate-700 overflow-hidden flex items-center px-2">
            <div class="absolute right-2 top-0 bottom-0 w-1 border-r-2 border-dashed border-rose-500"></div>
            <div id="gpRacer-${i}" class="flex items-center gap-1.5 transition-all duration-100 absolute left-1 z-10">
              <span class="text-lg">${icons[i % icons.length]}</span>
              <span class="px-2 py-0.5 rounded-lg text-[11px] font-bold text-white shadow truncate max-w-[140px]" style="background:${this.wheelPalette[i % this.wheelPalette.length]}">${this.esc(name)}</span>
            </div>
          </div>
        `).join('');
  }

  runRace() {
    this.isAnimating = true;
    const racers = this.getRaceLineup();
    this.renderRacePreview(racers);
    const pos = racers.map(() => 1);
    const winnerIdx = Math.floor(Math.random() * racers.length);
    const finish = 74;

    const iv = setInterval(() => {
      let done = false;
      for (let i = 0; i < racers.length; i++) {
        const boost = i === winnerIdx ? 2.4 + Math.random() * 2.2 : 1.0 + Math.random() * 3.0;
        pos[i] = Math.min(finish, pos[i] + boost);
        const el = document.getElementById(`gpRacer-${i}`);
        if (el) el.style.left = `${pos[i]}%`;
        if (pos[i] >= finish && i === winnerIdx) done = true;
        if (pos[i] >= finish && i !== winnerIdx && !done) pos[i] = finish - 3;
      }
      this.playBeep(640 + Math.random() * 140, 0.025, 'sine');
      if (done) {
        clearInterval(iv);
        this.isAnimating = false;
        this.celebrate(racers[winnerIdx]);
      }
    }, 95);
  }

  /* ================== MODE 2: GROUP GENERATOR ================== */
  renderGroupsHTML(classes, totalAll) {
    const srcStudents = this.getStudents(this.groupClass, this.groupExcludeAbsent);
    const chips = this.splitBy === 'numGroups' ? [2, 3, 4, 5, 6, 8, 9, 10] : [2, 3, 4, 5, 6];

    return `
      <div class="space-y-4">
        <div class="card-soft p-5 space-y-4">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
            <!-- Class picker -->
            <div class="lg:col-span-5">
              <label class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">ជ្រើសថ្នាក់សិស្ស</label>
              <div class="flex flex-wrap gap-1.5">
                ${classes.map(cls => `
                  <button type="button" onclick="window.groupPicker.setGroupClass('${this.esc(cls)}')" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${this.groupClass === cls ? 'bg-blue-600 text-white shadow' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-blue-50'}">
                    ${this.esc(cls)} (${this.getStudents(cls, false).length})
                  </button>
                `).join('')}
                <button type="button" onclick="window.groupPicker.setGroupClass('ALL')" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${this.groupClass === 'ALL' ? 'bg-blue-600 text-white shadow' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-blue-50'}">
                  ទាំងអស់ (${totalAll})
                </button>
              </div>
            </div>

            <!-- Split Mode -->
            <div class="lg:col-span-4">
              <label class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">របៀបចែកក្រុម</label>
              <div class="flex gap-2 mb-2">
                <button type="button" onclick="window.groupPicker.splitBy='numGroups'; window.groupPicker.groupParam=6; window.groupPicker.render();" class="flex-1 py-1.5 rounded-xl text-xs font-bold ${this.splitBy === 'numGroups' ? 'bg-emerald-600 text-white shadow' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200'}">តាមចំនួនក្រុម</button>
                <button type="button" onclick="window.groupPicker.splitBy='groupSize'; window.groupPicker.groupParam=5; window.groupPicker.render();" class="flex-1 py-1.5 rounded-xl text-xs font-bold ${this.splitBy === 'groupSize' ? 'bg-emerald-600 text-white shadow' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200'}">តាមសិស្ស/ក្រុម</button>
              </div>
              <div class="flex flex-wrap items-center gap-1">
                ${chips.map(v => `
                  <button type="button" onclick="window.groupPicker.groupParam=${v}; window.groupPicker.render();" class="w-8 h-7 rounded-lg text-xs font-bold ${Number(this.groupParam) === v ? 'bg-purple-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200'}">${v}</button>
                `).join('')}
                <input id="gpParamInput" type="number" min="1" max="50" value="${this.groupParam}" onchange="window.groupPicker.groupParam=Math.max(1, parseInt(this.value)||2);" class="w-14 h-7 px-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-xs font-bold text-center">
              </div>
            </div>

            <!-- Options -->
            <div class="lg:col-span-3 space-y-1.5">
              <label class="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                <input type="checkbox" ${this.markLeader ? 'checked' : ''} onchange="window.groupPicker.markLeader=this.checked; window.groupPicker.renderGroupsCards();" class="rounded text-blue-600">
                <span>ជ្រើសប្រធានក្រុម 👑</span>
              </label>
              <label class="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                <input type="checkbox" ${this.groupExcludeAbsent ? 'checked' : ''} onchange="window.groupPicker.groupExcludeAbsent=this.checked; window.groupPicker.render();" class="rounded text-blue-600">
                <span>ដកសិស្សអវត្តមានថ្ងៃនេះ</span>
              </label>
              <div class="text-[11px] text-slate-500">សិស្សរួចរាល់៖ <strong class="text-blue-600">${srcStudents.length} នាក់</strong></div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-700">
            <button type="button" onclick="window.groupPicker.generateGroups()" class="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-600 hover:opacity-95 text-white font-extrabold text-xs md:text-sm shadow-md transition">
              🔀 ចែកក្រុមដោយចៃដន្យ (Shuffle Groups!)
            </button>
            ${this.groups.length > 0 ? `
              <button type="button" onclick="window.groupPicker.copyGroupsText()" class="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-purple-50 font-bold text-xs transition">
                <i class="fa-regular fa-copy mr-1 text-purple-600"></i> ចម្លង (Telegram)
              </button>
              <button type="button" onclick="window.groupPicker.printGroups()" class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow transition">
                <i class="fa-solid fa-file-pdf mr-1"></i> Print / PDF
              </button>
            ` : ''}
          </div>
        </div>

        <!-- Generated Groups Grid -->
        <div id="gpGroupsGrid">
          ${this.buildGroupsCardsHTML()}
        </div>
      </div>
    `;
  }

  setGroupClass(cls) {
    this.groupClass = cls;
    const saved = window.appStore && window.appStore.data && window.appStore.data.savedGroups;
    if (saved && saved[cls] && Array.isArray(saved[cls].groups)) {
      this.groups = saved[cls].groups;
      this.groupTitles = saved[cls].titles || [];
    } else {
      this.groups = [];
      this.groupTitles = [];
    }
    this.render();
  }

  generateGroups() {
    if (this.isAnimating) return;
    const src = this.getStudents(this.groupClass, this.groupExcludeAbsent).map(s => ({
      name: s.name,
      id: s.id,
      cls: s.class
    }));
    if (src.length === 0) {
      window.showStandardDialog({ title: 'គ្មានសិស្ស', text: 'មិនមានសិស្សក្នុងថ្នាក់នេះទេ!', icon: 'warning' });
      return;
    }

    this.isAnimating = true;
    const runShuffle = () => {
      const arr = [...src];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      const p = Math.max(1, parseInt(this.groupParam, 10) || 2);
      const numGroups = this.splitBy === 'numGroups'
        ? Math.min(arr.length, p)
        : Math.max(1, Math.ceil(arr.length / p));
      const buckets = Array.from({ length: numGroups }, () => []);
      arr.forEach((st, idx) => buckets[idx % numGroups].push(st));
      return buckets;
    };

    let ticks = 0;
    const iv = setInterval(() => {
      ticks++;
      this.groups = runShuffle();
      if (this.groupTitles.length !== this.groups.length) {
        this.groupTitles = this.groups.map((_, i) => `ក្រុមទី ${i + 1}`);
      }
      this.renderGroupsCards();
      this.playBeep(620 + ticks * 25, 0.03, 'triangle');
      if (ticks >= 8) {
        clearInterval(iv);
        this.isAnimating = false;
        if (this.soundEnabled && window.classroomTools) window.classroomTools.playVictoryTone();
        if (typeof confetti === 'function') confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
        if (!window.appStore.data.savedGroups) window.appStore.data.savedGroups = {};
        window.appStore.data.savedGroups[this.groupClass] = {
          groups: this.groups,
          titles: this.groupTitles,
          savedAt: new Date().toISOString()
        };
        window.appStore.save();
        this.render();
      }
    }, 95);
  }

  renameGroup(idx, newTitle) {
    this.groupTitles[idx] = newTitle.trim() || `ក្រុមទី ${idx + 1}`;
    if (window.appStore.data.savedGroups && window.appStore.data.savedGroups[this.groupClass]) {
      window.appStore.data.savedGroups[this.groupClass].titles = this.groupTitles;
      window.appStore.save();
    }
  }

  buildGroupsCardsHTML() {
    if (!this.groups || this.groups.length === 0) {
      return `
        <div class="card-soft p-10 text-center text-slate-400">
          <div class="text-5xl mb-3">👥</div>
          <p class="font-bold text-sm text-slate-600 dark:text-slate-300">ចុចប៊ូតុង «ចែកក្រុមដោយចៃដន្យ» ដើម្បីចែកក្រុមសិស្សថ្នាក់ ${this.esc(this.groupClass)}</p>
        </div>
      `;
    }
    return `
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        ${this.groups.map((members, gIdx) => {
          const c = this.groupColors[gIdx % this.groupColors.length];
          const title = this.groupTitles[gIdx] || `ក្រុមទី ${gIdx + 1}`;
          return `
            <div class="rounded-2xl overflow-hidden shadow-md border-2 bg-white dark:bg-slate-800" style="border-color:${c.border}">
              <div class="px-3.5 py-2.5 flex items-center justify-between gap-2" style="background:${c.head}; color:${c.text}">
                <input type="text" value="${this.esc(title)}" onchange="window.groupPicker.renameGroup(${gIdx}, this.value)" class="bg-transparent font-extrabold text-sm w-full outline-none border-b border-transparent focus:border-white/60">
                <span class="px-2 py-0.5 rounded-full bg-white/25 text-[11px] font-bold shrink-0">${members.length} នាក់</span>
              </div>
              <ul class="p-3 space-y-1.5">
                ${members.map((m, mIdx) => `
                  <li class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl text-xs font-semibold ${mIdx === 0 && this.markLeader ? 'bg-amber-50 dark:bg-amber-900/30 border border-amber-300 dark:border-amber-700' : 'bg-slate-50 dark:bg-slate-700/50'}">
                    <span class="truncate text-slate-800 dark:text-slate-100">
                      <span class="text-slate-400 mr-1">${mIdx + 1}.</span>${this.esc(m.name)}
                    </span>
                    ${mIdx === 0 && this.markLeader ? `<span class="text-[11px] shrink-0" title="ប្រធានក្រុម">👑</span>` : ''}
                  </li>
                `).join('')}
              </ul>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  renderGroupsCards() {
    const el = document.getElementById('gpGroupsGrid');
    if (el) el.innerHTML = this.buildGroupsCardsHTML();
  }

  copyGroupsText() {
    if (!this.groups.length) return;
    const lines = [`📌 បញ្ជីចែកក្រុមសិស្ស — ថ្នាក់ ${this.groupClass} (${new Date().toLocaleDateString('km-KH')})\n`];
    this.groups.forEach((members, idx) => {
      lines.push(`【${this.groupTitles[idx] || 'ក្រុមទី ' + (idx + 1)}】(${members.length} នាក់)`);
      members.forEach((m, mi) => {
        lines.push(`  ${mi + 1}. ${m.name}${mi === 0 && this.markLeader ? ' 👑 (ប្រធាន)' : ''}`);
      });
      lines.push('');
    });
    const text = lines.join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        if (window.showNotification) window.showNotification('ចម្លងរួចរាល់', 'អាច Paste ចូល Telegram ឬ Word បានភ្លាម!', 'success');
      });
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      if (window.showNotification) window.showNotification('ចម្លងរួចរាល់', 'អាច Paste ចូល Telegram ឬ Word បានភ្លាម!', 'success');
    }
  }

  printGroups() {
    if (!this.groups.length) return;
    let printRoot = document.getElementById('lessonPlanPrintRoot');
    if (!printRoot) {
      printRoot = document.createElement('div');
      printRoot.id = 'lessonPlanPrintRoot';
      document.body.appendChild(printRoot);
    }
    printRoot.innerHTML = `
      <div style="font-family:'Battambang','Kantumruy Pro',sans-serif; padding:12px;">
        <div style="text-align:center; margin-bottom:14px;">
          <h2 style="font-family:'Moul',cursive; font-size:18px; margin:0;">បញ្ជីចែកក្រុមសិស្ស</h2>
          <p style="font-size:13px; margin:4px 0 0;">វិទ្យាល័យព្រះយុគន្ធរ សាលារៀនជំនាន់ថ្មី · ថ្នាក់ <strong>${this.esc(this.groupClass)}</strong> · គ្រូបង្រៀន៖ អ្នកគ្រូ ថោង សុភារី</p>
        </div>
        <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:12px;">
          ${this.groups.map((members, gIdx) => `
            <div style="border:1.5px solid #334155; border-radius:10px; overflow:hidden; break-inside:avoid;">
              <div style="background:#eef2ff; padding:6px 10px; font-weight:700; font-size:13px; border-bottom:1px solid #334155;">
                ${this.esc(this.groupTitles[gIdx] || 'ក្រុមទី ' + (gIdx + 1))} (${members.length} នាក់)
              </div>
              <ol style="margin:0; padding:8px 10px 8px 26px; font-size:12px; line-height:1.7;">
                ${members.map((m, mi) => `<li>${this.esc(m.name)}${mi === 0 && this.markLeader ? ' (ប្រធាន)' : ''}</li>`).join('')}
              </ol>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    document.body.classList.add('printing-lessonplan');
    const cleanup = () => {
      document.body.classList.remove('printing-lessonplan');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    setTimeout(() => window.print(), 120);
  }
}

window.groupPicker = new GroupPickerStudio();
