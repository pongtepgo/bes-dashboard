# BES Dashboard - Bangkok Emergency Service

Dashboard สำหรับจัดการ Mission ของระบบ Emergency Service

## วิธีใช้งาน

เปิดไฟล์ `index.html` ตรงๆ ใน browser ได้เลย (ไม่ต้อง server)

```bash
open index.html
```

หรือใช้ Live Server:
```bash
npx serve .
```

## โครงสร้างไฟล์

```
bes-dashboard/
├── index.html      # หน้า Dashboard หลัก
├── styles.css      # CSS ทั้งหมด
├── app.js          # JavaScript logic + mock data
└── README.md       # ไฟล์นี้
```

## Features

- 📊 Status summary cards (Total, New Request, In Progress, On Mission, Return, Completed)
- 📋 Mission List table พร้อม sortable columns
- 🎨 Design ตามรูปแบบ BES Dashboard
- 📱 Responsive (Desktop + Tablet + Mobile)
- 🕐 แสดงเวลาปัจจุบัน (real-time clock)
- 🔍 Mock data 18 missions สำหรับ demo

## Tech Stack

- HTML5 / CSS3 / Vanilla JavaScript
- Font: Nunito (Google Fonts)
- ไม่มี dependencies / frameworks เพิ่มเติม
