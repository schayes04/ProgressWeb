// Vietnamese copy. Voice ("bạn") follows Apple's Vietnamese marketing; terms and
// the app's name follow the app's TRANSLATION_GLOSSARY.md. The app is "Tiến độ",
// which is also the everyday word for progress, so running text says "ứng dụng
// Tiến độ"; titles that are only the name keep it bare, and the common word stays
// lowercase ("đúng tiến độ", "ghi lại tiến độ"). The app's buttons, tabs and
// screens are quoted as the app shows them (“Cài đặt”, “Xuất mục theo dõi”), and
// iOS and macOS labels use Apple's Vietnamese (Cài đặt, Màn hình chính, Màn hình
// khóa, tiện ích, Phím tắt, Tài khoản Apple, Cài đặt hệ thống).
// Terms used across the site: mục theo dõi (tracker), mục tiêu (goal, target),
// hạn chót (due date), nhịp độ (pace), tác vụ nhanh (quick actions), bản ghi
// (entry), tiện ích (widget), đặt lại (reset), Trung tâm trợ giúp (Help Center);
// "ly" for glasses of water.
// Search terms: ứng dụng theo dõi thói quen, theo dõi mục tiêu, mục tiêu năm mới,
// kế hoạch tiết kiệm, trả nợ, đọc sách, giảm cân, uống đủ nước.

import type { SiteContent } from './types';
import resolutions from './resolutions/vi';
import calculators from './calculators/vi';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Tiến độ: Ứng dụng theo dõi mục tiêu & thói quen cho iPhone',
      description: 'Theo dõi tiết kiệm, trả nợ, đọc sách, tập luyện và thói quen. Đặt hạn chót cho mục tiêu, ứng dụng Tiến độ cho biết mỗi ngày cần làm bao nhiêu và khi nào xong.',
    },
    heroBefore: 'Ứng dụng theo dõi mục tiêu cho bạn biết ',
    heroAccent: 'ngày bạn về đích',
    heroAfter: '',
    intro: 'Hoàn thành những mục tiêu bạn đặt ra cho năm nay. Ứng dụng Tiến độ theo dõi mọi thứ đếm được, từ tiền tiết kiệm, sách đã đọc đến số kilômét chạy bộ hay buổi tập, đồng thời cho bạn thấy ngay mình đã đi được bao xa.',
    heroChips: { savings: 'Tiết kiệm', debt: 'Trả nợ', reading: 'Đọc sách', running: 'Chạy bộ', water: 'Uống nước', weight: 'Cân nặng', habits: 'Thói quen' },
    forecastKicker: 'Dự báo và hạn chót',
    forecastTitle: 'Ngày nào cũng biết mình có đúng tiến độ không',
    forecastBody: 'Đặt hạn chót cho mục tiêu, ứng dụng Tiến độ sẽ tính xem mỗi ngày bạn cần làm bao nhiêu. Ghi lại mỗi khi có tiến triển, và xem mình đang vượt hay chậm tiến độ, cũng như khi nào sẽ về đích.',
    forecastPoints: [
      { title: 'Dự báo mục tiêu', body: 'Xem nhịp độ của bạn, bạn đang vượt hay chậm tiến độ, và ngày bạn sẽ đạt mục tiêu.' },
      { title: 'Hạn chót và nhịp độ hàng ngày', body: 'Biết chính xác hôm nay cần làm bao nhiêu để hoàn thành đúng hạn.' },
    ],
    trackTitle: 'Theo dõi mọi thứ bạn đếm được',
    trackIntro: 'Tiền bạc, thời gian, quãng đường, cân nặng, sách, số trang, ly nước, bước chân hay một đơn vị do bạn tự đặt. Đếm được là ứng dụng Tiến độ theo dõi được.',
    trackItems: [
      { title: 'Tiết kiệm', body: 'Lập quỹ khẩn cấp hoặc để dành cho một chuyến đi' },
      { title: 'Trả nợ', body: 'Trả hết nợ thẻ tín dụng trước ngày bạn chọn' },
      { title: 'Đọc sách', body: 'Đọc 24 cuốn sách trong năm nay, hoặc 20 trang mỗi ngày' },
      { title: 'Chạy bộ và tập luyện', body: 'Chạy 800 km, hoặc tập ba buổi mỗi tuần' },
      { title: 'Uống nước', body: 'Uống 8 ly mỗi ngày, bắt đầu lại mỗi sáng' },
      { title: 'Cân nặng', body: 'Giảm 7 kg với tốc độ đều đặn' },
      { title: 'Thói quen và luyện tập', body: 'Tập đàn guitar hoặc học ngoại ngữ vài giờ mỗi tuần' },
      { title: 'Mọi thứ khác', body: 'Đếm số lần, doanh số, người đăng ký hay số giờ học' },
    ],
    widgetsKicker: 'Tiện ích và tác vụ nhanh',
    widgetsTitle: 'Ghi lại tiến độ chỉ với một chạm',
    widgetsBody: 'Đặt các mục theo dõi lên Màn hình chính hoặc Màn hình khóa và cập nhật ngay trên tiện ích (widget). Trong ứng dụng, tác vụ nhanh giúp cộng, trừ hoặc hoàn thành chỉ với một chạm.',
    widgetsPoints: [
      'Tiện ích cho Màn hình chính, Màn hình khóa và màn hình nền Mac',
      'Hai tác vụ nhanh trên mỗi mục theo dõi, như +1 cuốn sách hay +500.000 ₫',
      'Siri và Phím tắt cập nhật mục theo dõi mà không cần mở ứng dụng',
    ],
    moreTitle: 'Mọi thứ khác bạn cần',
    more: [
      { title: 'Mục tiêu tự đặt lại', body: 'Mục tiêu theo ngày, tuần, tháng, quý hoặc năm, tự bắt đầu lại khi sang kỳ mới.' },
      { title: 'Xu hướng và lịch sử', body: 'Biểu đồ mọi bản ghi theo ngày, tuần, tháng, năm hoặc toàn bộ thời gian.' },
      { title: 'Đơn vị phù hợp', body: 'Tiền tệ, thời gian, cân nặng, quãng đường, sách, trang, ly, bước chân hoặc đơn vị của riêng bạn.' },
      { title: 'Lời nhắc', body: 'Nhắc bạn ghi lại tiến độ vào những ngày phù hợp với bạn.' },
      { title: 'Theo phong cách của bạn', body: 'Danh mục, màu sắc, giao diện và biểu tượng ứng dụng.' },
      { title: 'iPhone, iPad và Mac', body: 'Các mục theo dõi luôn được đồng bộ trên mọi thiết bị của bạn qua iCloud.' },
    ],
    faqTitle: 'Câu hỏi thường gặp',
    faq: [
      { q: 'Tôi có thể theo dõi những gì với ứng dụng Tiến độ?', a: 'Bất cứ thứ gì đếm được: số tiền đã tiết kiệm hoặc đã trả nợ, số sách hay số trang đã đọc, số kilômét đã chạy, buổi tập, ly nước, cân nặng, số giờ luyện tập hoặc một đơn vị do bạn tự đặt. Mỗi mục theo dõi có một giá trị hiện tại và một mục tiêu, và có thể có hạn chót hoặc tự đặt lại mỗi ngày, tuần, tháng, quý hay năm.' },
      { q: 'Dự báo mục tiêu hoạt động như thế nào?', a: 'Ứng dụng Tiến độ tính nhịp độ gần đây của bạn từ các bản ghi. Từ đó, ứng dụng cho biết bạn đang vượt hay chậm tiến độ, và ngày bạn sẽ đạt mục tiêu nếu cứ giữ nhịp này. Khi mục tiêu có hạn chót, ứng dụng còn cho biết mỗi ngày bạn cần làm bao nhiêu để hoàn thành đúng hạn.' },
      { q: 'Ứng dụng Tiến độ có dùng được trên iPad và Mac không?', a: 'Có. Ứng dụng chạy trên iPhone và iPad với iOS 17 trở lên, trên máy Mac với macOS 14 Sonoma trở lên, và các mục theo dõi được đồng bộ giữa các thiết bị qua iCloud.' },
      { q: 'Ứng dụng Tiến độ có những ngôn ngữ nào?', a: 'Có 33 ngôn ngữ: tiếng Việt, tiếng Anh, tiếng Ả Rập, tiếng Ba Lan, tiếng Bồ Đào Nha, tiếng Catalan, tiếng Do Thái, tiếng Đan Mạch, tiếng Đức, tiếng Hà Lan, tiếng Hàn, tiếng Hindi, tiếng Hungary, tiếng Hy Lạp, tiếng Indonesia, tiếng Mã Lai, tiếng Na Uy, tiếng Nga, tiếng Nhật, tiếng Pháp, tiếng Phần Lan, tiếng Philippines, tiếng Romania, tiếng Séc, tiếng Slovakia, tiếng Tây Ban Nha, tiếng Thái, tiếng Thổ Nhĩ Kỳ, tiếng Thụy Điển, tiếng Trung (giản thể và phồn thể), tiếng Ukraina và tiếng Ý.' },
    ],
    ctaTitle: 'Bắt đầu theo dõi mục tiêu của bạn',
    ctaBody: 'Ứng dụng Tiến độ dành cho iPhone, iPad và Mac.',
  },

  features: {
    meta: {
      title: 'Tính năng: Dự báo mục tiêu, tiện ích và hơn thế | Tiến độ',
      description: 'Dự báo mục tiêu, hạn chót kèm nhịp độ hàng ngày, biểu đồ xu hướng, tiện ích, tác vụ nhanh, lời nhắc và đồng bộ iCloud: mọi điều ứng dụng Tiến độ làm được.',
    },
    h1: 'Mọi điều ứng dụng Tiến độ làm được',
    intro: 'Ứng dụng Tiến độ theo dõi mọi thứ bạn đếm được và cho bạn thấy mình đã đi được bao xa. Dưới đây là tất cả tính năng, từ dự báo mục tiêu đến tiện ích.',
    sections: [
      {
        title: 'Dự báo mục tiêu',
        body: 'Ứng dụng Tiến độ tính nhịp độ của bạn từ các bản ghi, rồi cho biết bạn đang vượt hay chậm tiến độ và ngày bạn sẽ đạt mục tiêu.',
        points: ['Nhịp độ gần đây của bạn, theo ngày hoặc theo tuần', 'Bạn đang vượt hay chậm tiến độ bao nhiêu ngày', 'Ngày về đích được cập nhật mỗi lần bạn ghi'],
        screen: 'forecast',
      },
      {
        title: 'Hạn chót và nhịp độ hàng ngày',
        body: 'Đặt hạn chót cho mục tiêu, ứng dụng Tiến độ sẽ cho biết chính xác mỗi ngày bạn cần làm bao nhiêu để hoàn thành đúng hạn.',
        points: ['Ngày bắt đầu và hạn chót cho mọi mục tiêu', 'Nhịp độ hàng ngày hiện ngay trong danh sách mục theo dõi', 'Dời hạn chót, nhịp độ tự cập nhật'],
        screen: 'due-date',
      },
      {
        title: 'Xu hướng và lịch sử',
        body: 'Trang của mỗi mục theo dõi gom tiến độ, xu hướng và mọi bản ghi về một chỗ.',
        points: ['Biểu đồ theo ngày, tuần, tháng, năm hoặc toàn bộ thời gian', 'Mọi bản ghi kèm ghi chú, sửa được bất cứ lúc nào', 'Các lần đặt lại được đánh dấu trên biểu đồ'],
        screen: 'debt',
      },
      {
        title: 'Tác vụ nhanh',
        body: 'Mỗi mục theo dõi có hai tác vụ nhanh để cộng, trừ hoặc hoàn thành chỉ với một chạm, nên việc ghi lại chỉ mất vài giây.',
        points: ['Cộng hoặc trừ một lượng cố định, hoặc nhập số tùy ý', 'Hoàn thành mục tiêu chỉ với một chạm', 'Chạm và giữ mục theo dõi trên iPhone và iPad, hoặc bấm chuột phải trên máy Mac'],
        screen: 'quick-actions',
      },
      {
        title: 'Tiện ích',
        body: 'Xem các mục theo dõi trên Màn hình chính, Màn hình khóa và màn hình nền Mac, và ghi lại tiến độ ngay trên tiện ích.',
        points: ['Thanh tiến độ hoặc biểu đồ, cho một hay nhiều mục theo dõi', 'Tác vụ nhanh ngay trong tiện ích', 'Tiện ích Màn hình khóa giúp bạn xem nhanh tiến độ'],
        screen: 'widgets',
      },
      {
        title: 'Mục tiêu tự đặt lại',
        body: 'Với những mục tiêu lặp lại, mục theo dõi có thể tự bắt đầu lại và lưu mọi kỳ trước trong lịch sử.',
        points: ['Đặt lại hằng ngày, hằng tuần, hằng tháng, hằng quý hoặc hằng năm', 'Chọn ngày bắt đầu tuần hoặc tháng của bạn', 'Các kỳ trước vẫn nằm trong lịch sử'],
        screen: 'habits',
      },
    ],
    moreTitle: 'Và còn nữa',
    more: [
      { title: 'Đơn vị phù hợp', body: 'Tiền tệ, thời gian, cân nặng, quãng đường, sách, trang, ly, bước chân hoặc một đơn vị do bạn tự đặt.' },
      { title: 'Lời nhắc', body: 'Nhắc bạn ghi lại tiến độ mỗi ngày, mỗi tuần hoặc vào những ngày phù hợp với bạn.' },
      { title: 'Siri và Phím tắt', body: 'Tăng, giảm hoặc đặt giá trị cho mục theo dõi, hay xem tiến độ, mà không cần mở ứng dụng.' },
      { title: 'Danh mục và lưu trữ', body: 'Nhóm các mục theo dõi theo danh mục và lưu trữ những mục bạn đã hoàn thành.' },
      { title: 'Theo phong cách của bạn', body: 'Chọn màu cho từng mục theo dõi, giao diện sáng hoặc tối và biểu tượng ứng dụng.' },
      { title: 'iPhone, iPad và Mac', body: 'Các mục theo dõi luôn được đồng bộ trên mọi thiết bị của bạn qua iCloud.' },
      { title: 'Chia sẻ tiến độ', body: 'Chia sẻ thẻ tiến độ của bất kỳ mục theo dõi nào, kèm biểu đồ nếu muốn.' },
      { title: 'Nhập và xuất', body: 'Lưu các mục theo dõi vào một tệp và khôi phục chúng trên bất kỳ thiết bị nào.' },
    ],
  },

  support: {
    meta: {
      title: 'Trợ giúp ứng dụng Tiến độ: Mục tiêu, tiện ích & đồng bộ',
      description: 'Giải đáp thắc mắc thường gặp về ứng dụng Tiến độ: thêm mục theo dõi, hạn chót và dự báo, tiện ích, đồng bộ iCloud, giao dịch mua và cách liên hệ với chúng tôi.',
    },
    h1: 'Trung tâm trợ giúp',
    intro: 'Giải đáp những thắc mắc thường gặp nhất về ứng dụng Tiến độ. Nếu không thấy câu hỏi của bạn, hãy viết cho chúng tôi, chúng tôi sẽ trả lời trong vài ngày.',
    jumpTo: 'Đi đến',
    sections: [
      {
        id: 'getting-started',
        title: 'Bắt đầu',
        faq: [
          { q: 'Làm thế nào để thêm mục theo dõi?', a: 'Chạm vào + trên tab “Tiến độ”. Đặt tên cho mục theo dõi, chọn đơn vị, giá trị hiện tại và giá trị mục tiêu. Bạn cũng có thể thêm hạn chót, lịch đặt lại, tác vụ nhanh, danh mục và màu sắc.' },
          { q: 'Làm thế nào để ghi lại tiến độ?', a: 'Chạm vào một mục theo dõi để mở, rồi thêm một bản ghi để tăng, giảm hoặc đặt giá trị. Để ghi nhanh hơn, hãy chạm và giữ mục theo dõi (hoặc bấm chuột phải trên máy Mac) để dùng tác vụ nhanh, hoặc dùng tiện ích.' },
          { q: 'Mục tiêu có thể đếm ngược thay vì đếm lên không?', a: 'Có. Hãy đặt giá trị mục tiêu thấp hơn giá trị ban đầu, như số cân cần giảm hay khoản nợ còn phải trả, và ứng dụng Tiến độ sẽ theo dõi mức giảm.' },
          { q: 'Làm thế nào để sắp xếp mục theo dõi theo danh mục?', a: 'Sửa một mục theo dõi và chọn danh mục, hoặc tạo danh mục trong “Cài đặt”. Để danh sách gọn gàng, hãy lưu trữ những mục đã hoàn thành; chúng vẫn nằm trong kho lưu trữ cùng toàn bộ lịch sử.' },
          { q: 'Ứng dụng Tiến độ chạy trên những thiết bị nào?', a: 'iPhone và iPad với iOS 17 trở lên, và máy Mac với macOS 14 Sonoma trở lên.' },
        ],
      },
      {
        id: 'goals',
        title: 'Mục tiêu, hạn chót và dự báo',
        faq: [
          { q: 'Làm thế nào để đặt hạn chót?', a: 'Sửa mục theo dõi và đặt ngày bắt đầu cùng hạn chót trong “Khung thời gian”. Ứng dụng Tiến độ sẽ cho biết mỗi ngày bạn cần làm bao nhiêu để hoàn thành đúng hạn.' },
          { q: 'Nhịp độ hàng ngày được tính thế nào?', a: 'Ứng dụng Tiến độ lấy phần còn thiếu để đạt mục tiêu chia cho số ngày còn lại đến hạn chót. Với mục tiêu tự đặt lại, ứng dụng dùng số ngày còn lại trước lần đặt lại tiếp theo.' },
          { q: 'Sao tôi chưa thấy dự báo?', a: 'Để tính được nhịp độ của bạn, dự báo cần có giá trị mục tiêu và bản ghi vào ít nhất ba ngày khác nhau. Cứ tiếp tục ghi lại, dự báo sẽ xuất hiện trên trang của mục theo dõi.' },
          { q: 'Điều gì xảy ra khi mục theo dõi đặt lại?', a: 'Vào ngày đặt lại, mục theo dõi trở về giá trị ban đầu và bắt đầu một kỳ mới. Các kỳ trước vẫn nằm trong lịch sử, để bạn xem lại từng kỳ đã diễn ra thế nào.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Tiện ích và Phím tắt',
        faq: [
          { q: 'Làm thế nào để thêm tiện ích của ứng dụng Tiến độ?', a: 'Chạm và giữ một vùng trống trên Màn hình chính, chạm vào Sửa, sau đó chạm vào Thêm tiện ích và chọn ứng dụng Tiến độ. Để chọn mục theo dõi hiển thị, hãy chạm và giữ tiện ích rồi chọn Sửa tiện ích. Apple hướng dẫn từng bước cho [Màn hình chính và Màn hình khóa của iPhone](https://support.apple.com/vi-vn/118610) và cho [màn hình nền máy Mac](https://support.apple.com/vi-vn/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'Ứng dụng Tiến độ không có trong danh sách tiện ích', a: 'Mở ứng dụng Tiến độ ít nhất một lần sau khi cài đặt, rồi khởi động lại thiết bị.' },
          { q: 'Tiện ích của tôi không cập nhật', a: 'Khởi động lại thiết bị và đảm bảo bạn đang dùng phiên bản mới nhất của ứng dụng Tiến độ cũng như của iOS, iPadOS hoặc macOS.' },
          { q: 'Tôi có thể cập nhật mục theo dõi bằng Siri không?', a: 'Có. Ứng dụng Tiến độ thêm các tác vụ vào ứng dụng Phím tắt để tăng, giảm hoặc đặt giá trị của mục theo dõi và xem tiến độ. Bạn có thể chạy chúng bằng Siri, từ Màn hình chính hoặc trong các phím tắt của riêng bạn.' },
        ],
      },
      {
        id: 'sync',
        title: 'Đồng bộ và dữ liệu của bạn',
        faq: [
          { q: 'Các mục theo dõi không đồng bộ giữa các thiết bị', a: 'Trên mỗi thiết bị, hãy kiểm tra xem bạn đã đăng nhập cùng một Tài khoản Apple và ứng dụng Tiến độ đã được bật trong Cài đặt > [tên bạn] > iCloud > Đã lưu vào iCloud (trên máy Mac: Cài đặt hệ thống > [tên bạn] > iCloud). Đảm bảo bạn còn đủ dung lượng iCloud, cập nhật ứng dụng Tiến độ và phần mềm hệ thống, rồi khởi động lại các thiết bị.' },
          { q: 'Tôi có thể sao lưu các mục theo dõi không?', a: 'Có. Trong “Cài đặt”, chọn “Xuất mục theo dõi” để lưu chúng vào một tệp, và “Nhập mục theo dõi” để khôi phục chúng trên bất kỳ thiết bị nào.' },
          { q: 'Làm thế nào để xóa toàn bộ dữ liệu?', a: 'Trong “Cài đặt”, chọn “Xóa tất cả dữ liệu”. Thao tác này xóa mọi mục theo dõi và bản ghi, và không thể hoàn tác, vì vậy hãy xuất một bản sao lưu trước nếu sau này bạn có thể cần đến.' },
          { q: 'Ứng dụng Tiến độ có thu thập dữ liệu của tôi không?', a: 'Ứng dụng Tiến độ không thu thập bất kỳ thông tin nhận dạng cá nhân nào. Các mục theo dõi được đồng bộ qua tài khoản iCloud của chính bạn. Xem chi tiết trong [chính sách quyền riêng tư](/policies/) (bằng tiếng Anh).' },
        ],
      },
      {
        id: 'purchases',
        title: 'Giao dịch mua',
        faq: [
          { q: 'Làm thế nào để khôi phục giao dịch mua?', a: 'Trong “Cài đặt”, mở “Tiến độ Premium” và chạm vào “Khôi phục”. Hãy đảm bảo bạn đã đăng nhập App Store bằng Tài khoản Apple đã dùng để mua.' },
          { q: 'Làm thế nào để hủy gói đăng ký?', a: 'Apple quản lý các gói đăng ký. Trên iPhone hoặc iPad, mở Cài đặt, chạm vào tên của bạn, rồi chạm vào Đăng ký. Hãy hủy ít nhất 24 giờ trước khi gia hạn để không bị tính phí kỳ tiếp theo.' },
          { q: 'Chia sẻ trong gia đình có dùng được không?', a: 'Có. Chia sẻ trong gia đình được bật cho mọi giao dịch mua và gói đăng ký.' },
          { q: 'Làm thế nào để được hoàn tiền?', a: 'Chỉ Apple mới có thể hoàn tiền, qua [reportaproblem.apple.com](https://reportaproblem.apple.com/). Nếu có gì không hoạt động, hãy viết cho chúng tôi trước, chúng tôi sẽ cố gắng hết sức để khắc phục.' },
        ],
      },
    ],
    contactTitle: 'Vẫn cần trợ giúp?',
    contactBody: 'Gửi email đến support@shayesapps.com khi bạn có câu hỏi, muốn báo lỗi hoặc góp ý. Chúng tôi đọc mọi tin nhắn và trả lời trong vài ngày.',
  },


  resolutions,
  calculators,

  demo: {
    savings: 'Quỹ khẩn cấp',
    debt: 'Trả nợ thẻ tín dụng',
    books: 'Sách đã đọc',
    distance: 'Số km đã chạy',
    water: 'Uống nước',
    weight: 'Cân nặng',
    practice: 'Luyện tiếng Anh',
    booksProgress: '{value} / {target} cuốn sách',
    glassesProgress: '{value} / {target} ly',
    minutesProgress: '{value} / {target} phút',
    perDay: '{amount}/ngày',
    onTrack: 'Đúng tiến độ',
    daysAhead: 'Vượt tiến độ 14 ngày',
    due: 'Hạn chót: {date}',
    paceByDue: 'Cần {pace} để hoàn thành trước ngày {date}.',
    finishAtPace: 'Với nhịp độ {pace}, bạn sẽ hoàn thành vào ngày {date}.',
    recentPace: 'Nhịp độ gần đây',
    scopes: ['Ngày', 'Tuần', 'Tháng', 'Năm', 'Tất cả'],
    listLabel: 'Các mục theo dõi mẫu trong ứng dụng Tiến độ',
  },

  screenAlt: {
    list: 'Danh sách mục theo dõi trong ứng dụng Tiến độ với các mục tiêu tiết kiệm, đọc sách, chạy bộ và cân nặng',
    forecast: 'Một mục tiêu tiết kiệm trong ứng dụng Tiến độ với dự báo và ngày về đích',
    'due-date': 'Một mục tiêu đọc sách với hạn chót và nhịp độ cần giữ để hoàn thành đúng hạn',
    debt: 'Một mục theo dõi trả nợ với biểu đồ xu hướng và lịch sử',
    'quick-actions': 'Tác vụ nhanh trên một mục theo dõi trong ứng dụng Tiến độ',
    widgets: 'Tiện ích của ứng dụng Tiến độ trên Màn hình chính của iPhone',
    habits: 'Một mục theo dõi uống nước hằng ngày, tự bắt đầu lại mỗi ngày',
  },

  labels: {
    readMore: 'Tất cả tính năng',
    lastUpdated: 'Cập nhật lần cuối',
    version: 'Phiên bản',
  },
};

export default content;
