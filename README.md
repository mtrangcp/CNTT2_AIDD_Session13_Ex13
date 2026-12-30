# Đặt phòng họp · Session 13 Bài 13

- [Biên bản review](docs/review-report.md)
- [Kết quả sửa lỗi và refactor](answers.md)
- [Nhật ký giao việc](ai-log.md)

Cần Node.js 22.13 trở lên. `npm test` dùng SQLite tạm.

```sh
npm test
npm ci
npm run build
npm start
```

Mở [http://localhost:5191/](http://localhost:5191/). Để dùng dữ liệu trong bộ nhớ khi chạy web, đặt `DB_PATH=:memory:` trước `npm start`. Trong PowerShell dùng `$env:DB_PATH = ':memory:'`.
