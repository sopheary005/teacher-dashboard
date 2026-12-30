/**
 * NGS Worksheet Generator (សន្លឹកកិច្ចការគណិតវិទ្យា)
 * Supports Grade, Lesson, Sub-topic (ចំណុច), Difficulty, Count,
 * QCM (Multiple Choice) + Written (with handwriting lines), and clean A4 PDF Export.
 */

class WorksheetBuilder {
  constructor() {
    this.isInitialized = false;
    this.selectedGrade = 'ថ្នាក់ទី ៩';
    this.selectedLesson = 'all';
    this.selectedPoints = new Set(); // empty => all points
    this.selectedLevel = '40-40-20';
    this.qcmCount = 10;
    this.writtenCount = 4;
    this.writingLines = 6;
    this.showAnswerKey = true;
    this.showPointTags = false;
    this.title = 'សន្លឹកកិច្ចការគណិតវិទ្យា';
    this.duration = '៤៥ នាទី';
    this.totalScore = '១០០';
    this.qcmItems = [];
    this.writtenItems = [];
    this.optionLabels = ['A', 'B', 'C', 'D'];
  }

  getProfile() {
    const p = (window.appStore && window.appStore.data && window.appStore.data.profile) || {};
    return {
      name: p.name || 'ថោង សុភារី',
      school: p.school || 'វិទ្យាល័យព្រះយុគន្ធរ សាលារៀនជំនាន់ថ្មី',
      year: p.academicYear || '២០២៦-២០២៧'
    };
  }

  getAllQuestions() {
    if (window.questionBank && typeof window.questionBank.getAllQuestions === 'function') {
      return window.questionBank.getAllQuestions();
    }
    return (window.MATH_DATABASE && window.MATH_DATABASE.questions) || [];
  }

  formatMath(text) {
    if (!text) return '';
    if (typeof katex === 'undefined') return this.escapeHtml(text);
    // Preserve non-math text safely while rendering $...$ with KaTeX
    return String(text).replace(/\$([^\$]+)\$/g, (match, formula) => {
      try {
        return katex.renderToString(formula.trim(), { throwOnError: false, displayMode: false });
      } catch (e) {
        return this.escapeHtml(formula);
      }
    });
  }

  escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  getGradeLessons(grade) {
    const dbLessons = (window.MATH_DATABASE && window.MATH_DATABASE.grades && window.MATH_DATABASE.grades[grade]) || [];
    if (dbLessons.length > 0) return dbLessons;
    const set = new Set();
    this.getAllQuestions().forEach(q => {
      if (q.g === grade && q.l) set.add(q.l);
    });
    return Array.from(set);
  }

  getBasePool({ ignorePoints = false, ignoreLevel = false } = {}) {
    let pool = this.getAllQuestions().filter(q => q.g === this.selectedGrade);
    if (this.selectedLesson && this.selectedLesson !== 'all') {
      pool = pool.filter(q => q.l === this.selectedLesson);
    }
    if (!ignorePoints && this.selectedPoints.size > 0) {
      pool = pool.filter(q => this.selectedPoints.has(q.p || 'ទូទៅ'));
    }
    if (!ignoreLevel && this.selectedLevel !== 'all' && this.selectedLevel !== '40-40-20') {
      pool = pool.filter(q => q.level === this.selectedLevel);
    }
    return pool;
  }

  getAvailablePoints() {
    const pool = this.getBasePool({ ignorePoints: true, ignoreLevel: true });
    const counts = new Map();
    pool.forEach(q => {
      const pt = (q.p || 'ទូទៅ').trim();
      counts.set(pt, (counts.get(pt) || 0) + 1);
    });
    return Array.from(counts.entries()).sort((a, b) => a[0].localeCompare(b[0], 'km'));
  }

  shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  pickWeighted(pool, count, excludedIds = new Set()) {
    const cleanPool = pool.filter(q => !excludedIds.has(q.id));
    if (count <= 0 || cleanPool.length === 0) return [];
    const target = Math.min(count, cleanPool.length);

    if (this.selectedLevel !== '40-40-20') {
      return this.shuffle(cleanPool).slice(0, target);
    }

    const easy = this.shuffle(cleanPool.filter(q => q.level === 'ងាយ'));
    const med = this.shuffle(cleanPool.filter(q => q.level === 'មធ្យម'));
    const hard = this.shuffle(cleanPool.filter(q => q.level === 'ពិបាក'));
    const other = this.shuffle(cleanPool.filter(q => q.level !== 'ងាយ' && q.level !== 'មធ្យម' && q.level !== 'ពិបាក'));

    const nEasy = Math.round(target * 0.4);
    const nHard = Math.round(target * 0.2);
    const nMed = Math.max(0, target - nEasy - nHard);

    const chosen = [
      ...easy.slice(0, nEasy),
      ...med.slice(0, nMed),
      ...hard.slice(0, nHard)
    ];

    const chosenIds = new Set(chosen.map(x => x.id));
    if (chosen.length < target) {
      const rest = this.shuffle([...easy, ...med, ...hard, ...other].filter(x => !chosenIds.has(x.id)));
      chosen.push(...rest.slice(0, target - chosen.length));
    }
    return chosen.slice(0, target);
  }

  init() {
    if (!this.isInitialized) {
      const grades = ['ថ្នាក់ទី ៨', 'ថ្នាក់ទី ៩', 'ថ្នាក់ទី ៧', 'ថ្នាក់ទី ១០', 'ថ្នាក់ទី ១១', 'ថ្នាក់ទី ១២'];
      const gSel = document.getElementById('wsGradeSelect');
      if (gSel) {
        gSel.innerHTML = grades.map(g => `<option value="${g}" ${g === this.selectedGrade ? 'selected' : ''}>${g}</option>`).join('');
        gSel.onchange = (e) => {
          this.selectedGrade = e.target.value;
          this.selectedLesson = 'all';
          this.selectedPoints.clear();
          this.renderLessonOptions();
          this.renderPointsList();
          this.updateAvailableBadge();
        };
      }

      const lSel = document.getElementById('wsLessonSelect');
      if (lSel) {
        lSel.onchange = (e) => {
          this.selectedLesson = e.target.value;
          this.selectedPoints.clear();
          this.renderPointsList();
          this.updateAvailableBadge();
        };
      }

      const lvSel = document.getElementById('wsLevelSelect');
      if (lvSel) {
        lvSel.value = this.selectedLevel;
        lvSel.onchange = (e) => {
          this.selectedLevel = e.target.value;
          this.updateAvailableBadge();
        };
      }

      const bindNum = (id, key, min, max) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.value = this[key];
        el.oninput = (e) => {
          const val = parseInt(e.target.value, 10);
          if (!isNaN(val)) this[key] = Math.max(min, Math.min(max, val));
        };
      };
      bindNum('wsQcmCount', 'qcmCount', 0, 50);
      bindNum('wsWrittenCount', 'writtenCount', 0, 20);

      const linesSel = document.getElementById('wsWritingLines');
      if (linesSel) {
        linesSel.value = String(this.writingLines);
        linesSel.onchange = (e) => {
          this.writingLines = parseInt(e.target.value, 10) || 6;
          this.renderPreview();
        };
      }

      const bindText = (id, key) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.value = this[key];
        el.oninput = (e) => {
          this[key] = e.target.value;
          this.renderPreview();
        };
      };
      bindText('wsTitleInput', 'title');
      bindText('wsDurationInput', 'duration');
      bindText('wsScoreInput', 'totalScore');

      const ansCb = document.getElementById('wsIncludeAnswerKey');
      if (ansCb) {
        ansCb.checked = this.showAnswerKey;
        ansCb.onchange = (e) => {
          this.showAnswerKey = e.target.checked;
          this.renderPreview();
        };
      }

      const tagCb = document.getElementById('wsShowPointTags');
      if (tagCb) {
        tagCb.checked = this.showPointTags;
        tagCb.onchange = (e) => {
          this.showPointTags = e.target.checked;
          this.renderPreview();
        };
      }

      // Default to Grade 9 Lesson 1 on first open so points are immediately meaningful
      const firstLessons = this.getGradeLessons(this.selectedGrade);
      if (firstLessons.length > 0) this.selectedLesson = firstLessons[0];

      this.isInitialized = true;
    }

    this.renderLessonOptions();
    this.renderPointsList();
    this.updateAvailableBadge();
    if (this.qcmItems.length === 0 && this.writtenItems.length === 0) {
      this.generate(false);
    } else {
      this.renderPreview();
    }
  }

  setQuickCount(type, value) {
    if (type === 'qcm') {
      this.qcmCount = value;
      const el = document.getElementById('wsQcmCount');
      if (el) el.value = value;
    } else {
      this.writtenCount = value;
      const el = document.getElementById('wsWrittenCount');
      if (el) el.value = value;
    }
  }

  renderLessonOptions() {
    const lSel = document.getElementById('wsLessonSelect');
    if (!lSel) return;
    const lessons = this.getGradeLessons(this.selectedGrade);
    const allCount = this.getAllQuestions().filter(q => q.g === this.selectedGrade).length;
    const opts = [
      `<option value="all" ${this.selectedLesson === 'all' ? 'selected' : ''}>គ្រប់មេរៀនទាំងអស់ (${allCount} សំណួរ)</option>`,
      ...lessons.map(l => {
        const cnt = this.getAllQuestions().filter(q => q.g === this.selectedGrade && q.l === l).length;
        return `<option value="${this.escapeHtml(l)}" ${this.selectedLesson === l ? 'selected' : ''}>${this.escapeHtml(l)} (${cnt})</option>`;
      })
    ];
    lSel.innerHTML = opts.join('');
  }

  renderPointsList() {
    const container = document.getElementById('wsPointsContainer');
    if (!container) return;
    const pts = this.getAvailablePoints();
    if (pts.length === 0) {
      container.innerHTML = `<p class="text-xs text-slate-400 italic py-2">មិនទាន់មានចំណុចសម្រាប់មេរៀននេះទេ។</p>`;
      return;
    }
    const allSelected = this.selectedPoints.size === 0;
    container.innerHTML = pts.map(([pt, cnt]) => {
      const checked = allSelected || this.selectedPoints.has(pt);
      const safePt = this.escapeHtml(pt);
      return `
        <label class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border cursor-pointer transition text-xs ${
          checked
            ? 'bg-purple-50 dark:bg-purple-900/30 border-purple-200 dark:border-purple-700 text-purple-900 dark:text-purple-200 font-medium'
            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-purple-300'
        }">
          <span class="flex items-center gap-2 min-w-0">
            <input type="checkbox" class="rounded text-purple-600 focus:ring-purple-500 ws-point-cb" data-point="${safePt}" ${checked ? 'checked' : ''}>
            <span class="truncate" title="${safePt}">${safePt}</span>
          </span>
          <span class="px-1.5 py-0.5 rounded-full bg-white dark:bg-slate-700 text-[10px] font-bold text-slate-500 dark:text-slate-300 shrink-0">${cnt}</span>
        </label>
      `;
    }).join('');

    container.querySelectorAll('.ws-point-cb').forEach(cb => {
      cb.onchange = () => {
        const allBoxes = Array.from(container.querySelectorAll('.ws-point-cb'));
        const checkedPts = allBoxes.filter(b => b.checked).map(b => b.dataset.point);
        if (checkedPts.length === allBoxes.length) {
          this.selectedPoints.clear(); // means ALL
        } else {
          this.selectedPoints = new Set(checkedPts);
        }
        this.renderPointsList();
        this.updateAvailableBadge();
      };
    });
  }

  selectAllPoints(selectAll) {
    const container = document.getElementById('wsPointsContainer');
    if (!container) return;
    if (selectAll) {
      this.selectedPoints.clear();
    } else {
      this.selectedPoints = new Set(['__NONE__']);
    }
    this.renderPointsList();
    this.updateAvailableBadge();
  }

  updateAvailableBadge() {
    const el = document.getElementById('wsAvailableCountBadge');
    if (!el) return;
    const pool = this.getBasePool();
    const eCnt = pool.filter(q => q.level === 'ងាយ').length;
    const mCnt = pool.filter(q => q.level === 'មធ្យម').length;
    const hCnt = pool.filter(q => q.level === 'ពិបាក').length;
    el.innerHTML = `មាន <strong>${pool.length}</strong> សំណួរត្រូវលក្ខខណ្ឌ <span class="text-slate-400">(ងាយ ${eCnt} • មធ្យម ${mCnt} • ពិបាក ${hCnt})</span>`;
  }

  generate(showToast = true) {
    const pool = this.getBasePool();
    if (this.selectedPoints.has('__NONE__')) {
      if (showToast && window.showToast) window.showToast('សូមជ្រើសរើសយ៉ាងហោចណាស់ ១ ចំណុច!', 'warning');
      return;
    }
    if (pool.length === 0) {
      this.qcmItems = [];
      this.writtenItems = [];
      this.renderPreview();
      if (showToast && window.showToast) window.showToast('មិនមានសំណួរត្រូវនឹងលក្ខខណ្ឌដែលបានជ្រើសទេ!', 'warning');
      return;
    }

    const qcmPool = pool.filter(q => Array.isArray(q.o) && q.o.length === 4);
    this.qcmItems = this.pickWeighted(qcmPool, this.qcmCount);
    const usedIds = new Set(this.qcmItems.map(q => q.id));
    this.writtenItems = this.pickWeighted(pool, this.writtenCount, usedIds);

    this.renderPreview();
    if (showToast && window.showToast) {
      window.showToast(`បានបង្កើតសន្លឹកកិច្ចការ៖ QCM ${this.qcmItems.length} និង សរសេរ ${this.writtenItems.length} លំហាត់!`, 'success');
    }
  }

  removeItem(section, idx) {
    if (section === 'qcm') this.qcmItems.splice(idx, 1);
    else this.writtenItems.splice(idx, 1);
    this.renderPreview();
  }

  swapItem(section, idx) {
    const usedIds = new Set([...this.qcmItems.map(q => q.id), ...this.writtenItems.map(q => q.id)]);
    let pool = this.getBasePool().filter(q => !usedIds.has(q.id));
    if (section === 'qcm') pool = pool.filter(q => Array.isArray(q.o) && q.o.length === 4);
    if (pool.length === 0) {
      if (window.showToast) window.showToast('គ្មានសំណួរផ្សេងទៀតសម្រាប់ប្តូរទេ!', 'info');
      return;
    }
    const replacement = pool[Math.floor(Math.random() * pool.length)];
    if (section === 'qcm') this.qcmItems[idx] = replacement;
    else this.writtenItems[idx] = replacement;
    this.renderPreview();
  }

  cleanPromptForWritten(qText) {
    if (!qText) return '';
    return String(qText).trim().replace(/[៖:]\s*$/, '។');
  }

  buildWritingLinesHtml(count) {
    const lines = [];
    for (let i = 0; i < count; i++) {
      lines.push(`<div class="ws-write-line"></div>`);
    }
    return lines.join('');
  }

  buildSheetHtml({ forPrint = false } = {}) {
    const profile = this.getProfile();
    const lessonDisplay = this.selectedLesson === 'all'
      ? 'គ្រប់មេរៀន (រំលឹកឡើងវិញ)'
      : this.selectedLesson.replace(/\s*\(ទំព័រ[^)]*\)/, '');
    const selectedPtsArr = this.selectedPoints.size === 0 || this.selectedPoints.has('__NONE__')
      ? []
      : Array.from(this.selectedPoints);
    const pointSummary = selectedPtsArr.length > 0
      ? selectedPtsArr.join(' • ')
      : 'គ្រប់ចំណុចក្នុងមេរៀន';

    const levelBadge = (lvl) => {
      if (lvl === 'ងាយ') return '<span class="ws-lvl ws-lvl-easy">ងាយ</span>';
      if (lvl === 'មធ្យម') return '<span class="ws-lvl ws-lvl-med">មធ្យម</span>';
      return '<span class="ws-lvl ws-lvl-hard">ពិបាក</span>';
    };

    const qcmHtml = this.qcmItems.length === 0 ? '' : `
      <div class="ws-section">
        <h4 class="ws-section-title">ផ្នែកទី ១ ៖ លំហាត់ជ្រើសរើសចម្លើយ (QCM) <span class="ws-section-sub">— ចូរគូសរង្វង់លើចម្លើយដែលត្រឹមត្រូវបំផុត (${this.qcmItems.length} សំណួរ)</span></h4>
        <div class="ws-qcm-list">
          ${this.qcmItems.map((item, idx) => {
            const opts = Array.isArray(item.o) ? item.o : [];
            const isLong = opts.some(o => String(o || '').length > 26);
            const gridCls = isLong ? 'ws-opts-1' : 'ws-opts-4';
            return `
              <div class="ws-item">
                <div class="ws-item-head">
                  <div class="ws-item-q">
                    <span class="ws-num">${idx + 1}.</span>
                    <span>${this.formatMath(item.q)}</span>
                    ${this.showPointTags ? `<span class="ws-meta-inline">[${this.escapeHtml(item.p || '')}] ${levelBadge(item.level)}</span>` : ''}
                  </div>
                  ${forPrint ? '' : `
                    <div class="ws-item-actions no-print">
                      <button type="button" onclick="window.worksheetBuilder.swapItem('qcm', ${idx})" title="ប្តូរលំហាត់" class="ws-act-btn text-blue-600 hover:bg-blue-50"><i class="fa-solid fa-arrows-rotate"></i></button>
                      <button type="button" onclick="window.worksheetBuilder.removeItem('qcm', ${idx})" title="លុបលំហាត់" class="ws-act-btn text-red-500 hover:bg-red-50"><i class="fa-solid fa-xmark"></i></button>
                    </div>
                  `}
                </div>
                <div class="${gridCls}">
                  ${opts.map((opt, oi) => `
                    <div class="ws-opt">
                      <span class="ws-opt-circle">${this.optionLabels[oi] || oi}</span>
                      <span>${this.formatMath(opt)}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    const writtenHtml = this.writtenItems.length === 0 ? '' : `
      <div class="ws-section ${this.qcmItems.length > 0 ? 'ws-written-sep' : ''}">
        <h4 class="ws-section-title">ផ្នែកទី ${this.qcmItems.length > 0 ? '២' : '១'} ៖ លំហាត់បែបសរសេរ <span class="ws-section-sub">— ចូរដោះស្រាយនិងបង្ហាញជំហានលម្អិត (${this.writtenItems.length} លំហាត់)</span></h4>
        <div class="ws-written-list">
          ${this.writtenItems.map((item, idx) => `
            <div class="ws-item ws-written-item">
              <div class="ws-item-head">
                <div class="ws-item-q">
                  <span class="ws-num">${idx + 1}.</span>
                  <span>${this.formatMath(this.cleanPromptForWritten(item.q))}</span>
                  ${this.showPointTags ? `<span class="ws-meta-inline">[${this.escapeHtml(item.p || '')}] ${levelBadge(item.level)}</span>` : ''}
                </div>
                ${forPrint ? '' : `
                  <div class="ws-item-actions no-print">
                    <button type="button" onclick="window.worksheetBuilder.swapItem('written', ${idx})" title="ប្តូរលំហាត់" class="ws-act-btn text-blue-600 hover:bg-blue-50"><i class="fa-solid fa-arrows-rotate"></i></button>
                    <button type="button" onclick="window.worksheetBuilder.removeItem('written', ${idx})" title="លុបលំហាត់" class="ws-act-btn text-red-500 hover:bg-red-50"><i class="fa-solid fa-xmark"></i></button>
                  </div>
                `}
              </div>
              <div class="ws-solution-box">
                <div class="ws-solution-label">ដំណោះស្រាយ.</div>
                ${this.buildWritingLinesHtml(this.writingLines)}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    const answerKeyHtml = (!this.showAnswerKey || (this.qcmItems.length === 0 && this.writtenItems.length === 0)) ? '' : `
      <div class="ws-answer-key ws-page-break">
        <div class="ws-ak-header">
          <h4 class="font-moul">សន្លឹកចម្លើយ និងដំណោះស្រាយសង្ខេប</h4>
          <p>${this.escapeHtml(this.title)} — ${this.escapeHtml(this.selectedGrade)} • ${this.escapeHtml(lessonDisplay)}</p>
        </div>

        ${this.qcmItems.length === 0 ? '' : `
          <div class="ws-ak-block">
            <h5>ក. ចម្លើយផ្នែក QCM (${this.qcmItems.length} សំណួរ)</h5>
            <div class="ws-ak-grid">
              ${this.qcmItems.map((item, idx) => {
                const ansIdx = typeof item.a === 'number' ? item.a : 0;
                const ansLetter = this.optionLabels[ansIdx] || 'A';
                const ansText = (item.o && item.o[ansIdx]) ? item.o[ansIdx] : '';
                return `<div class="ws-ak-cell"><strong>${idx + 1}.</strong> <span class="ws-ak-letter">${ansLetter}</span> <span class="ws-ak-val">${this.formatMath(ansText)}</span></div>`;
              }).join('')}
            </div>
          </div>
        `}

        ${this.writtenItems.length === 0 ? '' : `
          <div class="ws-ak-block">
            <h5>ខ. ចម្លើយ និងដំណោះស្រាយលំហាត់បែបសរសេរ (${this.writtenItems.length} លំហាត់)</h5>
            <div class="ws-ak-written">
              ${this.writtenItems.map((item, idx) => {
                const ansIdx = typeof item.a === 'number' ? item.a : 0;
                const ansText = (item.o && item.o[ansIdx]) ? item.o[ansIdx] : '';
                return `
                  <div class="ws-ak-witem">
                    <strong>${idx + 1}.</strong>
                    <span class="ws-ak-wans">ចម្លើយ៖ ${this.formatMath(ansText)}</span>
                    ${item.e ? `<div class="ws-ak-wexp">ពន្យល់៖ ${this.formatMath(item.e)}</div>` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `}
      </div>
    `;

    return `
      <div class="ws-sheet">
        <!-- Official NGS Header -->
        <div class="ws-header">
          <div class="ws-kingdom">
            <div class="font-moul">ព្រះរាជាណាចក្រកម្ពុជា</div>
            <div class="font-moul ws-sub-kingdom">ជាតិ សាសនា ព្រះមហាក្សត្រ</div>
            <div class="ws-ornament">❖ ─── ❖ ─── ❖</div>
          </div>
          <div class="ws-school-row">
            <div class="ws-school-left">
              <div class="font-bold">${this.escapeHtml(profile.school)}</div>
              <div>គ្រូបង្រៀន៖ <strong>${this.escapeHtml(profile.name)}</strong></div>
              <div>ឆ្នាំសិក្សា ${this.escapeHtml(profile.year)}</div>
            </div>
            <div class="ws-title-right">
              <div class="ws-main-title font-moul">${this.escapeHtml(this.title)}</div>
              <div class="ws-lesson-line">${this.escapeHtml(this.selectedGrade)} — ${this.escapeHtml(lessonDisplay)}</div>
              <div class="ws-meta-line">ចំណុច៖ ${this.escapeHtml(pointSummary)}</div>
            </div>
          </div>
          <div class="ws-student-bar">
            <span>ឈ្មោះសិស្ស៖ ...............................................</span>
            <span>ថ្នាក់៖ ............</span>
            <span>រយៈពេល៖ <strong>${this.escapeHtml(this.duration)}</strong></span>
            <span class="ws-score-box">ពិន្ទុ៖ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/ ${this.escapeHtml(this.totalScore)}</span>
          </div>
        </div>

        ${(this.qcmItems.length === 0 && this.writtenItems.length === 0)
          ? `<div class="text-center py-12 text-slate-400">
               <p class="text-sm font-bold">មិនទាន់មានលំហាត់នៅលើសន្លឹកកិច្ចការទេ</p>
               <p class="text-xs mt-1">សូមជ្រើសមេរៀន ចំណុច កម្រិត រួចចុច «បង្កើតសន្លឹកកិច្ចការ»។</p>
             </div>`
          : `${qcmHtml}${writtenHtml}${answerKeyHtml}`
        }

        <div class="ws-footer">
          <span>វិទ្យាល័យព្រះយុគន្ធរ សាលារៀនជំនាន់ថ្មី (NGS)</span>
          <span>សូមសិស្សានុសិស្សខិតខំធ្វើលំហាត់ដោយខ្លួនឯង!</span>
        </div>
      </div>
    `;
  }

  renderPreview() {
    const preview = document.getElementById('wsPreviewArea');
    if (!preview) return;
    preview.innerHTML = this.buildSheetHtml({ forPrint: false });
    const countLabel = document.getElementById('wsCurrentSheetBadge');
    if (countLabel) {
      countLabel.textContent = `QCM ${this.qcmItems.length} • សរសេរ ${this.writtenItems.length}`;
    }
  }

  exportPDF() {
    if (this.qcmItems.length === 0 && this.writtenItems.length === 0) {
      if (window.showToast) window.showToast('សូមបង្កើតសន្លឹកកិច្ចការជាមុនសិន!', 'warning');
      return;
    }

    let printRoot = document.getElementById('worksheetPrintRoot');
    if (!printRoot) {
      printRoot = document.createElement('div');
      printRoot.id = 'worksheetPrintRoot';
      document.body.appendChild(printRoot);
    }

    printRoot.innerHTML = this.buildSheetHtml({ forPrint: true });
    document.body.classList.add('printing-worksheet');

    const prevTitle = document.title;
    document.title = `${this.title} - ${this.selectedGrade}`;

    const cleanup = () => {
      document.body.classList.remove('printing-worksheet');
      document.title = prevTitle;
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);

    setTimeout(() => {
      window.print();
      // Fallback cleanup for browsers that don't always trigger afterprint
      setTimeout(cleanup, 1200);
    }, 150);
  }
}

window.worksheetBuilder = new WorksheetBuilder();
