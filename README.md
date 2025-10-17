# NestJS Rent Book Project

## Description

[Nest](https://github.com/nestjs/nest) rent book repository.

---

## Project setup

1. Clone the repository and install dependencies:

```bash
git clone <repo-url>
cd <project-folder>
npm install
```

2. Setup environment variables:

* ดูไฟล์ตัวอย่าง `.env.example` เพื่อดูค่าที่ต้องใส่
* สร้างไฟล์ `.env` ใน root project และใส่ค่าตาม `.env.example`:

```bash
# จากนั้นแก้ค่าต่าง ๆ เช่น DATABASE_URL
```

3. Generate Prisma Client:

```bash
npx prisma generate
```

4. Run database migrations (สร้างตารางใน database):

```bash
npx prisma migrate dev
```

> 💡 **Tip:** ทุกครั้งที่แก้ `schema.prisma` ต้องรัน `npx prisma generate` เพื่ออัปเดต Prisma Client

---

## Compile and run the project

```bash
# watch mode
npm run start:dev
```
