/**
 * 測試版開關。
 * true：每一頁都加上 noindex，也不放 Google Analytics。
 * 正式切換到 healthergo.com 時才改成 false。
 */
export const IS_TEST_SITE = true;

export const SITE_URL = 'https://healthergo.com';
export const SITE_NAME = 'Healthergo官方網站';
export const SITE_TAGLINE = '企業人因肌肉骨骼講座、職場人因危害辨識 健康人因 here we go!';
export const GA_ID = 'G-L60ETXK72W';
export const POSTS_PER_PAGE = 10;

export const EMAIL = 'yenchen@healthergo.tw';
export const LOGO = '/wp-content/uploads/2024/06/Healthergo-logo-color橫-e1719397974739.png';
export const AUTHOR_NAME = '曾嬿蓁';
export const AUTHOR_PATH = '/author/estab-zenith/';

/** 首頁與側欄的主題目錄。有文章的主題會自動變成可以點。 */
export const TOPICS = [
  { no: '01', name: '肩頸與上背', hint: '駝背、落枕、低頭族', category: 'neck-shoulder' },
  { no: '02', name: '下背與屁股', hint: '久坐腰痠、屁股痠、坐骨附近', category: 'lowback-hip' },
  { no: '03', name: '手腕與手肘', hint: '滑鼠、鍵盤、打字', category: 'wrist-elbow' },
  { no: '04', name: '腿與腳', hint: '大腿、膝蓋、小腿、腳踝、足底', category: 'leg-foot' },
  { no: '05', name: '運動傷害與訓練', hint: '運動受傷、訓練量與回到運動', category: 'sports-injury' },
  { no: '06', name: '電腦工作站設定', hint: '螢幕、桌椅、鍵盤滑鼠、雙螢幕', category: 'workstation' },
  { no: '07', name: '搬重物與久站', hint: '搬運提舉、久站作業', category: 'lifting-standing' },
  { no: '08', name: '媽媽請看這邊', hint: '孕期工作、產後與職場母性保護', category: 'blogpost/maternity-protection-and-maternal-health' },
  { no: '09', name: '物理治療職業發展', hint: '治療師的職涯與學習', category: 'physio-career' },
];
