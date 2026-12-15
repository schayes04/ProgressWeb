// Công cụ tính miễn phí (free calculators), Vietnamese. Voice ("bạn"), terms and
// the app's name ("ứng dụng Tiến độ" in running text) match src/content/vi.ts; the
// drawn Add Tracker card uses the app's own labels. Plain numbers use Vietnamese style (0,5; 1.000).
// Water guidance cites the US National Academies (2004); weight guidance follows
// the NHS (UK) and the CDC (US). Vietnamese has one plural form ("other").
// Search terms: công cụ tính tiết kiệm, mỗi tháng tiết kiệm bao nhiêu, trả nợ
// quả cầu tuyết, phương pháp tuyết lở, mục tiêu đọc sách, lượng nước cần uống
// mỗi ngày, cân nặng mục tiêu.

import type { CalculatorsContent } from '../types';

const content: CalculatorsContent = {
  hub: {
    meta: {
      title: 'Công cụ tính miễn phí: Tiết kiệm, trả nợ, đọc sách | Tiến độ',
      description: 'Công cụ tính miễn phí: cần tiết kiệm bao nhiêu, khi nào hết nợ, mỗi ngày đọc mấy trang, mỗi tuần chạy bao xa, uống bao nhiêu nước, khi nào đạt cân nặng mục tiêu.',
    },
    name: 'Công cụ tính',
    h1: 'Công cụ tính mục tiêu miễn phí',
    intro: 'Biến mục tiêu thành kế hoạch. Mỗi công cụ tính ra những gì cần làm mỗi tháng, mỗi tuần hoặc mỗi ngày, và chỉ cách theo dõi trong ứng dụng Tiến độ.',
    resolutionsTitle: 'Đang lên kế hoạch cho mục tiêu năm mới?',
    resolutionsBody: 'Mỗi công cụ tính đi kèm một mẫu mục tiêu năm mới, với các giá trị cần nhập vào ứng dụng Tiến độ và mẹo để kiên trì.',
    resolutionsLink: 'Xem các mẫu mục tiêu năm mới',
    ctaTitle: 'Đạt mục tiêu cùng ứng dụng Tiến độ',
    ctaBody: 'Ứng dụng Tiến độ dành cho iPhone, iPad và Mac.',
  },

  fromResolutions: {
    title: 'Tự tính con số của bạn',
    body: 'Công cụ tính miễn phí cho tiết kiệm, trả nợ, đọc sách, chạy bộ, uống nước và đạt cân nặng mục tiêu.',
  },

  savings: {
    meta: {
      title: 'Công cụ tính tiết kiệm: Mỗi tháng để dành bao nhiêu? | Tiến độ',
      description: 'Tính xem mỗi tháng, mỗi tuần và mỗi ngày cần để dành bao nhiêu để đạt mục tiêu tiết kiệm đúng hạn, có hoặc không có lãi suất. Rồi theo dõi trong ứng dụng Tiến độ.',
    },
    name: 'Công cụ tính tiết kiệm',
    card: 'Mỗi tháng cần để dành bao nhiêu để đạt mục tiêu đúng hạn',
    h1: 'Công cụ tính mục tiêu tiết kiệm',
    intro: 'Nhập số tiền bạn muốn tiết kiệm và thời điểm cần đến nó. Xem mỗi tháng, mỗi tuần, mỗi ngày cần để dành bao nhiêu, và thiết lập một mục theo dõi để đạt được.',
    templateCta: 'Tự lập kế hoạch tiết kiệm với công cụ tính',
    trackBody: 'Thêm một mục theo dõi với các giá trị này. Ứng dụng Tiến độ cho biết mỗi ngày cần để dành bao nhiêu, cập nhật mỗi lần bạn ghi một khoản để dành, và cho bạn biết mình có đang đúng tiến độ không.',
    howTitle: 'Công cụ tính hoạt động thế nào',
    how: [
      'Công cụ lấy số tiền còn phải tiết kiệm, tức mục tiêu trừ đi số đã có, rồi chia đều cho khoảng thời gian đến ngày mục tiêu. Tiết kiệm {money:5000} từ ngày {date:01-01} đến ngày {date:12-31} tương đương khoảng {money:417} mỗi tháng, {money:96} mỗi tuần hoặc {money:14} mỗi ngày.',
      'Khi bạn nhập lãi suất, công cụ giả định tiền lãi được trả hằng tháng và để lại trong tài khoản, nên bạn cần gửi vào ít hơn một chút. Các số tiền được làm tròn lên để bạn hoàn thành đúng hạn.',
    ],
    faq: [
      { q: 'Mỗi tháng nên tiết kiệm bao nhiêu?', a: 'Lấy mục tiêu trừ đi số đã tiết kiệm, rồi chia cho số tháng còn lại. Công cụ tính làm việc này cho bạn, và cho thấy cả số tiền mỗi tuần, mỗi ngày, những con số có thể dễ xoay xở hơn.' },
      { q: 'Làm sao để tiết kiệm {money:5000} trong một năm?', a: 'Để dành khoảng {money:417} mỗi tháng, {money:96} mỗi tuần hoặc {money:14} mỗi ngày. Lệnh chuyển tiền tự động vào ngày nhận lương giúp việc tiết kiệm tự động diễn ra, và một mục theo dõi trong ứng dụng Tiến độ cho thấy bạn đang vượt hay chậm tiến độ.' },
      { q: 'Nếu bắt đầu muộn hoặc lỡ một tháng thì sao?', a: 'Đổi ngày bắt đầu, công cụ sẽ tính lại số tiền theo thời gian còn lại. Trong ứng dụng Tiến độ, nhịp độ hàng ngày được cập nhật mỗi lần bạn ghi, nên bạn luôn biết cần làm gì để bắt kịp.' },
    ],
    fields: {
      goal: 'Mục tiêu tiết kiệm',
      saved: 'Đã tiết kiệm được',
      rate: 'Lãi suất',
      rateHint: 'Lãi suất năm của tài khoản tiết kiệm.',
    },
    out: {
      label: 'Để dành mỗi tháng',
      sentence: 'Để dành {month} mỗi tháng, bắt đầu từ ngày {start}, để có {goal} vào ngày {due}.',
      interest: 'Tiền lãi nhận được',
      done: 'Bạn đã tiết kiệm được {goal}. Đặt một mục tiêu lớn hơn nhé?',
    },
  },

  debt: {
    meta: {
      title: 'Công cụ tính trả nợ: Quả cầu tuyết hay tuyết lở | Tiến độ',
      description: 'So sánh phương pháp trả nợ quả cầu tuyết và tuyết lở: xem khi nào bạn hết nợ, phải trả bao nhiêu tiền lãi và nên trả khoản nợ nào trước.',
    },
    name: 'Công cụ tính trả nợ',
    card: 'Quả cầu tuyết hay tuyết lở: khi nào bạn hết nợ',
    h1: 'Công cụ tính trả nợ: quả cầu tuyết hay tuyết lở',
    intro: 'Liệt kê các khoản nợ và số tiền bạn có thể trả mỗi tháng. Xem khi nào bạn hết nợ với từng phương pháp, phải trả bao nhiêu tiền lãi và nên xử lý khoản nợ nào trước.',
    templateCta: 'So sánh quả cầu tuyết và tuyết lở với công cụ tính trả nợ',
    trackBody: 'Thêm một mục theo dõi với các giá trị này và ghi lại mỗi khoản thanh toán khi bạn trả. Ứng dụng Tiến độ cho thấy bạn đã đi được bao xa và có kịp hết nợ đúng ngày không. Muốn theo dõi riêng từng khoản nợ? Hãy thêm mỗi khoản một mục theo dõi và nhóm chúng vào một danh mục.',
    howTitle: 'Quả cầu tuyết hay tuyết lở?',
    how: [
      'Cả hai phương pháp đều trả mức tối thiểu cho mọi khoản nợ và dồn phần còn lại của ngân sách hằng tháng vào từng khoản một. Khi khoản đó được trả hết, số tiền dành cho nó chuyển sang khoản tiếp theo, nên mỗi tháng bạn trả cùng một số tiền cho đến khi hết nợ.',
      'Phương pháp quả cầu tuyết trả khoản có dư nợ nhỏ nhất trước. Bạn trả xong khoản nợ đầu tiên sớm hơn, và những thành quả nhanh đó giúp nhiều người giữ được động lực. Phương pháp tuyết lở trả khoản có lãi suất cao nhất trước, nên tổng tiền lãi bạn trả ít hơn.',
      'Công cụ cộng lãi của từng khoản nợ hằng tháng và giả định bạn không vay thêm. Số liệu chính xác của bên cho vay có thể chênh lệch đôi chút.',
    ],
    faq: [
      { q: 'Phương pháp trả nợ quả cầu tuyết là gì?', a: 'Bạn trả mức tối thiểu cho mọi khoản nợ và dồn tiền dư vào khoản có dư nợ nhỏ nhất. Khi khoản đó được trả hết, số tiền dành cho nó chuyển sang khoản nhỏ tiếp theo, nên các khoản trả lớn dần như một quả cầu tuyết.' },
      { q: 'Phương pháp trả nợ tuyết lở là gì?', a: 'Bạn trả mức tối thiểu cho mọi khoản nợ và dồn tiền dư vào khoản có lãi suất cao nhất. Cách này tốn ít tiền lãi nhất, vì khoản nợ đắt nhất được trả trước.' },
      { q: 'Phương pháp nào tốt hơn?', a: 'Phương pháp tuyết lở tốn bằng hoặc ít tiền lãi hơn. Phương pháp quả cầu tuyết cho bạn thành quả nhanh hơn. Phương pháp tốt nhất là phương pháp bạn theo được, nên nếu chênh lệch tiền lãi không nhiều, những thành quả sớm có thể rất đáng giá.' },
    ],
    fields: {
      debts: 'Các khoản nợ của bạn',
      name: 'Tên',
      balance: 'Dư nợ',
      rate: 'Lãi suất',
      minimum: 'Trả tối thiểu',
      samples: ['Thẻ tín dụng', 'Vay mua xe', 'Vay tiêu dùng'],
      newName: 'Khoản nợ {n}',
      add: 'Thêm khoản nợ',
      remove: 'Xóa {name}',
      extra: 'Trả thêm mỗi tháng',
      extraHint: 'Ngoài các khoản trả tối thiểu.',
    },
    out: {
      budget: 'Tổng cộng bạn trả {amount} mỗi tháng.',
      snowball: 'Quả cầu tuyết',
      snowballHint: 'Dư nợ nhỏ nhất trước',
      avalanche: 'Tuyết lở',
      avalancheHint: 'Lãi suất cao nhất trước',
      debtFree: 'Hết nợ',
      time: 'Thời gian',
      interest: 'Tổng tiền lãi',
      first: 'Khoản đầu tiên trả xong',
      order: 'Thứ tự',
      saves: 'Phương pháp tuyết lở giúp bạn tiết kiệm {amount} tiền lãi.',
      sooner: 'Phương pháp quả cầu tuyết trả xong khoản nợ đầu tiên sớm hơn {time}.',
      same: 'Cả hai phương pháp trả các khoản nợ này theo cùng một thứ tự, nên kết quả như nhau.',
      never: 'Số tiền trả này không đủ bù tiền lãi, nên dư nợ cứ tăng lên. Hãy tăng khoản trả thêm hoặc các khoản trả tối thiểu.',
      tooLong: 'Với mức trả này sẽ mất hơn 50 năm. Hãy thử trả thêm nhiều hơn.',
      incomplete: 'Nhập dư nợ, lãi suất và khoản trả tối thiểu cho từng khoản nợ.',
    },
  },

  reading: {
    meta: {
      title: 'Tính mục tiêu đọc sách: Mỗi ngày đọc mấy trang? | Tiến độ',
      description: 'Tính xem mỗi ngày cần đọc bao nhiêu trang để đạt mục tiêu đọc sách, dù là 12, 24 hay 52 cuốn trong năm nay, và mỗi ngày cần dành bao lâu.',
    },
    name: 'Công cụ tính mục tiêu đọc sách',
    card: 'Số trang mỗi ngày để đạt mục tiêu đọc sách',
    h1: 'Công cụ tính mục tiêu đọc sách',
    intro: 'Nhập số sách bạn muốn đọc và thời hạn. Xem mỗi ngày cần đọc bao nhiêu trang, mất bao lâu, và bao lâu thì bạn đọc xong một cuốn.',
    templateCta: 'Tính số trang mỗi ngày với công cụ tính mục tiêu đọc sách',
    trackBody: 'Thêm một mục theo dõi với các giá trị này và chạm vào tác vụ nhanh mỗi khi đọc xong một cuốn. Ứng dụng Tiến độ cho bạn biết mình đang vượt mục tiêu đọc sách hay cần tăng tốc.',
    howTitle: 'Công cụ tính hoạt động thế nào',
    how: [
      'Công cụ nhân số sách còn lại với số trang trung bình mỗi cuốn, rồi chia tổng số trang cho số ngày đến ngày mục tiêu. Đọc 24 cuốn sách 300 trang trong một năm là {n:7200} trang, tức khoảng 20 trang mỗi ngày.',
      'Thời gian đọc được tính từ tốc độ đọc của bạn. 40 trang một giờ là tốc độ thong thả với một cuốn tiểu thuyết thông thường; hãy bấm giờ đọc trong mười phút để biết tốc độ của mình.',
    ],
    faq: [
      { q: 'Đọc 52 cuốn sách một năm thì mỗi ngày cần đọc bao nhiêu trang?', a: 'Khoảng 43 trang mỗi ngày, nếu sách của bạn dày trung bình 300 trang. Với tốc độ 40 trang một giờ, đó là hơn một tiếng mỗi ngày một chút.' },
      { q: 'Một năm tôi có thể đọc bao nhiêu cuốn sách?', a: 'Đọc 20 trang mỗi ngày sẽ thành khoảng 24 cuốn sách 300 trang mỗi năm. Mười trang mỗi ngày là khoảng 12 cuốn.' },
      { q: 'Sách nói có được tính không?', a: 'Đây là mục tiêu của bạn, nên bạn quyết định. Nhiều người có tính cả sách nói. Hãy ghi chúng vào cùng một mục theo dõi, hoặc thêm một mục thứ hai cho việc nghe.' },
    ],
    fields: {
      books: 'Số sách muốn đọc',
      pages: 'Số trang mỗi cuốn',
      read: 'Số sách đã đọc',
      speed: 'Tốc độ đọc',
      speedHint: 'Số trang mỗi giờ.',
    },
    out: {
      label: 'Đọc mỗi ngày',
      sentence: 'Đọc {pages} mỗi ngày để đọc xong {books} trước ngày {due}.',
      minutes: 'Thời gian đọc mỗi ngày',
      month: 'Số sách mỗi tháng',
      everyBook: 'Mỗi cuốn sách mất',
      done: 'Bạn đã đọc {books}. Đặt một mục tiêu lớn hơn nhé?',
    },
  },

  running: {
    meta: {
      title: 'Tính mục tiêu chạy bộ: Quãng đường mỗi tuần | Tiến độ',
      description: 'Biến mục tiêu chạy bộ cả năm, như {distance:1000}, thành quãng đường mỗi tuần và mỗi buổi chạy, kèm kế hoạch tăng dần một cách an toàn.',
    },
    name: 'Công cụ tính mục tiêu chạy bộ',
    card: 'Quãng đường mỗi tuần cho mục tiêu chạy bộ cả năm',
    h1: 'Công cụ tính mục tiêu chạy bộ',
    intro: 'Nhập mục tiêu quãng đường và số buổi chạy mỗi tuần. Xem mỗi tuần, mỗi buổi cần chạy bao xa, và cách tăng dần để đạt được.',
    templateCta: 'Lên kế hoạch quãng đường mỗi tuần với công cụ tính mục tiêu chạy bộ',
    trackBody: 'Thêm một mục theo dõi với các giá trị này và ghi lại mỗi buổi chạy bằng tác vụ nhanh. Ứng dụng Tiến độ cho thấy nhịp độ của bạn và liệu bạn có kịp về đích đúng hạn.',
    howTitle: 'Công cụ tính hoạt động thế nào',
    how: [
      'Công cụ chia quãng đường còn lại cho số tuần đến ngày mục tiêu, rồi chia tiếp cho số buổi chạy mỗi tuần. Chạy {distance:1000} trong một năm là khoảng {distance:19.2} mỗi tuần, hay {distance:6.4} mỗi buổi nếu chạy ba buổi một tuần.',
      'Hiện bạn chạy ít hơn thế? Hãy nhập quãng đường hằng tuần hiện tại để có kế hoạch tăng dần. Nhiều huấn luyện viên khuyên mỗi tuần chỉ nên tăng thêm khoảng 10%, nên kế hoạch tăng theo mức đó, rồi giữ ổn định một quãng đường hằng tuần vẫn giúp bạn về đích đúng hạn.',
    ],
    faq: [
      { q: '{distance:1000} một năm thì mỗi tuần phải chạy bao xa?', a: 'Khoảng {distance:19.2} mỗi tuần, hay {distance:2.7} mỗi ngày. Ba buổi chạy mỗi tuần, mỗi buổi khoảng {distance:6.4}, là bạn đạt được.' },
      { q: 'Nên tăng quãng đường hằng tuần nhanh đến mức nào?', a: 'Nguyên tắc phổ biến là không quá khoảng 10% mỗi tuần, cứ vài tuần lại xen một tuần nhẹ hơn. Hãy tăng từ từ và lắng nghe cơ thể.' },
      { q: 'Đi bộ có được tính vào mục tiêu chạy bộ không?', a: 'Đây là mục tiêu của bạn, nên bạn quyết định. Đi bộ, leo núi và chạy máy đều có thể được tính. Hãy chọn trước những gì bạn sẽ tính, và ghi vào cùng một mục theo dõi.' },
    ],
    fields: {
      goal: 'Mục tiêu quãng đường',
      done: 'Đã chạy được',
      runs: 'Số buổi chạy mỗi tuần',
      now: 'Quãng đường bạn đang chạy mỗi tuần',
      nowHint: 'Để có kế hoạch tăng dần đến mục tiêu.',
    },
    out: {
      label: 'Chạy mỗi tuần',
      sentence: 'Chạy {week} mỗi tuần để hoàn thành {goal} trước ngày {due}.',
      perRun: 'Mỗi buổi chạy',
      ramp: 'Hiện bạn chạy {now} mỗi tuần? Hãy tăng khoảng 10% mỗi tuần, bạn sẽ đạt {target} mỗi tuần vào ngày {date}. Giữ mức đó, bạn sẽ về đích đúng hạn.',
      rampTooShort: 'Tăng 10% mỗi tuần từ {now} sẽ không kịp đạt mục tiêu trước ngày {due}. Hãy thử một ngày muộn hơn hoặc quãng đường ngắn hơn.',
      already: 'Với {now} mỗi tuần, bạn đã chạy đủ để về đích đúng hạn.',
      done: 'Bạn đã chạy được {goal}. Đặt một mục tiêu lớn hơn nhé?',
    },
    tracker: { mile: 'Số dặm đã chạy', kilometer: 'Số km đã chạy' },
  },

  water: {
    meta: {
      title: 'Công cụ tính lượng nước cần uống mỗi ngày | Tiến độ',
      description: 'Ước tính mỗi ngày nên uống bao nhiêu nước dựa trên cân nặng và thời gian tập luyện, và lượng đó bằng bao nhiêu ly. Rồi theo dõi trong ứng dụng Tiến độ.',
    },
    name: 'Công cụ tính lượng nước',
    card: 'Mỗi ngày nên uống bao nhiêu nước',
    h1: 'Công cụ tính lượng nước cần uống',
    intro: 'Nhập cân nặng và thời gian tập luyện của bạn. Xem mỗi ngày bạn nên uống khoảng bao nhiêu nước, và lượng đó bằng bao nhiêu ly.',
    templateCta: 'Tìm mục tiêu mỗi ngày với công cụ tính lượng nước',
    trackBody: 'Thêm một mục theo dõi với các giá trị này. Mục theo dõi tự bắt đầu lại mỗi sáng, và tác vụ nhanh hoặc tiện ích giúp ghi mỗi ly chỉ với một chạm.',
    howTitle: 'Công cụ tính hoạt động thế nào',
    how: [
      'Công cụ dựa trên một cách ước lượng phổ biến: khoảng 33 mL nước cho mỗi kilôgam cân nặng. Cộng thêm {volume:12|350} cho mỗi 30 phút tập luyện, và {volume:17|500} nếu trời nóng hoặc bạn ra nhiều mồ hôi.',
      'Để so sánh, [Viện Hàn lâm Quốc gia Hoa Kỳ](https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk) ước tính tổng nhu cầu nước khoảng {volume:91|2700} mỗi ngày với nữ và {volume:125|3700} với nam, trong đó khoảng 80% từ đồ uống và phần còn lại từ thức ăn.',
      'Đây là ước tính cho người trưởng thành khỏe mạnh, không phải lời khuyên y tế. Với hầu hết mọi người, cảm giác khát là chỉ dẫn tốt. Nếu bạn có bệnh tim hoặc thận, hoặc đang mang thai hay cho con bú, hãy hỏi bác sĩ lượng nước phù hợp với bạn.',
    ],
    faq: [
      { q: 'Mỗi ngày nên uống bao nhiêu nước?', a: 'Còn tùy vóc dáng, mức độ vận động và thời tiết. Một cách ước tính phổ biến là khoảng 33 mL cho mỗi kilôgam cân nặng: khoảng {volume:80|2300} với người nặng {weight:160|70}, cộng thêm khi tập luyện.' },
      { q: 'Cà phê và trà có được tính không?', a: 'Có. Nước lọc, sữa, trà và cà phê đều được tính vào lượng nước bạn cần, và nước có trong thức ăn như trái cây, rau củ và canh cũng vậy.' },
      { q: 'Làm sao để uống nhiều nước hơn?', a: 'Để chai nước trong tầm mắt, uống một ly mỗi bữa ăn, và ghi lại từng ly trong ứng dụng Tiến độ. Thấy trong ngày còn bao nhiêu ly sẽ nhắc bạn uống ly tiếp theo.' },
    ],
    fields: {
      weight: 'Cân nặng của bạn',
      exercise: 'Thời gian tập luyện mỗi ngày',
      exerciseHint: 'Tính bằng phút.',
      hot: 'Nơi tôi sống trời nóng, hoặc tôi ra nhiều mồ hôi',
      glass: 'Dung tích ly',
    },
    out: {
      label: 'Uống mỗi ngày',
      sentence: 'Hãy uống khoảng {total} mỗi ngày: {glasses}, mỗi ly {size}.',
      base: 'Theo cân nặng',
      exercise: 'Cho tập luyện',
      hot: 'Cho thời tiết nóng',
      glasses: 'Số ly mỗi ngày',
      note: 'Ước tính cho người trưởng thành khỏe mạnh. Thức ăn cũng cung cấp một phần nước, và cảm giác khát là chỉ dẫn tốt.',
    },
  },

  weight: {
    meta: {
      title: 'Tính ngày đạt cân nặng mục tiêu khi giảm cân | Tiến độ',
      description: 'Tìm ngày bạn đạt cân nặng mục tiêu với tốc độ đều đặn. Nhập cân nặng hiện tại, mục tiêu và tốc độ mỗi tuần, rồi theo dõi trong ứng dụng Tiến độ.',
    },
    name: 'Công cụ tính cân nặng mục tiêu',
    card: 'Ngày bạn đạt cân nặng mục tiêu',
    h1: 'Khi nào tôi đạt cân nặng mục tiêu?',
    intro: 'Nhập cân nặng hiện tại, mục tiêu và tốc độ mỗi tuần. Xem ngày bạn đạt được, và thiết lập một mục theo dõi để theo sát tiến độ.',
    templateCta: 'Tìm ngày đạt mục tiêu với công cụ tính cân nặng mục tiêu',
    trackBody: 'Thêm một mục theo dõi với các giá trị này và ghi lại cân nặng mỗi tuần một lần. Ứng dụng Tiến độ cho thấy bạn đã đi được bao xa và có kịp đạt mục tiêu đúng hạn không.',
    howTitle: 'Công cụ tính hoạt động thế nào',
    how: [
      'Công cụ chia số cân muốn giảm cho tốc độ mỗi tuần để ra số tuần, rồi đếm từ ngày bắt đầu. Giảm {weight:20|10} với tốc độ {weight:1|0.5} mỗi tuần mất 20 tuần, khoảng bốn tháng rưỡi.',
      'Thực tế, tiến độ không phải một đường thẳng. Cân nặng lên xuống mỗi ngày, nên hãy cân mỗi tuần một lần, vào cùng một thời điểm trong ngày, và theo dõi xu hướng.',
      'Các cơ quan y tế như NHS (Anh) và CDC (Mỹ) khuyến nghị giảm khoảng 0,5 đến 1 kg mỗi tuần. Công cụ này không phải lời khuyên y tế; hãy trao đổi với bác sĩ về mục tiêu và tốc độ phù hợp với bạn.',
    ],
    faq: [
      { q: 'Giảm {weight:20|10} mất bao lâu?', a: 'Với tốc độ {weight:1|0.5} mỗi tuần, khoảng 20 tuần, tức bốn tháng rưỡi. Với {weight:2|1} mỗi tuần, khoảng 10 tuần.' },
      { q: 'Tôi có thể dùng công cụ này để tăng cân không?', a: 'Có. Nhập mục tiêu cao hơn cân nặng hiện tại, công cụ sẽ cho biết khi nào bạn đạt được với tốc độ mỗi tuần đã chọn.' },
      { q: 'Sao cân nặng của tôi không giảm đều mỗi tuần?', a: 'Những thay đổi hằng ngày về nước, muối và thức ăn có thể che lấp tiến độ trong một hai tuần. Hãy nhìn xu hướng trong cả tháng; biểu đồ trong ứng dụng Tiến độ cho thấy hướng bạn đang đi.' },
    ],
    fields: {
      current: 'Cân nặng hiện tại',
      goal: 'Cân nặng mục tiêu',
      pace: 'Tốc độ',
      perWeek: '{amount} mỗi tuần',
    },
    out: {
      label: 'Bạn sẽ đạt mục tiêu vào',
      sentence: 'Với {pace} mỗi tuần, bạn sẽ đạt {goal} vào ngày {date}.',
      lose: 'Cần giảm',
      gain: 'Cần tăng',
      note: 'NHS và CDC khuyến nghị khoảng 0,5 đến 1 kg mỗi tuần. Hãy trao đổi với bác sĩ về mục tiêu phù hợp với bạn.',
      same: 'Bạn đã đạt cân nặng mục tiêu.',
    },
  },

  labels: {
    kicker: 'Công cụ tính miễn phí',
    start: 'Ngày bắt đầu',
    due: 'Ngày mục tiêu',
    unit: 'Đơn vị',
    optional: '(không bắt buộc)',
    resultTitle: 'Kế hoạch của bạn',
    trackTitle: 'Theo dõi trong ứng dụng Tiến độ',
    templateLink: 'Mẫu mục tiêu năm mới: {name}',
    moreTitle: 'Thêm công cụ tính miễn phí',
    faqTitle: 'Câu hỏi thường gặp',
    noscript: 'Công cụ tính này cần JavaScript. Hãy bật JavaScript trong trình duyệt để xem kế hoạch của bạn.',
    per: { month: 'Mỗi tháng', week: 'Mỗi tuần', day: 'Mỗi ngày' },
    timeLeft: 'Thời gian còn lại',
    dateOrder: 'Hãy chọn ngày mục tiêu sau ngày bắt đầu.',
    number: 'Hãy nhập một số lớn hơn 0.',
    counts: {
      pages: { other: '{n} trang' },
      books: { other: '{n} cuốn sách' },
      glasses: { other: '{n} ly' },
    },
  },
};

export default content;
