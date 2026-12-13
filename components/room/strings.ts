export type Locale = 'en' | 'ar';

const en = {
  loc: 'en-US',
  names: { drawer: 'Drawer', notebook: 'Notebook', laptop: 'Laptop', phone: 'Phone', docs: 'Docs', board: 'Corkboard', projects: 'Projects', about: 'About' },
  posts: 'Posts', catLabel: 'Cat',
  portfolio: 'Portfolio', nvProjects: 'Projects', nvAbout: 'About', nvResume: 'Résumé', nvContact: 'Contact',
  sectionsAria: 'Sections', sound: 'Sound', soundOn: 'Sound on', soundOff: 'Sound off', theme: 'Toggle day or night', langSwitch: 'العربية',
  sceneAria: 'Illustrated office with a desk, laptop, lamp with a phone stand, documents, corkboard and a cat',
  close: 'Close', prevPages: 'Previous pages', nextPages: 'Next pages', objsAria: 'Everything in the room', panelAria: 'Panel',
  tryScrub: 'Try scrubbing on it', swipe: '← swipe the room →',
  sub: { projects: 'Selected work', about: 'Who I am', laptop: 'Chess & browser', phone: 'Contact & links', notebook: 'Notes & thoughts', docs: 'Résumé & experience', drawer: 'Hobbies · crochet', board: 'Latest LinkedIn posts' },
  rotTitle: 'Rotate your phone', rotBody: 'Landscape gives the full room: bigger screens and the camera zoom.', rotStay: 'Stay in portrait',
  chess: 'Chess', browser: 'Browser', chessTitle: 'Chess board', chessSoon: 'A playable bot is coming soon.', closeWin: 'Close window',
  boardAria: 'Chess board, starting position', go: 'Go', start: 'Start', startSub: 'Start page', searchPh: 'Search or enter address',
  bmNote: 'Typing a search or address opens it in a new tab.', turnOn: 'Turn on', pressOn: 'Press to turn on',
  password: 'Password', unlock: 'Unlock', skip: 'Skip', hint: 'Hint: my favourite symbol', wrongPw: 'Wrong password. Try again.',
  back: 'Back', home: 'Home', favourites: 'Favourites', mail: 'Mail', openLaptop: 'Open on laptop',
  foldersAria: 'Documents folder', resume: 'Résumé', resumeSub: 'PDF download', docsLabel: 'Docs', backFolders: '← Back to folders', experience: 'Experience', present: 'Present', noPdf: 'PDF coming soon.',
  selectedWork: 'Selected work', noProjects: 'No projects yet.',
  drawerTitle: 'Drawer · hobbies', crochet: 'Crochet', crochetText: 'A crochet hook and a ball of green yarn.', yarnAria: 'A ball of green yarn and a crochet hook',
  nbTitle: 'Notebook', prev: '← Prev', next: 'Next →', nbEmpty: 'Notes coming soon.',
  nbPages: (a: number, b: number, n: number) => `Pages ${a}–${b} of ${n}`,
  nbFoot: (n: number, used: number) => `p. ${n} · ${used}/10 lines`,
  aboutTitle: 'About', latestLinkedIn: 'Latest from LinkedIn', viewPost: 'View post ↗', openLinkedIn: 'Open LinkedIn profile ↗', noPosts: 'Posts will appear here.',
  zzz: '(zzz…)', meow: '(meow!)', hiss: '(hisssss!)', purr: '(purrrr…)',
  purrChip: (n: number) => `Purr ×${n}`, catPurring: (n: number) => `Cat, purring, ${n}`,
};

export type Strings = typeof en;

const ar: Strings = {
  loc: 'ar-SY',
  names: { drawer: 'الدرج', notebook: 'الدفتر', laptop: 'الحاسوب', phone: 'الهاتف', docs: 'المستندات', board: 'لوحة الفلين', projects: 'المشاريع', about: 'نبذة' },
  posts: 'منشورات', catLabel: 'القطة',
  portfolio: 'معرض الأعمال', nvProjects: 'المشاريع', nvAbout: 'نبذة', nvResume: 'الخبرة', nvContact: 'تواصل',
  sectionsAria: 'الأقسام', sound: 'الصوت', soundOn: 'الصوت يعمل', soundOff: 'الصوت متوقف', theme: 'التبديل بين النهار والليل', langSwitch: 'EN',
  sceneAria: 'مكتب مرسوم يضم طاولة وحاسوباً محمولاً ومصباحاً مع حامل هاتف ومستندات ولوحة فلين وقطة',
  close: 'إغلاق', prevPages: 'الصفحات السابقة', nextPages: 'الصفحات التالية', objsAria: 'كل ما في الغرفة', panelAria: 'لوحة',
  tryScrub: 'جرّب أن تمسح عليها', swipe: '← مرّر لاستكشاف الغرفة →',
  sub: { projects: 'أعمال مختارة', about: 'من أنا', laptop: 'الشطرنج والمتصفح', phone: 'التواصل والروابط', notebook: 'ملاحظات وأفكار', docs: 'السيرة والخبرة', drawer: 'هوايات · الكروشيه', board: 'أحدث منشورات لينكدإن' },
  rotTitle: 'أدِر هاتفك', rotBody: 'الوضع الأفقي يعرض الغرفة كاملة: شاشات أكبر وتقريب الكاميرا.', rotStay: 'البقاء في الوضع العمودي',
  chess: 'شطرنج', browser: 'المتصفح', chessTitle: 'رقعة الشطرنج', chessSoon: 'لاعب آلي قابل للّعب قريباً.', closeWin: 'إغلاق النافذة',
  boardAria: 'رقعة شطرنج، وضع البداية', go: 'اذهب', start: 'البداية', startSub: 'صفحة البداية', searchPh: 'ابحث أو أدخل عنواناً',
  bmNote: 'كتابة بحث أو عنوان تفتحه في تبويب جديد.', turnOn: 'تشغيل', pressOn: 'اضغط للتشغيل',
  password: 'كلمة المرور', unlock: 'فتح', skip: 'تخطّي', hint: 'تلميح: رمزي المفضل', wrongPw: 'كلمة المرور خاطئة. حاول مرة أخرى.',
  back: 'رجوع', home: 'الرئيسية', favourites: 'المفضلة', mail: 'البريد', openLaptop: 'افتح على الحاسوب',
  foldersAria: 'مجلد المستندات', resume: 'السيرة الذاتية', resumeSub: 'تحميل PDF', docsLabel: 'المستندات', backFolders: 'العودة إلى المجلدات →', experience: 'الخبرة', present: 'حتى الآن', noPdf: 'ملف PDF قريباً.',
  selectedWork: 'أعمال مختارة', noProjects: 'لا توجد مشاريع بعد.',
  drawerTitle: 'الدرج · هوايات', crochet: 'الكروشيه', crochetText: 'إبرة كروشيه وكرة من الخيط الأخضر.', yarnAria: 'كرة خيط أخضر وإبرة كروشيه',
  nbTitle: 'الدفتر', prev: '→ السابق', next: 'التالي ←', nbEmpty: 'ملاحظات قريباً.',
  nbPages: (a, b, n) => `الصفحات ${a}–${b} من ${n}`,
  nbFoot: (n, used) => `ص. ${n} · ${used}/10 أسطر`,
  aboutTitle: 'نبذة', latestLinkedIn: 'آخر ما نشرته على لينكدإن', viewPost: 'عرض المنشور ↗', openLinkedIn: 'فتح الملف على لينكدإن ↗', noPosts: 'ستظهر المنشورات هنا.',
  zzz: '(زززز…)', meow: '(مياو!)', hiss: '(هسسسس!)', purr: '(خرخرة…)',
  purrChip: (n) => `خرخرة ×${n}`, catPurring: (n) => `القطة تخرخر، ${n}`,
};

export const getStrings = (locale: Locale): Strings => (locale === 'ar' ? ar : en);
