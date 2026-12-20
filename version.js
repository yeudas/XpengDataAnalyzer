/*
 * Versions and release notes — the single source for the number shown in the app and for "What's new" in the help page.
 * Every push to GitHub needs a new entry at the TOP (a local git pre-push hook checks this).
 * Plain text only. v: "major.minor" — raise minor each push; raise major for a big change.
 */
window.APP_RELEASES = [
  { v: '1.7', date: '2026-12-20',
    en: ['Nights: a new blue colour for a car that stayed awake 2.5 hours or more without a break, probably because sentry was on. Red is now only for nights with separate wake-ups.'],
    he: ['לילות: צבע כחול חדש לרכב שהיה ער 2.5 שעות ומעלה ברצף, כנראה כי הזקיף פעל. אדום נשאר רק ללילות עם התעוררויות נפרדות.'] },
  { v: '1.6', date: '2026-12-20',
    en: ['Version number in the app, and release notes in the help page.'],
    he: ['מספר גרסה באפליקציה, והערות גרסה בדף העזרה.'] },
  { v: '1.5', date: '2026-12-20',
    en: ['Nights are coloured by what the car did: red = awake over 60 minutes without driving or charging, green = charging, purple = driving.',
      '“Nights flagged” now counts only the red nights.'],
    he: ['הלילות צבועים לפי מה שהרכב עשה: אדום = ער יותר מ-60 דקות בלי נסיעה ובלי טעינה, ירוק = טעינה, סגול = נסיעה.',
      '„לילות מסומנים” סופר עכשיו רק את הלילות האדומים.'] },
  { v: '1.4', date: '2026-12-20',
    en: ['Each night shows both dates, for example 26–27/11.'],
    he: ['כל לילה מוצג עם שני התאריכים, למשל 26–27.11.'] },
  { v: '1.3', date: '2026-12-20',
    en: ['Ready profiles for more models: G6, G9, X9 and L03. They are chosen by hand and have not been tested on real files yet.',
      'A notice for an unknown model, an untested model, and the L03 with a petrol range extender.'],
    he: ['פרופילים מוכנים לדגמים נוספים: G6, ‏G9, ‏X9 ו-L03. בוחרים אותם ידנית, והם עדיין לא נבדקו על קבצים אמיתיים.',
      'הודעה כשהדגם לא מוכר, כשהוא עוד לא נבדק, וב-L03 עם מנוע בנזין.'] },
  { v: '1.2', date: '2026-12-20',
    en: ['Support for the XPENG P7, tested on a real file.',
      'An unknown model is no longer identified as a different car.',
      'Trunk openings are counted correctly on the P7.'],
    he: ['תמיכה ב-XPENG P7, אחרי בדיקה על קובץ אמיתי.',
      'דגם לא מוכר כבר לא מזוהה בטעות כרכב אחר.',
      'פתיחות תא המטען נספרות נכון ב-P7.'] },
  { v: '1.1', date: '2026-12-19',
    en: ['Guide with screenshots: how to download your data from XPENG.',
      'The app is now called XPENG Data Analyzer.',
      'Direct links that open a page in English or Hebrew.'],
    he: ['מדריך עם צילומי מסך: איך מורידים את הנתונים מ-XPENG.',
      'שם האפליקציה הוא עכשיו „מנתח נתוני XPENG”.',
      'קישורים ישירים שפותחים כל דף בעברית או באנגלית.'] },
  { v: '1.0', date: '2026-12-19',
    en: ['First public version: trips, charging, standby and sentry, nights, tires, driving style, motors and comparing periods. Supports the P7+ RWD and the G6 Performance AWD.'],
    he: ['הגרסה הציבורית הראשונה: נסיעות, טעינות, המתנה וזקיף, לילות, צמיגים, סגנון נהיגה, מנועים והשוואה בין תקופות. תמיכה ב-P7+ RWD וב-G6 Performance AWD.'] },
];
window.APP_VERSION = window.APP_RELEASES[0].v;
