/**
 * Data Storage & State Management for Teacher Sopheary (NGS) Dashboard
 */

const STORAGE_KEY = 'SOPHEARY_YK_NGS_DASHBOARD_V4';
const LEGACY_STORAGE_KEY = 'SOPHEARY_YK_NGS_DASHBOARD_V3';

const defaultData = {
  profile: {
    name: 'ថោង សុភារី',
    username: 'Pheary',
    role: 'គ្រូបង្រៀន',
    subject: 'គណិតវិទ្យា',
    schoolName: 'វិទ្យាល័យព្រះយុគន្ធរ សាលារៀនជំនាន់ថ្មី',
    academicYear: '២០២៦-២០២៧',
    phone: '096 757 4005',
    email: 'sopheary@ngs.edu.kh',
    avatar: 'photo_2026-10-30_18-06-42.jpg',
    streak: 12
  },

  // Daily Tasks logged
  tasks: [
    {
      id: 1,
      type: 'ប្រជុំ',
      note: 'ប្រជុំបច្ចេកទេសក្រុមគណិតវិទ្យា NGS ប្រចាំខែវិច្ឆិកា',
      date: '2026-11-09',
      time: '02:30 PM',
      done: true
    },
    {
      id: 2,
      type: 'ជួយសិស្ស',
      note: 'បំប៉នសិស្សថ្នាក់ 8NGS-B2 និង 9NGS-B1 លើលំហាត់គណិតវិទ្យា',
      date: '2026-11-10',
      time: '04:15 PM',
      done: true
    },
    {
      id: 3,
      type: 'ប្រចាំការ',
      note: 'ប្រចាំការពេលព្រឹក ត្រួតពិនិត្យវិន័យ និងអនាម័យសិស្ស',
      date: '2026-11-11',
      time: '07:00 AM',
      done: true
    }
  ],

  // Teaching Schedule (aSc Timetables generated 9/11/2026 — 18 periods/week)
  scheduleMeta: {
    schoolCode: 'NGS-YK-V3',
    campus: 'NGS Preah Sisowath, Phnom Penh',
    teacher: 'ថោង សុភារី',
    phone: '096 757 4005',
    generatedDate: '9/11/2026',
    totalPeriods: 18
  },

  schedule: [
    // Monday (ចន្ទ)
    { id: 1, day: 'ចន្ទ', dayKey: 'Mo', periodNums: [3, 4], period: 'ម៉ោងទី ៣–៤ (០៩:២៥ - ១១:០០)', timeDetail: '9:25-10:10 / 10:15-11:00', class: '8NGS-B2', subject: 'គណិតវិទ្យា', room: 'M403', hours: 1.5 },
    { id: 2, day: 'ចន្ទ', dayKey: 'Mo', periodNums: [5, 6], period: 'ម៉ោងទី ៥–៦ (១២:៣០ - ១៤:០៥)', timeDetail: '12:30-13:15 / 13:20-14:05', class: '9NGS-B2', subject: 'គណិតវិទ្យា', room: 'M103', hours: 1.5 },
    // Tuesday (អង្គារ)
    { id: 3, day: 'អង្គារ', dayKey: 'Tu', periodNums: [5, 6], period: 'ម៉ោងទី ៥–៦ (១២:៣០ - ១៤:០៥)', timeDetail: '12:30-13:15 / 13:20-14:05', class: '9NGS-B2', subject: 'គណិតវិទ្យា', room: 'M403', hours: 1.5 },
    // Wednesday (ពុធ)
    { id: 4, day: 'ពុធ', dayKey: 'We', periodNums: [1, 2], period: 'ម៉ោងទី ១–២ (០៧:៣០ - ០៩:០៥)', timeDetail: '7:30-8:15 / 8:20-9:05', class: '8NGS-B2', subject: 'គណិតវិទ្យា', room: 'M303', hours: 1.5 },
    { id: 5, day: 'ពុធ', dayKey: 'We', periodNums: [5, 6], period: 'ម៉ោងទី ៥–៦ (១២:៣០ - ១៤:០៥)', timeDetail: '12:30-13:15 / 13:20-14:05', class: '9NGS-B1', subject: 'គណិតវិទ្យា', room: 'M203', hours: 1.5 },
    // Thursday (ព្រហស្បតិ៍)
    { id: 6, day: 'ព្រហស្បតិ៍', dayKey: 'Th', periodNums: [5, 6], period: 'ម៉ោងទី ៥–៦ (១២:៣០ - ១៤:០៥)', timeDetail: '12:30-13:15 / 13:20-14:05', class: '9NGS-B1', subject: 'គណិតវិទ្យា', room: 'M503', hours: 1.5 },
    // Friday (សុក្រ)
    { id: 7, day: 'សុក្រ', dayKey: 'Fr', periodNums: [1, 2], period: 'ម៉ោងទី ១–២ (០៧:៣០ - ០៩:០៥)', timeDetail: '7:30-8:15 / 8:20-9:05', class: '9NGS-B2', subject: 'គណិតវិទ្យា', room: 'M503', hours: 1.5 },
    { id: 8, day: 'សុក្រ', dayKey: 'Fr', periodNums: [3, 4], period: 'ម៉ោងទី ៣–៤ (០៩:២៥ - ១១:០០)', timeDetail: '9:25-10:10 / 10:15-11:00', class: '9NGS-B1', subject: 'គណិតវិទ្យា', room: 'M403', hours: 1.5 },
    { id: 9, day: 'សុក្រ', dayKey: 'Fr', periodNums: [7, 8], period: 'ម៉ោងទី ៧–៨ (១៤:២៥ - ១៦:០០)', timeDetail: '14:25-15:10 / 15:15-16:00', class: '8NGS-B2', subject: 'គណិតវិទ្យា', room: 'M F1.2', hours: 1.5 }
  ],

  // Data notes shown inside UI so teacher can double-check duplicate/missing uploads
  dataAlerts: {
    duplicate9B2: true,
    missingG9LessonPlans: true
  },

  // Score month metadata
  scoreMonth: 'វិច្ឆិកា',

  // Student Rosters & November Scores (from uploaded Excel sheets)
  // 8NGS-B2: 36 students | 9NGS-B1: 36 students | 9NGS-B2: 36 rows (duplicate upload of 9NGS-B1 — flagged!)
  students: [
    // === 8NGS-B2 (36 students) ===
    { uid: '8NGS-B2_0110492', id: '0110492', name: 'ឈនវណ្ណដារិទ្ធ', sex: '', class: '8NGS-B2', activity: 44, closedExam: 14, openExam: 6 },
    { uid: '8NGS-B2_0110502', id: '0110502', name: 'ឈានខេវិន', sex: '', class: '8NGS-B2', activity: 30, closedExam: 10, openExam: 3 },
    { uid: '8NGS-B2_0110497', id: '0110497', name: 'ឈិនសុវណ្ណជលសា', sex: '', class: '8NGS-B2', activity: 33, closedExam: 6, openExam: 4 },
    { uid: '8NGS-B2_0110515', id: '0110515', name: 'ឈឹមផល្លីមធុរា', sex: '', class: '8NGS-B2', activity: 43, closedExam: 20, openExam: 18 },
    { uid: '8NGS-B2_0110503', id: '0110503', name: 'ឌីចាន់ភក្ដី', sex: '', class: '8NGS-B2', activity: 50, closedExam: 15, openExam: 15 },
    { uid: '8NGS-B2_0110495', id: '0110495', name: 'ណែមវណ្ណចាន់រក្សា', sex: '', class: '8NGS-B2', activity: 43, closedExam: 7, openExam: 6 },
    { uid: '8NGS-B2_0110523', id: '0110523', name: 'តាន់ផលមុន្នីនាថ', sex: '', class: '8NGS-B2', activity: 40, closedExam: 14, openExam: 9 },
    { uid: '8NGS-B2_0110520', id: '0110520', name: 'តាំងគួនហៀង', sex: '', class: '8NGS-B2', activity: 49, closedExam: 16, openExam: 17 },
    { uid: '8NGS-B2_0110507', id: '0110507', name: 'តាំងមុនីសុជាតា', sex: '', class: '8NGS-B2', activity: 45, closedExam: 9, openExam: 12.5 },
    { uid: '8NGS-B2_0110528', id: '0110528', name: 'តាំងលីមហ័ង', sex: '', class: '8NGS-B2', activity: 37, closedExam: 7, openExam: 9.5 },
    { uid: '8NGS-B2_0110500', id: '0110500', name: 'តាំងសុខលាភ', sex: '', class: '8NGS-B2', activity: 42, closedExam: 9, openExam: 10 },
    { uid: '8NGS-B2_0110501', id: '0110501', name: 'តូទីម៉ូរ៉េនី', sex: '', class: '8NGS-B2', activity: 31, closedExam: 12, openExam: 5.5 },
    { uid: '8NGS-B2_0110504', id: '0110504', name: 'តេកគីមសុង', sex: '', class: '8NGS-B2', activity: 43, closedExam: 17, openExam: 5.5 },
    { uid: '8NGS-B2_0110512', id: '0110512', name: 'តេងសុខសិរីអភិញ្ញា', sex: '', class: '8NGS-B2', activity: 51, closedExam: 20, openExam: 16.5 },
    { uid: '8NGS-B2_0110505', id: '0110505', name: 'ថនស្រីពៅ', sex: '', class: '8NGS-B2', activity: 41, closedExam: 14, openExam: 10.5 },
    { uid: '8NGS-B2_0110526', id: '0110526', name: 'ថៃម៉ូលីកា', sex: '', class: '8NGS-B2', activity: 48, closedExam: 14, openExam: 16.5 },
    { uid: '8NGS-B2_0110498', id: '0110498', name: 'ថៃវង្សា', sex: '', class: '8NGS-B2', activity: 45, closedExam: 13, openExam: 13 },
    { uid: '8NGS-B2_0110509', id: '0110509', name: 'ទិត្យជឿនមុន្នីនាថ', sex: '', class: '8NGS-B2', activity: 40, closedExam: 11, openExam: 10.5 },
    { uid: '8NGS-B2_0110493', id: '0110493', name: 'ទូចសិរីវុឌ្ឍិការណ៍', sex: '', class: '8NGS-B2', activity: 44, closedExam: 15, openExam: 16.5 },
    { uid: '8NGS-B2_0110516', id: '0110516', name: 'ទេពពិសិដ្ឋ', sex: '', class: '8NGS-B2', activity: 55, closedExam: 8, openExam: 12.5 },
    { uid: '8NGS-B2_0110524', id: '0110524', name: 'ធាលីឃាង', sex: '', class: '8NGS-B2', activity: 57, closedExam: 12, openExam: 15.5 },
    { uid: '8NGS-B2_0110518', id: '0110518', name: 'ធឿនមុនីរ៉ូស៊ីកា', sex: '', class: '8NGS-B2', activity: 45, closedExam: 11, openExam: 15 },
    { uid: '8NGS-B2_0110521', id: '0110521', name: 'នីចន្ទសុខធីរដ្ឋ', sex: '', class: '8NGS-B2', activity: 47, closedExam: 20, openExam: 17 },
    { uid: '8NGS-B2_0110511', id: '0110511', name: 'នឿនស៊ូហៀង', sex: '', class: '8NGS-B2', activity: 48, closedExam: 13, openExam: 16 },
    { uid: '8NGS-B2_0110519', id: '0110519', name: 'ប៉ិចសុបញ្ញារាជ', sex: '', class: '8NGS-B2', activity: 33, closedExam: 12, openExam: 9 },
    { uid: '8NGS-B2_0110513', id: '0110513', name: 'ប្រាក់គន្ធពិដោរ', sex: '', class: '8NGS-B2', activity: 41, closedExam: 11, openExam: 11.5 },
    { uid: '8NGS-B2_0110522', id: '0110522', name: 'ប្រាជ្ញចន្ទរាជនី', sex: '', class: '8NGS-B2', activity: 43, closedExam: 9, openExam: 8 },
    { uid: '8NGS-B2_0110517', id: '0110517', name: 'ផង់សុមុនិន្ទ', sex: '', class: '8NGS-B2', activity: 39, closedExam: 10, openExam: 8.5 },
    { uid: '8NGS-B2_0110499', id: '0110499', name: 'ផលម៉ូនីតា', sex: '', class: '8NGS-B2', activity: 37, closedExam: 12, openExam: 10 },
    { uid: '8NGS-B2_0110496', id: '0110496', name: 'ផលសិរីរចនា', sex: '', class: '8NGS-B2', activity: 43, closedExam: 14, openExam: 9 },
    { uid: '8NGS-B2_0110508', id: '0110508', name: 'ផលសុវណ្ណារ៉ា', sex: '', class: '8NGS-B2', activity: 40, closedExam: 15, openExam: 10 },
    { uid: '8NGS-B2_0110494', id: '0110494', name: 'ផលស្រីនាថ', sex: '', class: '8NGS-B2', activity: 48, closedExam: 11, openExam: 11 },
    { uid: '8NGS-B2_0110506', id: '0110506', name: 'ផលស្រីលាភ', sex: '', class: '8NGS-B2', activity: 48, closedExam: 9, openExam: 6.5 },
    { uid: '8NGS-B2_0110514', id: '0110514', name: 'យឹមវុឌ្ឍិស័ក្តិ', sex: '', class: '8NGS-B2', activity: 37, closedExam: 12, openExam: 6.5 },
    { uid: '8NGS-B2_0110525', id: '0110525', name: 'សុងសុភរ័ត្ន', sex: '', class: '8NGS-B2', activity: 35, closedExam: 15, openExam: 8 },
    { uid: '8NGS-B2_0110510', id: '0110510', name: 'អ៊ុនចាន់សុដាលីន', sex: '', class: '8NGS-B2', activity: 39, closedExam: 7, openExam: 2.5 },

    // === 9NGS-B1 (36 students) ===
    { uid: '9NGS-B1_110708', id: '110708', name: 'កងសុដាវណ្ណ', sex: '', class: '9NGS-B1', activity: 23, closedExam: 9, openExam: 10 },
    { uid: '9NGS-B1_110728', id: '110728', name: 'កបឌីចន្ទវិច្ឆិកា', sex: '', class: '9NGS-B1', activity: 45, closedExam: 15, openExam: 13.5 },
    { uid: '9NGS-B1_109888', id: '109888', name: 'គង់ឧត្តម', sex: '', class: '9NGS-B1', activity: 35.5, closedExam: 12, openExam: 8 },
    { uid: '9NGS-B1_110713', id: '110713', name: 'គិនសោភ័គ្គឌីពុទ្ធិ', sex: '', class: '9NGS-B1', activity: 21, closedExam: 8, openExam: 5.5 },
    { uid: '9NGS-B1_109856', id: '109856', name: 'ចិន្តាសុខស្រីនាថ', sex: '', class: '9NGS-B1', activity: 48, closedExam: 12, openExam: 13.5 },
    { uid: '9NGS-B1_110715', id: '110715', name: 'ចែមកញ្ញា', sex: '', class: '9NGS-B1', activity: 40.5, closedExam: 9, openExam: 7.5 },
    { uid: '9NGS-B1_110709', id: '110709', name: 'ឆាំឧត្តមបណ្ឌិត', sex: '', class: '9NGS-B1', activity: 36, closedExam: 4, openExam: 4 },
    { uid: '9NGS-B1_110730', id: '110730', name: 'ជាម៉ីម៉ី', sex: '', class: '9NGS-B1', activity: 44, closedExam: 15, openExam: 14.5 },
    { uid: '9NGS-B1_110716', id: '110716', name: 'ជាវលីលក្ខណា', sex: '', class: '9NGS-B1', activity: 45, closedExam: 12, openExam: 10.5 },
    { uid: '9NGS-B1_109569', id: '109569', name: 'ជុំដាវីរ៉ា', sex: '', class: '9NGS-B1', activity: 50, closedExam: 15, openExam: 12 },
    { uid: '9NGS-B1_110735', id: '110735', name: 'ជឿនសុវណ្ណា', sex: '', class: '9NGS-B1', activity: 24.5, closedExam: 6, openExam: 5 },
    { uid: '9NGS-B1_110733', id: '110733', name: 'ជៀវណានជឺ', sex: '', class: '9NGS-B1', activity: 44, closedExam: 13, openExam: 11.5 },
    { uid: '9NGS-B1_109940', id: '109940', name: 'ដូរ៉ាសុម៉ារី', sex: '', class: '9NGS-B1', activity: 47, closedExam: 13, openExam: 10.5 },
    { uid: '9NGS-B1_110711', id: '110711', name: 'ដំសុមុន្នី', sex: '', class: '9NGS-B1', activity: 35, closedExam: 11, openExam: 7 },
    { uid: '9NGS-B1_110729', id: '110729', name: 'ឌុកសត្យា', sex: '', class: '9NGS-B1', activity: 40.5, closedExam: 12, openExam: 6.5 },
    { uid: '9NGS-B1_110712', id: '110712', name: 'តេកគីមឡេង', sex: '', class: '9NGS-B1', activity: 33.5, closedExam: 6, openExam: 3 },
    { uid: '9NGS-B1_110719', id: '110719', name: 'ថនចរិយាពេជ', sex: '', class: '9NGS-B1', activity: 44.5, closedExam: 12, openExam: 10 },
    { uid: '9NGS-B1_109532', id: '109532', name: 'ធុនបរមមុនិ', sex: '', class: '9NGS-B1', activity: 53, closedExam: 17, openExam: 14 },
    { uid: '9NGS-B1_110710', id: '110710', name: 'បឿនប៊ុនណា', sex: '', class: '9NGS-B1', activity: 49, closedExam: 14, openExam: 12 },
    { uid: '9NGS-B1_110722', id: '110722', name: 'ប៉ែនសុវណ្ណភូ', sex: '', class: '9NGS-B1', activity: 58, closedExam: 18, openExam: 16 },
    { uid: '9NGS-B1_110724', id: '110724', name: 'ប៊ុនសុគន្ធលីហ្សា', sex: '', class: '9NGS-B1', activity: 46, closedExam: 18, openExam: 14.5 },
    { uid: '9NGS-B1_111750', id: '111750', name: 'ផលមុន្នីពិមាន', sex: '', class: '9NGS-B1', activity: 38.5, closedExam: 12, openExam: 3.5 },
    { uid: '9NGS-B1_110736', id: '110736', name: 'ពិនច័ន្ទរង្សី', sex: '', class: '9NGS-B1', activity: 43, closedExam: 16, openExam: 10.5 },
    { uid: '9NGS-B1_110717', id: '110717', name: 'ពឹងវ៉ីហ្គង់', sex: '', class: '9NGS-B1', activity: 50.5, closedExam: 15, openExam: 14.5 },
    { uid: '9NGS-B1_110718', id: '110718', name: 'ពុំបញ្ញាសុធារតន៍', sex: '', class: '9NGS-B1', activity: 45, closedExam: 6, openExam: 4 },
    { uid: '9NGS-B1_110734', id: '110734', name: 'ភិននុតប្រាផា', sex: '', class: '9NGS-B1', activity: 48, closedExam: 4, openExam: 2.5 },
    { uid: '9NGS-B1_110720', id: '110720', name: 'មឿងជីវ័ន្ត', sex: '', class: '9NGS-B1', activity: 59, closedExam: 19, openExam: 13.5 },
    { uid: '9NGS-B1_110731', id: '110731', name: 'ម៉ុនអារីយ៉ា', sex: '', class: '9NGS-B1', activity: 43.5, closedExam: 16, openExam: 9.5, sheetTotal: 74, sheetGrade: 'C', note: 'ពិន្ទុ Excel សរុប 74 (ផលបូកជាក់ស្ដែង 69)' },
    { uid: '9NGS-B1_110727', id: '110727', name: 'ម៉ុមងួនម៉េង', sex: '', class: '9NGS-B1', activity: 41, closedExam: 16, openExam: 14.5 },
    { uid: '9NGS-B1_110714', id: '110714', name: 'ម៉ែនសែន', sex: '', class: '9NGS-B1', activity: 42, closedExam: 15, openExam: 5 },
    { uid: '9NGS-B1_110723', id: '110723', name: 'យឹមរ៉ាលីសសន្តិមេត្តា', sex: '', class: '9NGS-B1', activity: 42.5, closedExam: 11, openExam: 10 },
    { uid: '9NGS-B1_110527', id: '110527', name: 'យុទ្ធថាបញ្ញារិទ្ធ', sex: '', class: '9NGS-B1', activity: 39, closedExam: 15, openExam: 14.5 },
    { uid: '9NGS-B1_109851', id: '109851', name: 'រ៉េតរចនា', sex: '', class: '9NGS-B1', activity: 41, closedExam: 11, openExam: 2.5 },
    { uid: '9NGS-B1_110732', id: '110732', name: 'រ៉េនបូធិរាជ', sex: '', class: '9NGS-B1', activity: 51, closedExam: 17, openExam: 10.5 },
    { uid: '9NGS-B1_110726', id: '110726', name: 'រ័ត្នចន្ទសូលីដា', sex: '', class: '9NGS-B1', activity: 53, closedExam: 15, openExam: 17 },
    { uid: '9NGS-B1_110721', id: '110721', name: 'ហេងភាងកល្យាណី', sex: '', class: '9NGS-B1', activity: 21, closedExam: 12, openExam: 8 },

    // === 9NGS-B2 (36 rows — DUPLICATE ALERT: identical to 9NGS-B1 in uploaded Excel!) ===
    { uid: '9NGS-B2_110708', id: '110708', name: 'កងសុដាវណ្ណ', sex: '', class: '9NGS-B2', activity: 23, closedExam: 9, openExam: 10, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110728', id: '110728', name: 'កបឌីចន្ទវិច្ឆិកា', sex: '', class: '9NGS-B2', activity: 45, closedExam: 15, openExam: 13.5, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_109888', id: '109888', name: 'គង់ឧត្តម', sex: '', class: '9NGS-B2', activity: 35.5, closedExam: 12, openExam: 8, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110713', id: '110713', name: 'គិនសោភ័គ្គឌីពុទ្ធិ', sex: '', class: '9NGS-B2', activity: 21, closedExam: 8, openExam: 5.5, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_109856', id: '109856', name: 'ចិន្តាសុខស្រីនាថ', sex: '', class: '9NGS-B2', activity: 48, closedExam: 12, openExam: 13.5, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110715', id: '110715', name: 'ចែមកញ្ញា', sex: '', class: '9NGS-B2', activity: 40.5, closedExam: 9, openExam: 7.5, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110709', id: '110709', name: 'ឆាំឧត្តមបណ្ឌិត', sex: '', class: '9NGS-B2', activity: 36, closedExam: 4, openExam: 4, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110730', id: '110730', name: 'ជាម៉ីម៉ី', sex: '', class: '9NGS-B2', activity: 44, closedExam: 15, openExam: 14.5, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110716', id: '110716', name: 'ជាវលីលក្ខណា', sex: '', class: '9NGS-B2', activity: 45, closedExam: 12, openExam: 10.5, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_109569', id: '109569', name: 'ជុំដាវីរ៉ា', sex: '', class: '9NGS-B2', activity: 50, closedExam: 15, openExam: 12, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110735', id: '110735', name: 'ជឿនសុវណ្ណា', sex: '', class: '9NGS-B2', activity: 24.5, closedExam: 6, openExam: 5, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110733', id: '110733', name: 'ជៀវណានជឺ', sex: '', class: '9NGS-B2', activity: 44, closedExam: 13, openExam: 11.5, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_109940', id: '109940', name: 'ដូរ៉ាសុម៉ារី', sex: '', class: '9NGS-B2', activity: 47, closedExam: 13, openExam: 10.5, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110711', id: '110711', name: 'ដំសុមុន្នី', sex: '', class: '9NGS-B2', activity: 35, closedExam: 11, openExam: 7, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110729', id: '110729', name: 'ឌុកសត្យា', sex: '', class: '9NGS-B2', activity: 40.5, closedExam: 12, openExam: 6.5, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110712', id: '110712', name: 'តេកគីមឡេង', sex: '', class: '9NGS-B2', activity: 33.5, closedExam: 6, openExam: 3, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110719', id: '110719', name: 'ថនចរិយាពេជ', sex: '', class: '9NGS-B2', activity: 44.5, closedExam: 12, openExam: 10, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_109532', id: '109532', name: 'ធុនបរមមុនិ', sex: '', class: '9NGS-B2', activity: 53, closedExam: 17, openExam: 14, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110710', id: '110710', name: 'បឿនប៊ុនណា', sex: '', class: '9NGS-B2', activity: 49, closedExam: 14, openExam: 12, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110722', id: '110722', name: 'ប៉ែនសុវណ្ណភូ', sex: '', class: '9NGS-B2', activity: 58, closedExam: 18, openExam: 16, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110724', id: '110724', name: 'ប៊ុនសុគន្ធលីហ្សា', sex: '', class: '9NGS-B2', activity: 46, closedExam: 18, openExam: 14.5, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_111750', id: '111750', name: 'ផលមុន្នីពិមាន', sex: '', class: '9NGS-B2', activity: 38.5, closedExam: 12, openExam: 3.5, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110736', id: '110736', name: 'ពិនច័ន្ទរង្សី', sex: '', class: '9NGS-B2', activity: 43, closedExam: 16, openExam: 10.5, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110717', id: '110717', name: 'ពឹងវ៉ីហ្គង់', sex: '', class: '9NGS-B2', activity: 50.5, closedExam: 15, openExam: 14.5, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110718', id: '110718', name: 'ពុំបញ្ញាសុធារតន៍', sex: '', class: '9NGS-B2', activity: 45, closedExam: 6, openExam: 4, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110734', id: '110734', name: 'ភិននុតប្រាផា', sex: '', class: '9NGS-B2', activity: 48, closedExam: 4, openExam: 2.5, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110720', id: '110720', name: 'មឿងជីវ័ន្ត', sex: '', class: '9NGS-B2', activity: 59, closedExam: 19, openExam: 13.5, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110731', id: '110731', name: 'ម៉ុនអារីយ៉ា', sex: '', class: '9NGS-B2', activity: 43.5, closedExam: 16, openExam: 9.5, sheetTotal: 74, sheetGrade: 'C', note: 'ពិន្ទុ Excel សរុប 74 (ផលបូកជាក់ស្ដែង 69)' },
    { uid: '9NGS-B2_110727', id: '110727', name: 'ម៉ុមងួនម៉េង', sex: '', class: '9NGS-B2', activity: 41, closedExam: 16, openExam: 14.5, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110714', id: '110714', name: 'ម៉ែនសែន', sex: '', class: '9NGS-B2', activity: 42, closedExam: 15, openExam: 5, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110723', id: '110723', name: 'យឹមរ៉ាលីសសន្តិមេត្តា', sex: '', class: '9NGS-B2', activity: 42.5, closedExam: 11, openExam: 10, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110527', id: '110527', name: 'យុទ្ធថាបញ្ញារិទ្ធ', sex: '', class: '9NGS-B2', activity: 39, closedExam: 15, openExam: 14.5, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_109851', id: '109851', name: 'រ៉េតរចនា', sex: '', class: '9NGS-B2', activity: 41, closedExam: 11, openExam: 2.5, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110732', id: '110732', name: 'រ៉េនបូធិរាជ', sex: '', class: '9NGS-B2', activity: 51, closedExam: 17, openExam: 10.5, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110726', id: '110726', name: 'រ័ត្នចន្ទសូលីដា', sex: '', class: '9NGS-B2', activity: 53, closedExam: 15, openExam: 17, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' },
    { uid: '9NGS-B2_110721', id: '110721', name: 'ហេងភាងកល្យាណី', sex: '', class: '9NGS-B2', activity: 21, closedExam: 12, openExam: 8, note: 'ទិន្នន័យដូច 9NGS-B1 (សូមផ្ទៀងផ្ទាត់ Excel)' }
  ],

  // Attendance Records: { 'YYYY-MM-DD': { '<uid>': 'P' | 'A' | 'L' } }
  attendance: {},

  // Lesson Plans — old sample files removed; real grouped plans loaded from window.DEFAULT_LESSON_PLANS (js/lesson-plans-data.js)
  lessonPlans: [],

  // Saved edits/overrides for lesson plans keyed by plan id
  lessonPlanEdits: {},

  // Teacher Observation & Quality (កម្រិតគុណភាពបង្រៀន NGS ៥០ពិន្ទុ)
  observations: [
    {
      id: 1,
      observer: 'គណៈគ្រប់គ្រង NGS',
      class: '8NGS-B2',
      date: '2026-10-12',
      score: 48,
      level: 'ល្អប្រសើរ',
      feedback: 'ការគ្រប់គ្រងថ្នាក់ល្អ សិស្សចូលរួមសកម្ម ៥ជំហានអនុវត្តបានពេញលេញ'
    },
    {
      id: 2,
      observer: 'ប្រធានក្រុមបច្ចេកទេស',
      class: '9NGS-B1',
      date: '2026-10-25',
      score: 46,
      level: 'ល្អណាស់',
      feedback: 'វិធីសាស្ត្របង្រៀនទំនើប មានការប្រើប្រាស់បច្ចេកវិទ្យា និងលំហាត់ស៊ីជម្រៅ'
    }
  ],

  // Portfolios & Achievements
  portfolios: [
    {
      id: 1,
      title: 'វិញ្ញាបនបត្របណ្ដុះបណ្ដាលវិធីសាស្ត្របង្រៀនបែបទំនើប (STEM/NGS)',
      year: '២០២៥-២០២៦',
      category: 'វិញ្ញាបនបត្រ',
      description: 'បានបញ្ចប់វគ្គបណ្ដុះបណ្ដាលគរុកោសល្យសតវត្សរ៍ទី២១ ប្រកបដោយជោគជ័យ'
    },
    {
      id: 2,
      title: 'ការបង្កើតកម្រងលំហាត់គណិតវិទ្យាថ្នាក់ទី៨ និងទី៩ (NGS)',
      year: '២០២៦-២០២៧',
      category: 'ស្នាដៃស្រាវជ្រាវ',
      description: 'បានចងក្រងធនាគារសំណួរ ៧,៥៥០ លំហាត់ និងសន្លឹកកិច្ចការ PDF សម្រាប់សិស្សអនុវត្ត'
    }
  ],

  // Weekly teaching hours matching exact timetable (18 periods × 45 min = 13.5 hrs/week)
  weeklyHours: {
    Mon: 3.0,
    Tue: 1.5,
    Wed: 3.0,
    Thu: 1.5,
    Fri: 4.5,
    Sat: 0.0,
    Sun: 0.0
  }
};

class DashboardStore {
  constructor() {
    this.data = this.load();
  }

  load() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (!parsed.lessonPlanEdits) parsed.lessonPlanEdits = {};
        if (!Array.isArray(parsed.lessonPlans)) parsed.lessonPlans = [];
        return parsed;
      }

      // One-time gentle migration from V3: keep user tasks/portfolios/observations/streak, replace demo schedule/students/lessonPlans
      const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
      const fresh = JSON.parse(JSON.stringify(defaultData));
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        if (legacy.tasks && Array.isArray(legacy.tasks) && legacy.tasks.length > 0) {
          fresh.tasks = legacy.tasks;
        }
        if (legacy.portfolios && Array.isArray(legacy.portfolios) && legacy.portfolios.length > 0) {
          fresh.portfolios = legacy.portfolios;
        }
        if (legacy.profile && typeof legacy.profile.streak === 'number') {
          fresh.profile.streak = legacy.profile.streak;
        }
      }
      this.save(fresh);
      return fresh;
    } catch (e) {
      console.error('Error reading localStorage', e);
    }
    const fallback = JSON.parse(JSON.stringify(defaultData));
    this.save(fallback);
    return fallback;
  }

  save(dataToSave = null) {
    if (dataToSave) this.data = dataToSave;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (e) {
      console.error('Error saving to localStorage', e);
    }
  }

  reset() {
    this.data = JSON.parse(JSON.stringify(defaultData));
    this.save();
    return this.data;
  }

  exportJSON() {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(this.data, null, 2));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute('href', dataStr);
    dlAnchorElem.setAttribute('download', `NGS_Teacher_Pheary_Backup_${new Date().toISOString().slice(0, 10)}.json`);
    dlAnchorElem.click();
  }

  importJSON(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed && parsed.profile) {
        if (!parsed.lessonPlanEdits) parsed.lessonPlanEdits = {};
        if (!Array.isArray(parsed.lessonPlans)) parsed.lessonPlans = [];
        this.data = parsed;
        this.save();
        return true;
      }
    } catch (e) {
      console.error('Invalid JSON', e);
    }
    return false;
  }
}

window.appStore = new DashboardStore();