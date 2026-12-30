/**
 * Main Application Logic & View Controller
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize State
  let currentTab = 'dashboard';
  let activeTaskCategory = 'ប្រជុំ';
  let weeklyChartInstance = null;
  let qualityChartInstance = null;

  // Cache DOM Elements
  const liveClockEl = document.getElementById('liveClock');
  const greetingEl = document.getElementById('greetingText');
  const userDisplayNameEl = document.getElementById('userDisplayName');
  const userRoleEl = document.getElementById('userRole');
  const userAvatarEl = document.getElementById('userAvatar');
  const schoolTitleEl = document.getElementById('schoolTitle');
  const academicYearEl = document.getElementById('academicYear');

  // Load and apply profile data
  function renderProfile() {
    const photoUrl = 'photo_2026-10-30_18-06-42.jpg';
    if (userAvatarEl) userAvatarEl.src = photoUrl;
    document.querySelectorAll('#userAvatar, header img, #tab-dashboard img').forEach(img => { img.src = photoUrl; });
    const p = window.appStore.data.profile;
    if (userAvatarEl) userAvatarEl.src = 'photo_2026-10-30_18-06-42.jpg';
    document.querySelectorAll('img[src*=\"bottts\"], img[src*=\"dicebear\"]').forEach(img => img.src = 'photo_2026-10-30_18-06-42.jpg');
    if (userDisplayNameEl) userDisplayNameEl.textContent = p.name || 'ថោង សុភារី';
    if (userRoleEl) userRoleEl.textContent = p.role || 'គ្រូបង្រៀន';
    if (schoolTitleEl) schoolTitleEl.textContent = p.schoolName || 'វិទ្យាល័យព្រះយុគន្ធរ សាលារៀនជំនាន់ថ្មី';
    if (academicYearEl) academicYearEl.textContent = `ឆ្នាំសិក្សា ${p.academicYear || '២០២៦-២០២៧'}`;
    
    const bannerName = document.getElementById('bannerTeacherName');
    if (bannerName) bannerName.textContent = p.username || 'Pheary';
    
    const bannerSubject = document.getElementById('bannerSubject');
    if (bannerSubject) bannerSubject.textContent = p.subject || 'គណិតវិទ្យា';

    const streakCount = document.getElementById('streakCount');
    if (streakCount) streakCount.textContent = p.streak || 0;
  }

  // Live Clock & Dynamic Greeting
  function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'ល្ងាច' : 'ព្រឹក';
    const displayHours = (hours % 12 || 12).toString().padStart(2, '0');
    
    const khmerNumbers = ['០', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩'];
    const toKhmerNum = (numStr) => numStr.toString().split('').map(d => khmerNumbers[parseInt(d)] || d).join('');
    
    if (liveClockEl) {
      liveClockEl.textContent = `ម៉ោង ${toKhmerNum(displayHours)}:${toKhmerNum(minutes)} ${ampm}`;
    }

    if (greetingEl) {
      const username = window.appStore.data.profile.username || 'Pheary';
      if (hours < 12) {
        greetingEl.innerHTML = `Good Morning, ${username}! ☀️`;
      } else if (hours < 17) {
        greetingEl.innerHTML = `Good Afternoon, ${username}! 🌤️`;
      } else {
        greetingEl.innerHTML = `Good Evening, ${username}! 🕵️`;
      }
    }
  }

  setInterval(updateClock, 1000);
  updateClock();
  renderProfile();

  // Navigation Logic
  const navButtons = document.querySelectorAll('.nav-link');
  const tabContents = document.querySelectorAll('.tab-content');

  function switchTab(tabId) {
    currentTab = tabId;
    tabContents.forEach(tab => {
      if (tab.id === `tab-${tabId}`) {
        tab.classList.remove('hidden');
      } else {
        tab.classList.add('hidden');
      }
    });

    navButtons.forEach(btn => {
      if (btn.dataset.tab === tabId) {
        btn.classList.add('nav-active');
      } else {
        btn.classList.remove('nav-active');
      }
    });

    // Re-render tab specific content
    if (tabId === 'dashboard') {
      renderDashboardStats();
      renderTasksList();
      initCharts();
    } else if (tabId === 'grades') {
      renderGradesTable();
    } else if (tabId === 'attendance') {
      renderAttendanceTable();
    } else if (tabId === 'schedule') {
      renderScheduleTable();
    } else if (tabId === 'lessonplans') {
      renderLessonPlans();
    } else if (tabId === 'portfolio') {
      renderPortfolios();
    } else if (tabId === 'tools') {
      if (typeof initFullTools === 'function') initFullTools();
    } else if (tabId === 'grouppicker') {
      if (window.groupPicker) {
        window.groupPicker.init();
      }
    } else if (tabId === 'mathgames') {
      if (window.mathGames) {
        window.mathGames.showBlitzStart();
      }
    } else if (tabId === 'questionbank') {
      if (window.questionBank) {
        window.questionBank.init();
      }
    } else if (tabId === 'worksheet') {
      if (window.worksheetBuilder) {
        window.worksheetBuilder.init();
      }
    } else if (tabId === 'settings') {
      loadSettingsForm();
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      if (tab) switchTab(tab);
    });
  });

  window.switchDashboardTab = switchTab;

  // Category Chip Selection in Quick Task
  const taskChips = document.querySelectorAll('.task-chip');
  taskChips.forEach(chip => {
    chip.addEventListener('click', () => {
      taskChips.forEach(c => c.classList.remove('bg-purple-600', 'text-white'));
      chip.classList.add('bg-purple-600', 'text-white');
      activeTaskCategory = chip.dataset.category || 'ប្រជុំ';
    });
  });

  // Submit Quick Task
  const btnSubmitTask = document.getElementById('btnSubmitTask');
  const quickTaskInput = document.getElementById('quickTaskInput');
  if (btnSubmitTask && quickTaskInput) {
    btnSubmitTask.addEventListener('click', () => {
      const noteText = quickTaskInput.value.trim();
      const now = new Date();
      const newTask = {
        id: Date.now(),
        type: activeTaskCategory,
        note: noteText || `បានបំពេញកិច្ចការ៖ ${activeTaskCategory}`,
        date: now.toISOString().slice(0, 10),
        time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        done: true
      };

      window.appStore.data.tasks.unshift(newTask);
      // Increment streak
      window.appStore.data.profile.streak = (window.appStore.data.profile.streak || 0) + 1;
      window.appStore.save();

      quickTaskInput.value = '';
      renderProfile();
      renderTasksList();
      renderDashboardStats();

      // Show toast
      showNotification('ជោគជ័យ', `បានកត់ត្រាកិច្ចការ «${activeTaskCategory}» រួចរាល់!`, 'success');
    });
  }

  // Render Tasks List on Dashboard
  function renderTasksList() {
    const listEl = document.getElementById('dashboardTasksList');
    if (!listEl) return;
    const tasks = window.appStore.data.tasks || [];
    if (tasks.length === 0) {
      listEl.innerHTML = `<p class="text-sm text-gray-500 py-2">មិនទាន់មានកត់ត្រាកិច្ចការនៅឡើយទេ</p>`;
      return;
    }

    listEl.innerHTML = tasks.slice(0, 5).map(t => `
      <div class="flex items-center justify-between p-2.5 bg-gray-50 dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 hover:border-purple-200 transition">
        <div class="flex items-center gap-3">
          <span class="px-2.5 py-1 text-xs rounded-full font-medium bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300">
            ${t.type}
          </span>
          <span class="text-sm text-gray-800 dark:text-gray-200 font-medium">${t.note}</span>
        </div>
        <div class="text-xs text-gray-400 flex items-center gap-2">
          <span>${t.time}</span>
          <span class="text-green-500 font-bold">✓</span>
        </div>
      </div>
    `).join('');
  }

  // Render Dashboard Stat Counters
  function renderDashboardStats() {
    const d = window.appStore.data;
    const countObs = document.getElementById('countObservations');
    const countPlans = document.getElementById('countLessonPlans');
    const countStudents = document.getElementById('countTotalStudents');
    const countClasses = document.getElementById('countTotalClasses');

    if (countObs) countObs.textContent = d.observations ? d.observations.length : 0;
    if (countPlans) {
      countPlans.textContent = window.lessonPlanManager
        ? window.lessonPlanManager.getCount()
        : (d.lessonPlans ? d.lessonPlans.length : 0);
    }
    if (countStudents) countStudents.textContent = d.students ? d.students.length : 0;
    if (countClasses) {
      const uniqueClasses = new Set((d.schedule || []).map(s => s.class));
      countClasses.textContent = uniqueClasses.size || 3;
    }
  }

  // Charts Initialization (Listening Overview & Quality)
  function initCharts() {
    const weeklyCanvas = document.getElementById('weeklyChart');
    const qualityCanvas = document.getElementById('qualityChart');

    if (weeklyCanvas && typeof Chart !== 'undefined') {
      if (weeklyChartInstance) weeklyChartInstance.destroy();
      const wh = window.appStore.data.weeklyHours || { Mon: 5, Tue: 6, Wed: 5, Thu: 5.5, Fri: 5, Sat: 4, Sun: 0 };
      
      weeklyChartInstance = new Chart(weeklyCanvas, {
        type: 'bar',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [{
            label: 'ម៉ោងបង្រៀន',
            data: [wh.Mon, wh.Tue, wh.Wed, wh.Thu, wh.Fri, wh.Sat, wh.Sun],
            backgroundColor: [
              '#8b5cf6', '#ec4899', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#94a3b8'
            ],
            borderRadius: 8,
            barThickness: 24
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: {
              beginAtZero: true,
              max: 8,
              ticks: { stepSize: 2, callback: val => `${val}h` },
              grid: { color: 'rgba(200, 200, 200, 0.15)' }
            },
            x: {
              grid: { display: false }
            }
          }
        }
      });
    }

    if (qualityCanvas && typeof Chart !== 'undefined') {
      if (qualityChartInstance) qualityChartInstance.destroy();
      qualityChartInstance = new Chart(qualityCanvas, {
        type: 'doughnut',
        data: {
          labels: ['ល្អប្រសើរ', 'ល្អណាស់', 'ល្អ', 'ត្រូវការកែលម្អ'],
          datasets: [{
            data: [65, 25, 10, 0],
            backgroundColor: ['#8b5cf6', '#ec4899', '#eab308', '#22c55e'],
            borderWidth: 0,
            hoverOffset: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '72%',
          plugins: {
            legend: { display: false }
          }
        }
      });
    }
  }

  // Notification Toast Helper
  function showNotification(title, message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `p-4 mb-2 rounded-xl shadow-lg border text-sm flex items-start gap-3 transition-all duration-300 transform translate-y-2 bg-white dark:bg-slate-800 border-purple-200 dark:border-purple-800`;
    
    let icon = '🔔';
    if (type === 'success') icon = '✅';
    if (type === 'error') icon = '⚠️';

    toast.innerHTML = `
      <span class="text-xl">${icon}</span>
      <div class="flex-1">
        <h4 class="font-bold text-gray-900 dark:text-white">${title}</h4>
        <p class="text-gray-600 dark:text-gray-300 text-xs mt-0.5">${message}</p>
      </div>
    `;

    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  window.showNotification = showNotification;

  /* ================== LUCKY WHEEL MODAL ================== */
  const wheelModal = document.getElementById('wheelModal');
  const btnOpenWheel = document.getElementById('btnOpenWheel');
  const btnCloseWheel = document.getElementById('btnCloseWheel');
  const btnTriggerSpin = document.getElementById('btnTriggerSpin');
  const wheelWinnerBox = document.getElementById('wheelWinnerBox');
  const wheelWinnerText = document.getElementById('wheelWinnerText');

  const wheelClassSelect = document.getElementById('wheelClassSelect');
  function getWheelNames() {
    const all = window.appStore.data.students || [];
    const cls = wheelClassSelect ? wheelClassSelect.value : '8NGS-B2';
    const list = cls === 'ALL' ? all : all.filter(s => s.class === cls);
    return list.map(s => s.name);
  }

  function openWheelModal() {
    if (!wheelModal) return;
    wheelModal.classList.remove('hidden');
    window.classroomTools.drawWheel('wheelCanvas', getWheelNames());
    if (wheelWinnerBox) wheelWinnerBox.classList.add('hidden');
  }

  if (wheelClassSelect) {
    wheelClassSelect.addEventListener('change', () => {
      window.classroomTools.drawWheel('wheelCanvas', getWheelNames());
      if (wheelWinnerBox) wheelWinnerBox.classList.add('hidden');
    });
  }

  if (btnOpenWheel) btnOpenWheel.addEventListener('click', openWheelModal);
  if (btnCloseWheel) btnCloseWheel.addEventListener('click', () => wheelModal.classList.add('hidden'));

  if (btnTriggerSpin) {
    btnTriggerSpin.addEventListener('click', () => {
      const names = getWheelNames();
      if (names.length === 0) {
        window.showStandardDialog({
          title: 'មិនទាន់មានសិស្ស',
          text: 'សូមបញ្ចូលបញ្ជីឈ្មោះសិស្សជាមុនសិន!',
          icon: 'warning'
        });
        return;
      }
      if (wheelWinnerBox) wheelWinnerBox.classList.add('hidden');
      window.classroomTools.spinWheel('wheelCanvas', names, (winner) => {
        if (wheelWinnerBox && wheelWinnerText) {
          wheelWinnerText.textContent = winner;
          wheelWinnerBox.classList.remove('hidden');
        }
      });
    });
  }

  /* ================== CLASSROOM TIMER MODAL ================== */
  const timerModal = document.getElementById('timerModal');
  const btnOpenTimer = document.getElementById('btnOpenTimer');
  const btnCloseTimer = document.getElementById('btnCloseTimer');
  const timerDisplay = document.getElementById('timerDisplay');
  const btnTimerStart = document.getElementById('btnTimerStart');
  const btnTimerPause = document.getElementById('btnTimerPause');
  const btnTimerReset = document.getElementById('btnTimerReset');

  function openTimerModal() {
    if (!timerModal) return;
    timerModal.classList.remove('hidden');
  }

  if (btnOpenTimer) btnOpenTimer.addEventListener('click', openTimerModal);
  if (btnCloseTimer) btnCloseTimer.addEventListener('click', () => timerModal.classList.add('hidden'));

  if (btnTimerStart) {
    btnTimerStart.addEventListener('click', () => {
      window.classroomTools.startTimer(
        (formatted) => { if (timerDisplay) timerDisplay.textContent = formatted; },
        () => {
          showNotification('ដល់ម៉ោងហើយ!', 'ពេលវេលាដែលបានកំណត់ត្រូវបានបញ្ចប់!', 'success');
        }
      );
    });
  }

  if (btnTimerPause) {
    btnTimerPause.addEventListener('click', () => {
      window.classroomTools.pauseTimer();
    });
  }

  if (btnTimerReset) {
    btnTimerReset.addEventListener('click', () => {
      window.classroomTools.resetTimer(300, (formatted) => {
        if (timerDisplay) timerDisplay.textContent = formatted;
      });
    });
  }

  // Quick preset timer buttons (1m, 3m, 5m, 10m)
  document.querySelectorAll('.timer-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const sec = parseInt(btn.dataset.seconds) || 300;
      window.classroomTools.resetTimer(sec, (formatted) => {
        if (timerDisplay) timerDisplay.textContent = formatted;
      });
    });
  });

  /* ================== GRADES MANAGEMENT VIEW ================== */
  let selectedGradeClass = '8NGS-B2';
  let selectedAttClass = '8NGS-B2';
  let selectedAttDate = new Date().toISOString().slice(0, 10);

  function renderClassFilterBar(containerId, activeClass, onSelectFnName) {
    const bar = document.getElementById(containerId);
    if (!bar) return;
    const classes = window.gradeManager.getClasses();
    const allCount = (window.appStore.data.students || []).length;
    const buttons = [
      ...classes.map(cls => {
        const cnt = (window.appStore.data.students || []).filter(s => s.class === cls).length;
        const badge = cls === '9NGS-B2' && window.appStore.data.dataAlerts?.duplicate9B2 ? ' ⚠️' : '';
        return { key: cls, label: `${cls} (${cnt})${badge}` };
      }),
      { key: 'ALL', label: `ទាំងអស់ (${allCount})` }
    ];
    bar.innerHTML = buttons.map(b => `
      <button type="button" data-cls="${b.key}" class="${onSelectFnName}-btn px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${activeClass === b.key ? 'bg-purple-600 text-white shadow' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-purple-50'}">
        ${b.label}
      </button>
    `).join('');
  }

  function renderGradesTable() {
    const tableBody = document.getElementById('gradesTableBody');
    const dupAlert = document.getElementById('gradesDuplicateAlert');
    if (!tableBody) return;

    window.gradeManager.selectedClass = selectedGradeClass;
    renderClassFilterBar('gradesClassFilterBar', selectedGradeClass, 'grades-cls');
    document.querySelectorAll('.grades-cls-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedGradeClass = btn.dataset.cls;
        renderGradesTable();
      });
    });

    if (dupAlert) {
      if ((selectedGradeClass === '9NGS-B1' || selectedGradeClass === 'ALL') && window.appStore.data.dataAlerts?.g9b1MatchedByName) {
        dupAlert.classList.remove('hidden');
      } else {
        dupAlert.classList.add('hidden');
      }
    }

    const rankedStudents = window.gradeManager.getRankedStudents();
    const avgEl = document.getElementById('gradesClassSummary');
    if (avgEl) {
      const avg = rankedStudents.length > 0
        ? (rankedStudents.reduce((acc, s) => acc + s.total, 0) / rankedStudents.length).toFixed(2)
        : '0.00';
      const passCount = rankedStudents.filter(s => s.total >= 50).length;
      avgEl.innerHTML = `សរុប <strong>${rankedStudents.length}</strong> នាក់ · មធ្យមភាគ <strong>${avg}</strong> · ជាប់ (≥50) <strong>${passCount}</strong> នាក់`;
    }

    tableBody.innerHTML = rankedStudents.map((s, idx) => `
      <tr class="border-b border-gray-100 dark:border-slate-700 hover:bg-purple-50/50 dark:hover:bg-slate-800/50 transition">
        <td class="p-2.5 text-center font-bold text-gray-500">${idx + 1}</td>
        <td class="p-2.5 font-mono text-xs text-purple-600 dark:text-purple-400 font-semibold">${s.id}</td>
        <td class="p-2.5 font-medium text-gray-900 dark:text-white whitespace-nowrap">
          ${s.name}
          ${s.sheetTotal !== undefined && Math.abs(s.sheetTotal - s.total) > 0.01 ? `<span class="ml-1 inline-block px-1.5 py-0.5 text-[10px] rounded bg-amber-100 text-amber-800 font-bold" title="${s.note || ''}">Excel: ${s.sheetTotal}</span>` : ''}
          ${s.note && s.sheetTotal === undefined ? `<span class="ml-1 inline-block px-1.5 py-0.5 text-[10px] rounded bg-sky-100 text-sky-800 font-bold cursor-help" title="${s.note}">i</span>` : ''}
        </td>
        <td class="p-2.5 text-center text-xs text-gray-500">${s.sex || '-'}</td>
        <td class="p-2.5 text-center font-medium text-xs"><span class="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700">${s.class}</span></td>
        <td class="p-2.5 text-center"><input type="number" step="0.5" min="0" max="60" class="w-16 text-center border rounded-lg py-1 px-1 text-xs bg-white dark:bg-slate-800 grade-input" data-uid="${s.uid}" data-field="activity" value="${s.activity}"></td>
        <td class="p-2.5 text-center"><input type="number" step="0.5" min="0" max="20" class="w-16 text-center border rounded-lg py-1 px-1 text-xs bg-white dark:bg-slate-800 grade-input" data-uid="${s.uid}" data-field="closedExam" value="${s.closedExam}"></td>
        <td class="p-2.5 text-center"><input type="number" step="0.5" min="0" max="20" class="w-16 text-center border rounded-lg py-1 px-1 text-xs bg-white dark:bg-slate-800 grade-input" data-uid="${s.uid}" data-field="openExam" value="${s.openExam}"></td>
        <td class="p-2.5 text-center font-bold text-purple-700 dark:text-purple-300">${s.total}</td>
        <td class="p-2.5 text-center whitespace-nowrap">
          <span class="px-2 py-0.5 rounded text-xs font-bold ${
            s.letterGrade === 'A' ? 'bg-emerald-100 text-emerald-700' :
            s.letterGrade === 'B' ? 'bg-blue-100 text-blue-700' :
            s.letterGrade === 'C' ? 'bg-cyan-100 text-cyan-700' :
            s.letterGrade === 'D' ? 'bg-amber-100 text-amber-700' :
            s.letterGrade === 'E' ? 'bg-orange-100 text-orange-700' :
            'bg-red-100 text-red-700'
          }">${s.letterGrade} (${s.khmerGrade})</span>
        </td>
        <td class="p-2.5 text-center font-extrabold text-gray-700 dark:text-gray-200">#${s.rank}</td>
        <td class="p-2.5 text-center">
          <button class="text-red-500 hover:text-red-700 btn-delete-student text-xs px-2 py-1 rounded hover:bg-red-50" data-uid="${s.uid}" data-name="${s.name}">
            <i class="fa-solid fa-trash"></i>
          </button>
        </td>
      </tr>
    `).join('');

    // Attach listeners for live grade editing
    document.querySelectorAll('.grade-input').forEach(input => {
      input.addEventListener('change', (e) => {
        const uid = e.target.dataset.uid;
        const field = e.target.dataset.field;
        const val = parseFloat(e.target.value) || 0;
        const student = window.appStore.data.students.find(s => window.gradeManager.getUid(s) === uid);
        if (student) {
          student[field] = val;
          window.appStore.save();
          renderGradesTable();
        }
      });
    });

    // Delete student button
    document.querySelectorAll('.btn-delete-student').forEach(btn => {
      btn.addEventListener('click', () => {
        const uid = btn.dataset.uid;
        const name = btn.dataset.name;
        window.showStandardDialog({
          title: 'បញ្ជាក់ការលុបសិស្ស',
          text: `តើអ្នកគ្រូពិតជាចង់លុបសិស្ស «${name}» នេះមែនទេ?`,
          icon: 'warning',
          showCancel: true,
          confirmText: 'លុបចេញ',
          cancelText: 'បោះបង់',
          onConfirm: () => {
            window.appStore.data.students = window.appStore.data.students.filter(s => window.gradeManager.getUid(s) !== uid);
            window.appStore.save();
            renderGradesTable();
            renderDashboardStats();
            showNotification('លុបរួចរាល់', `បានលុបសិស្ស ${name}`, 'info');
          }
        });
      });
    });
  }

  // Export CSV button
  const btnExportGradesCSV = document.getElementById('btnExportGradesCSV');
  if (btnExportGradesCSV) {
    btnExportGradesCSV.addEventListener('click', () => {
      window.gradeManager.selectedClass = selectedGradeClass;
      const ranked = window.gradeManager.getRankedStudents();
      window.gradeManager.exportCSV(ranked);
    });
  }

  // Add new student button & modal
  const btnOpenAddStudent = document.getElementById('btnOpenAddStudent');
  const addStudentModal = document.getElementById('addStudentModal');
  const btnCloseAddStudent = document.getElementById('btnCloseAddStudent');
  const btnSaveStudent = document.getElementById('btnSaveStudent');

  if (btnOpenAddStudent && addStudentModal) {
    btnOpenAddStudent.addEventListener('click', () => {
      const clsSel = document.getElementById('newStudentClass');
      if (clsSel && selectedGradeClass !== 'ALL') clsSel.value = selectedGradeClass;
      addStudentModal.classList.remove('hidden');
    });
    btnCloseAddStudent.addEventListener('click', () => addStudentModal.classList.add('hidden'));
    
    btnSaveStudent.addEventListener('click', () => {
      const name = document.getElementById('newStudentName').value.trim();
      const customId = (document.getElementById('newStudentId')?.value || '').trim();
      const sex = document.getElementById('newStudentSex').value;
      const sClass = document.getElementById('newStudentClass').value;
      if (!name) {
        window.showStandardDialog({
          title: 'ខ្វះទិន្នន័យ',
          text: 'សូមបញ្ចូលឈ្មោះសិស្ស!',
          icon: 'warning'
        });
        return;
      }
      const newId = customId || `NGS-${(window.appStore.data.students.length + 1).toString().padStart(3, '0')}`;
      const uid = `${sClass}_${newId}_${Date.now().toString().slice(-4)}`;
      window.appStore.data.students.push({
        uid,
        id: newId,
        name: name,
        sex: sex,
        class: sClass,
        activity: 0,
        closedExam: 0,
        openExam: 0,
        note: 'ទើបបញ្ចូល'
      });
      window.appStore.save();
      document.getElementById('newStudentName').value = '';
      if (document.getElementById('newStudentId')) document.getElementById('newStudentId').value = '';
      addStudentModal.classList.add('hidden');
      selectedGradeClass = sClass;
      renderGradesTable();
      renderDashboardStats();
      showNotification('ជោគជ័យ', `បានបន្ថែមសិស្ស «${name}» ចូលថ្នាក់ ${sClass}!`, 'success');
    });
  }

  /* ================== ATTENDANCE VIEW ================== */
  function renderAttendanceTable() {
    const container = document.getElementById('attendanceListContainer');
    const dupAlert = document.getElementById('attDuplicateAlert');
    const dateInput = document.getElementById('attendanceDateInput');
    const summaryEl = document.getElementById('attendanceSummary');
    if (!container) return;

    if (dateInput && !dateInput.dataset.bound) {
      dateInput.value = selectedAttDate;
      dateInput.dataset.bound = '1';
      dateInput.addEventListener('change', (e) => {
        selectedAttDate = e.target.value || new Date().toISOString().slice(0, 10);
        renderAttendanceTable();
      });
    }

    renderClassFilterBar('attendanceClassFilterBar', selectedAttClass, 'att-cls');
    document.querySelectorAll('.att-cls-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedAttClass = btn.dataset.cls;
        renderAttendanceTable();
      });
    });

    if (dupAlert) {
      dupAlert.classList.add('hidden');
    }

    const students = window.gradeManager.getStudentsByClass(selectedAttClass);
    const dateAttendance = (window.appStore.data.attendance && window.appStore.data.attendance[selectedAttDate]) || {};

    let pCount = 0, lCount = 0, aCount = 0;
    students.forEach(s => {
      const uid = window.gradeManager.getUid(s);
      const st = dateAttendance[uid] || 'P';
      if (st === 'P') pCount++;
      else if (st === 'L') lCount++;
      else if (st === 'A') aCount++;
    });

    if (summaryEl) {
      summaryEl.innerHTML = `
        <span class="px-2.5 py-1 rounded-full bg-green-100 text-green-700 font-bold text-xs">វត្តមាន៖ ${pCount}</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 font-bold text-xs">ច្បាប់៖ ${lCount}</span>
        <span class="px-2.5 py-1 rounded-full bg-red-100 text-red-700 font-bold text-xs">អវត្តមាន៖ ${aCount}</span>
        <span class="text-xs text-slate-500">សរុប ${students.length} នាក់</span>
      `;
    }

    container.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        ${students.map((s, idx) => {
          const uid = window.gradeManager.getUid(s);
          const status = dateAttendance[uid] || 'P';
          return `
            <div class="p-3 bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 flex items-center justify-between shadow-sm">
              <div class="flex items-center gap-3 min-w-0">
                <span class="w-7 h-7 rounded-full bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 text-xs font-bold flex items-center justify-center shrink-0">${idx + 1}</span>
                <div class="min-w-0">
                  <h4 class="font-bold text-sm text-gray-800 dark:text-white truncate">${s.name}</h4>
                  <span class="text-xs text-gray-400 font-mono">${s.id} · ${s.class}${s.sex ? ' · ' + s.sex : ''}</span>
                </div>
              </div>
              <div class="flex gap-1 shrink-0">
                <button class="px-2 py-1 text-xs rounded-lg font-bold transition ${status === 'P' ? 'bg-green-600 text-white shadow' : 'bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300'} btn-att" data-uid="${uid}" data-status="P">វត្ត</button>
                <button class="px-2 py-1 text-xs rounded-lg font-bold transition ${status === 'L' ? 'bg-amber-500 text-white shadow' : 'bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300'} btn-att" data-uid="${uid}" data-status="L">ច្បាប់</button>
                <button class="px-2 py-1 text-xs rounded-lg font-bold transition ${status === 'A' ? 'bg-red-600 text-white shadow' : 'bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300'} btn-att" data-uid="${uid}" data-status="A">អវត្ត</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    // Click handler for attendance buttons
    document.querySelectorAll('.btn-att').forEach(btn => {
      btn.addEventListener('click', () => {
        const uid = btn.dataset.uid;
        const status = btn.dataset.status;
        if (!window.appStore.data.attendance) window.appStore.data.attendance = {};
        if (!window.appStore.data.attendance[selectedAttDate]) window.appStore.data.attendance[selectedAttDate] = {};
        window.appStore.data.attendance[selectedAttDate][uid] = status;
        window.appStore.save();
        renderAttendanceTable();
      });
    });
  }

  // Mark all present button
  const btnMarkAllPresent = document.getElementById('btnMarkAllPresent');
  if (btnMarkAllPresent) {
    btnMarkAllPresent.addEventListener('click', () => {
      if (!window.appStore.data.attendance) window.appStore.data.attendance = {};
      if (!window.appStore.data.attendance[selectedAttDate]) window.appStore.data.attendance[selectedAttDate] = {};
      const list = window.gradeManager.getStudentsByClass(selectedAttClass);
      list.forEach(s => {
        window.appStore.data.attendance[selectedAttDate][window.gradeManager.getUid(s)] = 'P';
      });
      window.appStore.save();
      renderAttendanceTable();
      showNotification('ស្រង់វត្តមាន', `បានកត់ត្រាវត្តមានសិស្សថ្នាក់ ${selectedAttClass} ទាំងអស់ (${list.length} នាក់)!`, 'success');
    });
  }

  /* ================== SCHEDULE (TIMETABLE) VIEW ================== */
  function renderScheduleTable() {
    const listEl = document.getElementById('scheduleList');
    if (!listEl) return;
    const schedule = window.appStore.data.schedule || [];
    const meta = window.appStore.data.scheduleMeta || {};

    const classColors = {
      '8NGS-B2': 'bg-purple-100 dark:bg-purple-900/40 text-purple-900 dark:text-purple-200 border-purple-300 dark:border-purple-700',
      '9NGS-B1': 'bg-blue-100 dark:bg-blue-900/40 text-blue-900 dark:text-blue-200 border-blue-300 dark:border-blue-700',
      '9NGS-B2': 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-900 dark:text-emerald-200 border-emerald-300 dark:border-emerald-700'
    };

    const dayCols = [
      { key: 'Mo', label: 'ចន្ទ (Mo)' },
      { key: 'Tu', label: 'អង្គារ (Tu)' },
      { key: 'We', label: 'ពុធ (We)' },
      { key: 'Th', label: 'ព្រហស្បតិ៍ (Th)' },
      { key: 'Fr', label: 'សុក្រ (Fr)' },
      { key: 'Sa', label: 'សៅរ៍ (Sa)' }
    ];

    const slotRows = [
      { type: 'block', pNums: [1, 2], label: '1–2', time: '7:30 - 9:05' },
      { type: 'break', label: 'សម្រាក (9:05 - 9:25)' },
      { type: 'block', pNums: [3, 4], label: '3–4', time: '9:25 - 11:00' },
      { type: 'break', label: 'សម្រាកថ្ងៃត្រង់ (11:00 - 12:30)' },
      { type: 'block', pNums: [5, 6], label: '5–6', time: '12:30 - 14:05' },
      { type: 'break', label: 'សម្រាក (14:05 - 14:25)' },
      { type: 'block', pNums: [7, 8], label: '7–8', time: '14:25 - 16:00' }
    ];

    const gridHtml = `
      <div class="card-soft p-5 overflow-x-auto">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 class="font-bold text-sm md:text-base text-slate-900 dark:text-white">
              តារាងកាលវិភាគផ្លូវការ (${meta.schoolCode || 'NGS-YK-V3'})
            </h3>
            <p class="text-xs text-slate-500">
              អ្នកគ្រូ <strong>${meta.teacher || 'ថោង សុភារី'}</strong> · ទូរស័ព្ទ <strong>${meta.phone || '096 757 4005'}</strong> · បច្ចុប្បន្នភាព ${meta.generatedDate || '9/11/2026'}
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2 text-[11px] font-bold">
            <span class="px-2.5 py-1 rounded-full bg-purple-100 text-purple-800">8NGS-B2 : 6 ម៉ោង</span>
            <span class="px-2.5 py-1 rounded-full bg-blue-100 text-blue-800">9NGS-B1 : 6 ម៉ោង</span>
            <span class="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">9NGS-B2 : 6 ម៉ោង</span>
            <span class="px-2.5 py-1 rounded-full bg-slate-800 text-white">សរុប 18 ម៉ោង/សប្ដាហ៍</span>
          </div>
        </div>
        <table class="w-full min-w-[680px] border-collapse text-xs tt-grid">
          <thead>
            <tr class="bg-purple-50 dark:bg-slate-800 text-purple-900 dark:text-purple-200">
              <th class="p-2.5 w-28">ម៉ោងសិក្សា</th>
              ${dayCols.map(d => `<th class="p-2.5 text-center">${d.label}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${slotRows.map(row => {
              if (row.type === 'break') {
                return `
                  <tr class="bg-slate-100/80 dark:bg-slate-800/60">
                    <td colspan="7" class="py-1.5 text-center text-[11px] font-semibold text-slate-500">${row.label}</td>
                  </tr>
                `;
              }
              return `
                <tr>
                  <td class="p-2.5 text-center bg-slate-50/70 dark:bg-slate-800/40">
                    <div class="font-bold text-slate-800 dark:text-white">ម៉ោង ${row.label}</div>
                    <div class="text-[10.5px] text-slate-500 font-mono">${row.time}</div>
                  </td>
                  ${dayCols.map(d => {
                    const hit = schedule.find(s => s.dayKey === d.key && Array.isArray(s.periodNums) && s.periodNums[0] === row.pNums[0]);
                    if (!hit) return `<td class="p-2 text-center text-slate-300 dark:text-slate-600">—</td>`;
                    const colorCls = classColors[hit.class] || 'bg-slate-100 text-slate-800 border-slate-300';
                    return `
                      <td class="p-1.5">
                        <div class="p-2 rounded-xl border ${colorCls} text-center">
                          <div class="text-[10.5px] opacity-80">${hit.subject}</div>
                          <div class="font-extrabold text-sm leading-tight my-0.5">${hit.class}</div>
                          <div class="text-[10.5px] font-mono font-bold"><i class="fa-solid fa-location-dot mr-0.5"></i> ${hit.room}</div>
                        </div>
                      </td>
                    `;
                  }).join('')}
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;

    const days = ['ចន្ទ', 'អង្គារ', 'ពុធ', 'ព្រហស្បតិ៍', 'សុក្រ', 'សៅរ៍'];
    const cardsHtml = `
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        ${days.map(day => {
          const items = schedule.filter(s => s.day === day);
          const periodTotal = items.reduce((a, it) => a + (Array.isArray(it.periodNums) ? it.periodNums.length : 1), 0);
          return `
            <div class="card-soft p-4">
              <div class="flex items-center justify-between pb-2.5 mb-2.5 border-b border-gray-100 dark:border-slate-700">
                <h3 class="font-bold text-sm text-purple-700 dark:text-purple-400 flex items-center gap-2">
                  <i class="fa-regular fa-calendar-check"></i> ថ្ងៃ${day}
                </h3>
                <span class="text-[11px] bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 px-2 py-0.5 rounded-full font-bold">
                  ${periodTotal} ម៉ោង
                </span>
              </div>
              <div class="space-y-2">
                ${items.length === 0 ? `<p class="text-xs text-gray-400 py-2">គ្មានម៉ោងបង្រៀន</p>` : items.map(it => `
                  <div class="p-2.5 rounded-xl bg-gray-50 dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700">
                    <div class="text-[11px] text-purple-600 dark:text-purple-400 font-semibold">${it.period}</div>
                    <h4 class="font-bold text-sm text-gray-800 dark:text-white mt-0.5">${it.subject} — <span class="text-purple-600">${it.class}</span></h4>
                    <p class="text-[11px] text-gray-500 mt-0.5 flex items-center justify-between">
                      <span><i class="fa-solid fa-location-dot text-gray-400 mr-1"></i> បន្ទប់ ${it.room}</span>
                      <span class="font-mono">${it.timeDetail || ''}</span>
                    </p>
                  </div>
                `).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    listEl.innerHTML = gridHtml + cardsHtml;
  }

  /* ================== LESSON PLANS VIEW ================== */
  function renderLessonPlans() {
    if (window.lessonPlanManager) {
      window.lessonPlanManager.renderList();
    }
  }

  // Add Lesson Plan Modal & Button
  const btnOpenAddPlan = document.getElementById('btnOpenAddPlan');
  const addPlanModal = document.getElementById('addPlanModal');
  const btnCloseAddPlan = document.getElementById('btnCloseAddPlan');
  const btnSavePlan = document.getElementById('btnSavePlan');

  if (btnOpenAddPlan && addPlanModal) {
    btnOpenAddPlan.addEventListener('click', () => {
      const dateInp = document.getElementById('newPlanDate');
      if (dateInp && !dateInp.value) dateInp.value = new Date().toISOString().slice(0, 10);
      addPlanModal.classList.remove('hidden');
    });
    btnCloseAddPlan.addEventListener('click', () => addPlanModal.classList.add('hidden'));

    btnSavePlan.addEventListener('click', () => {
      const title = document.getElementById('newPlanTitle').value.trim();
      const grade = document.getElementById('newPlanGrade').value;
      const className = (document.getElementById('newPlanClass')?.value || '9NGS-B1').trim();
      const dateISO = (document.getElementById('newPlanDate')?.value || new Date().toISOString().slice(0, 10)).trim();
      const content = (document.getElementById('newPlanContent')?.value || '').trim();
      const drive = document.getElementById('newPlanDrive').value.trim();

      if (!title) {
        window.showStandardDialog({
          title: 'ខ្វះទិន្នន័យ',
          text: 'សូមបញ្ចូលចំណងជើងកិច្ចតែងការ!',
          icon: 'warning'
        });
        return;
      }

      const dateKhmer = window.lessonPlanManager ? window.lessonPlanManager.isoToKhmerDate(dateISO) : dateISO;
      const newPlan = {
        id: 'custom-' + Date.now(),
        grade,
        title,
        subject: window.appStore.data.profile.subject || 'គណិតវិទ្យា',
        className,
        teacherName: `អ្នកគ្រូ ${window.appStore.data.profile.name || 'ថោង សុភារី'}`,
        schoolName: window.appStore.data.profile.schoolName || 'វិទ្យាល័យព្រះយុគន្ធរ សាលារៀនជំនាន់ថ្មី',
        sourceNote: drive ? `តំណភ្ជាប់ឯកសារ៖ ${drive}` : 'បញ្ចូលដោយផ្ទាល់ដោយអ្នកគ្រូ',
        methodSummary: '5Es',
        driveLink: drive || '',
        status: 'រួចរាល់',
        sessions: [
          {
            id: 's-' + Date.now(),
            partLabel: 'មេរៀនពេញ',
            subTitle: title,
            duration: '៩០ នាទី',
            dateISO,
            dateKhmer,
            lunarDate: '',
            className,
            teacherName: `អ្នកគ្រូ ${window.appStore.data.profile.name || 'ថោង សុភារី'}`,
            objectives: {
              knowledge: 'សិស្សយល់ដឹងពីខ្លឹមសារមេរៀនបានត្រឹមត្រូវ។',
              skill: 'សិស្សអាចដោះស្រាយលំហាត់អនុវត្តបាន។',
              attitude: 'សិស្សមានស្មារតីសហការ និងទទួលខុសត្រូវ។'
            },
            materials: { teacher: 'សន្លឹកកិច្ចការ កុំព្យូទ័រ', student: 'សៀវភៅសិក្សាគោល សៀវភៅកត់ត្រា' },
            method: '5Es / ពិភាក្សាក្រុម',
            steps: [
              {
                stepTitle: 'ខ្លឹមសារមេរៀន និងដំណើរការបង្រៀន',
                teacher: '• សម្របសម្រួល\n• ពន្យល់ និងបង្ហាញឧទាហរណ៍',
                content: content || 'សូមបន្ថែមខ្លឹមសារមេរៀននៅទីនេះ...' + (drive ? `<br><a href="${drive}" target="_blank">${drive}</a>` : ''),
                student: '• ស្ដាប់ ពិភាក្សា និងកត់ត្រា'
              }
            ],
            worksheet: []
          }
        ]
      };

      window.appStore.data.lessonPlans.unshift(newPlan);
      window.appStore.save();
      document.getElementById('newPlanTitle').value = '';
      if (document.getElementById('newPlanContent')) document.getElementById('newPlanContent').value = '';
      document.getElementById('newPlanDrive').value = '';
      addPlanModal.classList.add('hidden');
      renderLessonPlans();
      renderDashboardStats();
      showNotification('ជោគជ័យ', 'បានដាក់កិច្ចតែងការបង្រៀនថ្មីជោគជ័យ!', 'success');
    });
  }

  /* ================== PORTFOLIO & ACHIEVEMENTS ================== */
  function renderPortfolios() {
    const listEl = document.getElementById('portfolioList');
    if (!listEl) return;
    const items = window.appStore.data.portfolios || [];

    listEl.innerHTML = items.map(it => `
      <div class="card-soft p-5 mb-4">
        <div class="flex items-start justify-between">
          <div class="flex items-center gap-3 mb-2">
            <span class="px-2.5 py-1 text-xs rounded-full font-bold bg-amber-100 text-amber-800">
              <i class="fa-solid fa-award"></i> ${it.category}
            </span>
            <span class="text-xs text-gray-400 font-mono">${it.year}</span>
          </div>
        </div>
        <h3 class="font-bold text-gray-900 dark:text-white text-base">${it.title}</h3>
        <p class="text-xs text-gray-600 dark:text-gray-300 mt-2 leading-relaxed">${it.description}</p>
      </div>
    `).join('');
  }

  /* ================== SETTINGS & PROFILE VIEW ================== */
  function loadSettingsForm() {
    const p = window.appStore.data.profile;
    document.getElementById('settingTeacherName').value = p.name || '';
    document.getElementById('settingUsername').value = p.username || '';
    document.getElementById('settingRole').value = p.role || '';
    document.getElementById('settingSubject').value = p.subject || '';
    document.getElementById('settingSchool').value = p.schoolName || '';
    document.getElementById('settingYear').value = p.academicYear || '';
  }

  const btnSaveSettings = document.getElementById('btnSaveSettings');
  if (btnSaveSettings) {
    btnSaveSettings.addEventListener('click', () => {
      const p = window.appStore.data.profile;
      p.name = document.getElementById('settingTeacherName').value.trim();
      p.username = document.getElementById('settingUsername').value.trim();
      p.role = document.getElementById('settingRole').value.trim();
      p.subject = document.getElementById('settingSubject').value.trim();
      p.schoolName = document.getElementById('settingSchool').value.trim();
      p.academicYear = document.getElementById('settingYear').value.trim();

      window.appStore.save();
      renderProfile();
      showNotification('រក្សាទុកជោគជ័យ', 'ព័ត៌មានប្រវត្តិរូប និងការកំណត់ត្រូវបានផ្លាស់ប្ដូរ!', 'success');
    });
  }

  // Backup JSON Download
  const btnBackupJSON = document.getElementById('btnBackupJSON');
  if (btnBackupJSON) {
    btnBackupJSON.addEventListener('click', () => {
      window.appStore.exportJSON();
      showNotification('Backup', 'បានទាញយកឯកសារបម្រុងទុកទិន្នន័យ (JSON) រួចរាល់!', 'success');
    });
  }

  // Restore JSON Upload
  const fileRestoreJSON = document.getElementById('fileRestoreJSON');
  if (fileRestoreJSON) {
    fileRestoreJSON.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        const success = window.appStore.importJSON(event.target.result);
        if (success) {
          renderProfile();
          renderDashboardStats();
          renderTasksList();
          showNotification('ស្ដារទិន្នន័យជោគជ័យ', 'ទិន្នន័យទាំងអស់ត្រូវបាននាំចូលរួចរាល់!', 'success');
        } else {
          window.showStandardDialog({
            title: 'ឯកសារមិនត្រឹមត្រូវ',
            text: 'ឯកសារ JSON មិនត្រឹមត្រូវ សូមព្យាយាមម្ដងទៀត!',
            icon: 'error'
          });
        }
      };
      reader.readAsText(file);
    });
  }

  // Theme Toggle
  const btnToggleTheme = document.getElementById('btnToggleTheme');
  if (btnToggleTheme) {
    btnToggleTheme.addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
      const isDark = document.documentElement.classList.contains('dark');
      localStorage.setItem('BONORNG_THEME', isDark ? 'dark' : 'light');
    });
  }

  // Load saved theme
  if (localStorage.getItem('BONORNG_THEME') === 'dark') {
    document.documentElement.classList.add('dark');
  }

  // Print button
  const btnPrintReport = document.getElementById('btnPrintReport');
  if (btnPrintReport) {
    btnPrintReport.addEventListener('click', () => {
      window.print();
    });
  }

  // Quick Action Buttons on Welcome Banner
  const btnBannerAddPlan = document.getElementById('btnBannerAddPlan');
  if (btnBannerAddPlan) {
    btnBannerAddPlan.addEventListener('click', () => {
      switchTab('lessonplans');
      if (addPlanModal) addPlanModal.classList.remove('hidden');
    });
  }

  const btnBannerPortfolio = document.getElementById('btnBannerPortfolio');
  if (btnBannerPortfolio) {
    btnBannerPortfolio.addEventListener('click', () => {
      switchTab('portfolio');
    });
  }

  // Initial tab render
  switchTab('dashboard');
});

