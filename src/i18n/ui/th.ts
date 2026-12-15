// Thai interface strings. Voice: "คุณ" where a pronoun is needed, no polite
// particles, no full stops, as Apple Thailand writes. The app's name is
// ความก้าวหน้า, แอปความก้าวหน้า in a sentence.
import type { UiStrings } from '../ui';

const ui: UiStrings = {
  appName: 'ความก้าวหน้า',
  skipToContent: 'ข้ามไปยังเนื้อหา',
  landmarks: { main: 'เมนูหลัก', breadcrumb: 'เส้นทางการนำทาง' },
  nav: { features: 'ฟีเจอร์', resolutions: 'เป้าหมายปีใหม่', support: 'ศูนย์ช่วยเหลือ', pressKit: 'ชุดข้อมูลสื่อ' },
  download: 'ดาวน์โหลดบน App Store',
  downloadShort: 'ดาวน์โหลด',
  platforms: 'สำหรับ iPhone, iPad และ Mac',
  rating: { label: 'คะแนน {rating} บน App Store', spoken: 'ได้คะแนน {rating} จาก 5 บน App Store' },
  language: 'ภาษา',
  footer: { freeTools: 'เครื่องมือฟรี', helpSocial: 'ความช่วยเหลือและโซเชียล', policies: 'ความเป็นส่วนตัวและข้อกำหนด', madeBy: 'สร้างโดย Shayes Apps' },
  notFound: { title: 'ไม่พบหน้านี้', body: 'หน้าที่คุณกำลังหาอาจถูกย้ายไปแล้ว หรือไม่เคยมีอยู่', home: 'ไปที่หน้าแรก' },
  breadcrumbHome: 'หน้าแรก',
  opening: 'กำลังเปิดแอปความก้าวหน้า…',
};

export default ui;
