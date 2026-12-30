/**
 * Interactive Single-File Lesson Plan Manager & Editor
 * Supports:
 *  - 1 Lesson = 1 Single File (multi-part sessions grouped as tabs inside 1 viewer!)
 *  - Editing date (កាលបរិច្ឆេទ), lunar date, class, teacher, duration INSIDE each file
 *  - Auto-converting ISO date -> Khmer formatted date
 *  - LocalStorage persistence via window.appStore.data.lessonPlanEdits
 *  - Clean A4 Print / PDF export & standalone single-file HTML download
 */

class LessonPlanManager {
  constructor() {
    this.gradeFilter = 'ALL';
    this.activePlanId = null;
    this.activeSessionIdx = 0; // -1 means "Show All Sessions"
    this.includeWorksheetOnPrint = true;
    this.khMonths = [
      'មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា',
      'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ'
    ];
    this.khDigits = ['០', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩'];
  }

  toKhNum(val) {
    return String(val).replace(/\d/g, d => this.khDigits[parseInt(d, 10)] || d);
  }

  isoToKhmerDate(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return '';
    const [y, m, d] = iso.split('-').map(n => parseInt(n, 10));
    if (!y || !m || !d || m < 1 || m > 12) return '';
    return `ថ្ងៃទី${this.toKhNum(d)} ខែ${this.khMonths[m - 1]} ឆ្នាំ${this.toKhNum(y)}`;
  }

  escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  renderMathText(html) {
    if (!html) return '';
    let out = String(html).replace(/\n/g, '<br>');
    if (typeof window.katex === 'undefined') return out;

    // Display math $$...$$
    out = out.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => {
      try {
        return window.katex.renderToString(expr.trim(), { displayMode: true, throwOnError: false });
      } catch (e) {
        return expr;
      }
    });
    // Inline math $...$
    out = out.replace(/\$([^$\n]+?)\$/g, (_, expr) => {
      try {
        return window.katex.renderToString(expr.trim(), { displayMode: false, throwOnError: false });
      } catch (e) {
        return expr;
      }
    });
    return out;
  }

  getAllPlans() {
    const edits = (window.appStore && window.appStore.data && window.appStore.data.lessonPlanEdits) || {};
    const builtIn = (window.DEFAULT_LESSON_PLANS || []).map(p => {
      const ov = edits[p.id] || {};
      const mergedSessions = (p.sessions || []).map(s => {
        const sov = (ov.sessions && ov.sessions[s.id]) || {};
        return { ...s, ...sov };
      });
      return {
        ...p,
        className: ov.className !== undefined ? ov.className : p.className,
        teacherName: ov.teacherName !== undefined ? ov.teacherName : p.teacherName,
        schoolName: ov.schoolName !== undefined ? ov.schoolName : p.schoolName,
        status: ov.status !== undefined ? ov.status : p.status,
        sessions: mergedSessions,
        isBuiltIn: true
      };
    });

    const custom = ((window.appStore && window.appStore.data && window.appStore.data.lessonPlans) || []).map(p => ({
      ...p,
      isBuiltIn: false
    }));

    return [...builtIn, ...custom];
  }

  getPlanById(id) {
    return this.getAllPlans().find(p => String(p.id) === String(id)) || null;
  }

  getCount() {
    return this.getAllPlans().length;
  }

  setGradeFilter(grade) {
    this.gradeFilter = grade;
    this.renderList();
  }

  renderList() {
    const listEl = document.getElementById('lessonPlansList');
    if (!listEl) return;

    const allPlans = this.getAllPlans();
    const filtered = this.gradeFilter === 'ALL'
      ? allPlans
      : allPlans.filter(p => p.grade === this.gradeFilter);

    const g8Count = allPlans.filter(p => p.grade === 'ថ្នាក់ទី ៨').length;
    const g9Count = allPlans.filter(p => p.grade === 'ថ្នាក់ទី ៩').length;

    const filterBtns = [
      { key: 'ALL', label: `ទាំងអស់ (${allPlans.length})` },
      { key: 'ថ្នាក់ទី ៨', label: `ថ្នាក់ទី ៨ (${g8Count})` },
      { key: 'ថ្នាក់ទី ៩', label: `ថ្នាក់ទី ៩ (${g9Count})` }
    ];

    const g9Notice = g9Count === 0 && (this.gradeFilter === 'ALL' || this.gradeFilter === 'ថ្នាក់ទី ៩') ? `
      <div class="p-4 mb-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="flex items-start gap-3">
          <span class="text-xl shrink-0">⚠️</span>
          <div class="text-xs leading-relaxed text-amber-900 dark:text-amber-200">
            <p class="font-bold">មិនទាន់មានឯកសារកិច្ចតែងការ «ថ្នាក់ទី ៩» នៅឡើយទេ</p>
            <p class="text-amber-800/90 dark:text-amber-300/90 mt-0.5">
              ក្នុងសារដែលបានផ្ញើមកមុននេះ មានតែឯកសារកិច្ចតែងការថ្នាក់ទី ៨ (មេរៀនទី១៨ ផ្នែក ២–៦ និងមេរៀនទី១៩ មាត្រដ្ឋាន) ប៉ុណ្ណោះ។
              សូមផ្ញើឯកសារកិច្ចតែងការថ្នាក់ទី ៩ ឬចុច «+ ដាក់កិច្ចតែងការថ្មី» ដើម្បីបញ្ចូលបន្ថែម។
            </p>
          </div>
        </div>
        <button type="button" onclick="document.getElementById('btnOpenAddPlan').click()" class="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shrink-0 transition">
          + បន្ថែមថ្នាក់ទី ៩
        </button>
      </div>
    ` : '';

    const cardsHtml = filtered.length === 0 ? `
      <div class="card-soft p-8 text-center text-slate-400">
        <i class="fa-regular fa-folder-open text-4xl mb-3 text-purple-300"></i>
        <p class="text-sm font-bold">មិនទាន់មានកិច្ចតែងការសម្រាប់កម្រិតនេះទេ</p>
      </div>
    ` : filtered.map(p => {
      const sessCount = (p.sessions || []).length;
      const datePreview = sessCount === 1
        ? (p.sessions[0].dateKhmer || p.sessions[0].dateISO || 'មិនទាន់កំណត់ថ្ងៃ')
        : sessCount > 1
          ? `${sessCount} ផ្នែក (${p.sessions[0].dateKhmer || ''} → ${p.sessions[sessCount - 1].dateKhmer || ''})`
          : (p.date || '');

      return `
        <div class="card-soft p-5 mb-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:border-purple-300 transition">
          <div class="flex items-start gap-4 flex-1 min-w-0">
            <div class="w-12 h-12 rounded-2xl ${p.grade === 'ថ្នាក់ទី ៩' ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300' : 'bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300'} flex items-center justify-center text-xl shrink-0">
              <i class="fa-solid fa-file-lines"></i>
            </div>
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center gap-2 mb-1.5">
                <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${p.grade === 'ថ្នាក់ទី ៩' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}">${this.escapeHtml(p.grade)}</span>
                <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-700">1 មេរៀន = 1 File</span>
                ${sessCount > 1 ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-indigo-100 text-indigo-700">${sessCount} ផ្នែកបញ្ចូលគ្នា</span>` : ''}
                <span class="px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">${this.escapeHtml(p.className || '')}</span>
              </div>
              <h3 class="font-bold text-gray-900 dark:text-white text-base leading-snug">${this.escapeHtml(p.title)}</h3>
              <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span><i class="fa-regular fa-calendar text-purple-500 mr-1"></i>${this.escapeHtml(datePreview)}</span>
                <span><i class="fa-solid fa-chalkboard-user text-purple-500 mr-1"></i>${this.escapeHtml(p.teacherName || 'អ្នកគ្រូ ថោង សុភារី')}</span>
                ${p.methodSummary ? `<span><i class="fa-solid fa-layer-group text-purple-500 mr-1"></i>${this.escapeHtml(p.methodSummary)}</span>` : ''}
              </p>
              ${p.sourceNote ? `<p class="text-[11px] text-slate-400 mt-1.5 italic">${this.escapeHtml(p.sourceNote)}</p>` : ''}
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button type="button" onclick="window.lessonPlanManager.openViewer('${this.escapeHtml(p.id)}')" class="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-2 transition shadow">
              <i class="fa-regular fa-pen-to-square"></i> បើកមើល &amp; កែកាលបរិច្ឆេទ
            </button>
            <button type="button" onclick="window.lessonPlanManager.printPlan('${this.escapeHtml(p.id)}', -1)" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 transition shadow" title="បោះពុម្ព / រក្សាទុកជា PDF">
              <i class="fa-solid fa-file-pdf"></i> PDF
            </button>
            <button type="button" onclick="window.lessonPlanManager.downloadSingleHtml('${this.escapeHtml(p.id)}')" class="px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-purple-50 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5 transition" title="ទាញយកជាឯកសារ .html តែមួយ">
              <i class="fa-solid fa-download text-purple-600"></i> File
            </button>
            ${!p.isBuiltIn ? `
              <button type="button" onclick="window.lessonPlanManager.deleteCustomPlan('${this.escapeHtml(p.id)}')" class="px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold transition" title="លុប">
                <i class="fa-solid fa-trash"></i>
              </button>
            ` : ''}
          </div>
        </div>
      `;
    }).join('');

    listEl.innerHTML = `
      <div class="flex flex-wrap items-center gap-2 mb-4">
        ${filterBtns.map(b => `
          <button type="button" onclick="window.lessonPlanManager.setGradeFilter('${b.key}')" class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${this.gradeFilter === b.key ? 'bg-purple-600 text-white shadow' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-purple-50'}">
            ${b.label}
          </button>
        `).join('')}
      </div>
      ${g9Notice}
      ${cardsHtml}
    `;

    // Sync dashboard counter
    const countPlans = document.getElementById('countLessonPlans');
    if (countPlans) countPlans.textContent = allPlans.length;
  }

  openViewer(planId, sessionIdx = 0) {
    const plan = this.getPlanById(planId);
    if (!plan) return;
    this.activePlanId = plan.id;
    this.activeSessionIdx = sessionIdx >= (plan.sessions || []).length ? 0 : sessionIdx;
    const modal = document.getElementById('lessonPlanViewerModal');
    if (!modal) return;
    modal.classList.remove('hidden');
    this.renderViewer();
  }

  closeViewer() {
    const modal = document.getElementById('lessonPlanViewerModal');
    if (modal) modal.classList.add('hidden');
  }

  switchSession(idx) {
    this.activeSessionIdx = idx;
    this.renderViewer();
  }

  renderSessionDocument(plan, s, forPrint = false) {
    const teacherName = s.teacherName || plan.teacherName || 'អ្នកគ្រូ ថោង សុភារី';
    const className = s.className || plan.className || '8NGS-B2';
    const duration = s.duration || '៩០ នាទី';
    const dateKh = s.dateKhmer || this.isoToKhmerDate(s.dateISO) || 'ថ្ងៃទី...... ខែ...... ឆ្នាំ២០២៦';
    const lunar = s.lunarDate || '';

    const stepsRows = (s.steps || []).map(st => `
      <tr class="lp-step-header">
        <td colspan="3">${this.escapeHtml(st.stepTitle)}</td>
      </tr>
      <tr>
        <td class="lp-col-side">${this.renderMathText(st.teacher)}</td>
        <td class="lp-col-mid">${this.renderMathText(st.content)}</td>
        <td class="lp-col-side">${this.renderMathText(st.student)}</td>
      </tr>
    `).join('');

    const wsHtml = (s.worksheet && s.worksheet.length > 0 && (!forPrint || this.includeWorksheetOnPrint)) ? `
      <div class="lp-worksheet ${forPrint ? 'lp-page-break' : ''}">
        <div class="text-center mb-3">
          <h4 class="font-bold text-base text-slate-900">សន្លឹកកិច្ចការ / លំហាត់បន្ថែម</h4>
          <p class="text-xs text-slate-600">${this.escapeHtml(plan.title)} — ${this.escapeHtml(s.partLabel || '')} (${this.escapeHtml(s.subTitle || '')})</p>
          <p class="text-xs text-slate-500 mt-1">ឈ្មោះសិស្ស៖ ............................................... &nbsp;&nbsp; ថ្នាក់៖ ${this.escapeHtml(className)} &nbsp;&nbsp; កាលបរិច្ឆេទ៖ ${this.escapeHtml(dateKh)}</p>
        </div>
        <table class="lp-table">
          <thead>
            <tr>
              <th style="width:52%;">លំហាត់</th>
              <th style="width:48%;">ដំណោះស្រាយ</th>
            </tr>
          </thead>
          <tbody>
            ${s.worksheet.map(q => `
              <tr>
                <td style="padding:10px; vertical-align:top;">${this.renderMathText(q)}</td>
                <td style="padding:10px; height:76px; vertical-align:top;"></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    ` : '';

    return `
      <article class="lp-doc ${forPrint ? 'lp-doc-print' : ''}">
        <div class="text-center mb-3">
          <h3 class="font-moul text-base text-purple-900 dark:text-purple-200 lp-title">កិច្ចតែងការបង្រៀន</h3>
          <p class="text-xs text-slate-500">${this.escapeHtml(plan.schoolName || 'វិទ្យាល័យព្រះយុគន្ធរ សាលារៀនជំនាន់ថ្មី')}</p>
        </div>

        <div class="lp-meta-grid">
          <div><strong>ថ្នាក់ទី៖</strong> ${this.escapeHtml(className)} (${this.escapeHtml(plan.grade)})</div>
          <div><strong>មុខវិជ្ជា៖</strong> ${this.escapeHtml(plan.subject || 'គណិតវិទ្យា')}</div>
          <div><strong>មេរៀន៖</strong> ${this.escapeHtml(plan.title)}</div>
          <div><strong>រយៈពេល៖</strong> ${this.escapeHtml(duration)}</div>
          <div><strong>កាលបរិច្ឆេទ៖</strong> <span class="font-bold text-purple-700">${this.escapeHtml(dateKh)}</span></div>
          <div><strong>បង្រៀនដោយ៖</strong> ${this.escapeHtml(teacherName)}</div>
        </div>

        <div class="lp-section">
          <h4>១. វត្ថុបំណងមេរៀន <span class="font-normal text-xs text-slate-500">(ក្រោយពីរៀនមេរៀនចប់ សិស្សអាច៖)</span></h4>
          <ul class="list-disc pl-5 space-y-1 text-xs leading-relaxed">
            <li><strong>វិជ្ជាសម្បទា៖</strong> ${this.renderMathText(s.objectives && s.objectives.knowledge || '')}</li>
            <li><strong>បំណិនសម្បទា៖</strong> ${this.renderMathText(s.objectives && s.objectives.skill || '')}</li>
            <li><strong>ចរិយាសម្បទា៖</strong> ${this.renderMathText(s.objectives && s.objectives.attitude || '')}</li>
          </ul>
        </div>

        <div class="lp-section">
          <h4>២. ខ្លឹមសារមេរៀន</h4>
          <p class="text-xs font-bold text-slate-800 pl-2">${this.escapeHtml(s.subTitle || plan.title)}</p>
        </div>

        <div class="lp-section">
          <h4>៣. សម្ភារឧបទេស</h4>
          <ul class="list-disc pl-5 space-y-0.5 text-xs">
            <li><strong>សម្រាប់គ្រូ៖</strong> ${this.escapeHtml(s.materials && s.materials.teacher || 'សន្លឹកកិច្ចការ រូបភាព កុំព្យូទ័រ')}</li>
            <li><strong>សម្រាប់សិស្ស៖</strong> ${this.escapeHtml(s.materials && s.materials.student || 'សៀវភៅសិក្សាគោល សន្លឹកកិច្ចការ សៀវភៅកត់ត្រា')}</li>
          </ul>
        </div>

        <div class="lp-section">
          <h4>៤. វិធីសាស្រ្តបង្រៀន</h4>
          <p class="text-xs pl-2">${this.escapeHtml(s.method || plan.methodSummary || '5Es')}</p>
        </div>

        <div class="lp-section">
          <h4>៥. ដំណើរការនៃការបង្រៀន</h4>
          <table class="lp-table">
            <thead>
              <tr>
                <th style="width:22%;">សកម្មភាពគ្រូ</th>
                <th style="width:56%;">ខ្លឹមសារមេរៀន</th>
                <th style="width:22%;">សកម្មភាពសិស្ស</th>
              </tr>
            </thead>
            <tbody>
              ${stepsRows}
            </tbody>
          </table>
        </div>

        <div class="lp-sign-date">
          ${lunar ? `<p>${this.escapeHtml(lunar)}</p>` : ''}
          <p>រាជធានីភ្នំពេញ, ${this.escapeHtml(dateKh)}</p>
        </div>

        <div class="lp-sign-grid">
          <div>
            <p class="font-bold">បានឃើញ និងឯកភាព</p>
            <p class="text-xs">ជ.គណៈគ្រប់គ្រងសាលារៀនជំនាន់ថ្មី</p>
            <div class="h-12"></div>
          </div>
          <div>
            <p class="font-bold">បានឃើញ និងពិនិត្យ</p>
            <p class="text-xs">ប្រធានក្រុមបច្ចេកទេស</p>
            <div class="h-12"></div>
          </div>
          <div>
            <p class="font-bold">គ្រូបង្រៀន</p>
            <div class="h-12"></div>
            <p class="font-bold">${this.escapeHtml(teacherName)}</p>
          </div>
        </div>

        ${wsHtml}
      </article>
    `;
  }

  renderViewer() {
    const plan = this.getPlanById(this.activePlanId);
    if (!plan) return;

    const titleEl = document.getElementById('lpViewerTitle');
    const subEl = document.getElementById('lpViewerSub');
    const bodyEl = document.getElementById('lpViewerBody');
    const tabsEl = document.getElementById('lpViewerTabs');
    const editorEl = document.getElementById('lpViewerEditor');

    if (titleEl) titleEl.textContent = `${plan.grade} — ${plan.title}`;
    if (subEl) subEl.textContent = `${plan.sourceNote || ''}`;

    const sessions = plan.sessions || [];
    if (tabsEl) {
      if (sessions.length > 1) {
        tabsEl.classList.remove('hidden');
        tabsEl.innerHTML = [
          ...sessions.map((s, idx) => `
            <button type="button" onclick="window.lessonPlanManager.switchSession(${idx})" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${this.activeSessionIdx === idx ? 'bg-purple-600 text-white shadow' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-purple-100'}">
              ${this.escapeHtml(s.partLabel)}
            </button>
          `),
          `<button type="button" onclick="window.lessonPlanManager.switchSession(-1)" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${this.activeSessionIdx === -1 ? 'bg-emerald-600 text-white shadow' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-emerald-100'}">
            <i class="fa-solid fa-layer-group mr-1"></i> បង្ហាញទាំងអស់ (${sessions.length})
          </button>`
        ].join('');
      } else {
        tabsEl.classList.add('hidden');
      }
    }

    const editSession = this.activeSessionIdx >= 0 ? sessions[this.activeSessionIdx] : sessions[0];
    if (editorEl && editSession) {
      const targetLabel = this.activeSessionIdx === -1 ? 'គ្រប់ផ្នែក (ថ្នាក់/គ្រូ) ឬកែផ្នែកនីមួយៗ' : (editSession.partLabel || 'មេរៀននេះ');
      editorEl.innerHTML = `
        <div class="p-3.5 rounded-2xl bg-purple-50/80 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800/60 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h4 class="text-xs font-bold text-purple-900 dark:text-purple-200 flex items-center gap-1.5">
              <i class="fa-solid fa-calendar-pen"></i> កែកាលបរិច្ឆេទ និងព័ត៌មានខាងក្នុង (${this.escapeHtml(targetLabel)})
            </h4>
            <label class="flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-300 cursor-pointer">
              <input type="checkbox" id="lpIncludeWorksheetChk" ${this.includeWorksheetOnPrint ? 'checked' : ''} onchange="window.lessonPlanManager.includeWorksheetOnPrint = this.checked">
              <span>រួមបញ្ចូលសន្លឹកកិច្ចការពេល Print PDF</span>
            </label>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            <div>
              <label class="block text-[10.5px] font-bold text-slate-600 dark:text-slate-300 mb-0.5">ជ្រើសកាលបរិច្ឆេទ</label>
              <input id="lpEditDateISO" type="date" value="${this.escapeHtml(editSession.dateISO || '')}" onchange="window.lessonPlanManager.onDateISOChange(this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-purple-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-xs">
            </div>
            <div>
              <label class="block text-[10.5px] font-bold text-slate-600 dark:text-slate-300 mb-0.5">កាលបរិច្ឆេទ (ខ្មែរ)</label>
              <input id="lpEditDateKhmer" type="text" value="${this.escapeHtml(editSession.dateKhmer || '')}" class="w-full px-2.5 py-1.5 rounded-lg border border-purple-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-xs">
            </div>
            <div>
              <label class="block text-[10.5px] font-bold text-slate-600 dark:text-slate-300 mb-0.5">ថ្ងៃចន្ទគតិ (ព.ស.)</label>
              <input id="lpEditLunar" type="text" value="${this.escapeHtml(editSession.lunarDate || '')}" class="w-full px-2.5 py-1.5 rounded-lg border border-purple-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-xs">
            </div>
            <div>
              <label class="block text-[10.5px] font-bold text-slate-600 dark:text-slate-300 mb-0.5">ថ្នាក់ទី</label>
              <input id="lpEditClass" type="text" value="${this.escapeHtml(editSession.className || plan.className || '8NGS-B2')}" class="w-full px-2.5 py-1.5 rounded-lg border border-purple-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-xs">
            </div>
            <div>
              <label class="block text-[10.5px] font-bold text-slate-600 dark:text-slate-300 mb-0.5">បង្រៀនដោយ</label>
              <input id="lpEditTeacher" type="text" value="${this.escapeHtml(editSession.teacherName || plan.teacherName || 'អ្នកគ្រូ ថោង សុភារី')}" class="w-full px-2.5 py-1.5 rounded-lg border border-purple-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-xs">
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2 pt-1">
            <button type="button" onclick="window.lessonPlanManager.saveViewerEdits()" class="px-4 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow transition flex items-center gap-1.5">
              <i class="fa-solid fa-floppy-disk"></i> រក្សាទុកការកែប្រែ
            </button>
            <button type="button" onclick="window.lessonPlanManager.printPlan('${this.escapeHtml(plan.id)}', ${this.activeSessionIdx})" class="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow transition flex items-center gap-1.5">
              <i class="fa-solid fa-file-pdf"></i> បោះពុម្ព / Save PDF
            </button>
            <button type="button" onclick="window.lessonPlanManager.downloadSingleHtml('${this.escapeHtml(plan.id)}')" class="px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 text-slate-700 dark:text-slate-200 text-xs font-bold transition flex items-center gap-1.5">
              <i class="fa-solid fa-download text-purple-600"></i> ទាញយក File (.html)
            </button>
            ${plan.isBuiltIn ? `
              <button type="button" onclick="window.lessonPlanManager.resetPlanEdits('${this.escapeHtml(plan.id)}')" class="px-3 py-1.5 rounded-xl text-slate-500 hover:text-red-600 text-[11px] font-bold ml-auto transition">
                <i class="fa-solid fa-rotate-left mr-1"></i> កំណត់ដើមវិញ
              </button>
            ` : ''}
          </div>
        </div>
      `;
    }

    if (bodyEl) {
      if (this.activeSessionIdx === -1) {
        bodyEl.innerHTML = sessions.map((s, i) => `
          <div class="${i > 0 ? 'mt-8 pt-8 border-t-4 border-dashed border-purple-200' : ''}">
            ${this.renderSessionDocument(plan, s, false)}
          </div>
        `).join('');
      } else {
        const s = sessions[this.activeSessionIdx];
        bodyEl.innerHTML = s ? this.renderSessionDocument(plan, s, false) : '';
      }
    }
  }

  onDateISOChange(isoVal) {
    const khInput = document.getElementById('lpEditDateKhmer');
    const kh = this.isoToKhmerDate(isoVal);
    if (khInput && kh) khInput.value = kh;
  }

  saveViewerEdits() {
    const plan = this.getPlanById(this.activePlanId);
    if (!plan) return;

    const dateISO = (document.getElementById('lpEditDateISO')?.value || '').trim();
    const dateKhmer = (document.getElementById('lpEditDateKhmer')?.value || '').trim() || this.isoToKhmerDate(dateISO);
    const lunarDate = (document.getElementById('lpEditLunar')?.value || '').trim();
    const className = (document.getElementById('lpEditClass')?.value || '').trim();
    const teacherName = (document.getElementById('lpEditTeacher')?.value || '').trim();

    if (plan.isBuiltIn) {
      if (!window.appStore.data.lessonPlanEdits) window.appStore.data.lessonPlanEdits = {};
      if (!window.appStore.data.lessonPlanEdits[plan.id]) window.appStore.data.lessonPlanEdits[plan.id] = { sessions: {} };
      const ov = window.appStore.data.lessonPlanEdits[plan.id];
      if (!ov.sessions) ov.sessions = {};
      if (className) ov.className = className;
      if (teacherName) ov.teacherName = teacherName;

      if (this.activeSessionIdx === -1) {
        (plan.sessions || []).forEach(s => {
          ov.sessions[s.id] = { ...(ov.sessions[s.id] || {}), className, teacherName };
        });
      } else {
        const s = (plan.sessions || [])[this.activeSessionIdx];
        if (s) {
          ov.sessions[s.id] = { ...(ov.sessions[s.id] || {}), dateISO, dateKhmer, lunarDate, className, teacherName };
        }
      }
    } else {
      const target = (window.appStore.data.lessonPlans || []).find(p => String(p.id) === String(plan.id));
      if (target) {
        target.className = className;
        target.teacherName = teacherName;
        if (target.sessions && target.sessions[0]) {
          target.sessions[0].dateISO = dateISO;
          target.sessions[0].dateKhmer = dateKhmer;
          target.sessions[0].lunarDate = lunarDate;
          target.sessions[0].className = className;
          target.sessions[0].teacherName = teacherName;
        }
      }
    }

    window.appStore.save();
    this.renderViewer();
    this.renderList();
    if (window.showNotification) {
      window.showNotification('រក្សាទុកជោគជ័យ', 'បានកែប្រែកាលបរិច្ឆេទ និងព័ត៌មានកិច្ចតែងការរួចរាល់!', 'success');
    }
  }

  resetPlanEdits(planId) {
    window.showStandardDialog({
      title: 'កំណត់កិច្ចតែងការដើមវិញ',
      text: 'តើអ្នកគ្រូចង់លុបការកែកាលបរិច្ឆេទ និងត្រឡប់ទៅតម្លៃដើមវិញមែនទេ?',
      icon: 'warning',
      showCancel: true,
      confirmText: 'កំណត់ដើមវិញ',
      cancelText: 'បោះបង់',
      onConfirm: () => {
        if (window.appStore.data.lessonPlanEdits) {
          delete window.appStore.data.lessonPlanEdits[planId];
          window.appStore.save();
        }
        this.renderViewer();
        this.renderList();
      }
    });
  }

  deleteCustomPlan(planId) {
    window.showStandardDialog({
      title: 'បញ្ជាក់ការលុប',
      text: 'តើអ្នកគ្រូពិតជាចង់លុបកិច្ចតែងការនេះមែនទេ?',
      icon: 'warning',
      showCancel: true,
      confirmText: 'លុប',
      cancelText: 'បោះបង់',
      onConfirm: () => {
        window.appStore.data.lessonPlans = (window.appStore.data.lessonPlans || []).filter(p => String(p.id) !== String(planId));
        window.appStore.save();
        this.renderList();
        if (window.showNotification) window.showNotification('លុបរួចរាល់', 'បានលុបកិច្ចតែងការ', 'info');
      }
    });
  }

  printPlan(planId, sessionIdx = -1) {
    const plan = this.getPlanById(planId);
    if (!plan) return;
    let printRoot = document.getElementById('lessonPlanPrintRoot');
    if (!printRoot) {
      printRoot = document.createElement('div');
      printRoot.id = 'lessonPlanPrintRoot';
      document.body.appendChild(printRoot);
    }

    const sessions = sessionIdx === -1 ? (plan.sessions || []) : [(plan.sessions || [])[sessionIdx] || (plan.sessions || [])[0]];
    printRoot.innerHTML = sessions.filter(Boolean).map((s, i) => `
      <div class="${i > 0 ? 'lp-page-break' : ''}">
        ${this.renderSessionDocument(plan, s, true)}
      </div>
    `).join('');

    document.body.classList.add('printing-lessonplan');
    const cleanup = () => {
      document.body.classList.remove('printing-lessonplan');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    setTimeout(() => window.print(), 150);
  }

  downloadSingleHtml(planId) {
    const plan = this.getPlanById(planId);
    if (!plan) return;
    const bodyHtml = (plan.sessions || []).map((s, i) => `
      <div class="${i > 0 ? 'lp-page-break' : ''}">
        ${this.renderSessionDocument(plan, s, true)}
      </div>
    `).join('');

    const fullDoc = `<!DOCTYPE html>
<html lang="km">
<head>
  <meta charset="UTF-8">
  <title>${this.escapeHtml(plan.grade + ' - ' + plan.title)}</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Battambang:wght@400;700&family=Moul&display=swap">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.css">
  <style>
    body { font-family: 'Battambang', sans-serif; color: #0f172a; margin: 18px auto; max-width: 900px; line-height: 1.6; }
    .font-moul { font-family: 'Moul', cursive; }
    .lp-meta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 18px; border: 1px solid #cbd5e1; padding: 10px 14px; border-radius: 8px; background: #f8fafc; font-size: 13px; margin-bottom: 12px; }
    .lp-section { margin-bottom: 12px; }
    .lp-section h4 { font-size: 13.5px; font-weight: 700; color: #312e81; margin: 0 0 4px; }
    .lp-table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
    .lp-table th, .lp-table td { border: 1px solid #334155; padding: 6px 8px; vertical-align: top; }
    .lp-table th { background: #eef2ff; text-align: center; }
    .lp-step-header td { background: #f1f5f9; font-weight: 700; text-align: center; color: #1e293b; }
    .lp-sign-date { text-align: right; font-size: 12px; margin-top: 16px; }
    .lp-sign-grid { display: grid; grid-template-columns: repeat(3, 1fr); text-align: center; font-size: 12.5px; margin-top: 10px; }
    .lp-worksheet { margin-top: 22px; }
    .lp-page-break { page-break-before: always; break-before: page; margin-top: 24px; padding-top: 12px; border-top: 2px dashed #94a3b8; }
    @media print { .lp-page-break { border-top: none; margin-top: 0; padding-top: 0; } .no-print { display: none; } }
  </style>
</head>
<body>
  <div class="no-print" style="text-align:right;margin-bottom:12px;">
    <button onclick="window.print()" style="padding:8px 16px;background:#059669;color:#fff;border:none;border-radius:8px;font-weight:bold;cursor:pointer;">បោះពុម្ព / Save as PDF</button>
  </div>
  ${bodyHtml}
</body>
</html>`;

    const blob = new Blob([fullDoc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${plan.id}_${plan.title.replace(/[\\/:*?"<>|\s]+/g, '_')}.html`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

window.lessonPlanManager = new LessonPlanManager();
