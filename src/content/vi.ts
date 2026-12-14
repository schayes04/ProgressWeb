// Vietnamese copy. Voice ("bạn") follows Apple's Vietnamese marketing. The app
// itself runs in English on Vietnamese devices, so its buttons, tabs and screens
// keep their English names in quotes (“Settings”, “Export Trackers”), while iOS
// and macOS labels use Apple's Vietnamese (Cài đặt, Màn hình chính, Màn hình khóa,
// tiện ích, Phím tắt, Tài khoản Apple, Cài đặt hệ thống).
// Terms used across the site: mục theo dõi (tracker), mục tiêu (goal, target),
// hạn chót (due date), thao tác nhanh (quick actions), tiện ích (widget),
// đặt lại (reset), Trung tâm trợ giúp (Help Center); "ly" for glasses of water.
// Search terms: ứng dụng theo dõi thói quen, theo dõi mục tiêu, mục tiêu năm mới,
// kế hoạch tiết kiệm, trả nợ, đọc sách, giảm cân, uống đủ nước.

import type { SiteContent } from './types';
import resolutions from './resolutions/vi';
import calculators from './calculators/vi';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Progress: Ứng dụng theo dõi mục tiêu & thói quen cho iPhone',
      description: 'Theo dõi tiết kiệm, trả nợ, đọc sách, tập luyện và thói quen. Đặt hạn chót cho mục tiêu, Progress cho biết mỗi ngày cần làm bao nhiêu và khi nào xong.',
    },
    heroBefore: 'Ứng dụng theo dõi mục tiêu cho bạn biết ',
    heroAccent: 'ngày bạn về đích',
    heroAfter: '',
    intro: 'Hoàn thành những mục tiêu bạn đặt ra cho năm nay. Progress theo dõi mọi thứ đếm được, từ tiền tiết kiệm, sách đã đọc đến số kilômét chạy bộ hay buổi tập, đồng thời cho bạn thấy ngay mình đã đi được bao xa.',
    heroChips: { savings: 'Tiết kiệm', debt: 'Trả nợ', reading: 'Đọc sách', running: 'Chạy bộ', water: 'Uống nước', weight: 'Cân nặng', habits: 'Thói quen' },
    forecastKicker: 'Dự báo và hạn chót',
    forecastTitle: 'Ngày nào cũng biết mình có đúng tiến độ không',
    forecastBody: 'Đặt hạn chót cho mục tiêu, Progress sẽ tính xem mỗi ngày bạn cần làm bao nhiêu. Ghi lại mỗi khi có tiến triển, và xem mình đang vượt hay chậm tiến độ, cũng như khi nào sẽ về đích.',
    forecastPoints: [
      { title: 'Dự báo mục tiêu', body: 'Xem tốc độ của bạn, bạn đang vượt hay chậm tiến độ, và ngày bạn sẽ đạt mục tiêu.' },
      { title: 'Hạn chót và mức mỗi ngày', body: 'Biết chính xác hôm nay cần làm bao nhiêu để hoàn thành đúng hạn.' },
    ],
    trackTitle: 'Theo dõi mọi thứ bạn đếm được',
    trackIntro: 'Tiền bạc, thời gian, quãng đường, cân nặng, sách, số trang, ly nước, bước chân hay một đơn vị do bạn tự đặt. Đếm được là Progress theo dõi được.',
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
    widgetsKicker: 'Tiện ích và thao tác nhanh',
    widgetsTitle: 'Ghi lại tiến độ chỉ với một chạm',
    widgetsBody: 'Đặt các mục theo dõi lên Màn hình chính hoặc Màn hình khóa và cập nhật ngay trên tiện ích (widget). Trong ứng dụng, thao tác nhanh giúp cộng, trừ hoặc hoàn thành chỉ với một chạm.',
    widgetsPoints: [
      'Tiện ích cho Màn hình chính, Màn hình khóa và màn hình nền Mac',
      'Hai thao tác nhanh trên mỗi mục theo dõi, như +1 cuốn sách hay +500.000 ₫',
      'Siri và Phím tắt cập nhật mục theo dõi mà không cần mở ứng dụng',
    ],
    moreTitle: 'Mọi thứ khác bạn cần',
    more: [
      { title: 'Mục tiêu tự đặt lại', body: 'Mục tiêu theo ngày, tuần, tháng, quý hoặc năm, tự bắt đầu lại khi sang kỳ mới.' },
      { title: 'Xu hướng và lịch sử', body: 'Biểu đồ mọi lần ghi theo ngày, tuần, tháng, năm hoặc toàn bộ thời gian.' },
      { title: 'Đơn vị phù hợp', body: 'Tiền tệ, thời gian, cân nặng, quãng đường, sách, trang, ly, bước chân hoặc đơn vị của riêng bạn.' },
      { title: 'Lời nhắc', body: 'Nhắc bạn ghi lại tiến độ vào những ngày phù hợp với bạn.' },
      { title: 'Theo phong cách của bạn', body: 'Danh mục, màu sắc, giao diện và biểu tượng ứng dụng.' },
      { title: 'iPhone, iPad và Mac', body: 'Các mục theo dõi luôn được đồng bộ trên mọi thiết bị của bạn qua iCloud.' },
    ],
    faqTitle: 'Câu hỏi thường gặp',
    faq: [
      { q: 'Tôi có thể theo dõi những gì với Progress?', a: 'Bất cứ thứ gì đếm được: số tiền đã tiết kiệm hoặc đã trả nợ, số sách hay số trang đã đọc, số kilômét đã chạy, buổi tập, ly nước, cân nặng, số giờ luyện tập hoặc một đơn vị do bạn tự đặt. Mỗi mục theo dõi có một giá trị hiện tại và một mục tiêu, và có thể có hạn chót hoặc tự đặt lại mỗi ngày, tuần, tháng, quý hay năm.' },
      { q: 'Dự báo mục tiêu hoạt động như thế nào?', a: 'Progress tính tốc độ gần đây của bạn từ những lần ghi. Từ đó, ứng dụng cho biết bạn đang vượt hay chậm tiến độ, và ngày bạn sẽ đạt mục tiêu nếu cứ giữ nhịp này. Khi mục tiêu có hạn chót, Progress còn cho biết mỗi ngày bạn cần làm bao nhiêu để hoàn thành đúng hạn.' },
      { q: 'Progress có dùng được trên iPad và Mac không?', a: 'Có. Progress chạy trên iPhone và iPad với iOS 17 trở lên, trên máy Mac với macOS 14 Sonoma trở lên, và các mục theo dõi được đồng bộ giữa các thiết bị qua iCloud.' },
      { q: 'Progress có những ngôn ngữ nào?', a: 'Tiếng Anh, tiếng Đức, tiếng Pháp, tiếng Tây Ban Nha (Tây Ban Nha và Mexico), tiếng Bồ Đào Nha (Brazil), tiếng Nga, tiếng Nhật, tiếng Hàn, tiếng Trung giản thể và tiếng Trung phồn thể. Ứng dụng chưa có tiếng Việt, nên trên thiết bị dùng tiếng Việt, Progress hiển thị bằng tiếng Anh.' },
    ],
    ctaTitle: 'Bắt đầu theo dõi mục tiêu của bạn',
    ctaBody: 'Progress dành cho iPhone, iPad và Mac.',
  },

  features: {
    meta: {
      title: 'Tính năng: Dự báo mục tiêu, tiện ích và hơn thế | Progress',
      description: 'Dự báo mục tiêu, hạn chót kèm mức cần đạt mỗi ngày, biểu đồ xu hướng, tiện ích, thao tác nhanh, lời nhắc và đồng bộ iCloud: mọi điều Progress làm được.',
    },
    h1: 'Mọi điều Progress làm được',
    intro: 'Progress theo dõi mọi thứ bạn đếm được và cho bạn thấy mình đã đi được bao xa. Dưới đây là tất cả tính năng, từ dự báo mục tiêu đến tiện ích.',
    sections: [
      {
        title: 'Dự báo mục tiêu',
        body: 'Progress tính tốc độ của bạn từ những lần ghi, rồi cho biết bạn đang vượt hay chậm tiến độ và ngày bạn sẽ đạt mục tiêu.',
        points: ['Tốc độ gần đây của bạn, theo ngày hoặc theo tuần', 'Bạn đang sớm hay trễ bao nhiêu ngày', 'Ngày về đích được cập nhật mỗi lần bạn ghi'],
        screen: 'forecast',
      },
      {
        title: 'Hạn chót và mức mỗi ngày',
        body: 'Đặt hạn chót cho mục tiêu, Progress sẽ cho biết chính xác mỗi ngày bạn cần làm bao nhiêu để hoàn thành đúng hạn.',
        points: ['Ngày bắt đầu và hạn chót cho mọi mục tiêu', 'Mức cần đạt mỗi ngày hiện ngay trong danh sách mục theo dõi', 'Dời hạn chót, mức mỗi ngày tự cập nhật'],
        screen: 'due-date',
      },
      {
        title: 'Xu hướng và lịch sử',
        body: 'Trang của mỗi mục theo dõi gom tiến độ, xu hướng và mọi lần ghi về một chỗ.',
        points: ['Biểu đồ theo ngày, tuần, tháng, năm hoặc toàn bộ thời gian', 'Mọi lần ghi kèm ghi chú, sửa được bất cứ lúc nào', 'Các lần đặt lại được đánh dấu trên biểu đồ'],
        screen: 'debt',
      },
      {
        title: 'Thao tác nhanh',
        body: 'Mỗi mục theo dõi có hai thao tác nhanh để cộng, trừ hoặc hoàn thành chỉ với một chạm, nên việc ghi lại chỉ mất vài giây.',
        points: ['Cộng hoặc trừ một lượng cố định, hoặc nhập số tùy ý', 'Hoàn thành mục tiêu chỉ với một chạm', 'Chạm và giữ mục theo dõi trên iPhone và iPad, hoặc bấm chuột phải trên máy Mac'],
        screen: 'quick-actions',
      },
      {
        title: 'Tiện ích',
        body: 'Xem các mục theo dõi trên Màn hình chính, Màn hình khóa và màn hình nền Mac, và ghi lại tiến độ ngay trên tiện ích.',
        points: ['Thanh tiến độ hoặc biểu đồ, cho một hay nhiều mục theo dõi', 'Thao tác nhanh ngay trong tiện ích', 'Tiện ích Màn hình khóa giúp bạn xem nhanh tiến độ'],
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
      title: 'Trung tâm trợ giúp Progress: Mục tiêu, tiện ích & đồng bộ',
      description: 'Giải đáp thắc mắc thường gặp về Progress: thêm mục theo dõi, hạn chót và dự báo, tiện ích, đồng bộ iCloud, giao dịch mua và cách liên hệ với chúng tôi.',
    },
    h1: 'Trung tâm trợ giúp',
    intro: 'Giải đáp những thắc mắc thường gặp nhất về Progress. Nếu không thấy câu hỏi của bạn, hãy viết cho chúng tôi, chúng tôi sẽ trả lời trong vài ngày.',
    jumpTo: 'Đi đến',
    sections: [
      {
        id: 'getting-started',
        title: 'Bắt đầu',
        faq: [
          { q: 'Làm thế nào để thêm mục theo dõi?', a: 'Chạm vào + trên tab “Progress”. Đặt tên cho mục theo dõi, chọn đơn vị, giá trị hiện tại và giá trị mục tiêu (“Target Value”). Bạn cũng có thể thêm hạn chót, lịch đặt lại, thao tác nhanh, danh mục và màu sắc.' },
          { q: 'Làm thế nào để ghi lại tiến độ?', a: 'Chạm vào một mục theo dõi để mở, rồi thêm một lần ghi để tăng, giảm hoặc đặt giá trị. Để ghi nhanh hơn, hãy chạm và giữ mục theo dõi (hoặc bấm chuột phải trên máy Mac) để dùng thao tác nhanh, hoặc dùng tiện ích.' },
          { q: 'Mục tiêu có thể đếm ngược thay vì đếm lên không?', a: 'Có. Hãy đặt giá trị mục tiêu thấp hơn giá trị ban đầu, như số cân cần giảm hay khoản nợ còn phải trả, và Progress sẽ theo dõi mức giảm.' },
          { q: 'Làm thế nào để sắp xếp mục theo dõi theo danh mục?', a: 'Sửa một mục theo dõi (“Edit”) và chọn danh mục, hoặc tạo danh mục trong “Settings”. Để danh sách gọn gàng, hãy lưu trữ những mục đã hoàn thành; chúng vẫn nằm trong kho lưu trữ cùng toàn bộ lịch sử.' },
          { q: 'Progress chạy trên những thiết bị nào?', a: 'iPhone và iPad với iOS 17 trở lên, và máy Mac với macOS 14 Sonoma trở lên.' },
        ],
      },
      {
        id: 'goals',
        title: 'Mục tiêu, hạn chót và dự báo',
        faq: [
          { q: 'Làm thế nào để đặt hạn chót?', a: 'Sửa mục theo dõi và đặt khung thời gian với ngày bắt đầu và hạn chót (“Due Date”). Progress sẽ cho biết mỗi ngày bạn cần làm bao nhiêu để hoàn thành đúng hạn.' },
          { q: 'Mức cần đạt mỗi ngày được tính thế nào?', a: 'Progress lấy phần còn thiếu để đạt mục tiêu chia cho số ngày còn lại đến hạn chót. Với mục tiêu tự đặt lại, ứng dụng dùng số ngày còn lại trước lần đặt lại tiếp theo.' },
          { q: 'Sao tôi chưa thấy dự báo?', a: 'Để tính được tốc độ của bạn, dự báo cần có giá trị mục tiêu và các lần ghi trong ít nhất ba ngày khác nhau. Cứ tiếp tục ghi lại, dự báo sẽ xuất hiện trên trang của mục theo dõi.' },
          { q: 'Điều gì xảy ra khi mục theo dõi đặt lại?', a: 'Vào ngày đặt lại, mục theo dõi trở về giá trị ban đầu và bắt đầu một kỳ mới. Các kỳ trước vẫn nằm trong lịch sử, để bạn xem lại từng kỳ đã diễn ra thế nào.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Tiện ích và Phím tắt',
        faq: [
          { q: 'Làm thế nào để thêm tiện ích Progress?', a: 'Chạm và giữ một vùng trống trên Màn hình chính, chạm vào Sửa, sau đó chạm vào Thêm tiện ích và chọn Progress. Để chọn mục theo dõi hiển thị, hãy chạm và giữ tiện ích rồi chọn Sửa tiện ích. Apple hướng dẫn từng bước cho [Màn hình chính và Màn hình khóa của iPhone](https://support.apple.com/vi-vn/118610) và cho [màn hình nền máy Mac](https://support.apple.com/vi-vn/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'Progress không có trong danh sách tiện ích', a: 'Mở Progress ít nhất một lần sau khi cài đặt, rồi khởi động lại thiết bị.' },
          { q: 'Tiện ích của tôi không cập nhật', a: 'Khởi động lại thiết bị và đảm bảo bạn đang dùng phiên bản mới nhất của Progress cũng như của iOS, iPadOS hoặc macOS.' },
          { q: 'Tôi có thể cập nhật mục theo dõi bằng Siri không?', a: 'Có. Progress thêm các tác vụ vào ứng dụng Phím tắt để tăng, giảm hoặc đặt giá trị của mục theo dõi và xem tiến độ. Bạn có thể chạy chúng bằng Siri, từ Màn hình chính hoặc trong các phím tắt của riêng bạn.' },
        ],
      },
      {
        id: 'sync',
        title: 'Đồng bộ và dữ liệu của bạn',
        faq: [
          { q: 'Các mục theo dõi không đồng bộ giữa các thiết bị', a: 'Trên mỗi thiết bị, hãy kiểm tra xem bạn đã đăng nhập cùng một Tài khoản Apple và Progress đã được bật trong Cài đặt > [tên bạn] > iCloud > Đã lưu vào iCloud (trên máy Mac: Cài đặt hệ thống > [tên bạn] > iCloud). Đảm bảo bạn còn đủ dung lượng iCloud, cập nhật Progress và phần mềm hệ thống, rồi khởi động lại các thiết bị.' },
          { q: 'Tôi có thể sao lưu các mục theo dõi không?', a: 'Có. Trong “Settings”, chọn “Export Trackers” để lưu chúng vào một tệp, và “Import Trackers” để khôi phục chúng trên bất kỳ thiết bị nào.' },
          { q: 'Làm thế nào để xóa toàn bộ dữ liệu?', a: 'Trong “Settings”, chọn “Delete All Data”. Thao tác này xóa mọi mục theo dõi và lần ghi, và không thể hoàn tác, vì vậy hãy xuất một bản sao lưu trước nếu sau này bạn có thể cần đến.' },
          { q: 'Progress có thu thập dữ liệu của tôi không?', a: 'Progress không thu thập bất kỳ thông tin nhận dạng cá nhân nào. Các mục theo dõi được đồng bộ qua tài khoản iCloud của chính bạn. Xem chi tiết trong [chính sách quyền riêng tư](/policies/) (bằng tiếng Anh).' },
        ],
      },
      {
        id: 'purchases',
        title: 'Giao dịch mua',
        faq: [
          { q: 'Làm thế nào để khôi phục giao dịch mua?', a: 'Trong “Settings”, mở “Progress Premium” và chạm vào “Restore”. Hãy đảm bảo bạn đã đăng nhập App Store bằng Tài khoản Apple đã dùng để mua.' },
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
    practice: 'Luyện tiếng Tây Ban Nha',
    booksProgress: '{value} / {target} books',
    glassesProgress: '{value} / {target} glasses',
    minutesProgress: '{value} / {target} minutes',
    perDay: '{amount}/day',
    onTrack: 'On track',
    daysAhead: '14 days ahead',
    due: 'Due {date}',
    paceByDue: '{pace} to finish by {date}.',
    finishAtPace: 'At your pace of {pace} you’ll finish {date}.',
    recentPace: 'Recent pace',
    scopes: ['Day', 'Week', 'Month', 'Year', 'All-Time'],
    listLabel: 'Các mục theo dõi mẫu trong Progress',
  },

  screenAlt: {
    list: 'Danh sách mục theo dõi trong Progress với các mục tiêu tiết kiệm, đọc sách, chạy bộ và cân nặng',
    forecast: 'Một mục tiêu tiết kiệm trong Progress với dự báo và ngày về đích',
    'due-date': 'Một mục tiêu đọc sách với hạn chót và mức cần đạt để hoàn thành đúng hạn',
    debt: 'Một mục theo dõi trả nợ với biểu đồ xu hướng và lịch sử',
    'quick-actions': 'Thao tác nhanh trên một mục theo dõi trong Progress',
    widgets: 'Tiện ích Progress trên Màn hình chính của iPhone',
    habits: 'Một mục theo dõi uống nước hằng ngày, tự bắt đầu lại mỗi ngày',
  },

  labels: {
    readMore: 'Tất cả tính năng',
    lastUpdated: 'Cập nhật lần cuối',
    version: 'Phiên bản',
  },
};

export default content;
