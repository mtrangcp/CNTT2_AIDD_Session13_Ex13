# Bài 13 · Review, sửa lỗi và refactor

Dùng `starter-booking-app` của gói Session 13. Agent review trong hội thoại riêng, đưa ra tám phát hiện. Ba phát hiện được tái hiện độc lập trên SQLite tạm trước khi sửa. [Biên bản review](docs/review-report.md)

## Lỗi đã sửa

Lúc 10:00 giờ Việt Nam ngày 01/07/2030, tạo lịch từ 14:00 đến 15:00 rồi đổi sang 09:00–09:30. Bản gốc trả 200, lưu giờ sai, rồi từ chối hủy với 409. Handler chỉ kiểm giờ của lịch đang lưu.

Bản sửa dùng cùng mốc giờ hiện tại để kiểm lịch cũ và giờ bắt đầu mới. Giờ mới đã đến hoặc đã qua thì trả 409 trước khi ghi. Test hồi quy kiểm cả hai trường hợp và đối chiếu rằng bản ghi không đổi.

| Mốc | Commit | Tests / pass / fail | Minh chứng |
|---|---|---|---|
| Bản gốc | `e380193` | 27 / 27 / 0 | [Baseline](evidence/01-baseline.txt) |
| Test đỏ | `057e966` | 29 / 27 / 2 | [API trả 200 thay vì 409](evidence/03-red.txt) |
| Bản sửa, trước refactor | `b4f1b10` | 29 / 29 / 0 | [Test xanh](evidence/04-green-before-refactor.txt) |
| Sau refactor | `0851cc3` | 29 / 29 / 0 | [Test sau refactor](evidence/05-after-refactor.txt) |

## Refactor và bấm thử

Tách phần đặt lặp từ callback HTTP sang `createWeeklyBooking` trong `server/index.js`. Test sẵn có bao phủ số tuần, trùng một phần và chỉ ghi ngày còn trống sau khi xác nhận. SQL, giao dịch, thứ tự kiểm và phản hồi giữ nguyên. `git diff b4f1b10 0851cc3 -- tests` rỗng. Build Vite thành công.

Trên Chrome, agent đặt một lịch đơn ở Phòng Sen vào 17/03/2027 lúc 09:00–10:00, rồi thử đặt lặp hai tuần cùng khung giờ. Hộp thoại báo trùng ngày 17/03 và còn một tuần trống. Bấm **Đặt các tuần còn trống** nhận **Đã đặt 1 buổi hằng tuần**. **Lịch của tôi** hiển thị lịch đơn ngày 17/03 và đúng một buổi thuộc chuỗi vào 24/03.

- [Ảnh hộp thoại trùng lịch](evidence/06-weekly-conflict.jpg)
- [Ảnh lịch sau khi xác nhận](evidence/07-weekly-booked.jpg)
- [Đối chiếu API sau khi bấm](evidence/08-web-check.txt)
