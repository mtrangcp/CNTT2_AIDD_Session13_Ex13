# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Review độc lập (chỉ đọc) dự án E:/HK4_RA/AI_Driven/ss13/starter-booking-app cho Session 13 Bài 13. Đọc AGENTS.md, mã nguồn và test hiện có. Báo ít nhất 5 phát hiện về hành vi nghiệp vụ hoặc khả năng bảo trì, xếp mức, nêu tệp/dòng, tác động, cách kiểm an toàn trên dữ liệu tạm và phạm vi chưa kiểm. Ưu tiên lỗi chức năng có sẵn trong luồng đặt, hủy, lọc lịch, hiển thị. Đề xuất một hàm khó đọc đã có test để refactor giữ nguyên hành vi. Dừng sau biên bản, không sửa tệp, không commit. | Agent ở hội thoại riêng chạy 27 test gốc và báo tám phát hiện, gồm một câu hỏi về quy tắc hồi tố. | Đọc mã và tự gửi lại yêu cầu cho F1, F2, F4 trên bản gốc bằng SQLite tạm. |
| 2 | Sửa một lỗi đã tái hiện: test trượt, nguyên nhân, sửa. | Viết hai test hồi quy cho giờ đích đã qua hoặc đúng hiện tại. Commit đỏ rồi thêm điều kiện ở API đổi giờ. | Đỏ 27 đạt, 2 lỗi. Xanh 29/29. Tệp test giữ nguyên trong commit bản sửa. |
| 3 | Refactor một file hoặc hàm khó đọc đã có test (chưa có thì viết test trước), ghi số test trước và sau, bấm thử đường chính. | Tách hàm xử lý đặt lặp, chạy build và bấm luồng trùng một tuần trên Chrome. | 29/29 trước và sau. Diff test trống. Web báo một tuần trống, đọc API thấy chỉ một buổi thuộc chuỗi. |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Review ban đầu chưa xác nhận lỗi vị trí thông báo hủy trên trình duyệt.
- Phát hiện bằng cách nào: Phân biệt ca API trả 409 đã chạy với nhận định suy ra từ JSX.
- Đã xử lý và kiểm lại ra sao: Ghi F5 là chưa kiểm phần UI. Ảnh Chrome của vòng này chứng minh riêng luồng đặt lặp.
