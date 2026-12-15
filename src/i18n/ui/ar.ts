// Arabic interface strings (Modern Standard Arabic for a Gulf/Saudi audience).
// The app's Arabic name is تقدّم, bare as a name and تطبيق «تقدّم» in a sentence,
// as the app's glossary writes it. The badge text is Apple's own («تنزيل من
// App Store»); widgets are «أدوات», as Apple calls them in Arabic, so the
// calculators are «حاسبات» rather than «أدوات».
import type { UiStrings } from '../ui';

const ui: UiStrings = {
  appName: 'تقدّم',
  skipToContent: 'الانتقال إلى المحتوى',
  landmarks: { main: 'القائمة الرئيسية', breadcrumb: 'مسار التنقل' },
  nav: { features: 'الميزات', resolutions: 'أهداف السنة الجديدة', support: 'مركز المساعدة', pressKit: 'الحقيبة الإعلامية' },
  download: 'تنزيل من App Store',
  downloadShort: 'تنزيل',
  platforms: 'لأجهزة iPhone وiPad وMac',
  rating: { label: '{rating} في App Store', spoken: 'التقييم {rating} من 5 في App Store' },
  language: 'اللغة',
  footer: { freeTools: 'حاسبات مجانية', helpSocial: 'المساعدة والتواصل', policies: 'الخصوصية والشروط', madeBy: 'من تطوير Shayes Apps' },
  notFound: { title: 'الصفحة غير موجودة', body: 'الصفحة التي تبحث عنها نُقلت أو لم تكن موجودة أصلًا.', home: 'الذهاب إلى الصفحة الرئيسية' },
  breadcrumbHome: 'الرئيسية',
  opening: 'جارٍ فتح تطبيق «تقدّم»…',
};

export default ui;
