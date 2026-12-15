// Traditional Chinese (Hong Kong), derived from the Taiwan copy. The app's own
// zh-HK words (重設, 每日, N 日, 開啟, 恢復購買, 時間範圍, 哩, 項記錄, 應急儲備,
// 結他), Apple's Hong Kong labels (上鎖畫面, Apple 帳户, 日曆) and zh-hk help
// pages, Hong Kong vocabulary in written standard Chinese (儲錢, 儲蓄戶口, 轉賬,
// 卡數, 私人貸款, 計劃, 記錄, 軟件, 私隱, 電郵, 醫生, 行山, 意大利, 新年願望,
// 甚麼), HK$, and a home page title built on Hong Kong search terms.
import type { SiteContent } from './types';
import { derive } from './derive';
import zhHant from './zh-Hant';

export default derive<SiteContent>(zhHant, [
  // Saving money is 儲錢; a savings account is a 儲蓄戶口. Deposits stay 存款.
  ['存一筆緊急預備金，或為旅行存錢', '建立應急儲備，或為旅行儲錢'],
  ['存下或還掉的錢', '儲蓄或還款的金額'],
  ['先存再花', '先儲蓄，後消費'],
  ['存款帳戶', '儲蓄戶口'],
  ['轉進存款', '轉進儲蓄戶口'],
  ['看著存款', '看著儲蓄'],
  ['已存金額', '已儲蓄金額'],
  ['要怎麼存下', '要怎樣儲到'],
  ['存下', '儲到'],
  [/(?<![封儲保])存(?!款)/g, '儲'],
  ['帳戶', '戶口'],
  ['轉帳', '轉賬'],
  ['卡債', '卡數'],
  ['信用貸款', '私人貸款'],
  ['車貸', '汽車貸款'],
  ['拿來還', '用來還'],
  // The app's zh-HK words
  ['重置排程', '定期重設'],
  ['重置', '重設'],
  ['「時程」', '「時間範圍」'],
  ['回復', '恢復'],
  ['打開', '開啟'],
  ['每天', '每日'],
  ['今天', '今日'],
  ['當天', '當日'],
  ['一天喝', '一日喝'],
  ['天數', '日數'],
  [/(\d) 天/g, '$1 日'],
  ['/天', '/日'],
  ['照這樣下去', '按目前的速度，'],
  ['照計畫', '按計畫'],
  ['照這樣的', '以這樣的'],
  ['照你', '按你'],
  ['依此類推', '如此類推'],
  ['依體重', '按體重'],
  [/依([日週])/g, '按$1'],
  ['英里', '哩'],
  ['緊急預備金', '應急儲備'],
  ['吉他', '結他'],
  ['錯誤回報', '錯誤報告'],
  ['就行', '就可以'],
  ['新增一筆', '新增一項'],
  ['筆紀錄', '項記錄'],
  ['紀錄', '記錄'],
  // Apple's Hong Kong labels and help pages
  ['鎖定畫面', '上鎖畫面'],
  ['行事曆', '日曆'],
  ['帳號', '帳户'],
  ['隱私權政策', '私隱政策'],
  ['support.apple.com/zh-tw/', 'support.apple.com/zh-hk/'],
  // Hong Kong vocabulary
  ['計畫', '計劃'],
  ['什麼', '甚麼'],
  ['軟體', '軟件'],
  ['寄電子郵件', '發電郵'],
  ['個人身分', '個人身份'],
  ['醫師', '醫生'],
  ['健行', '行山'],
  ['義大利', '意大利'],
  ['加泰隆尼亞', '加泰羅尼亞'],
  ['新年新希望', '新年願望'],
  ['通通', '全部'],
  ['會倒著數', '會遞減'],
  ['無條件進位', '一律向上進位'],
  ['就有餘裕', '就有緩衝'],
  // Money
  ['+NT$1,000', '+HK$500'],
], (copy) => {
  copy.home.meta.title = '進度：目標管理與習慣養成 App｜儲錢、運動、閱讀記錄';
  // The app's Save Money goal and Savings tracker, and its Miles Run sample tracker.
  copy.home.heroChips.savings = '儲蓄';
  copy.home.trackItems[0].title = '儲蓄';
  copy.resolutions.app.trackers.savings = '儲蓄';
  copy.calculators.running.tracker.mile = '跑步哩數';
  copy.calculators.savings.out.label = '每月儲蓄';
});
