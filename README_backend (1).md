# מערכת הזמנת אולמות אירועים – Backend (C# / .NET)

צד השרת של מערכת הזמנת אולמות האירועים. אחראי על כל הלוגיקה העסקית, ניהול הנתונים, ותקשורת ה-API מול ה-Frontend.

זהו צד ה-**Backend** של הפרויקט, בנוי ב-C# / ASP.NET. צד ה-Frontend (Angular) הבונה עליו נמצא ברפוזיטורי הנפרד: [event-halls-frontend](https://github.com/ChedvaElyovich/event-halls-frontend)

## תכונות עיקריות

- **REST API** לניהול אולמות, משתמשים והזמנות
- **ניהול הזמנות** – יצירה, אישור, ביטול ומעקב סטטוס
- **ניהול משתמשים** – הרשמה, התחברות ואימות
- **ניהול אולמות** – הוספה, עריכה וחיפוש/סינון (לפי עיר, מחיר, נגישות, חניה)
- **שכבת גישה לנתונים** מול בסיס נתונים SQL

## טכנולוגיות

| קטגוריה | טכנולוגיה |
|---|---|
| שפה | C# |
| Framework | ASP.NET Core |
| בסיס נתונים | SQL Server |
| ארכיטקטורה | REST API |

## הרצה מקומית

```bash
git clone https://github.com/ChedvaElyovich/event-halls-backend.git
cd event-halls-backend
dotnet restore
dotnet run
```

השרת ירוץ כברירת מחדל בכתובת המוגדרת בקובץ `appsettings.json`.

> יש להגדיר את מחרוזת החיבור (Connection String) לבסיס הנתונים בקובץ ה-`appsettings.json` לפני ההרצה.

## מבנה הפרויקט

```
├── Controllers/     # נקודות הקצה של ה-API
├── Models/          # מודלים של הנתונים
├── Services/        # לוגיקה עסקית
├── Data/            # שכבת גישה לנתונים
└── appsettings.json
```

## צילומי מסך

![תיעוד API](screenshots/api-endpoints.png)
![מבנה בסיס הנתונים](screenshots/database-schema.png)

## פותח על ידי

חדוה אליוביץ – [GitHub](https://github.com/ChedvaElyovich)
