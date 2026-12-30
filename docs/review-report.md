# Biên bản review

Phạm vi review: Session 13 `starter-booking-app`, commit `e380193`. Agent review chỉ đọc trong hội thoại riêng, kiểm quy tắc sản phẩm, máy chủ, giao diện và test.

Ngày review: 30/12/2026.

| # | Phát hiện | Mức agent xếp | Đã kiểm bằng cách nào | Phân loại | Quyết định và lý do |
|---|---|---|---|---|---|
| F1 | API đổi giờ chỉ kiểm giờ cũ. Có thể chuyển lịch chưa bắt đầu thành lịch đã qua trong ngày. `server/index.js`, handler đổi giờ | Cao | SQLite tạm, đồng hồ 10:00. Đổi từ 14:00 sang 09:00 nhận 200, giờ mới đã lưu, hủy sau đó nhận 409. | Đã xác nhận | Sửa trong bài vì lịch nhận giờ đã qua và mất khả năng hủy. |
| F2 | Lần xác nhận đặt lặp tính lại ngày trống, có thể tạo nhiều buổi hơn số đã hiển thị. `BookingForm.jsx`, `server/index.js` | Cao | Tái hiện với hai tuần. Xem trước còn 1 tuần trống. Hủy lịch chắn rồi xác nhận, API tạo 2 buổi. | Đã xác nhận | Để lại vì cần chốt hợp đồng xác nhận giữa web và API. |
| F3 | Lỗi tải một ngày mới có thể hiện lại danh sách ngày cũ trong khi bộ lọc và nút đặt dùng ngày mới. `RoomsView.jsx` | Trung bình | Đọc luồng cập nhật ngày, tải phòng và xử lý lỗi. Cần giả lập ngày A tải được, ngày B lỗi. | Chưa kiểm | Nghiệm thu bằng phản hồi lỗi có kiểm soát. |
| F4 | API phòng trả 200 cho ngày không tồn tại hoặc rỗng. Giao diện có thể diễn giải dữ liệu đó thành phòng trống. `GET /api/rooms`, `RoomsView.jsx` | Trung bình | `date=2027-02-30` trả ba mảng slot rỗng. `date=` trả danh sách thiếu `bookedSlots`. | Đã xác nhận tại API | Ghi nhận riêng. Chưa tái hiện thao tác xóa ngày trên trình duyệt. |
| F5 | Lịch đã bắt đầu vẫn có nút hủy. Khi API trả 409, thông báo được render ở nền và hộp thoại vẫn mở. `MyBookingsView.jsx` | Trung bình | Test xác nhận 409. Vị trí thông báo và trạng thái hộp thoại suy ra từ JSX. | Chưa kiểm phần UI | Cần kiểm mức độ hiển thị với một lịch quá khứ trên web. |
| F6 | Hủy các buổi còn lại từ một buổi quá khứ có thể trả ID buổi quá khứ kèm `status: 'cancelled'`, dù dòng đó vẫn `booked`. `server/index.js`, handler hủy | Trung bình | Đọc câu trả và test hủy chuỗi. Chưa đối chiếu cặp `id` và `status` trong một lượt gọi riêng. | Chưa kiểm | Cần chốt hợp đồng của phản hồi trước khi sửa. |
| F7 | Hai màn hình dùng ngày mặc định cố định và khác nhau. `BookingForm.jsx`, `RoomsView.jsx` | Thấp | Đọc ngày 17/03/2027 và 15/03/2027. Gói dùng dữ liệu mẫu tuần 15/03/2027. | Đúng nhưng đã biết | Giữ ngày thử nghiệm của starter trong bài này. |
| F8 | Tạo lịch quá khứ trả 201, sau đó hủy trả 409. `server/index.js` | Trung bình | Test hiện có dùng POST tạo lịch quá khứ để dựng dữ liệu cho test hủy. | Tùy bối cảnh | Cần xác nhận quy tắc về đặt lịch hồi tố. |

Phân loại theo mẫu: đã xác nhận / đúng nhưng đã biết / tùy bối cảnh / chưa kiểm / sai. Chưa kiểm migration dữ liệu cũ hoặc cạnh tranh nhiều tiến trình.

[Đầu ra tái hiện độc lập F1, F2 và F4 trên bản gốc](../evidence/02-reproduce.txt).
