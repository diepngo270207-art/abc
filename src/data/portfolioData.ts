export type PaletteId = 'cocoa-sage' | 'rose-espresso' | 'matcha-cream' | 'latte-clay';

export type PageView = 'intro' | 'projects' | 'conclusion';

export type ProjectLayoutMode = 'gallery' | 'journal';

export interface PaletteOption {
  id: PaletteId;
  name: string;
  description: string;
  swatches: [string, string, string, string];
}

export interface ProjectItem {
  id: string;
  number: string;
  category: string;
  timeframe: string;
  title: string;
  summary: string;
  objective: string;
  steps: string[];
  tools: string[];
  highlightMetric: string;
  evidenceUrl: string;
  evidenceLabel: string;
}

export interface LearningGoal {
  index: string;
  label: string;
  title: string;
  description: string;
  tiltClass: string;
}

export interface ProfileRow {
  label: string;
  value: string;
}

export interface PortfolioData {
  brandTitle: string;
  name: string;
  signatureShort: string;
  tagline: string;
  major: string;
  school: string;
  cohort: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroIntro: string;
  bioGreeting: string;
  bioParagraphOne: string;
  bioParagraphTwo: string;
  handle: string;
  email: string;
  noteQuote: string;
  interests: string[];
  avatarDataUrl: string | null;
  profileRows: ProfileRow[];
  learningGoals: LearningGoal[];
  projects: ProjectItem[];
  personalJournalNote: string;
  aiNoteStatement: string;
}

export const PALETTE_OPTIONS: PaletteOption[] = [
  {
    id: 'cocoa-sage',
    name: 'Espresso & Xô thơm',
    description: 'Tông nâu cacao, kem bơ và xanh sage dịu mắt',
    swatches: ['#43281f', '#f6f1d8', '#d8d6ab', '#9a8040'],
  },
  {
    id: 'rose-espresso',
    name: 'Hồng phấn & Cacao',
    description: 'Sắc hồng đất mềm mại kết hợp nền nâu trầm ấm',
    swatches: ['#422424', '#f8eed9', '#e4c3c5', '#c8848b'],
  },
  {
    id: 'matcha-cream',
    name: 'Matcha & Giấy kem',
    description: 'Thanh lịch, nhẹ nhàng với xanh lá trà và giấy kem',
    swatches: ['#2c3a2b', '#f4f1d6', '#ced8b8', '#9a7d3c'],
  },
  {
    id: 'latte-clay',
    name: 'Latte & Đất nung',
    description: 'Ấm áp, gần gũi với tông cà phê sữa và cam đất nhạt',
    swatches: ['#4b2d22', '#f6ead4', '#e4cab0', '#9c6f3e'],
  },
];

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  brandTitle: 'Ngô Diệp.',
  name: 'Ngô Diệp',
  signatureShort: 'Diệp',
  tagline: 'Sổ tay số · Học tập & Sáng tạo',
  major: 'Du lịch',
  school: 'Trường Đại học Khoa học Xã hội và Nhân văn',
  cohort: '2025 — 2029',
  heroEyebrow: 'Không gian lưu trữ cá nhân · 2026',
  heroHeadline: 'Ghi lại dấu ấn học tập theo cách của riêng mình',
  heroIntro:
    'Đây là góc nhỏ mình tự thiết kế để lưu giữ những dự án thực hành, ý tưởng đang ấp ủ và hành trình trưởng thành cùng công nghệ số. Mọi nội dung và màu sắc ở đây đều có thể tùy chỉnh linh hoạt để mang đậm dấu ấn cá nhân.',
  bioGreeting: 'Xin chào, mình là',
  bioParagraphOne:
    'Mình là sinh viên năm 2, mình là người yêu thích khám phá, học hỏi những điều mới và luôn mong muốn phát triển bản thân thông qua các trải nghiệm trong học tập cũng như cuộc sống.',
  bioParagraphTwo:
    'Mình đặc biệt quan tâm đến lĩnh vực công nghệ số, sáng tạo nội dung và ứng dụng trí tuệ nhân tạo trong học tập. Ngoài ra, mình yêu thích thiết kế, tìm hiểu những ý tưởng mới và làm việc trong môi trường có tính sáng tạo.',
  handle: '@ngodiep.atelier',
  email: 'lienhe@tenmiencuaban.com',
  noteQuote: 'Từng bước nhỏ, viết nên câu chuyện riêng.',
  interests: ['Thiết kế & Thẩm mỹ', 'Tư duy hệ thống', 'Sáng tạo nội dung', 'Ứng dụng AI'],
  avatarDataUrl: '/assets/aistudio/6741937f131a9044c90b_b4bba3e8.jpg',
  profileRows: [
    { label: 'Vai trò hiện tại', value: 'Sinh viên & Người sáng tạo nội dung số' },
    { label: 'Lĩnh vực theo đuổi', value: 'Du lịch' },
    { label: 'Đơn vị học tập', value: 'Trường Đại học Khoa học Xã hội và Nhân văn' },
    { label: 'Niên khóa', value: '2025 — 2029' },
    { label: 'Bộ công cụ yêu thích', value: 'Notion, Canva, Google Workspace, AI hỗ trợ' },
    { label: 'Điều mình ưu tiên', value: 'Tính trung thực, sáng tạo & dễ tiếp cận' },
  ],
  learningGoals: [
    {
      index: '01',
      label: 'Khám phá',
      title: 'Tư duy tò mò',
      description:
        'Luôn đặt câu hỏi vì sao và chủ động thử nghiệm những cách tiếp cận mới trong học tập lẫn công việc.',
      tiltClass: '-rotate-[1.8deg]',
    },
    {
      index: '02',
      label: 'Tổ chức',
      title: 'Ngăn nắp số',
      description:
        'Biến tài liệu, ý tưởng và ghi chú rời rạc thành hệ thống lưu trữ rõ ràng, dễ tìm lại bất cứ lúc nào.',
      tiltClass: 'rotate-[1.4deg]',
    },
    {
      index: '03',
      label: 'Bản sắc',
      title: 'Sáng tạo có gu',
      description:
        'Rèn luyện khả năng chọn lọc hình ảnh, màu sắc và ngôn từ sao cho truyền tải đúng cá tính riêng.',
      tiltClass: '-rotate-[1deg]',
    },
    {
      index: '04',
      label: 'Trách nhiệm',
      title: 'Tỉnh táo với AI',
      description:
        'Xem AI là người bạn đồng hành gợi mở ý tưởng, đồng thời luôn kiểm chứng thông tin và giữ chất giọng của mình.',
      tiltClass: 'rotate-[1.9deg]',
    },
  ],
  projects: [
    {
      id: 'du-an-1',
      number: '01',
      category: 'Sắp xếp & Lưu trữ',
      timeframe: 'Tuần 1 — 2',
      title: 'Hệ thống sổ tay & tệp tin số cá nhân',
      summary:
        'Xây dựng quy tắc đặt tên, cây thư mục khoa học và thói quen đồng bộ tài liệu học tập trên nền tảng đám mây.',
      objective:
        'Tạo một cấu trúc lưu trữ tinh gọn giúp tiết kiệm thời gian tìm kiếm tài liệu và hạn chế thất lạc bài làm qua nhiều học kỳ.',
      steps: [
        'Phân loại toàn bộ tài nguyên học tập theo học kỳ, môn học và loại tệp.',
        'Áp dụng quy ước đặt tên thống nhất kèm ngày tháng và phiên bản chỉnh sửa.',
        'Thiết lập sao lưu định kỳ và phân quyền chia sẻ an toàn trên Drive.',
      ],
      tools: ['Google Drive', 'Quản lý tệp tin', 'Quy tắc đặt tên'],
      highlightMetric: 'Gọn gàng & đồng bộ',
      evidenceUrl: 'https://drive.google.com/',
      evidenceLabel: 'Mở tài liệu minh chứng',
    },
    {
      id: 'du-an-2',
      number: '02',
      category: 'Nghiên cứu & Chọn lọc',
      timeframe: 'Tuần 3 — 4',
      title: 'Bản đồ thẩm định nguồn tin đáng tin cậy',
      summary:
        'Tổng hợp và so sánh nhiều tài liệu tham khảo dựa trên tác giả, độ cập nhật, bằng chứng và tính khách quan.',
      objective:
        'Hình thành phản xạ kiểm tra chéo nguồn thông tin trước khi trích dẫn hoặc chia sẻ vào các báo cáo học thuật.',
      steps: [
        'Tìm kiếm tài liệu từ cơ sở dữ liệu uy tín thay vì chỉ dựa vào kết quả tìm kiếm đầu tiên.',
        'Chấm điểm từng nguồn theo bộ tiêu chí minh bạch về độ tin cậy.',
        'Chuẩn hóa danh mục tài liệu tham khảo rõ ràng, nhất quán.',
      ],
      tools: ['Google Scholar', 'Đánh giá nguồn', 'Trích dẫn chuẩn'],
      highlightMetric: '5 tiêu chí kiểm chứng',
      evidenceUrl: 'https://drive.google.com/',
      evidenceLabel: 'Mở tài liệu minh chứng',
    },
    {
      id: 'du-an-3',
      number: '03',
      category: 'Giao tiếp với AI',
      timeframe: 'Tuần 5 — 6',
      title: 'Thư viện câu lệnh AI cho học tập chủ động',
      summary:
        'Thiết kế bộ prompt mẫu theo ngữ cảnh, vai trò và định dạng đầu ra để hỗ trợ tóm tắt, ôn tập và phản biện.',
      objective:
        'Nâng cao chất lượng tương tác với công cụ AI thông qua cách đặt vấn đề rõ ràng và tinh chỉnh nhiều vòng.',
      steps: [
        'Thử nghiệm sự khác biệt giữa câu hỏi chung chung và câu lệnh có cấu trúc cụ thể.',
        'Bổ sung ví dụ mẫu và tiêu chí đánh giá để nhận về phản hồi sát nhu cầu.',
        'Ghi chép lại những cấu trúc câu lệnh hiệu quả nhất để tái sử dụng.',
      ],
      tools: ['Prompt Engineering', 'Tư duy phản biện', 'Tối ưu câu lệnh'],
      highlightMetric: 'Bộ mẫu tái sử dụng',
      evidenceUrl: 'https://drive.google.com/',
      evidenceLabel: 'Mở tài liệu minh chứng',
    },
    {
      id: 'du-an-4',
      number: '04',
      category: 'Làm việc nhóm',
      timeframe: 'Tuần 7 — 8',
      title: 'Không gian điều phối dự án nhóm trực tuyến',
      summary:
        'Thiết lập bảng công việc, phân vai rõ ràng và quản lý bản thảo chung giúp nhóm phối hợp nhịp nhàng từ xa.',
      objective:
        'Đảm bảo mọi thành viên nắm rõ tiến độ, hạn hoàn thành và phiên bản tài liệu mới nhất mà không bị chồng chéo.',
      steps: [
        'Chia nhỏ mục tiêu lớn thành các đầu việc cụ thể kèm hạn chót trên bảng Kanban.',
        'Góp ý và cập nhật nội dung song song trên tài liệu chung có lưu lịch sử.',
        'Tổng kết sau dự án để rút kinh nghiệm cho các lần hợp tác tiếp theo.',
      ],
      tools: ['Trello', 'Google Docs', 'Điều phối nhóm'],
      highlightMetric: 'Đúng tiến độ 100%',
      evidenceUrl: 'https://drive.google.com/',
      evidenceLabel: 'Mở tài liệu minh chứng',
    },
    {
      id: 'du-an-5',
      number: '05',
      category: 'Sáng tạo đa phương tiện',
      timeframe: 'Tuần 9 — 10',
      title: 'Ấn phẩm số kể chuyện bằng hình ảnh & chữ',
      summary:
        'Kết hợp lên ý tưởng nội dung, minh họa trực quan và dàn trang thẩm mỹ để hoàn thiện một ấn phẩm chia sẻ.',
      objective:
        'Truyền tải một chủ đề học thuật phức tạp thành sản phẩm trực quan, gần gũi và dễ nhớ với người xem.',
      steps: [
        'Lập dàn ý cô đọng, chọn giọng văn tự nhiên và thông điệp chính rõ ràng.',
        'Xây dựng bảng màu, kiểu chữ và hình ảnh minh họa đồng nhất.',
        'Dàn trang, rà soát bố cục và xuất bản phiên bản chia sẻ.',
      ],
      tools: ['Canva', 'Biên tập nội dung', 'Thiết kế thị giác'],
      highlightMetric: 'Ấn phẩm hoàn chỉnh',
      evidenceUrl: 'https://drive.google.com/',
      evidenceLabel: 'Mở tài liệu minh chứng',
    },
    {
      id: 'du-an-6',
      number: '06',
      category: 'Chuẩn mực cá nhân',
      timeframe: 'Tuần 11 — 12',
      title: 'Bản cam kết sử dụng công nghệ có trách nhiệm',
      summary:
        'Tự đúc kết ranh giới sử dụng AI minh bạch, bảo vệ dữ liệu cá nhân và giữ gìn bản sắc tư duy trong học tập.',
      objective:
        'Xây dựng bộ nguyên tắc rõ ràng để sử dụng công nghệ một cách văn minh, an toàn và trung thực lâu dài.',
      steps: [
        'Tìm hiểu các tình huống dễ xảy ra sai sót hoặc lạm dụng công cụ tự động.',
        'Viết bộ nguyên tắc cá nhân ngắn gọn, dễ áp dụng vào mọi bài tập.',
        'Ghi chú minh bạch vai trò của công cụ hỗ trợ trong từng sản phẩm.',
      ],
      tools: ['Đạo đức số', 'Bảo mật thông tin', 'Minh bạch học thuật'],
      highlightMetric: 'Bộ nguyên tắc riêng',
      evidenceUrl: 'https://drive.google.com/',
      evidenceLabel: 'Mở tài liệu minh chứng',
    },
  ],
  personalJournalNote:
    'Hôm nay nhìn lại chặng đường vừa qua, điều làm mình vui nhất không chỉ là hoàn thiện các đầu việc, mà là nhận ra mình đã có một góc riêng rõ ràng để sắp xếp suy nghĩ và thể hiện màu sắc cá nhân.',
  aiNoteStatement:
    'Website portfolio này sử dụng công cụ số để hỗ trợ gợi ý bố cục và hoàn thiện trải nghiệm tương tác. Toàn bộ câu chuyện cá nhân, nội dung dự án, liên kết minh chứng và góc nhìn phản tư đều do mình chủ động lựa chọn, chỉnh sửa và chịu trách nhiệm.',
};

export const HIGHLIGHTS_LIST = [
  {
    index: '01.',
    title: 'Dấu ấn riêng',
    description:
      'Không đi theo khuôn mẫu rập khuôn — bố cục, bảng màu và câu chữ đều xoay quanh trải nghiệm thật của chính mình.',
  },
  {
    index: '02.',
    title: 'Dễ dàng cập nhật',
    description:
      'Thêm, sửa hoặc đổi vị trí dự án và thông tin cá nhân ngay trên giao diện bất cứ khi nào bạn có sản phẩm mới.',
  },
  {
    index: '03.',
    title: 'Trải nghiệm mượt mà',
    description:
      'Kết hợp chất liệu sổ tay ấm áp với chuyển động tinh tế lấy cảm hứng từ bầu trời sao để người xem ở lại lâu hơn.',
  },
];

export const REFLECTION_PILLARS = [
  {
    index: 'Điều 01',
    ref: 'Thói quen',
    title: 'Tổ chức trước khi sáng tạo',
    description:
      'Khi tài liệu và ý tưởng được phân loại rõ ràng ngay từ đầu, quá trình viết bài và thiết kế trở nên nhẹ nhàng hơn rất nhiều.',
    tiltClass: '-rotate-[1.4deg]',
  },
  {
    index: 'Điều 02',
    ref: 'Tư duy',
    title: 'Luôn kiểm chứng thông tin',
    description:
      'Một câu trả lời nhanh chưa chắc đã đúng. Thói quen đọc chéo nguồn và tự suy nghĩ giúp mình tự tin hơn với sản phẩm của mình.',
    tiltClass: 'rotate-[1.1deg]',
  },
  {
    index: 'Điều 03',
    ref: 'Hợp tác',
    title: 'Rõ vai trò, nhẹ áp lực',
    description:
      'Giao tiếp mạch lạc và dùng đúng công cụ quản lý tiến độ giúp cả nhóm giữ được sự thoải mái ngay cả khi gấp deadline.',
    tiltClass: '-rotate-[0.9deg]',
  },
  {
    index: 'Điều 04',
    ref: 'Bản sắc',
    title: 'Công nghệ phục vụ câu chuyện',
    description:
      'Hiệu ứng hay công cụ chỉ thực sự có ý nghĩa khi giúp làm nổi bật góc nhìn, cá tính và sự chân thành của người tạo ra.',
    tiltClass: 'rotate-[1.4deg]',
  },
];

export const LESSONS_LEARNED = [
  {
    index: '01',
    title: 'Tránh bị cuốn theo khuôn mẫu có sẵn',
    problem:
      'Khi xem nhiều mẫu đẹp, rất dễ vô thức sao chép cách chia mục và lời văn khiến bài làm thiếu chất riêng.',
    solution:
      'Lấy cảm hứng về bố cục và màu sắc, sau đó tự viết lại toàn bộ mục tiêu, tên mục và sắp xếp dự án theo cách mình thực sự muốn kể.',
  },
  {
    index: '02',
    title: 'Cân bằng giữa thẩm mỹ và tính dễ đọc',
    problem:
      'Quá nhiều hiệu ứng hoặc chi tiết trang trí có thể làm rối mắt và che mờ nội dung chính.',
    solution:
      'Giữ độ tương phản cao, khoảng thở rộng rãi và tiết chế hạt sáng lấp lánh ở mức dịu nhẹ, có nút bật/tắt bất cứ lúc nào.',
  },
  {
    index: '03',
    title: 'Biến bài nộp thành hồ sơ dùng lâu dài',
    problem:
      'Nếu chỉ làm xong để nộp rồi bỏ đó, portfolio sẽ nhanh chóng trở nên lỗi thời.',
    solution:
      'Xây dựng khả năng chỉnh sửa trực tiếp, thêm/xóa dự án và xuất PDF ngay trong trang để dùng tiếp khi ứng tuyển hoặc học kỳ sau.',
  },
];

export const NEXT_CHAPTER_STEPS = [
  {
    index: '01.',
    title: 'Làm giàu kho dự án cá nhân',
    description:
      'Cập nhật dần các sản phẩm thực tế, bài viết nghiên cứu hoặc dự án thiết kế mới để theo dõi rõ sự tiến bộ qua từng tháng.',
  },
  {
    index: '02.',
    title: 'Cá nhân hóa sâu hơn bằng ảnh & câu chuyện',
    description:
      'Thay ảnh đại diện, đính kèm minh chứng riêng và ghi chú cảm nhận ngắn cho từng dự án tâm đắc nhất.',
  },
  {
    index: '03.',
    title: 'Sẵn sàng chia sẻ với giảng viên & nhà tuyển dụng',
    description:
      'Sử dụng liên kết trang hoặc bản in PDF gọn gàng để gửi gắm hồ sơ năng lực một cách chuyên nghiệp và tự nhiên.',
  },
];
