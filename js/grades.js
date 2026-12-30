/**
 * Student Grade Management & Attendance Processing
 * Matches uploaded NGS November Excel columns:
 *   ពិន្ទុសកម្មភាព (60%) | ប្រឡងទម្រង់បិទ (20%) | ប្រឡងទម្រង់បើក (20%) | សរុប (100%) | និទ្ទេស
 */

class GradeManager {
  constructor() {
    this.selectedClass = '8NGS-B2';
  }

  getClasses() {
    const classes = new Set((window.appStore.data.students || []).map(s => s.class));
    if (classes.size === 0) return ['8NGS-B2', '9NGS-B1', '9NGS-B2'];
    return Array.from(classes);
  }

  getStudentsByClass(className = null) {
    const target = className || this.selectedClass;
    const all = window.appStore.data.students || [];
    if (!target || target === 'ALL') return all;
    return all.filter(s => s.class === target);
  }

  getUid(student) {
    return student.uid || `${student.class}_${student.id}`;
  }

  calculateStudentScore(student) {
    const activity = parseFloat(student.activity) || 0;
    const closedExam = parseFloat(student.closedExam) || 0;
    const openExam = parseFloat(student.openExam) || 0;

    // Exact sum out of 100 (rounded to 2 decimals to avoid float noise)
    const rawTotal = activity + closedExam + openExam;
    const total = Math.round(rawTotal * 100) / 100;
    const score100 = Math.min(100, total);

    let letterGrade = 'F';
    let khmerGrade = 'ធ្លាក់';

    if (score100 >= 90) {
      letterGrade = 'A';
      khmerGrade = 'ឆ្នើម';
    } else if (score100 >= 80) {
      letterGrade = 'B';
      khmerGrade = 'ល្អណាស់';
    } else if (score100 >= 70) {
      letterGrade = 'C';
      khmerGrade = 'ល្អ';
    } else if (score100 >= 60) {
      letterGrade = 'D';
      khmerGrade = 'ល្អបង្គួរ';
    } else if (score100 >= 50) {
      letterGrade = 'E';
      khmerGrade = 'មធ្យម';
    } else {
      letterGrade = 'F';
      khmerGrade = 'ធ្លាក់';
    }

    return {
      activity,
      closedExam,
      openExam,
      total,
      score100,
      letterGrade,
      khmerGrade
    };
  }

  getRankedStudents(classList = null) {
    const list = classList || this.getStudentsByClass(this.selectedClass);
    const students = list.map(s => {
      const calc = this.calculateStudentScore(s);
      return { ...s, uid: this.getUid(s), ...calc };
    });

    students.sort((a, b) => b.total - a.total || a.name.localeCompare(b.name, 'km'));

    let currentRank = 1;
    for (let i = 0; i < students.length; i++) {
      if (i > 0 && students[i].total < students[i - 1].total) {
        currentRank = i + 1;
      }
      students[i].rank = currentRank;
    }

    return students;
  }

  exportCSV(students) {
    const header = [
      'ល.រ',
      'អត្តលេខ',
      'គោត្តនាម-នាម',
      'ភេទ',
      'ថ្នាក់',
      'ពិន្ទុសកម្មភាព (60%)',
      'ប្រឡងទម្រង់បិទ (20%)',
      'ប្រឡងទម្រង់បើក (20%)',
      'សរុប (100%)',
      'និទ្ទេស',
      'ចំណាត់ថ្នាក់',
      'សម្គាល់'
    ];
    const rows = students.map((s, idx) => [
      idx + 1,
      `"${s.id}"`,
      `"${s.name}"`,
      `"${s.sex || '-'}"`,
      `"${s.class}"`,
      s.activity,
      s.closedExam,
      s.openExam,
      s.total,
      s.letterGrade,
      s.rank,
      `"${s.khmerGrade}${s.note ? ' | ' + s.note : ''}"`
    ]);

    const csvContent = '\uFEFF' + [header.join(','), ...rows.map(e => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `បញ្ជីពិន្ទុសិស្ស_ខែវិច្ឆិកា_${this.selectedClass}_${new Date().toISOString().slice(0, 10)}.csv`);
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

window.gradeManager = new GradeManager();
