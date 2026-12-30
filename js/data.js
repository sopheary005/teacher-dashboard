/**
 * Data Storage & State Management for Teacher Sopheary (NGS) Dashboard
 */

const STORAGE_KEY = 'SOPHEARY_YK_NGS_DASHBOARD_V5';
const LEGACY_STORAGE_KEYS = ['SOPHEARY_YK_NGS_DASHBOARD_V4', 'SOPHEARY_YK_NGS_DASHBOARD_V3'];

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
      note: 'បំប៉នសិស្សថ្នាក់ 8NGS-B2, 9NGS-B1 និង 9NGS-B2 លើលំហាត់គណិតវិទ្យា',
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
    { id: 1, day: 'ចន្ទ', dayKey: 'Mo', periodNums: [3, 4], period: 'ម៉ោងទី ៣–៤ (០៩:២៥ - ១១:០០)', timeDetail: '9:25-10:10 / 10:15-11:00', class: '8NGS-B2', subject: 'គណិតវិទ្យា', room: 'M403', hours: 1.5 },
    { id: 2, day: 'ចន្ទ', dayKey: 'Mo', periodNums: [5, 6], period: 'ម៉ោងទី ៥–៦ (១២:៣០ - ១៤:០៥)', timeDetail: '12:30-13:15 / 13:20-14:05', class: '9NGS-B2', subject: 'គណិតវិទ្យា', room: 'M103', hours: 1.5 },
    { id: 3, day: 'អង្គារ', dayKey: 'Tu', periodNums: [5, 6], period: 'ម៉ោងទី ៥–៦ (១២:៣០ - ១៤:០៥)', timeDetail: '12:30-13:15 / 13:20-14:05', class: '9NGS-B2', subject: 'គណិតវិទ្យា', room: 'M403', hours: 1.5 },
    { id: 4, day: 'ពុធ', dayKey: 'We', periodNums: [1, 2], period: 'ម៉ោងទី ១–២ (០៧:៣០ - ០៩:០៥)', timeDetail: '7:30-8:15 / 8:20-9:05', class: '8NGS-B2', subject: 'គណិតវិទ្យា', room: 'M303', hours: 1.5 },
    { id: 5, day: 'ពុធ', dayKey: 'We', periodNums: [5, 6], period: 'ម៉ោងទី ៥–៦ (១២:៣០ - ១៤:០៥)', timeDetail: '12:30-13:15 / 13:20-14:05', class: '9NGS-B1', subject: 'គណិតវិទ្យា', room: 'M203', hours: 1.5 },
    { id: 6, day: 'ព្រហស្បតិ៍', dayKey: 'Th', periodNums: [5, 6], period: 'ម៉ោងទី ៥–៦ (១២:៣០ - ១៤:០៥)', timeDetail: '12:30-13:15 / 13:20-14:05', class: '9NGS-B1', subject: 'គណិតវិទ្យា', room: 'M503', hours: 1.5 },
    { id: 7, day: 'សុក្រ', dayKey: 'Fr', periodNums: [1, 2], period: 'ម៉ោងទី ១–២ (០៧:៣០ - ០៩:០៥)', timeDetail: '7:30-8:15 / 8:20-9:05', class: '9NGS-B2', subject: 'គណិតវិទ្យា', room: 'M503', hours: 1.5 },
    { id: 8, day: 'សុក្រ', dayKey: 'Fr', periodNums: [3, 4], period: 'ម៉ោងទី ៣–៤ (០៩:២៥ - ១១:០០)', timeDetail: '9:25-10:10 / 10:15-11:00', class: '9NGS-B1', subject: 'គណិតវិទ្យា', room: 'M403', hours: 1.5 },
    { id: 9, day: 'សុក្រ', dayKey: 'Fr', periodNums: [7, 8], period: 'ម៉ោងទី ៧–៨ (១៤:២៥ - ១៦:០០)', timeDetail: '14:25-15:10 / 15:15-16:00', class: '8NGS-B2', subject: 'គណិតវិទ្យា', room: 'M F1.2', hours: 1.5 }
  ],

  // Data notes shown inside UI
  dataAlerts: {
    duplicate9B2: false,
    g9b1MatchedByName: true,
    missingG9LessonPlans: true
  },

  scoreMonth: 'វិច្ឆិកា',

  // Verified Student Rosters & Scores (Total: 107 students = 36 + 35 + 36)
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

    // === 9NGS-B1 (35 students — Sheet1 activity + បិទ បើក matched by student name) ===
    { uid: '9NGS-B1_01', id: '9B1-01', name: 'កេត សុនារីរិទ្ធ', sex: '', class: '9NGS-B1', activity: 57, closedExam: 19, openExam: 15, classAct: 17, notebook: 20, groupVideo: 10, quiz: 10 },
    { uid: '9NGS-B1_02', id: '9B1-02', name: 'កែវ សុវណ្ណឆឺស៊ី', sex: '', class: '9NGS-B1', activity: 40, closedExam: 4, openExam: 2, classAct: 6, notebook: 15, groupVideo: 10, quiz: 9 },
    { uid: '9NGS-B1_03', id: '9B1-03', name: 'ខន ច័ន្ទតារារាជ្យ', sex: '', class: '9NGS-B1', activity: 51, closedExam: 19, openExam: 14.5, classAct: 15, notebook: 17, groupVideo: 10, quiz: 9 },
    { uid: '9NGS-B1_04', id: '9B1-04', name: 'គឹម លីឆេង', sex: '', class: '9NGS-B1', activity: 60, closedExam: 19, openExam: 16, classAct: 20, notebook: 20, groupVideo: 10, quiz: 10 },
    { uid: '9NGS-B1_05', id: '9B1-05', name: 'គុណ សុឌីណា', sex: '', class: '9NGS-B1', activity: 60, closedExam: 7, openExam: 6, classAct: 20, notebook: 20, groupVideo: 10, quiz: 10, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 14/18)' },
    { uid: '9NGS-B1_06', id: '9B1-06', name: 'គ្រី វៀតណារ៉ាក់', sex: '', class: '9NGS-B1', activity: 57, closedExam: 18, openExam: 14, classAct: 17, notebook: 20, groupVideo: 10, quiz: 10, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 11/17)' },
    { uid: '9NGS-B1_07', id: '9B1-07', name: 'ឃី ដាលីស', sex: '', class: '9NGS-B1', activity: 41, closedExam: 17, openExam: 11, classAct: 10, notebook: 12, groupVideo: 10, quiz: 9, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 2.5/10)' },
    { uid: '9NGS-B1_08', id: '9B1-08', name: 'ឆុងសុភាពឬទ្ធនិកា', sex: '', class: '9NGS-B1', activity: 33, closedExam: 10, openExam: 2.5, classAct: 5, notebook: 10, groupVideo: 10, quiz: 8, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 4.5/14)' },
    { uid: '9NGS-B1_09', id: '9B1-09', name: 'ឆេង ម៉េងឃាង', sex: '', class: '9NGS-B1', activity: 45, closedExam: 15, openExam: 10.5, classAct: 10, notebook: 20, groupVideo: 10, quiz: 5, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 8/15)' },
    { uid: '9NGS-B1_10', id: '9B1-10', name: 'ជា តុងហ៊ាង', sex: '', class: '9NGS-B1', activity: 34, closedExam: 14, openExam: 4.5, classAct: 4, notebook: 12, groupVideo: 10, quiz: 8, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 2/4)' },
    { uid: '9NGS-B1_11', id: '9B1-11', name: 'ជា សិរីរតន:សិដ្ឋ', sex: '', class: '9NGS-B1', activity: 53, closedExam: 15, openExam: 8, classAct: 15, notebook: 18, groupVideo: 10, quiz: 10, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 6/7)' },
    { uid: '9NGS-B1_12', id: '9B1-12', name: 'ជា សុបញ្ញា', sex: '', class: '9NGS-B1', activity: 44, closedExam: 4, openExam: 2, classAct: 11, notebook: 13, groupVideo: 10, quiz: 10, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 3.5/11)' },
    { uid: '9NGS-B1_13', id: '9B1-13', name: 'ឈឿន ច័រិទ្វវិទ្យា', sex: '', class: '9NGS-B1', activity: 53, closedExam: 11, openExam: 3.5, classAct: 16, notebook: 17, groupVideo: 10, quiz: 10, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 11/16)' },
    { uid: '9NGS-B1_14', id: '9B1-14', name: 'ឌុច ច័ន្ទបញ្ញាដែត', sex: '', class: '9NGS-B1', activity: 50, closedExam: 16, openExam: 11, classAct: 13, notebook: 19, groupVideo: 10, quiz: 8, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 10/19)' },
    { uid: '9NGS-B1_15', id: '9B1-15', name: 'ធី គីមហុង', sex: '', class: '9NGS-B1', activity: 52, closedExam: 19, openExam: 10, classAct: 15, notebook: 17, groupVideo: 10, quiz: 10, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 10.5/20)' },
    { uid: '9NGS-B1_16', id: '9B1-16', name: 'ប៉ុក បញ្ញាបុត្រ', sex: '', class: '9NGS-B1', activity: 36, closedExam: 20, openExam: 10.5, classAct: 8, notebook: 10, groupVideo: 10, quiz: 8, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 4.5/9)' },
    { uid: '9NGS-B1_17', id: '9B1-17', name: 'ប៉ែន ពេជ្រដារីតា', sex: '', class: '9NGS-B1', activity: 51, closedExam: 17, openExam: 8.5, classAct: 14, notebook: 18, groupVideo: 10, quiz: 9 },
    { uid: '9NGS-B1_18', id: '9B1-18', name: 'ប៉ែនបញ្ញាពិសិដ្ឋ', sex: '', class: '9NGS-B1', activity: 57, closedExam: 9, openExam: 4.5, classAct: 17, notebook: 20, groupVideo: 10, quiz: 10, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 13.5/19)' },
    { uid: '9NGS-B1_19', id: '9B1-19', name: 'ម៉េងលី រ៉ាឌីម៉ង់', sex: '', class: '9NGS-B1', activity: 44, closedExam: 10, openExam: 13, classAct: 8, notebook: 18, groupVideo: 10, quiz: 8 },
    { uid: '9NGS-B1_20', id: '9B1-20', name: 'មុត សុវត្ថារ៉ា', sex: '', class: '9NGS-B1', activity: 56, closedExam: 19, openExam: 13.5, classAct: 16, notebook: 20, groupVideo: 10, quiz: 10, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 14.5/19)' },
    { uid: '9NGS-B1_21', id: '9B1-21', name: 'រិទ្ធី លីនី', sex: '', class: '9NGS-B1', activity: 46, closedExam: 19, openExam: 14.5, classAct: 14, notebook: 12, groupVideo: 10, quiz: 10, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 10.5/15)' },
    { uid: '9NGS-B1_22', id: '9B1-22', name: 'លី វណ្ណថុល', sex: '', class: '9NGS-B1', activity: 48, closedExam: 12, openExam: 10, classAct: 9, notebook: 19, groupVideo: 10, quiz: 10 },
    { uid: '9NGS-B1_23', id: '9B1-23', name: 'វុត្ថា ដានីញ៉ែល', sex: '', class: '9NGS-B1', activity: 47, closedExam: 14, openExam: 2.5, classAct: 15, notebook: 15, groupVideo: 10, quiz: 7 },
    { uid: '9NGS-B1_24', id: '9B1-24', name: 'ស៊ុន វុឌ្ឍិនីន', sex: '', class: '9NGS-B1', activity: 48, closedExam: 17, openExam: 16.5, classAct: 11, notebook: 17, groupVideo: 10, quiz: 10, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 10/10)' },
    { uid: '9NGS-B1_25', id: '9B1-25', name: 'សាន សុខសិរីវឌ្ឍនា', sex: '', class: '9NGS-B1', activity: 60, closedExam: 10, openExam: 3.5, classAct: 20, notebook: 20, groupVideo: 10, quiz: 10, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 14/17)' },
    { uid: '9NGS-B1_26', id: '9B1-26', name: 'សាវុន មុន្នីវណ្ណ', sex: '', class: '9NGS-B1', activity: 49, closedExam: 17, openExam: 14, classAct: 12, notebook: 17, groupVideo: 10, quiz: 10, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 11.5/14)' },
    { uid: '9NGS-B1_27', id: '9B1-27', name: 'សុង វិភាសិរី', sex: '', class: '9NGS-B1', activity: 60, closedExam: 14, openExam: 11.5, classAct: 20, notebook: 20, groupVideo: 10, quiz: 10, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 16.5/17)' },
    { uid: '9NGS-B1_28', id: '9B1-28', name: 'សោម ទិត្យបូណា', sex: '', class: '9NGS-B1', activity: 49, closedExam: 13, openExam: 12, classAct: 11, notebook: 18, groupVideo: 10, quiz: 10 },
    { uid: '9NGS-B1_29', id: '9B1-29', name: 'ស្រៀង ម៉េងល័ង', sex: '', class: '9NGS-B1', activity: 52, closedExam: 20, openExam: 11, classAct: 13, notebook: 20, groupVideo: 10, quiz: 9 },
    { uid: '9NGS-B1_30', id: '9B1-30', name: 'សំណាង ម៉ីលីន', sex: '', class: '9NGS-B1', activity: 51, closedExam: 10, openExam: 10, classAct: 11, notebook: 20, groupVideo: 10, quiz: 10, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 11/18)' },
    { uid: '9NGS-B1_31', id: '9B1-31', name: 'ហៃ វណ្ណមុន្នីរាជ', sex: '', class: '9NGS-B1', activity: 41, closedExam: 18, openExam: 11, classAct: 13, notebook: 10, groupVideo: 10, quiz: 8, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 11.5/17)' },
    { uid: '9NGS-B1_32', id: '9B1-32', name: 'ឡាយ បញ្ញារាជ', sex: '', class: '9NGS-B1', activity: 58, closedExam: 17, openExam: 11.5, classAct: 18, notebook: 20, groupVideo: 10, quiz: 10, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 16.5/18)' },
    { uid: '9NGS-B1_33', id: '9B1-33', name: 'អ៊ុច ហ៊ុនសានីកា', sex: '', class: '9NGS-B1', activity: 50, closedExam: 15, openExam: 14, classAct: 13, notebook: 17, groupVideo: 10, quiz: 10 },
    { uid: '9NGS-B1_34', id: '9B1-34', name: 'អាន ណាសុលីដា', sex: '', class: '9NGS-B1', activity: 53, closedExam: 18, openExam: 16.5, classAct: 15, notebook: 18, groupVideo: 10, quiz: 10, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 11/19)' },
    { uid: '9NGS-B1_35', id: '9B1-35', name: 'អឿន សុបញ្ញា', sex: '', class: '9NGS-B1', activity: 54, closedExam: 19, openExam: 11, classAct: 15, notebook: 19, groupVideo: 10, quiz: 10, note: 'ផ្គូផ្គងពិន្ទុបិទ/បើកតាមឈ្មោះពីសន្លឹក បិទ បើក (Sheet1 H/I ដើម: 3.5/10)' },

    // === 9NGS-B2 (36 students — confirmed real 9NGS-B2 list!) ===
    { uid: '9NGS-B2_110708', id: '110708', name: 'កងសុដាវណ្ណ', sex: '', class: '9NGS-B2', activity: 23, closedExam: 9, openExam: 10 },
    { uid: '9NGS-B2_110728', id: '110728', name: 'កបឌីចន្ទវិច្ឆិកា', sex: '', class: '9NGS-B2', activity: 45, closedExam: 15, openExam: 13.5 },
    { uid: '9NGS-B2_109888', id: '109888', name: 'គង់ឧត្តម', sex: '', class: '9NGS-B2', activity: 35.5, closedExam: 12, openExam: 8 },
    { uid: '9NGS-B2_110713', id: '110713', name: 'គិនសោភ័គ្គឌីពុទ្ធិ', sex: '', class: '9NGS-B2', activity: 21, closedExam: 8, openExam: 5.5 },
    { uid: '9NGS-B2_109856', id: '109856', name: 'ចិន្តាសុខស្រីនាថ', sex: '', class: '9NGS-B2', activity: 48, closedExam: 12, openExam: 13.5 },
    { uid: '9NGS-B2_110715', id: '110715', name: 'ចែមកញ្ញា', sex: '', class: '9NGS-B2', activity: 40.5, closedExam: 9, openExam: 7.5 },
    { uid: '9NGS-B2_110709', id: '110709', name: 'ឆាំឧត្តមបណ្ឌិត', sex: '', class: '9NGS-B2', activity: 36, closedExam: 4, openExam: 4 },
    { uid: '9NGS-B2_110730', id: '110730', name: 'ជាម៉ីម៉ី', sex: '', class: '9NGS-B2', activity: 44, closedExam: 15, openExam: 14.5 },
    { uid: '9NGS-B2_110716', id: '110716', name: 'ជាវលីលក្ខណា', sex: '', class: '9NGS-B2', activity: 45, closedExam: 12, openExam: 10.5 },
    { uid: '9NGS-B2_109569', id: '109569', name: 'ជុំដាវីរ៉ា', sex: '', class: '9NGS-B2', activity: 50, closedExam: 15, openExam: 12 },
    { uid: '9NGS-B2_110735', id: '110735', name: 'ជឿនសុវណ្ណា', sex: '', class: '9NGS-B2', activity: 24.5, closedExam: 6, openExam: 5 },
    { uid: '9NGS-B2_110733', id: '110733', name: 'ជៀវណានជឺ', sex: '', class: '9NGS-B2', activity: 44, closedExam: 13, openExam: 11.5 },
    { uid: '9NGS-B2_109940', id: '109940', name: 'ដូរ៉ាសុម៉ារី', sex: '', class: '9NGS-B2', activity: 47, closedExam: 13, openExam: 10.5 },
    { uid: '9NGS-B2_110711', id: '110711', name: 'ដំសុមុន្នី', sex: '', class: '9NGS-B2', activity: 35, closedExam: 11, openExam: 7 },
    { uid: '9NGS-B2_110729', id: '110729', name: 'ឌុកសត្យា', sex: '', class: '9NGS-B2', activity: 40.5, closedExam: 12, openExam: 6.5 },
    { uid: '9NGS-B2_110712', id: '110712', name: 'តេកគីមឡេង', sex: '', class: '9NGS-B2', activity: 33.5, closedExam: 6, openExam: 3 },
    { uid: '9NGS-B2_110719', id: '110719', name: 'ថនចរិយាពេជ', sex: '', class: '9NGS-B2', activity: 44.5, closedExam: 12, openExam: 10 },
    { uid: '9NGS-B2_109532', id: '109532', name: 'ធុនបរមមុនិ', sex: '', class: '9NGS-B2', activity: 53, closedExam: 17, openExam: 14 },
    { uid: '9NGS-B2_110710', id: '110710', name: 'បឿនប៊ុនណា', sex: '', class: '9NGS-B2', activity: 49, closedExam: 14, openExam: 12 },
    { uid: '9NGS-B2_110722', id: '110722', name: 'ប៉ែនសុវណ្ណភូ', sex: '', class: '9NGS-B2', activity: 58, closedExam: 18, openExam: 16 },
    { uid: '9NGS-B2_110724', id: '110724', name: 'ប៊ុនសុគន្ធលីហ្សា', sex: '', class: '9NGS-B2', activity: 46, closedExam: 18, openExam: 14.5 },
    { uid: '9NGS-B2_111750', id: '111750', name: 'ផលមុន្នីពិមាន', sex: '', class: '9NGS-B2', activity: 38.5, closedExam: 12, openExam: 3.5 },
    { uid: '9NGS-B2_110736', id: '110736', name: 'ពិនច័ន្ទរង្សី', sex: '', class: '9NGS-B2', activity: 43, closedExam: 16, openExam: 10.5 },
    { uid: '9NGS-B2_110717', id: '110717', name: 'ពឹងវ៉ីហ្គង់', sex: '', class: '9NGS-B2', activity: 50.5, closedExam: 15, openExam: 14.5 },
    { uid: '9NGS-B2_110718', id: '110718', name: 'ពុំបញ្ញាសុធារតន៍', sex: '', class: '9NGS-B2', activity: 45, closedExam: 6, openExam: 4 },
    { uid: '9NGS-B2_110734', id: '110734', name: 'ភិននុតប្រាផា', sex: '', class: '9NGS-B2', activity: 48, closedExam: 4, openExam: 2.5 },
    { uid: '9NGS-B2_110720', id: '110720', name: 'មឿងជីវ័ន្ត', sex: '', class: '9NGS-B2', activity: 59, closedExam: 19, openExam: 13.5 },
    { uid: '9NGS-B2_110731', id: '110731', name: 'ម៉ុនអារីយ៉ា', sex: '', class: '9NGS-B2', activity: 43.5, closedExam: 16, openExam: 9.5, sheetTotal: 74, sheetGrade: 'C', note: 'ពិន្ទុ Excel សរុប 74 (ផលបូកជាក់ស្ដែង 69)' },
    { uid: '9NGS-B2_110727', id: '110727', name: 'ម៉ុមងួនម៉េង', sex: '', class: '9NGS-B2', activity: 41, closedExam: 16, openExam: 14.5 },
    { uid: '9NGS-B2_110714', id: '110714', name: 'ម៉ែនសែន', sex: '', class: '9NGS-B2', activity: 42, closedExam: 15, openExam: 5 },
    { uid: '9NGS-B2_110723', id: '110723', name: 'យឹមរ៉ាលីសសន្តិមេត្តា', sex: '', class: '9NGS-B2', activity: 42.5, closedExam: 11, openExam: 10 },
    { uid: '9NGS-B2_110527', id: '110527', name: 'យុទ្ធថាបញ្ញារិទ្ធ', sex: '', class: '9NGS-B2', activity: 39, closedExam: 15, openExam: 14.5 },
    { uid: '9NGS-B2_109851', id: '109851', name: 'រ៉េតរចនា', sex: '', class: '9NGS-B2', activity: 41, closedExam: 11, openExam: 2.5 },
    { uid: '9NGS-B2_110732', id: '110732', name: 'រ៉េនបូធិរាជ', sex: '', class: '9NGS-B2', activity: 51, closedExam: 17, openExam: 10.5 },
    { uid: '9NGS-B2_110726', id: '110726', name: 'រ័ត្នចន្ទសូលីដា', sex: '', class: '9NGS-B2', activity: 53, closedExam: 15, openExam: 17 },
    { uid: '9NGS-B2_110721', id: '110721', name: 'ហេងភាងកល្យាណី', sex: '', class: '9NGS-B2', activity: 21, closedExam: 12, openExam: 8 }
  ],

  // Attendance Records: { 'YYYY-MM-DD': { '<uid>': 'P' | 'A' | 'L' } }
  attendance: {},

  // Saved random groups from Group Generator
  savedGroups: {},

  // Lesson Plans — real grouped plans loaded from window.DEFAULT_LESSON_PLANS (js/lesson-plans-data.js)
  lessonPlans: [],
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
        if (!parsed.savedGroups) parsed.savedGroups = {};
        return parsed;
      }

      // Gentle migration from V4/V3: preserve user tasks, portfolios, lessonPlanEdits, custom lessonPlans, attendance for 8NGS-B2/9NGS-B2
      const fresh = JSON.parse(JSON.stringify(defaultData));
      for (const oldKey of LEGACY_STORAGE_KEYS) {
        const legacyRaw = localStorage.getItem(oldKey);
        if (!legacyRaw) continue;
        try {
          const legacy = JSON.parse(legacyRaw);
          if (Array.isArray(legacy.tasks) && legacy.tasks.length > 0) fresh.tasks = legacy.tasks;
          if (Array.isArray(legacy.portfolios) && legacy.portfolios.length > 0) fresh.portfolios = legacy.portfolios;
          if (legacy.lessonPlanEdits) fresh.lessonPlanEdits = legacy.lessonPlanEdits;
          if (Array.isArray(legacy.lessonPlans)) fresh.lessonPlans = legacy.lessonPlans;
          if (legacy.attendance) fresh.attendance = legacy.attendance;
          if (legacy.profile && typeof legacy.profile.streak === 'number') fresh.profile.streak = legacy.profile.streak;
        } catch (err) {
          console.warn('Migration skip:', oldKey, err);
        }
        break;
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
        if (!parsed.savedGroups) parsed.savedGroups = {};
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