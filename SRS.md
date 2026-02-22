# โครงสร้างและข้อกำหนดของโปรเจกต์ (Full-Stack Restaurant Finder)

เอกสารนี้สรุปข้อกำหนด (Requirements) และองค์ประกอบทั้งหมดที่ต้องมีในโปรเจกต์ โดยเน้นการใช้ **Clean Architecture** และ **Feature-based Structure**

---

## 1. ภาพรวมของระบบ (System Overview)

เว็บแอปพลิเคชันสำหรับค้นหาร้านอาหารตามคำค้นหา (Keyword) โดยมีค่าเริ่มต้น (Default) คือคำว่า **"Bang Sue"** ระบบจะแสดงรายการร้านอาหารที่ค้นพบ และมีระบบ Caching ในฝั่ง Backend เพื่อลดการเรียก API ซ้ำซ้อน

## 2. Tech Stack & Architecture

### Frontend

- **Framework:** React.js (TypeScript)
- **State Management:** Hooks / Redux (ViewModel layer)
- **Styling:** Tailwind CSS (Clean Tech Enterprise UI)
- **Structure:** Feature-based folders (e.g., `src/features/restaurants/...`)

### Backend

- **Runtime:** Node.js + Express (TypeScript)
- **Architecture:** Clean Architecture (Separation of Data, Domain, and API layers)
- **Database:** PostgreSQL (พร้อมไฟล์ Migration สำหรับสร้าง Schema)
- **External API:** Google Places API หรือ Foursquare API (หรือ Mock Data สำหรับ Development)

---

## 3. ส่วนของ Frontend (Clean Architecture)

- [ ] **View (JSX/TSX):** รับผิดชอบเฉพาะการแสดงผล UI เท่านั้น (No business logic)
- [ ] **ViewModel (Hooks/Redux):** จัดการ State, Side Effects และ Logic ของ UI
- [ ] **Feature: Search & List:**
  - Search Bar: ค้นหาคำว่า "Bang Sue" ครั้งแรกโดยอัตโนมัติ
  - Restaurant List: แสดงข้อมูลร้านอาหาร (ชื่อ, รูปภาพ, คะแนน, ที่อยู่)
  - Loading State & Empty State
- [ ] **Cache Indicator:** แสดงผลให้ผู้ใช้ทราบว่าข้อมูลมาจาก Cache หรือ Live API

---

## 4. ส่วนของ Backend & API (Clean Architecture)

- [ ] **Data Layer:** รับผิดชอบการติดต่อกับ Database (Postgres) หรือ External API
- [ ] **Domain Layer:** จัดการ Business Logic เช่นการคำนวณอายุของ Cache
- [ ] **Caching Logic:**
  1. ตรวจสอบใน Database ก่อน (Cache Hit?)
  2. หากไม่มี (Cache Miss) ให้เรียก External API และบันทึกลง Database
  3. ส่งข้อมูลกลับไปยัง Frontend

---

## 5. ส่วนของ Database (PostgreSQL)

- [ ] **Migration Files:** ต้องมีไฟล์ `.sql` สำหรับสร้างตารางพร้อม **Comments** กำกับทุก Table/Column
- [ ] **การออกแบบตาราง:**

### Table: `search_caches`

| Column          | Type         | Description                                              |
| :-------------- | :----------- | :------------------------------------------------------- |
| `id`            | SERIAL (PK)  | Primary Key (Postgres Auto-increment)                    |
| `keyword`       | VARCHAR(255) | คำที่ค้นหา (Unique Index)                                |
| `response_data` | JSONB        | ข้อมูลร้านอาหารที่ Cache ไว้ (ใช้ JSONB สำหรับ Postgres) |
| `created_at`    | TIMESTAMPTZ  | เวลาที่สร้าง Cache                                       |
| `updated_at`    | TIMESTAMPTZ  | เวลาที่อัปเดตล่าสุด                                      |

> [!NOTE]
> การใช้ `JSONB` ใน PostgreSQL ช่วยให้ค้นหาและจัดการข้อมูล JSON ได้อย่างมีประสิทธิภาพมากขึ้น

---

## 6. สิ่งที่ต้องส่งมอบ (Deliverables)

- [ ] อัปโหลดโค้ดขึ้น Git Repository
- [ ] README.md ครบถ้วนทั้ง Backend และ Frontend (Setup, Run, Frameworks, Known issues)
