# Bé cùng ong khám phá

## Audience and goal

Trẻ mầm non chơi cùng giáo viên: nhận biết ong và hoa qua câu hỏi hình ảnh đơn giản.

## Site type and journeys

Trò chơi giáo dục một trang, chọn hình, nhận phản hồi, thử lại, tiếp tục và chơi lại. Nội dung chạy cục bộ không thu thập dữ liệu.

## Visual concept

Đồng cỏ tươi sáng vàng, xanh lá và xanh trời, ong thân thiện, các nút lớn bo tròn; chữ rõ và tương phản, di động xếp dọc. Tôn trọng reduced motion.

## Distinctiveness

Khác template khóa học: một hoạt động toàn màn hình cho trẻ, không đăng nhập, không quảng cáo hoặc tính điểm áp lực.

## References

[Mockup AI](docs/design/images/bee-game-mockup.png) là hướng thị giác, không phải giao diện phẳng hoặc hình thực tế. Không sử dụng hình ảnh bên thứ ba.

[Ong minh họa AI](docs/design/images/bee-mascot.png) được dùng trong giao diện.

## Hành trình thu thập hoa

Ong lần lượt tới mười bông hoa; mỗi bông là một câu hỏi có bốn lựa chọn và một đáp án đúng. Các câu được sắp từ kiến thức về thụ phấn và mật hoa đến nhận biết ong và hoa. Bé được thử lại, không có điểm phạt hay giới hạn thời gian. Tiến độ đặt tại đường hoa; kết thúc có thể chơi lại. Chuyển động giảm theo cài đặt hệ thống.

Khi bé chọn chưa đúng, [bạn ong buồn](docs/design/images/bee-cry.png) xuất hiện cùng lời động viên; ong vui trở lại khi chọn đúng hoặc chuyển câu. Hai hình ong là minh họa AI.

## Vườn hoa 2D

[Mockup vườn hoa](docs/design/images/garden-mockup.png) là hình AI định hướng bố cục: bầu trời sáng, vườn hoa, đường bay của ong và bảng câu hỏi riêng có bốn lựa chọn. Hình nền minh họa được tạo riêng, không chứa nút hay câu chữ; ong và các điều khiển là phần tử độc lập. Mobile giữ hoa và câu hỏi dễ đọc, nút đủ lớn.

[Nền vườn hoa AI](docs/design/images/garden-background.png) là tài nguyên minh họa riêng cho cảnh trò chơi.

Nhân vật mới: [ong vui](docs/design/images/bee-new-happy.png) và [ong khóc](docs/design/images/bee-new-cry.png) là hai trạng thái minh họa AI của cùng nhân vật.

Khi chọn sai, ong khóc và động viên: “Không sao đâu bé ơi! Mình cùng cố gắng và thử lại nhé!”. Nếu đã bật giọng đọc, đoạn `assets/voice/thu-lai.mp3` phát cùng nội dung; tệp được tạo bằng giọng Linh có sẵn trên hệ thống.

## Mở đầu

Màn intro ngắn cho thấy ong bay tìm hoa; intro chờ bé chọn Bắt đầu mới vào trò chơi. Không có âm thanh tự phát; khi ưu tiên giảm chuyển động, ong đứng yên và intro vẫn chờ nút Bắt đầu.

## Redesign — vườn hoa rộng

Mockup định hướng: [Vườn hoa và câu hỏi](docs/design/images/redesign-garden.png). Sân khấu desktop mở rộng thành vườn hoa và bảng câu hỏi song song, giữ nhân vật, câu hỏi và các điều khiển thật. Mobile xếp dọc, giữ vùng chạm lớn. Tham khảo PBS KIDS Games: đã đọc mục Games, Play, Grown-Ups và Help; chưa quan sát bố cục hoặc mobile. BBC CBeebies không truy cập được.

Ảnh nền riêng cho giao diện: [Vườn hoa minh họa](docs/design/images/garden-scene.png), tạo bằng AI; mockup không được dùng như giao diện phẳng.
Bộ hoa vẽ AI: [Mười loài hoa](docs/design/images/flowers-sheet.png), dùng làm sprite trang trí độc lập.
[Bộ hoa tách nền](docs/design/images/flowers-cutout.png) được tạo từ bộ hoa minh họa để hiển thị trên vườn.
[Cặp màu minh họa câu đầu](docs/design/images/paint-sprites.png) là ảnh AI dùng riêng trong các nút tương tác, không phải giao diện phẳng.

## Thiết kế lại màn hình mở đầu

[Bản thiết kế màn hình mở đầu](docs/design/images/intro-redesign.png) sử dụng vườn hoa sáng, bạn ong vui vẻ và nút Bắt đầu nổi bật. Đây là mockup thiết kế, chưa áp dụng vào giao diện chạy thực tế.

[Nền intro đã phục hồi sau khi tách ong](docs/design/images/intro-garden-no-bee.png) dùng cùng sprite ong độc lập để tạo chuyển động.

[Ong cầm hoa trong hộp thông báo](docs/design/images/bee-holding-flower.png) là minh họa AI nền trong suốt.

## Hướng dẫn bé chơi

[Mockup hướng dẫn](docs/design/images/story-guide-mockup.png) đề xuất màn hình sau mở đầu: bạn ong nhờ bé tìm 10 bông hoa. Ba hình lớn giải thích nghe câu hỏi, chọn hình và tiếp tục tới hoa kế tiếp; chọn sai được thử lại. Nút “Bắt đầu chơi” dẫn tới câu hỏi đầu tiên. Trên màn hình nhỏ xếp các bước theo chiều dọc; hỗ trợ bàn phím, tương phản, giảm chuyển động và không tự phát âm thanh. Màn hướng dẫn được triển khai bằng các thành phần giao diện độc lập.
