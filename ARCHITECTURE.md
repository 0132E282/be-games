# Kiến trúc
Trang HTML tĩnh tải CSS và JavaScript cục bộ. Câu hỏi và trạng thái lượt chơi được lưu trong bộ nhớ trình duyệt; không máy chủ, không lưu thông tin cá nhân, không phụ thuộc mạng.

Chuyển cảnh dùng anime.js 3.2.2 (bản phân phối lưu cục bộ trong `vendor/`, giấy phép MIT tại `vendor/ANIME-LICENSE.md`). Nếu thư viện không tải được hoặc hệ thống yêu cầu giảm chuyển động, câu hỏi hiển thị ngay. API tham khảo: https://github.com/juliangarnier/anime/tree/v3.2.2.

Hiệu ứng hạt phấn khi thu thập hoa dùng Three.js 0.160.1 (MIT; `vendor/THREE-LICENSE.txt`), chạy cục bộ và tự kết thúc. WebGL không khả dụng hoặc chế độ giảm chuyển động: trò chơi tiếp tục mà không có hiệu ứng.

Phaser 3.90.0 (MIT, `vendor/PHASER-LICENSE.txt`) điều phối chuyển động ong qua tween; anime.js điều khiển hoa nở và Three.js giữ hiệu ứng hạt phấn. DOM giữ các điều khiển truy cập được. Khi Phaser chưa sẵn sàng, anime.js đảm nhận chuyển động ong; khi giảm chuyển động, cảnh chuyển ngay.

Giọng đọc dùng Web Speech API của trình duyệt, mặc định bật nhưng chỉ phát sau khi người dùng nhấn Bắt đầu, và chỉ chọn giọng tiếng Việt được hệ thống đánh dấu chạy cục bộ. Không có giọng phù hợp hoặc API không hỗ trợ: thông báo và tiếp tục chơi không có giọng. Không thêm dịch vụ giọng nói từ xa.
Trình duyệt tự chọn một giọng tiếng Việt cục bộ có sẵn; Web Speech API không cung cấp trường giới tính chuẩn. Chất lượng và sự hiện diện của giọng phụ thuộc thiết bị.

Mười đoạn thoại ong do người dùng cung cấp nằm trong `assets/voice/`; được ánh xạ theo tên và thứ tự tệp sau mỗi đáp án đúng khi bật giọng đọc. Nội dung các đoạn chưa được xác minh bằng nghe trực tiếp. Lời câu hỏi và đáp án sai vẫn dùng giọng cục bộ do người dùng chọn. Tắt/chuyển câu sẽ dừng đoạn đang phát; khi tệp lỗi sẽ thử giọng đã chọn.

Các đoạn thoại được đối chiếu theo tên tệp. Các cặp 1/9 và 4/10 có tên bị cắt giống nhau, được ánh xạ tạm theo tên và thứ tự tệp; chưa xác minh nội dung bằng nghe trực tiếp. Đoạn an ủi dùng tệp người dùng có tên bắt đầu “Không sao đâu”; chưa xác minh lời bằng nghe trực tiếp.

Chín câu hỏi dùng tệp MP3 người dùng theo tiền tố tên; câu 6 chưa có tệp nên dùng giọng tiếng Việt cục bộ của thiết bị nếu có. Nội dung tệp âm thanh chưa được nghe xác minh, cần đối chiếu bản ghi với câu chữ trên màn hình.
