# מערכת הזמנת אולמות אירועים – Frontend (Angular)

פלטפורמת Web לחיפוש והזמנת אולמות אירועים. הפרויקט מספק ממשק משתמש מלא לחיפוש אולמות, צפייה בפרטים, וביצוע הזמנות, לצד פאנל ניהול להוספת אולמות חדשים למערכת.

זהו צד ה-**Frontend** של הפרויקט, בנוי ב-Angular. הוא מתקשר עם שרת ה-Backend (C# / .NET) הזמין ברפוזיטורי הנפרד: [event-halls-backend](https://github.com/ChedvaElyovich/event-halls-backend)

## תכונות עיקריות

- **חיפוש וסינון אולמות** – לפי עיר, טווח מחירים, נגישות וחניה
- **תצוגת אולם מפורטת** – תמונות, תיאור, פרטי תפוסה ומחיר, ומיקום על גבי **Google Maps**
- **יומן הזמנות אינטראקטיבי** – בחירת תאריך עם המרה אוטומטית בין תאריך לועזי לתאריך עברי
- **ניהול הזמנות אישי** – צפייה, אישור וביטול הזמנות, כולל מעקב סטטוס ("ממתין לאישור" / "מאושר" / "מבוטל")
- **הרשמה והתחברות משתמשים**
- **פאנל ניהול** – הוספת אולמות חדשים למערכת עם כל הפרטים (שם, עיר, כתובת, מחיר, תפוסה, נגישות, תיאור ותמונה)

## טכנולוגיות

| קטגוריה | טכנולוגיה |
|---|---|
| Framework | Angular |
| שפה | TypeScript |
| מפות | Google Maps API |
| תקשורת עם שרת | REST API |

## הרצה מקומית

```bash
git clone https://github.com/ChedvaElyovich/event-halls-frontend.git
cd event-halls-frontend
npm install
ng serve
```

האפליקציה תרוץ בכתובת `http://localhost:4200`, ותתעדכן אוטומטית עם כל שינוי בקוד.

> יש להריץ גם את פרויקט ה-Backend במקביל לתפקוד מלא של המערכת.

### בנייה לפרודקשן

```bash
ng build
```

קבצי הבנייה יישמרו בתיקיית `dist/`.

### הרצת בדיקות

```bash
ng test
```

---

*הפרויקט נוצר באמצעות [Angular CLI](https://github.com/angular/angular-cli) גרסה 21.2.0.*

## צילומי מסך

![רשימת אולמות](screenshots/halls-list.png)
![עמוד פרטי אולם](screenshots/hall-details.png)
![יומן הזמנות](screenshots/calendar.png)
![פאנל ניהול – הוספת אולם](screenshots/add-hall.png)
![מעקב הזמנות](screenshots/order-list.png)

## פותח על ידי

חדוה אליוביץ – [GitHub](https://github.com/ChedvaElyovich)
