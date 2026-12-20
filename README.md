# XPENG Data Analyzer

**▶ Run it in your browser: [English](https://yeudas.github.io/XpengDataAnalyzer/?lang=en) · [עברית](https://yeudas.github.io/XpengDataAnalyzer/?lang=he)** · **⬇ [Download (ZIP)](https://github.com/yeudas/XpengDataAnalyzer/archive/refs/heads/main.zip)**

**📥 How to download your data from XPENG: [English guide](https://yeudas.github.io/XpengDataAnalyzer/download-guide.html?lang=en) · [מדריך בעברית](https://yeudas.github.io/XpengDataAnalyzer/download-guide.html?lang=he)**

Analyze the personal-data (GDPR) export you can request from XPENG: trips, consumption, charging, energy lost while parked, sentry, tires, driving style and motor power. Hebrew and English, dark and light theme.

> [!WARNING]
> **Unofficial — not an XPENG product.** This is an independent, community project. It is not affiliated with, endorsed by or supported by XPENG. The analyses are estimates and **may contain errors** — use them with care. See [Disclaimer](#disclaimer).

## English

### What it is
A tool that analyzes the personal-data (GDPR) export you can request from XPENG. Tested so far on the XPENG P7+ RWD, the G6 Performance AWD (2025 facelift) and the P7 — see [Models](#models).

**What you can see:**
- **Trips:** distance, consumption, regeneration and speeds. Plus a per-trip analysis with charts of speed, power, torque, motor rpm and battery, by time or by distance.
- **Charging:** every session, energy from the charger and into the battery, charging efficiency.
- **Standby & sentry:** energy lost while parked, per night and by hour of day, and when the car never falls asleep.
- **Motors:** mechanical power per motor, and the front / rear split on AWD cars.
- **Tires and driving style:** daily cold pressure and a slow-leak check; hard braking and acceleration, accelerator pedal, door opens.
- **Comparing periods:** for example before and after a software update.

### Getting started
1. Download your car's data from XPENG — **[step-by-step guide with screenshots](https://yeudas.github.io/XpengDataAnalyzer/download-guide.html?lang=en)**. You get a ZIP file. **Don't extract it.**
2. Open the app in one of two ways:
   - **[Run it in your browser](https://yeudas.github.io/XpengDataAnalyzer/?lang=en)**, or
   - **[Download it](https://github.com/yeudas/XpengDataAnalyzer/archive/refs/heads/main.zip)**, extract, and double-click `index.html`. This way it also works without internet.
3. On the “Data & import” tab click “Add folder…” and choose the folder with the ZIP files.

All instructions are also inside the app, under the “?” button.

### Privacy
**Your data never leaves your computer, even when you run the app from the link.** Files are read and processed in your browser, and results are stored only there. GitHub only serves the program files. Your original ZIP files are never changed.

### Models
Supported so far — only the models whose real exports the tool was built and tested on:

| Model | Code in the file | Battery (spec) | Status |
|---|---|---|---|
| XPENG P7+ RWD | `F57a` | 74.9 kWh | ✅ tested |
| XPENG G6 Performance AWD (2025 facelift) | `F30b` | 80.8 kWh | ✅ tested |
| XPENG P7 (82.7 kWh net / 86.2 gross, NCM) | `E28A` | 82.7 kWh | ✅ tested; the export has no motor data, so no motor power |

**Ready to choose, but not tested yet.** XPENG probably uses the same export format for these, so they may already work. The app does not know their model codes, so choose the profile yourself under “Data & import”:

| Model | Battery (kWh, spec) |
|---|---|
| XPENG G6 RWD (2025+) | 80.8 |
| XPENG G6 Standard Range (2024) | 66 |
| XPENG G6 Long Range (2024) | 87.5 |
| XPENG G9 Standard Range (2025+) | 79 |
| XPENG G9 Long Range / AWD (2025+) | 93.1 |
| XPENG G9 Standard Range (2023–24) | 78.2 |
| XPENG G9 Long Range / AWD (2023–24) | 93.1 |
| XPENG X9 Long Range | 110 |
| XPENG L03 EV Standard Range | 58.2 |
| XPENG L03 EV Long Range | 71.1 |
| XPENG L03 REEV | 37.2 ⚠️ |

⚠️ **L03 REEV** has a petrol range extender. The app sees only the battery: fuel is not counted, and energy from the generator can look like regeneration or charging, so its consumption and charging figures are not reliable.

For any other model, use “XPENG (other model)” and set the battery capacity on the “Vehicle profiles” tab.

**Help add your model:** more models can be added from real exports. Open an [issue](https://github.com/yeudas/XpengDataAnalyzer/issues) with the model, version / year and the battery capacity from the spec sheet. A sample export helps most, but it contains your car's VIN — **don't attach it to a public issue**; ask in the issue and we'll find a private way to share it.

### Browsers
Edge and Chrome: everything works, including remembering the data folder. Firefox and Safari: work through choosing files.

### How it is calculated
By a fixed algorithm, with no AI:
- **Energy:** voltage × current, every second.
- **Distance:** the integral of speed.
- **Asleep:** no data for more than 5 minutes.
- **Sentry:** awake while parked for 2.5 hours or more without sleeping.

The full details are in the in-app help, and the [column guide](https://yeudas.github.io/XpengDataAnalyzer/columns-guide.html?lang=en) explains every column in the export.
These are calculations and estimates from the raw data, not official XPENG figures.

### Disclaimer
- **Unofficial.** This tool is not made, endorsed or supported by XPENG. “XPENG” and the model names belong to their owners and are used only to describe which data the tool reads.
- **Inferred, not documented.** XPENG does not document the columns in its data export. Their meaning, units, sign conventions and “invalid” values were worked out from real exports and may be wrong for some cars, or change in future exports.
- **Estimates that may contain errors.** Energy, consumption, parked loss, sentry detection, tire checks, motor power and battery capacity are computed by heuristics. Treat them as indications, not measurements, and check anything surprising.
- **Don't rely on it for important decisions:** safety, warranty or service claims, purchases, legal or financial matters. For those, ask XPENG or a qualified technician.
- Provided “as is”, without any warranty (MIT License).

<div dir="rtl">

## עברית

> [!WARNING]
> **לא רשמי — זה לא מוצר של XPENG.** זה פרויקט עצמאי של משתמשים, שאינו קשור ל-XPENG, ואינו מאושר או נתמך על ידה. הניתוחים הם הערכות **ועלולות להיות בהם טעויות**. השתמשו בהם בזהירות. ראו „הסתייגות” בהמשך.

### מה זה
כלי שמנתח את קובץ הנתונים האישיים (GDPR) שאפשר לבקש מ-XPENG. נבדק עד עכשיו על XPENG P7+ RWD, על G6 Performance AWD (אחרי מתיחת הפנים, 2025) ועל P7. ראו „דגמים”.

**מה אפשר לראות:**
- **נסיעות:** מרחק, צריכה, רגנרציה ומהירויות. בנוסף, ניתוח של כל נסיעה בנפרד, עם גרפים של מהירות, הספק, מומנט, סיבובי מנוע וסוללה, לפי זמן או לפי ק"מ.
- **טעינות:** כל טעינה, האנרגיה מהמטען ואל הסוללה, ויעילות הטעינה.
- **המתנה וזקיף:** כמה אנרגיה הרכב מאבד בחניה, לפי לילה ולפי שעה ביום, ומתי הוא לא נרדם.
- **מנועים:** הספק מכני של כל מנוע, וחלוקה בין קדמי לאחורי ברכב עם הנעה כפולה.
- **צמיגים וסגנון נהיגה:** לחץ קר יומי ובדיקת דליפה; בלימות והאצות חדות, דוושת גז ופתיחות דלתות.
- **השוואה בין תקופות:** למשל לפני ואחרי עדכון תוכנה.

### איך מתחילים
1. הורידו מ-XPENG את הנתונים של הרכב שלכם — **[מדריך הורדה עם צילומי מסך](https://yeudas.github.io/XpengDataAnalyzer/download-guide.html?lang=he)**. תקבלו קובץ ZIP. **אל תחלצו אותו.**
2. פתחו את האפליקציה באחת משתי הדרכים:
   - **[הרצה ישירה בדפדפן](https://yeudas.github.io/XpengDataAnalyzer/?lang=he)**, או
   - **[הורדה](https://github.com/yeudas/XpengDataAnalyzer/archive/refs/heads/main.zip)**, חילוץ, ולחיצה כפולה על `index.html`. כך האפליקציה עובדת גם בלי אינטרנט.
3. בלשונית „נתונים וייבוא” לחצו „הוספת תיקייה…” ובחרו את התיקייה עם קובצי ה-ZIP.

כל ההוראות נמצאות גם בתוך האפליקציה, בכפתור „?”.

### פרטיות
**הנתונים לא עולים לשום מקום, גם כשמריצים מהקישור.** הקבצים נקראים ומעובדים בדפדפן שלכם, והתוצאות נשמרות רק אצלכם. GitHub רק מגיש את קובצי התוכנה. קובצי ה-ZIP המקוריים לא משתנים.

### דגמים
נתמכים כרגע רק הדגמים שהכלי נבנה ונבדק על קבצים אמיתיים שלהם:

| דגם | קוד בקובץ | קיבולת סוללה (מפרט) | מצב |
|---|---|---|---|
| XPENG P7+ RWD | `F57a` | 74.9 קוט"ש | ✅ נבדק |
| XPENG G6 Performance AWD (אחרי מתיחת הפנים, 2025) | `F30b` | 80.8 קוט"ש | ✅ נבדק |
| XPENG P7 (82.7 קוט"ש נטו / 86.2 ברוטו, NCM) | `E28A` | 82.7 קוט"ש | ✅ נבדק; אין בקובץ נתוני מנוע, ולכן אין הספק מנועים |

**מוכנים לבחירה, אבל עדיין לא נבדקו.** סביר ש-XPENG משתמשת באותו פורמט גם בדגמים האלה, ולכן ייתכן שהם כבר עובדים. האפליקציה לא מכירה את קודי הדגם שלהם, ולכן בוחרים את הפרופיל ידנית בלשונית „נתונים וייבוא”:

| דגם | סוללה (קוט"ש, מפרט) |
|---|---|
| XPENG G6 RWD (2025+) | 80.8 |
| XPENG G6 Standard Range (2024) | 66 |
| XPENG G6 Long Range (2024) | 87.5 |
| XPENG G9 Standard Range (2025+) | 79 |
| XPENG G9 Long Range / AWD (2025+) | 93.1 |
| XPENG G9 Standard Range (2023–24) | 78.2 |
| XPENG G9 Long Range / AWD (2023–24) | 93.1 |
| XPENG X9 Long Range | 110 |
| XPENG L03 EV Standard Range | 58.2 |
| XPENG L03 EV Long Range | 71.1 |
| XPENG L03 REEV | 37.2 ⚠️ |

⚠️ **ל-L03 REEV** יש מנוע בנזין מאריך טווח. האפליקציה רואה רק את הסוללה: הדלק לא נספר, ואנרגיה מהגנרטור עלולה להיראות כמו רגנרציה או טעינה. לכן נתוני הצריכה והטעינה שלו לא אמינים.

לכל דגם אחר: בחרו „XPENG (other model)” ועדכנו את קיבולת הסוללה בלשונית „פרופילי רכב”.

**רוצים שהדגם שלכם יתווסף?** אפשר להוסיף דגמים נוספים מתוך קבצים אמיתיים. פתחו [issue](https://github.com/yeudas/XpengDataAnalyzer/issues) עם הדגם, הגרסה או שנת הייצור, וקיבולת הסוללה מהמפרט. הכי עוזר קובץ ייצוא לדוגמה, אבל יש בו את מספר השלדה (VIN) של הרכב, ולכן **אל תצרפו אותו ל-issue ציבורי**. בקשו ב-issue, ונמצא דרך פרטית להעביר אותו.

### דפדפנים
Edge ו-Chrome: הכול עובד, כולל זכירת תיקיית הנתונים. Firefox ו-Safari: עובד דרך בחירת קבצים.

### איך זה מחושב
באלגוריתם קבוע, בלי בינה מלאכותית:
- **אנרגיה:** מתח × זרם, בכל שנייה.
- **מרחק:** אינטגרל של המהירות.
- **שינה:** לא מתקבלים נתונים יותר מ-5 דקות.
- **זקיף:** הרכב ער בחניה 2.5 שעות ומעלה בלי לישון.

הפירוט המלא נמצא בעזרה, ומה כל עמודה בקובץ אומרת מוסבר ב[מדריך העמודות](https://yeudas.github.io/XpengDataAnalyzer/columns-guide.html?lang=he).
אלה חישובים והערכות מתוך הנתונים הגולמיים, לא נתונים רשמיים של XPENG.

### הסתייגות
- **לא רשמי.** הכלי לא נבנה על ידי XPENG, והיא לא אישרה אותו ולא תומכת בו. השם „XPENG” ושמות הדגמים שייכים לבעליהם, ומופיעים רק כדי לתאר אילו נתונים הכלי קורא.
- **פענוח, לא תיעוד.** XPENG לא מפרסמת תיעוד לעמודות בקובץ הנתונים. המשמעות, היחידות, כיווני הסימן והערכים הלא תקינים הוסקו מקבצים אמיתיים, וייתכן שהם שגויים בחלק מהרכבים או ישתנו בקבצים עתידיים.
- **הערכות שעלולות להיות בהן טעויות.** אנרגיה, צריכה, איבוד בחניה, זיהוי זקיף, בדיקת צמיגים, הספק מנועים וקיבולת סוללה מחושבים בכללי אצבע. התייחסו אליהם כאל הערכה ולא כאל מדידה, ובדקו כל תוצאה שנראית חריגה.
- **אל תסתמכו עליו בהחלטות חשובות:** בטיחות, טענות אחריות או שירות, רכישה, או עניינים משפטיים וכספיים. בשביל אלה פנו ל-XPENG או לטכנאי מוסמך.
- התוכנה מסופקת „כמות שהיא” (AS IS), ללא אחריות מכל סוג (רישיון MIT).

</div>

## Files
| File | |
|---|---|
| `index.html` | The app (single file; no install, no server, no build) |
| `chart.umd.min.js` | Chart library, must stay next to `index.html` |
| `help.html` | Help |
| `columns-guide.html` | Column guide |
| `download-guide.html`, `img/` | How to download your data from XPENG (screenshots, VIN masked) |
| `README.txt` | Short pointer for people who downloaded the folder |
| `version.js` | Version number and release notes, shown in the app and the help page |
| `THIRD_PARTY_LICENSES.txt` | Licenses of Chart.js and fflate |

## License and credits
MIT — see [LICENSE](LICENSE). Provided “as is”, without warranty.

Third-party libraries, both MIT-licensed (full license texts in [THIRD_PARTY_LICENSES.txt](THIRD_PARTY_LICENSES.txt)):
- [Chart.js](https://www.chartjs.org) 4.4.7 (`chart.umd.min.js`)
- [fflate](https://github.com/101arrowz/fflate) 0.8.2 (inlined in `index.html`)

Not affiliated with or endorsed by XPENG.
