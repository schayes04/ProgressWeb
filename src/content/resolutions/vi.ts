// Mục tiêu năm mới (New Year's resolution pages), Vietnamese. Voice ("bạn"), terms
// and the app's name ("ứng dụng Tiến độ" in running text) match src/content/vi.ts.
// The drawn Add Tracker card uses the app's own Vietnamese labels and tracker
// names, and copy quotes the app's units as it shows them (“Sách”, “Trang”).
// Snowball and avalanche are "quả cầu tuyết" and "tuyết lở", as in Vietnamese
// personal finance writing. Weight guidance cites the NHS (UK) and the CDC (US).
// Search terms: mục tiêu năm mới, kế hoạch năm mới, thử thách tiết kiệm 52 tuần,
// kế hoạch trả nợ, mục tiêu đọc sách, giảm cân, uống 8 ly nước mỗi ngày,
// theo dõi thói quen.

import type { ResolutionsContent } from '../types';

const content: ResolutionsContent = {
  hub: {
    meta: {
      title: 'Mục tiêu năm mới {year}: theo dõi và giữ vững | Tiến độ',
      description: 'Biến mục tiêu năm mới {year} thành những con số bạn nhìn thấy: mục tiêu, hạn chót và nhịp độ cần giữ. Có mẫu cho tiết kiệm, đọc sách, chạy bộ và hơn thế.',
    },
    name: 'Mục tiêu năm mới',
    h1: 'Theo dõi mục tiêu năm mới, giữ vững động lực suốt cả năm',
    intro: 'Gắn mỗi mục tiêu với một con số và một ngày. Ứng dụng Tiến độ cho bạn thấy mình đã đi được bao xa, mỗi ngày cần làm bao nhiêu và liệu bạn có kịp hoàn thành trước ngày {date:12-31} hay không.',
    whyTitle: 'Vì sao mục tiêu năm mới dễ bỏ dở, và việc theo dõi giúp gì',
    whyBody: 'Phần lớn mục tiêu không kết thúc bằng một quyết định bỏ cuộc. Chúng phai nhạt dần qua từng ngày bị bỏ lỡ, vì chẳng có gì cho bạn thấy mình đang tụt lại, cho đến khi tưởng như đã quá muộn để bắt kịp. Việc theo dõi giúp tiến độ luôn hiện ra trước mắt bạn mỗi ngày.',
    benefits: [
      { title: 'Một con số, không phải một mong ước', body: '“Đọc nhiều sách hơn” trở thành 24 cuốn sách trước ngày {date:12-31}. Một mục tiêu rõ ràng cho bạn biết chính xác thế nào là hoàn thành.' },
      { title: 'Nhịp độ cho hôm nay', body: 'Ứng dụng Tiến độ tính xem mỗi ngày bạn cần làm bao nhiêu để hoàn thành đúng hạn, và cập nhật mỗi lần bạn ghi.' },
      { title: 'Luôn trong tầm mắt', body: 'Tiện ích trên Màn hình chính và Màn hình khóa giữ mục tiêu ở nơi bạn nhìn thấy mỗi ngày.' },
    ],
    templatesTitle: 'Mẫu mục tiêu năm mới',
    templatesIntro: 'Bắt đầu từ một mục tiêu có sẵn, kèm các giá trị cần nhập vào ứng dụng Tiến độ và những gì cần làm mỗi tháng, mỗi tuần, mỗi ngày.',
    stepsTitle: 'Thiết lập mục tiêu năm mới trong ba bước',
    steps: [
      { title: 'Chọn từ một đến ba mục tiêu', body: 'Càng ít mục tiêu, bạn càng dồn được nhiều sự chú ý. Hãy bắt đầu với những điều quan trọng nhất trong năm nay.' },
      { title: 'Thêm một mục theo dõi cho mỗi mục tiêu', body: 'Đặt giá trị mục tiêu và hạn chót là ngày {date:12-31}, hoặc một mục tiêu theo ngày, theo tuần tự bắt đầu lại khi sang kỳ mới.' },
      { title: 'Ghi lại ngay khi làm', body: 'Chạm vào tác vụ nhanh hoặc tiện ích mỗi khi tiến thêm một bước, và xem lại nhịp độ mỗi tuần một lần.' },
    ],
    guideKicker: 'Hướng dẫn',
    guideTitle: 'Cách giữ vững mục tiêu năm mới',
    guideBody: 'Tám thói quen có cơ sở nghiên cứu giúp mục tiêu năm mới trụ vững qua tháng Một.',
    guideLink: 'Đọc hướng dẫn',
    faqTitle: 'Câu hỏi thường gặp',
    faq: [
      { q: 'Làm thế nào để theo dõi mục tiêu năm mới?', a: 'Thêm một mục theo dõi trong ứng dụng Tiến độ cho mỗi mục tiêu. Đặt giá trị mục tiêu, như 24 cuốn sách hay {money:5000}, và hạn chót vào cuối năm. Ghi lại mỗi khi bạn tiến thêm một bước, ứng dụng sẽ cho thấy bạn đã đi được bao xa và mỗi ngày còn phải làm bao nhiêu.' },
      { q: 'Thế nào là một mục tiêu năm mới tốt?', a: 'Là mục tiêu đo lường được. Thay vì “tiết kiệm nhiều hơn”, hãy chọn một số tiền và một ngày cụ thể. Một nghiên cứu lớn về mục tiêu năm mới cũng cho thấy mục tiêu bắt đầu làm một việc gì đó hiệu quả hơn mục tiêu ngừng làm một việc gì đó, nên “đi bộ mỗi ngày” tốt hơn “bớt ngồi một chỗ”.' },
      { q: 'Nếu tôi bị chậm tiến độ thì sao?', a: 'Cứ tiếp tục. Mức cần đạt mỗi ngày được cập nhật mỗi lần bạn ghi, nên bạn luôn biết cần làm gì để bắt kịp. Nếu mục tiêu không còn hợp với năm của bạn, hãy thay đổi mục tiêu hoặc dời hạn chót. Một mục tiêu nhỏ mà hoàn thành vẫn hơn một mục tiêu lớn bị bỏ dở.' },
      { q: 'Tôi có thể theo dõi mục tiêu lặp lại mỗi ngày hoặc mỗi tuần không?', a: 'Có. Đặt mục theo dõi tự đặt lại hằng ngày, hằng tuần hoặc hằng tháng, như 8 ly nước mỗi ngày hay 3 buổi tập mỗi tuần. Mục theo dõi tự bắt đầu lại và lưu mọi kỳ trước trong lịch sử.' },
      { q: 'Tôi có phải bắt đầu vào ngày {date:01-01} không?', a: 'Không. Mục theo dõi có thể bắt đầu vào bất kỳ ngày nào, và nhịp độ được tính theo số ngày bạn còn lại. Bắt đầu vào giữa tháng Một hay vào tháng Ba đều được cả.' },
    ],
    ctaTitle: 'Bắt đầu mục tiêu năm mới {year}',
    ctaBody: 'Ứng dụng Tiến độ dành cho iPhone, iPad và Mac.',
  },

  guide: {
    meta: {
      title: 'Cách giữ vững mục tiêu năm mới {year} | Tiến độ',
      description: 'Tám cách có cơ sở nghiên cứu giúp giữ vững mục tiêu năm mới qua tháng Một: đặt mục tiêu đo được, tính nhịp độ, theo dõi tiến độ và quay lại khi lỡ nhịp.',
    },
    name: 'Cách giữ vững',
    h1: 'Cách giữ vững mục tiêu năm mới',
    intro: 'Trong một nghiên cứu lớn, 55% người đặt mục tiêu năm mới cho biết họ vẫn giữ được sau một năm. Tám thói quen dưới đây giúp bạn trở thành một trong số đó.',
    sections: [
      {
        title: 'Đặt ít mục tiêu hơn',
        body: ['Mỗi mục tiêu đều tranh giành cùng một quỹ thời gian và ý chí. Hãy chọn từ một đến ba điều quan trọng nhất trong năm nay và dồn hết sự chú ý cho chúng. Bạn có thể thêm mục tiêu khi những mục tiêu đầu tiên đã thành thói quen.'],
      },
      {
        title: 'Bắt đầu một việc mới thay vì ngừng một việc cũ',
        body: ['Trong một nghiên cứu với hơn 1.000 người, những ai đặt mục tiêu bắt đầu làm một việc gì đó có khả năng thành công sau một năm cao hơn những người cố từ bỏ một việc gì đó: 59% so với 47% ([PLOS ONE, 2020](https://doi.org/10.1371/journal.pone.0234097)). “Đi bộ mỗi ngày” hiệu quả hơn “bớt ngồi một chỗ”.'],
      },
      {
        title: 'Biến nó thành một con số và một ngày',
        body: ['“Khỏe mạnh hơn” chỉ là một mong ước. “150 buổi tập trước ngày {date:12-31}” là một mục tiêu bạn có thể kiểm tra. Con số cho bạn biết thế nào là hoàn thành, còn ngày cho bạn biết cần đi nhanh đến đâu.'],
      },
      {
        title: 'Tính ra nhịp độ',
        body: ['Chia mục tiêu cho số tuần hoặc số ngày bạn có. Tiết kiệm {money:5000} trong một năm là khoảng {money:96} mỗi tuần, còn đọc 24 cuốn sách là khoảng 20 trang mỗi ngày. Một con số theo ngày hay theo tuần dễ bắt tay vào làm hơn nhiều so với con số cho cả năm. Ứng dụng Tiến độ làm phép tính này cho bạn và cập nhật mỗi lần bạn ghi.'],
      },
      {
        title: 'Theo dõi tiến độ',
        body: ['Một tổng quan từ 138 nghiên cứu cho thấy những người theo dõi tiến độ có nhiều khả năng đạt mục tiêu hơn, và hiệu quả càng lớn khi họ ghi tiến độ ra giấy hoặc chia sẻ với người khác ([Psychological Bulletin](https://www.apa.org/news/press/releases/2015/10/progress-goals)). Hãy ghi lại tiến độ ngay khi vừa đạt được, lúc mọi thứ còn mới.'],
      },
      {
        title: 'Lên kế hoạch khi nào và ở đâu',
        body: ['Quyết định chính xác khi nào bạn sẽ hành động: “Sau bữa tối, mình sẽ đọc sách 20 phút.” Một tổng quan từ 94 nghiên cứu cho thấy những kế hoạch “nếu… thì…” như vậy có tác động từ trung bình đến lớn đến việc đạt mục tiêu ([Gollwitzer và Sheeran, 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)). Một lời nhắc vào đúng thời điểm đó cũng giúp ích.'],
      },
      {
        title: 'Đặt nó ở nơi bạn nhìn thấy',
        body: ['Xa mặt thì cách lòng. Hãy đặt các mục theo dõi vào tiện ích trên Màn hình chính hoặc Màn hình khóa, để mỗi lần cầm điện thoại lên, bạn đều thấy mình đang tiến triển ra sao.'],
      },
      {
        title: 'Chấp nhận sẽ có lúc lỡ nhịp, và lên kế hoạch quay lại',
        body: ['Ai cũng có ngày bỏ lỡ. Điều quan trọng là bạn làm gì tiếp theo: cố gắng đừng bao giờ bỏ lỡ hai lần liên tiếp. Nếu bị tụt lại, nhịp độ cần đạt sẽ cho bạn biết chính xác phải làm gì để bắt kịp. Và nếu mục tiêu không còn hợp với cuộc sống của bạn, hãy đổi con số hoặc ngày thay vì bỏ cuộc.'],
      },
    ],
    templatesTitle: 'Bắt đầu với một mẫu có sẵn',
  },

  templates: {
    savings: {
      meta: {
        title: 'Kế hoạch tiết kiệm {money:5000} trong năm {year} | Tiến độ',
        description: 'Mẫu mục tiêu tiết kiệm: để dành {money:5000} trong năm {year}, khoảng {money:96} mỗi tuần. Thiết lập trong ứng dụng Tiến độ và nhìn khoản tiết kiệm lớn dần.',
      },
      name: 'Tiết kiệm tiền',
      card: 'Để dành {money:5000} trước cuối năm',
      h1: 'Tiết kiệm {money:5000} trong năm {year}',
      intro: 'Tiết kiệm là một trong những mục tiêu dễ theo dõi nhất, vì mỗi khoản để dành đều là một con số. Đây là cách thiết lập, và những gì cần làm mỗi tháng, mỗi tuần, mỗi ngày.',
      setup: 'Thêm một mục theo dõi bằng đơn vị tiền tệ của bạn với mục tiêu {money:5000} và hạn chót ngày {date:12-31}. Ứng dụng Tiến độ sẽ cho biết mỗi ngày bạn cần để dành bao nhiêu, và hai tác vụ nhanh giúp ghi một khoản để dành chỉ với một chạm.',
      pace: [
        { label: 'Mỗi tháng', value: '{money:417}' },
        { label: 'Mỗi tuần', value: '{money:96}' },
        { label: 'Mỗi ngày', value: '{money:14}' },
      ],
      paceNote: 'Bắt đầu muộn hơn ngày {date:01-01}? Ứng dụng Tiến độ tính nhịp độ theo số ngày bạn còn lại.',
      tips: [
        { title: 'Trả cho bản thân trước', body: 'Thiết lập lệnh chuyển tiền tự động vào ngày nhận lương, rồi ghi lại trong ứng dụng Tiến độ ngay hôm đó.' },
        { title: 'Ghi lại cả những thành quả nhỏ', body: 'Số tiền giữ lại được nhờ bỏ qua một lần mua sắm bốc đồng cũng được tính. Hãy chuyển nó vào khoản tiết kiệm và ghi lại.' },
        { title: 'Đặt tên theo lý do', body: 'Đặt tên mục theo dõi theo mục đích, như Quỹ khẩn cấp hay Chuyến du lịch hè. Một mục tiêu có lý do rõ ràng sẽ dễ theo đuổi hơn.' },
      ],
      variant: { title: 'Thử thách tiết kiệm 52 tuần', body: 'Tuần đầu tiên để dành {money:1}, tuần thứ hai {money:2}, cứ thế cho đến {money:52} ở tuần thứ 52. Đặt mục tiêu là {money:1378}, tức tổng số tiền, và ghi lại số tiền của mỗi tuần khi bạn để dành.' },
    },
    debt: {
      meta: {
        title: 'Kế hoạch trả nợ {money:6000} trong năm {year} | Tiến độ',
        description: 'Mẫu mục tiêu trả nợ: trả hết {money:6000} trong năm {year}, mỗi tháng {money:500}. Theo dõi từng khoản thanh toán và xem ngày bạn trả sạch nợ.',
      },
      name: 'Trả nợ',
      card: 'Trả hết {money:6000} tiền nợ trong một năm',
      h1: 'Trả hết {money:6000} tiền nợ trong năm {year}',
      intro: 'Nhìn số dư nợ giảm dần là một trong những động lực lớn nhất. Hãy theo dõi số tiền bạn đã trả, và mỗi khoản thanh toán đều đưa bạn tiến thêm một bước.',
      setup: 'Thêm một mục theo dõi đếm lên từ {money:0} đến số tiền bạn muốn trả hết, với hạn chót ngày {date:12-31}, và ghi lại mỗi khoản thanh toán khi bạn trả. Bạn muốn nhìn số dư nợ giảm dần? Hãy đặt giá trị ban đầu là số tiền bạn đang nợ và mục tiêu là {money:0}.',
      pace: [
        { label: 'Mỗi tháng', value: '{money:500}' },
        { label: 'Mỗi tuần', value: '{money:115}' },
        { label: 'Mỗi ngày', value: '{money:16}' },
      ],
      paceNote: 'Trả nhiều hơn mức tối thiểu? Hãy ghi cả phần trả thêm, và nhìn ngày về đích đến gần hơn.',
      tips: [
        { title: 'Chọn một phương pháp', body: 'Trả khoản có dư nợ nhỏ nhất trước để sớm có thành quả (phương pháp quả cầu tuyết), hoặc khoản có lãi suất cao nhất trước để tổng tiền lãi ít hơn (phương pháp tuyết lở).' },
        { title: 'Mỗi khoản nợ một mục theo dõi', body: 'Theo dõi riêng từng thẻ hoặc khoản vay, rồi nhóm chúng vào một danh mục để xem tất cả cùng lúc.' },
        { title: 'Ghi lại vào ngày nhận lương', body: 'Một lời nhắc hằng tháng vào ngày nhận lương giúp bạn duy trì thói quen.' },
      ],
      variant: { title: 'Sạch nợ trước một ngày cụ thể', body: 'Bạn đã có sẵn một ngày trong đầu, như trước khi chuyển nhà hay trước đám cưới? Hãy đặt đó làm hạn chót, và ứng dụng Tiến độ sẽ cho biết mỗi ngày bạn cần trả bao nhiêu để kịp.' },
    },
    reading: {
      meta: {
        title: 'Mục tiêu đọc sách: Đọc 24 cuốn sách trong năm {year} | Tiến độ',
        description: 'Mẫu mục tiêu đọc sách: đọc 24 cuốn trong năm {year}, mỗi tháng hai cuốn. Ghi lại từng cuốn sách, xem nhịp độ và biết mình có đang đúng tiến độ hay không.',
      },
      name: 'Đọc nhiều sách hơn',
      card: 'Đọc 24 cuốn sách trong năm nay',
      h1: 'Đọc 24 cuốn sách trong năm {year}',
      intro: 'Mỗi tháng hai cuốn, đến cuối năm là đủ 24 cuốn. Hãy ghi lại mỗi cuốn bạn đọc xong, và xem mình đang vượt mục tiêu đọc sách hay cần tăng tốc.',
      setup: 'Thêm một mục theo dõi với đơn vị “Sách”, mục tiêu 24 và hạn chót ngày {date:12-31}. Chạm vào tác vụ nhanh mỗi khi đọc xong một cuốn. Muốn đếm theo trang? Hãy chọn đơn vị “Trang”.',
      pace: [
        { label: 'Mỗi tháng', value: '2 cuốn sách' },
        { label: 'Mỗi tuần', value: 'Khoảng 140 trang' },
        { label: 'Mỗi ngày', value: 'Khoảng 20 trang' },
      ],
      paceNote: 'Số trang tính cho sách dày khoảng 300 trang.',
      tips: [
        { title: 'Đọc vào cùng một giờ mỗi ngày', body: 'Mười trang bên tách cà phê buổi sáng hoặc trước khi ngủ sẽ thành một cuốn sách mỗi tháng.' },
        { title: 'Chuẩn bị sẵn cuốn tiếp theo', body: 'Chọn cuốn sách kế tiếp trước khi đọc xong cuốn hiện tại, để không bị ngắt quãng giữa các cuốn.' },
        { title: 'Sách nói cũng được tính', body: 'Nghe cũng là đọc. Một cuốn sách mỏng giúp bạn lấy lại thói quen cũng vậy.' },
      ],
      variant: { title: 'Biến nó thành thói quen hằng ngày', body: 'Chọn đơn vị “Trang”, đặt mục tiêu 20 và để mục theo dõi tự đặt lại hằng ngày. Mỗi sáng, mục tiêu lại bắt đầu từ đầu.' },
    },
    running: {
      meta: {
        title: 'Chạy {distance:1000} trong năm {year}: Mục tiêu chạy bộ | Tiến độ',
        description: 'Mẫu mục tiêu chạy bộ: chạy {distance:1000} trong năm {year}, khoảng {distance:19.2} mỗi tuần. Ghi lại từng buổi chạy, xem nhịp độ và biết khi nào bạn về đích.',
      },
      name: 'Chạy bộ nhiều hơn',
      card: 'Chạy {distance:1000} trong một năm',
      h1: 'Chạy {distance:1000} trong năm {year}',
      intro: '{distance:1000} trong một năm nghe có vẻ nhiều. Chia nhỏ ra, đó chỉ là khoảng {distance:19.2} mỗi tuần, tức ba hoặc bốn buổi chạy nhẹ. Đây là cách theo dõi.',
      setup: 'Thêm một mục theo dõi quãng đường với mục tiêu {distance:1000} và hạn chót ngày {date:12-31}. Ghi lại mỗi buổi chạy bằng tác vụ nhanh cho quãng đường quen thuộc, hoặc nhập con số chính xác.',
      pace: [
        { label: 'Mỗi tháng', value: '{distance:83.3}' },
        { label: 'Mỗi tuần', value: '{distance:19.2}' },
        { label: 'Mỗi ngày', value: '{distance:2.7}' },
      ],
      paceNote: 'Hầu hết mọi người không chạy mỗi ngày, nên hãy để ý con số hằng tuần, và để dự báo cho bạn biết mình có đúng tiến độ không.',
      tips: [
        { title: 'Tăng dần từ từ', body: 'Nhiều huấn luyện viên khuyên mỗi lần chỉ nên tăng quãng đường hằng tuần thêm khoảng 10%.' },
        { title: 'Quyết định những gì được tính', body: 'Đi bộ, leo núi và chạy máy đều có thể tính vào mục tiêu quãng đường. Hãy chọn trước những gì bạn sẽ tính.' },
        { title: 'Tính trước cho những tuần nghỉ', body: 'Kỳ nghỉ hay cảm cúm là chuyện khó tránh. Chạy thêm một chút vào những tuần thuận lợi giúp bạn vẫn dẫn trước khi cần nghỉ ngơi.' },
      ],
      variant: { title: 'Đếm số buổi chạy', body: 'Mới bắt đầu? Hãy đếm số buổi chạy thay vì quãng đường: chọn đơn vị “Buổi tập” với mục tiêu 150, khoảng ba buổi mỗi tuần.' },
    },
    water: {
      meta: {
        title: 'Theo dõi uống nước: Uống 8 ly nước mỗi ngày | Tiến độ',
        description: 'Mẫu mục tiêu uống nước: uống 8 ly mỗi ngày với mục theo dõi tự bắt đầu lại mỗi sáng. Ghi một ly chỉ với một chạm từ tiện ích hoặc trong ứng dụng.',
      },
      name: 'Uống nhiều nước hơn',
      card: '8 ly mỗi ngày, ngày nào cũng vậy',
      h1: 'Uống 8 ly nước mỗi ngày',
      intro: 'Uống nhiều nước hơn là mục tiêu bạn có thể chinh phục mỗi ngày. Mục theo dõi tự đặt lại mỗi sáng mang đến một mục tiêu mới, và chỉ một chạm là ghi xong một ly.',
      setup: 'Thêm một mục theo dõi với đơn vị “Ly” và mục tiêu 8, rồi chọn đặt lại hằng ngày. Tác vụ nhanh cho một và hai ly, cùng một tiện ích trên Màn hình chính, giúp ghi lại chỉ với một chạm.',
      pace: [
        { label: 'Mỗi ngày', value: '8 ly' },
        { label: 'Mỗi tuần', value: '56 ly' },
        { label: 'Trong một năm', value: '{n:2920} ly' },
      ],
      paceNote: 'Tám ly là mục tiêu phổ biến, không phải quy tắc. Lượng nước bạn cần tùy thuộc vào chính bạn, nên hãy chọn con số phù hợp với mình.',
      tips: [
        { title: 'Để chai nước trong tầm mắt', body: 'Một chai nước đầy trên bàn làm việc là lời nhắc dễ nhất.' },
        { title: 'Gắn với những việc bạn vốn đã làm', body: 'Một ly khi thức dậy, một ly mỗi bữa ăn và một ly khi về nhà là bạn đã đi được gần hết chặng đường.' },
        { title: 'Đặt lời nhắc', body: 'Một lời nhắc vào buổi chiều sẽ kịp nhắc bạn những hôm lỡ quên.' },
      ],
      variant: { title: 'Đếm theo chai', body: 'Bạn uống bằng chai? Hãy tự đặt đơn vị, như Chai, và đặt mục tiêu là số chai bạn muốn uống mỗi ngày.' },
    },
    weight: {
      meta: {
        title: 'Theo dõi giảm cân: Giảm {weight:15|7} trong sáu tháng | Tiến độ',
        description: 'Mẫu mục tiêu giảm cân: giảm {weight:15|7} trước ngày {date:06-30} với tốc độ đều đặn. Ghi lại cân nặng và xem bạn có đang đúng tiến độ để đạt mục tiêu không.',
      },
      name: 'Giảm cân',
      card: 'Giảm {weight:15|7} trong sáu tháng',
      h1: 'Giảm {weight:15|7} trong sáu tháng',
      intro: 'Mục tiêu cân nặng hiệu quả nhất khi đi với tốc độ đều đặn. Hãy ghi lại cân nặng mỗi tuần một lần, ứng dụng Tiến độ sẽ cho thấy bạn đã đi được bao xa và có kịp đạt mục tiêu đúng hạn không.',
      setup: 'Đặt giá trị ban đầu là cân nặng hôm nay và mục tiêu là cân nặng mong muốn. Mục tiêu thấp hơn, nên mục theo dõi sẽ đếm ngược. Đặt hạn chót là ngày {date:06-30}, và ghi lại mỗi lần cân bằng “Cập nhật giá trị”.',
      pace: [
        { label: 'Trong sáu tháng', value: '{weight:15|7}' },
        { label: 'Mỗi tháng', value: '{weight:2.5|1.2}' },
        { label: 'Mỗi tuần', value: '{weight:0.6|0.3}' },
      ],
      paceNote: 'Các cơ quan y tế như NHS (Anh) và CDC (Mỹ) khuyến nghị giảm từ từ, khoảng 0,5 đến 1 kg mỗi tuần. Hãy trao đổi với bác sĩ để chọn mục tiêu phù hợp với bạn.',
      tips: [
        { title: 'Cân vào cùng một ngày mỗi tuần', body: 'Cân nặng lên xuống mỗi ngày. Cân mỗi tuần một lần, vào cùng một thời điểm trong ngày, sẽ cho thấy xu hướng thật.' },
        { title: 'Nhìn xu hướng, đừng nhìn từng ngày', body: 'Biểu đồ trên trang của mục theo dõi cho thấy hướng bạn đang đi, điều đó quan trọng hơn bất kỳ lần ghi riêng lẻ nào.' },
        { title: 'Theo dõi cả thói quen', body: 'Thêm mục theo dõi cho những việc giúp bạn đạt mục tiêu, như số buổi tập mỗi tuần hay số bước chân mỗi ngày.' },
      ],
      variant: { title: 'Theo dõi việc bạn làm', body: 'Nếu chiếc cân không tạo động lực, hãy theo dõi thói quen: số buổi tập mỗi tuần, số bước chân mỗi ngày hay số bữa tự nấu mỗi tuần, mỗi thứ với chu kỳ đặt lại riêng.' },
    },
    habits: {
      meta: {
        title: 'Theo dõi thói quen: Tập 3 buổi mỗi tuần năm {year} | Tiến độ',
        description: 'Mẫu mục tiêu thói quen: tập luyện ba buổi mỗi tuần với mục theo dõi tự bắt đầu lại mỗi tuần. Áp dụng được cho mọi thói quen, từ thiền đến tập đàn piano.',
      },
      name: 'Xây dựng thói quen',
      card: 'Tập luyện ba buổi mỗi tuần',
      h1: 'Tập luyện ba buổi mỗi tuần',
      intro: 'Thói quen được xây dựng qua từng tuần. Mục theo dõi tự đặt lại mỗi tuần cho bạn một mục tiêu nhỏ, rõ ràng, và lịch sử của nó cho thấy mọi tuần bạn đã hoàn thành.',
      setup: 'Thêm một mục theo dõi với đơn vị “Buổi tập” và mục tiêu 3, rồi chọn đặt lại hằng tuần. Một tác vụ nhanh cộng thêm một buổi giúp ghi lại buổi tập chỉ với một chạm.',
      pace: [
        { label: 'Mỗi tuần', value: '3 buổi tập' },
        { label: 'Mỗi tháng', value: 'Khoảng 13 buổi tập' },
        { label: 'Trong một năm', value: '156 buổi tập' },
      ],
      paceNote: 'Tổng số buổi của mỗi tuần được lưu trong lịch sử của mục theo dõi, nên bạn có thể nhìn lại cả một năm, từng tuần một.',
      tips: [
        { title: 'Bắt đầu nhỏ hơn bạn nghĩ', body: 'Hai buổi tập mỗi tuần không bao giờ bỏ còn hơn năm buổi bạn không theo nổi. Hãy nâng mục tiêu khi thấy dễ dàng.' },
        { title: 'Ghi vào lịch', body: 'Chọn ngày và giờ, rồi đặt lời nhắc cho những lúc đó.' },
        { title: 'Đừng bỏ lỡ hai lần liền', body: 'Lỡ một buổi tập chỉ là chuyện nhỏ. Hoàn thành buổi tiếp theo, thói quen vẫn đi đúng hướng.' },
      ],
      variant: { title: 'Thói quen nào cũng làm được như vậy', body: 'Tập nhạc cụ 150 phút mỗi tuần, thiền 10 phút mỗi ngày hay học ngoại ngữ 5 ngày mỗi tuần. Chọn đơn vị, mục tiêu và tần suất đặt lại.' },
    },
  },

  labels: {
    kicker: 'Mẫu mục tiêu năm mới',
    setupTitle: 'Thiết lập trong ứng dụng Tiến độ',
    paceTitle: 'Những gì cần làm',
    tipsTitle: 'Mẹo để kiên trì',
    moreTitle: 'Các mẫu mục tiêu năm mới khác',
    guideLink: 'Cách giữ vững mục tiêu năm mới',
  },

  // The app's own Vietnamese strings (Localizable.xcstrings): the Add Tracker screen,
  // the unit picker and the onboarding tracker names.
  app: {
    addTracker: 'Thêm mục theo dõi',
    name: 'Tên',
    unit: 'Đơn vị',
    initialValue: 'Giá trị ban đầu',
    targetValue: 'Giá trị mục tiêu',
    dueDate: 'Hạn chót',
    start: 'Bắt đầu',
    resets: 'Đặt lại',
    daily: 'Hàng ngày',
    weekly: 'Hàng tuần',
    quickActions: 'Tác vụ nhanh',
    addAmount: 'Thêm {amount}',
    units: { books: 'Sách', glasses: 'Ly', workouts: 'Buổi tập', mile: 'mi', kilometer: 'km', pound: 'lb', kilogram: 'kg' },
    trackers: { savings: 'Tiền tiết kiệm', debt: 'Nợ đã trả', books: 'Sách đã đọc', water: 'Uống nước', workouts: 'Tập luyện' },
  },
};

export default content;
