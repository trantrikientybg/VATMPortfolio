export type SectionId = 'mo-dau' | 'minh-la-ai' | 'hanh-trinh' | 'nhin-lai' | 'lien-he';

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface BilingualQuote {
  en: string;
  vi: string;
}

export interface PersonalInfo {
  fullName: string;
  displayName: string;
  major: string;
  university: string;
  universityShort: string;
  studentId: string;
  courseName: string;
  themeName: string;
  themeTagline: string;
  coreMessage: BilingualQuote;
}

export interface HeroData {
  badge: string;
  headline: string;
  quote: BilingualQuote;
  illustrationTag: string;
  heroImage: string;
  heroImageAlt: string;
}

export interface ValueItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'sprout' | 'sparkles-light' | 'scale' | 'leaf';
}

export interface AboutData {
  sectionTitle: string;
  greetingTitle: string;
  introParagraphs: string[];
  valuesTitle: string;
  values: ValueItem[];
  goalsTitle: string;
  goals: string[];
  missionTitle: string;
  missionIntro: string;
  missionPoints: string[];
}

export type ReportBlock =
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'bullets'; items: string[] }
  | { type: 'quote'; label?: string; text: string }
  | { type: 'table'; headers: string[]; rows: string[][] };

export interface JourneySummary {
  goal: string;
  process: string;
  memorable: string;
  takeaway: string;
}

export interface JourneyStage {
  id: string;
  number: string;
  shortTitle: string;
  assignmentTitle: string;
  sourceFile: string;
  tools: string[];
  summary: JourneySummary;
  reportTitle: string;
  reportSubtitle?: string;
  reportBlocks: ReportBlock[];
}

export interface JourneyData {
  sectionTitle: string;
  leadQuote: string;
  stages: JourneyStage[];
}

export interface ReflectionComparisonCard {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export interface DigitalSkill {
  id: string;
  title: string;
  description: string;
  iconKey: 'search' | 'compass' | 'message' | 'users' | 'shield' | 'book';
}

export interface AiCompanion {
  name: string;
  role: string;
  highlight: string;
}

export interface ReflectionData {
  sectionTitle: string;
  firstDay: ReflectionComparisonCard;
  presentDay: ReflectionComparisonCard;
  skillsTitle: string;
  digitalSkills: DigitalSkill[];
  aiTableTitle: string;
  aiCompanions: AiCompanion[];
  processTitle: string;
  mostValued: {
    title: string;
    content: string;
  };
  challenges: {
    title: string;
    content: string;
  };
  closingTitle: string;
  closingText: string;
}

export interface ContactData {
  quote: BilingualQuote;
  heading: string;
  email: string;
  facebookUrl: string;
  facebookLabel: string;
  footerLine: string;
}

export interface PortfolioData {
  personal: PersonalInfo;
  navItems: NavItem[];
  hero: HeroData;
  about: AboutData;
  journey: JourneyData;
  reflection: ReflectionData;
  contact: ContactData;
}

export const portfolioData: PortfolioData = {
  personal: {
    fullName: 'Vũ Anh Tuệ Mai',
    displayName: 'Tuệ Mai',
    major: 'Ngành Ngôn ngữ Anh',
    university: 'Trường Đại học Ngoại ngữ – Đại học Quốc gia Hà Nội',
    universityShort: 'Trường Đại học Ngoại ngữ – ĐHQGHN',
    studentId: '26040742',
    courseName: 'Nhập môn Công nghệ số & Ứng dụng Trí tuệ nhân tạo',
    themeName: 'LEMON SUMMER',
    themeTagline: 'A Fresh Journey of Growth',
    coreMessage: {
      en: 'Stay Fresh, Keep Growing',
      vi: 'Luôn tươi mới, không ngừng trưởng thành.',
    },
  },

  navItems: [
    { id: 'mo-dau', label: 'Mở đầu' },
    { id: 'minh-la-ai', label: 'Mình là ai' },
    { id: 'hanh-trinh', label: 'Hành trình' },
    { id: 'nhin-lai', label: 'Nhìn lại' },
    { id: 'lien-he', label: 'Liên hệ' },
  ],

  hero: {
    badge: 'MY DIGITAL PORTFOLIO',
    headline: 'Hành trình học tập và trưởng thành trong thời đại số & AI',
    quote: {
      en: 'Keep learning, stay curious, and let every new experience brighten your journey.',
      vi: 'Không ngừng học hỏi, luôn tò mò và để mỗi trải nghiệm mới làm hành trình của mình thêm rực rỡ.',
    },
    illustrationTag: 'Tuệ Mai',
    heroImage: './images/hero-lemonade.png',
    heroImageAlt:
      'Ly nước chanh mùa hè dưới ánh nắng xuyên kẽ lá với lát chanh vàng tươi và lá bạc hà mát lạnh',
  },

  about: {
    sectionTitle: 'Mình là ai',
    greetingTitle: 'Xin chào!',
    introParagraphs: [
      'Mình là Vũ Anh Tuệ Mai, hiện là sinh viên ngành Ngôn ngữ Anh tại Trường Đại học Ngoại ngữ – Đại học Quốc gia Hà Nội (ULIS – ĐHQGHN).',
      'Mình dành nhiều niềm yêu thích cho tiếng Anh, ngôn ngữ, văn hóa và giao tiếp, đồng thời luôn mong muốn khám phá những điều mới mẻ để mở rộng góc nhìn của bản thân.',
      'Thông qua học phần Nhập môn Công nghệ số & Ứng dụng Trí tuệ nhân tạo, mình ngày càng quan tâm và tò mò hơn với công nghệ số và AI — cách những công cụ hiện đại có thể đồng hành cùng người học ngoại ngữ một cách chủ động, sáng tạo và có trách nhiệm.',
    ],
    valuesTitle: 'Mình tin vào…',
    values: [
      {
        id: 'lifelong-learning',
        title: 'Học tập suốt đời',
        description: 'Luôn giữ tinh thần ham học hỏi và khám phá kiến thức mới.',
        iconKey: 'sprout',
      },
      {
        id: 'critical-thinking',
        title: 'Tư duy phản biện',
        description: 'Chủ động đặt câu hỏi, phân tích và đánh giá thông tin.',
        iconKey: 'sparkles-light',
      },
      {
        id: 'academic-integrity',
        title: 'Liêm chính học thuật',
        description: 'Trung thực và có trách nhiệm trong học tập.',
        iconKey: 'scale',
      },
      {
        id: 'sustainable-growth',
        title: 'Phát triển bền vững',
        description: 'Sử dụng công nghệ một cách có ý thức và trách nhiệm.',
        iconKey: 'leaf',
      },
    ],
    goalsTitle: 'Mình đang hướng tới…',
    goals: [
      'Nâng cao khả năng sử dụng tiếng Anh trong học tập và giao tiếp.',
      'Phát triển kỹ năng tìm kiếm, chọn lọc và đánh giá thông tin.',
      'Thành thạo các công cụ công nghệ số và trí tuệ nhân tạo.',
      'Rèn luyện tư duy độc lập và khả năng sáng tạo.',
      'Trở thành người học chủ động, tự tin trong môi trường quốc tế.',
    ],
    missionTitle: 'Sứ mệnh của Portfolio',
    missionIntro:
      'Đây không chỉ là nơi lưu trữ các bài tập mà còn là không gian ghi lại quá trình học tập, những trải nghiệm và sự thay đổi trong tư duy của bản thân qua từng chặng đường.',
    missionPoints: [
      'Lưu giữ các sản phẩm học tập và dự án cá nhân.',
      'Thể hiện khả năng ứng dụng công nghệ số.',
      'Theo dõi sự tiến bộ qua từng chặng học tập.',
      'Nhìn lại hành trình trưởng thành và phát triển bản thân.',
    ],
  },

  journey: {
    sectionTitle: 'Hành trình học tập',
    leadQuote:
      'Giống như một ly nước chanh tươi mát được tạo nên từ nhiều thành phần, hành trình học tập cũng là sự kết hợp của kiến thức, trải nghiệm và nỗ lực. Mỗi bài học là một hương vị mới giúp mình trưởng thành hơn.',
    stages: [
      {
        id: 'chang-1',
        number: '01',
        shortTitle: 'Nền tảng dữ liệu',
        assignmentTitle: 'Thực hành quản lý tệp tin và thư mục trên Windows File Explorer',
        sourceFile: 'bai-1.docx',
        tools: ['Windows File Explorer', 'Phím tắt hệ thống', 'Recycle Bin'],
        summary: {
          goal: 'Nắm vững các thao tác nền tảng để tổ chức, quản lý tệp tin và thư mục một cách khoa học, an toàn và có hệ thống trên máy tính cá nhân.',
          process:
            'Thực hiện tuần tự 12 bước trên Windows File Explorer: mở trình quản lý tệp (Windows + E), tạo thư mục thực hành và thư mục con TaiLieu, tạo và đổi tên tệp văn bản (GhiChu.txt thành GhiChuQuanTrong.txt), sao chép (Copy & Paste), di chuyển (Cut & Paste với DiChuyen.txt), xóa vào Thùng rác, xóa vĩnh viễn bằng Shift + Delete và khôi phục dữ liệu từ Recycle Bin.',
          memorable:
            'Phân biệt rõ ranh giới giữa thao tác Copy và Cut, cũng như sự khác biệt quan trọng giữa xóa thông thường (có thể khôi phục từ Recycle Bin) và xóa vĩnh viễn bằng Shift + Delete.',
          takeaway:
            'Thói quen tổ chức cây thư mục rõ ràng, đặt tên tệp nhất quán và thao tác nhanh bằng phím tắt — nền tảng thiết yếu để quản lý tài liệu học tập đại học và dự án nhóm về sau.',
        },
        reportTitle: 'Chặng 1 – Thực hành quản lý tệp tin và thư mục',
        reportSubtitle: 'Quy trình 12 bước thao tác chuẩn trên Windows File Explorer',
        reportBlocks: [
          {
            type: 'heading',
            level: 2,
            text: 'I. Thiết lập thư mục và tệp tin cơ bản',
          },
          {
            type: 'bullets',
            items: [
              'Bước 1 – Mở File Explorer: Nhấn tổ hợp phím Windows + E hoặc nhấp vào biểu tượng thư mục trên thanh tác vụ.',
              'Bước 2 – Truy cập ổ đĩa/thư mục: Ở cột bên trái, nhấp vào This PC, sau đó mở một ổ đĩa không phải ổ hệ thống (như ổ D: hoặc E:); nếu chỉ có ổ C:, truy cập thư mục Documents.',
              'Bước 3 – Tạo thư mục mới: Nhấp chuột phải vào khoảng trống -> New -> Folder, đặt tên ThucHanh_hotensinhvien (ví dụ: ThucHanh_NguyenVanA) và nhấn Enter.',
              'Bước 4 – Mở thư mục vừa tạo: Nhấp đúp vào thư mục ThucHanh_NguyenVanA.',
              'Bước 5 – Tạo tệp tin văn bản: Nhấp chuột phải -> New -> Text Document, đặt tên GhiChu.txt.',
              'Bước 6 – Đổi tên tệp tin: Nhấp chuột phải vào GhiChu.txt -> Rename và đổi thành GhiChuQuanTrong.txt.',
              'Bước 7 – Tạo thư mục con: Bên trong thư mục thực hành, tạo thư mục con tên TaiLieu.',
            ],
          },
          {
            type: 'heading',
            level: 2,
            text: 'II. Sao chép và di chuyển tệp tin',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Bước 8 – Sao chép tệp tin (Copy & Paste)',
          },
          {
            type: 'bullets',
            items: [
              'Chọn tệp GhiChuQuanTrong.txt -> Copy (hoặc nhấn Ctrl + C).',
              'Mở thư mục TaiLieu -> Paste (hoặc nhấn Ctrl + V) để tạo một bản sao của tệp bên trong thư mục con.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Bước 9 – Di chuyển tệp tin (Cut & Paste)',
          },
          {
            type: 'bullets',
            items: [
              'Quay lại thư mục ThucHanh_NguyenVanA và tạo tệp mới tên DiChuyen.txt.',
              'Chọn tệp DiChuyen.txt -> Cut (hoặc nhấn Ctrl + X).',
              'Mở thư mục TaiLieu -> Paste (hoặc nhấn Ctrl + V). Tệp gốc biến mất khỏi vị trí cũ và chỉ còn ở vị trí mới.',
            ],
          },
          {
            type: 'heading',
            level: 2,
            text: 'III. Xóa và khôi phục dữ liệu an toàn',
          },
          {
            type: 'bullets',
            items: [
              'Bước 10 – Xóa tệp tin: Trong thư mục TaiLieu, nhấp chuột phải vào GhiChuQuanTrong.txt -> Delete để chuyển tệp vào Thùng rác (Recycle Bin).',
              'Bước 11 – Xóa vĩnh viễn: Chọn tệp DiChuyen.txt, nhấn giữ Shift + Delete và xác nhận cảnh báo để xóa vĩnh viễn không qua Thùng rác.',
              'Bước 12 – Khôi phục từ Thùng rác (Tùy chọn): Mở Recycle Bin trên màn hình nền, tìm GhiChuQuanTrong.txt, nhấp chuột phải và chọn Restore để đưa tệp về vị trí ban đầu.',
            ],
          },
        ],
      },
      {
        id: 'chang-2',
        number: '02',
        shortTitle: 'Khai thác thông tin',
        assignmentTitle: 'Bảng đánh giá độ tin cậy của các nguồn thông tin về AI trong học tập đại học',
        sourceFile: 'bai-2.docx',
        tools: ['Google Scholar', 'Elsevier / Springer Nature', 'ERIC', 'UNESCO'],
        summary: {
          goal: 'Rèn luyện kỹ năng tìm kiếm, chọn lọc và thẩm định độ tin cậy của các nguồn tài liệu học thuật và chính sách trước khi sử dụng trong nghiên cứu đại học.',
          process:
            'Thu thập và chấm điểm 10 tài liệu về chủ đề "Ứng dụng trí tuệ nhân tạo trong học tập đại học" (9 bài báo khoa học từ Elsevier, Springer Nature, ERIC, Tạp chí Giáo dục và 1 tài liệu hướng dẫn của UNESCO) dựa trên 5 tiêu chí: Tác giả, Cơ quan xuất bản, Phương pháp, Trích dẫn và Cập nhật.',
          memorable:
            'Nhận ra sự khác biệt rõ ràng giữa bài tổng quan hệ thống (systematic review), nghiên cứu thực nghiệm sát bối cảnh sinh viên Việt Nam (đạt 9.1/10) và tài liệu định hướng chính sách của UNESCO (uy tín về nguyên tắc nhưng không thay thế bằng chứng thực nghiệm).',
          takeaway:
            'Nguyên tắc luôn ưu tiên nguồn khoa học có phương pháp minh bạch, đọc kiểm tra toàn văn, đối chiếu chéo giữa nhiều tài liệu và trích dẫn chính xác nguồn gốc.',
        },
        reportTitle: 'Bảng đánh giá độ tin cậy của các nguồn thông tin',
        reportSubtitle: 'Chủ đề: Ứng dụng trí tuệ nhân tạo trong học tập đại học',
        reportBlocks: [
          {
            type: 'heading',
            level: 2,
            text: '1. Lý do chọn chủ đề',
          },
          {
            type: 'paragraph',
            text: 'Em chọn chủ đề ứng dụng trí tuệ nhân tạo trong học tập đại học vì các công cụ như ChatGPT đang được sinh viên dùng để tìm ý tưởng, giải thích kiến thức, hỗ trợ viết và nghiên cứu. Tuy nhiên, AI cũng đặt ra vấn đề về độ chính xác, quyền riêng tư, sự phụ thuộc vào công cụ và liêm chính học thuật. Vì vậy, đánh giá độ tin cậy của các nguồn về chủ đề này là cần thiết.',
          },
          {
            type: 'heading',
            level: 2,
            text: '2. Bảng chấm điểm 10 nguồn tài liệu',
          },
          {
            type: 'paragraph',
            text: 'Danh mục gồm 10 tài liệu, trong đó có 9 bài báo học thuật và 1 tài liệu hướng dẫn của UNESCO, được đánh giá trên thang điểm 10 theo 5 tiêu chí.',
          },
          {
            type: 'table',
            headers: [
              'STT',
              'Tài liệu / Loại nguồn',
              'Tác giả',
              'Xuất bản',
              'Phương pháp',
              'Trích dẫn',
              'Cập nhật',
              'Điểm TB',
              'Kết luận',
            ],
            rows: [
              [
                '1',
                'ChatGPT in the higher education: A systematic literature review and research challenges (Bài báo khoa học)',
                '8.5',
                '9.5',
                '9.0',
                '9.0',
                '9.0',
                '9.0/10 (Rất cao)',
                'Nguồn học thuật mạnh; tổng hợp nghiên cứu có hệ thống.',
              ],
              [
                '2',
                'ChatGPT in higher education – a synthesis of the literature and a future research agenda (Bài báo khoa học)',
                '8.5',
                '9.5',
                '8.5',
                '9.0',
                '9.0',
                '8.9/10 (Cao)',
                'Tạp chí học thuật uy tín; cần phân biệt tổng hợp tài liệu với thực nghiệm.',
              ],
              [
                '3',
                'Challenges of implementing ChatGPT on education: Systematic literature review (Bài báo khoa học)',
                '8.0',
                '9.0',
                '9.0',
                '9.0',
                '9.5',
                '8.9/10 (Cao)',
                'Có mô tả phạm vi tìm kiếm và số lượng tài liệu.',
              ],
              [
                '4',
                'A systematic review of AI literacy conceptualization, constructs, and implementation and assessment efforts (2019–2023) (Bài báo khoa học)',
                '8.5',
                '9.0',
                '9.5',
                '9.0',
                '8.5',
                '8.9/10 (Cao)',
                'Hữu ích để làm rõ khái niệm và năng lực hiểu biết về AI.',
              ],
              [
                '5',
                'Towards an AI-Literate Future: A Systematic Literature Review Exploring Education, Ethics, and Applications (Bài báo khoa học)',
                '8.5',
                '9.5',
                '8.5',
                '9.0',
                '9.5',
                '9.0/10 (Rất cao)',
                'Tạp chí chuyên ngành và tài liệu mới.',
              ],
              [
                '6',
                'A Systematic Review of Research on ChatGPT in Higher Education (Bài báo khoa học)',
                '8.0',
                '8.5',
                '9.0',
                '8.5',
                '9.5',
                '8.7/10 (Cao)',
                'ERIC giúp kiểm tra thông tin thư mục và phương pháp.',
              ],
              [
                '7',
                'Systematic review of ChatGPT in higher education: Navigating impact on learning, wellbeing, and collaboration (Bài báo khoa học)',
                '8.5',
                '9.0',
                '8.5',
                '8.5',
                '9.5',
                '8.8/10 (Cao)',
                'Nguồn mới, truy cập mở; nên kiểm tra toàn văn.',
              ],
              [
                '8',
                'Factors influencing artificial intelligence (AI) use in learning and research among university students in Vietnam (Bài báo khoa học)',
                '8.5',
                '9.0',
                '9.5',
                '8.5',
                '10.0',
                '9.1/10 (Rất cao)',
                'Sát bối cảnh Việt Nam; mẫu lớn và phương pháp được nêu rõ.',
              ],
              [
                '9',
                'Nghiên cứu ảnh hưởng của trí tuệ nhân tạo trong giáo dục tới hoạt động học tập của sinh viên (Bài báo khoa học)',
                '8.0',
                '8.5',
                '7.5',
                '8.0',
                '9.0',
                '8.2/10 (Cao)',
                'Nguồn trong nước; chấm phương pháp thận trọng vì bản ghi hạn chế.',
              ],
              [
                '10',
                'Guidance for generative AI in education and research (Tài liệu tổ chức quốc tế)',
                '9.0',
                '10.0',
                '8.0',
                '8.5',
                '8.0',
                '8.7/10 (Cao)',
                'Nguồn uy tín về chính sách, không thay thế nghiên cứu thực nghiệm.',
              ],
            ],
          },
          {
            type: 'heading',
            level: 2,
            text: '3. Danh mục tài liệu tham khảo',
          },
          {
            type: 'bullets',
            items: [
              'Baig & Yadegaridehkordi (2024). ChatGPT in the higher education: A systematic literature review and research challenges. International Journal of Educational Research, Elsevier. https://doi.org/10.1016/j.ijer.2024.102411',
              'Bhullar, Joshi & Chugh (2024). ChatGPT in higher education – a synthesis of the literature and a future research agenda. Education and Information Technologies, Springer Nature. https://link.springer.com/article/10.1007/s10639-024-12723-x',
              'International Journal of Educational Research Open (2025). Challenges of implementing ChatGPT on education: Systematic literature review. Elsevier. https://doi.org/10.1016/j.ijedro.2024.100401',
              'Almatrafi, Johri & Lee (2024). A systematic review of AI literacy conceptualization, constructs, and implementation and assessment efforts (2019–2023). Computers and Education: Open, Elsevier. https://doi.org/10.1016/j.caeo.2024.100173',
              'Biagini (2025). Towards an AI-Literate Future: A Systematic Literature Review Exploring Education, Ethics, and Applications. International Journal of Artificial Intelligence in Education, Springer Nature. https://link.springer.com/article/10.1007/s40593-025-00466-w',
              'Dos (2025). A Systematic Review of Research on ChatGPT in Higher Education. European Educational Researcher; bản ghi ERIC. https://eric.ed.gov/?id=EJ1477199',
              'Abdallah et al. (2025). Systematic review of ChatGPT in higher education: Navigating impact on learning, wellbeing, and collaboration. Social Sciences & Humanities Open, Elsevier. https://doi.org/10.1016/j.ssaho.2025.101866',
              'Nguyen et al. (2026). Factors influencing artificial intelligence (AI) use in learning and research among university students in Vietnam. Discover Education, Springer Nature. https://doi.org/10.1007/s44217-026-02330-y',
              'Bùi Trọng Tài & Nguyễn Minh Tuấn (2024). Nghiên cứu ảnh hưởng của trí tuệ nhân tạo trong giáo dục tới hoạt động học tập của sinh viên. Tạp chí Giáo dục; bản ghi hệ thống thông tin KH,CN&ĐMST.',
              'Miao & Holmes (2023). Guidance for generative AI in education and research. UNESCO. https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research',
            ],
          },
          {
            type: 'heading',
            level: 2,
            text: '4. Nhận xét và kết luận',
          },
          {
            type: 'paragraph',
            text: 'Nhìn chung, các bài báo đăng trên tạp chí học thuật có thông tin xuất bản rõ ràng và mô tả phương pháp tương đối đầy đủ thường có độ tin cậy cao. Bài tổng quan hệ thống hữu ích vì tổng hợp nhiều nghiên cứu; nghiên cứu khảo sát sinh viên Việt Nam giúp liên hệ với bối cảnh trong nước. Tài liệu UNESCO phù hợp để tìm hiểu định hướng chính sách và nguyên tắc sử dụng AI có trách nhiệm, nhưng không thay thế bằng chứng thực nghiệm.',
          },
          {
            type: 'paragraph',
            text: 'Khi sử dụng các nguồn này, em ưu tiên bài báo khoa học có phương pháp minh bạch, kiểm tra toàn văn, đối chiếu kết quả giữa nhiều nguồn và trích dẫn đúng tài liệu gốc.',
          },
        ],
      },
      {
        id: 'chang-3',
        number: '03',
        shortTitle: 'Giao tiếp với AI',
        assignmentTitle: 'Thiết kế và thử nghiệm Prompt Engineering trong học tập',
        sourceFile: 'bai-3.docx',
        tools: ['ChatGPT', 'Role Prompting', 'Few-shot Prompting', 'Chain-of-Steps'],
        summary: {
          goal: 'Hiểu rõ sự khác biệt về chất lượng câu trả lời của AI theo từng cách đặt câu lệnh và làm chủ kỹ thuật Prompt Engineering cho các tác vụ học tập đại học.',
          process:
            'Thiết kế 3 phiên bản prompt (Cơ bản – Cải tiến – Nâng cao) và thử nghiệm trên ChatGPT cho 3 tác vụ thực tế: tóm tắt tài liệu học thuật về AI literacy, giải thích khái niệm AI Hallucination và tạo bộ 5 câu hỏi ôn tập về Đạo đức AI.',
          memorable:
            'Chứng kiến sự thay đổi rõ rệt khi áp dụng role prompting, few-shot prompting và chia bước cụ thể — câu trả lời chuyển từ chung chung sang có cấu trúc rõ ràng, đúng đối tượng; nhưng đồng thời cũng thấy rõ rằng prompt dài vẫn không bảo đảm AI không tạo thông tin sai.',
          takeaway:
            'Bộ 10 nguyên tắc viết prompt hiệu quả (rõ mục tiêu, đủ ngữ cảnh, xác định đối tượng, quy định định dạng, đưa ví dụ mẫu, cấm suy diễn ngoài nguồn) kết hợp thói quen luôn kiểm chứng lại đầu ra.',
        },
        reportTitle: 'Báo cáo thực hành: Thiết kế và thử nghiệm Prompt Engineering trong học tập',
        reportSubtitle: 'So sánh 3 cấp độ prompt trên 3 tác vụ học thuật bằng ChatGPT',
        reportBlocks: [
          {
            type: 'heading',
            level: 2,
            text: 'I. Mục tiêu và cách thực hiện',
          },
          {
            type: 'paragraph',
            text: 'Trong bối cảnh trí tuệ nhân tạo ngày càng được ứng dụng rộng rãi trong giáo dục, chất lượng câu trả lời của AI phụ thuộc khá nhiều vào cách người dùng đặt câu lệnh (prompt). Bài thực hành tìm hiểu sự khác biệt giữa các cách viết prompt thông qua ba tác vụ học tập phổ biến: tóm tắt tài liệu học thuật, giải thích khái niệm phức tạp và tạo bộ câu hỏi ôn tập. Với mỗi tác vụ, em thiết kế ba phiên bản prompt (cơ bản, cải tiến, nâng cao), thử nghiệm bằng ChatGPT và so sánh kết quả.',
          },
          {
            type: 'heading',
            level: 2,
            text: 'II. Thiết kế prompt và kết quả thử nghiệm',
          },
          {
            type: 'heading',
            level: 3,
            text: '1. Tác vụ 1: Tóm tắt một tài liệu học thuật (AI literacy)',
          },
          {
            type: 'quote',
            label: 'Tài liệu đầu vào',
            text: 'AI literacy là khả năng hiểu, sử dụng, đánh giá và tương tác có trách nhiệm với các hệ thống AI. Năng lực này bao gồm hiểu khả năng và giới hạn của AI, nhận biết khi nào nên sử dụng AI, đánh giá đầu ra và cân nhắc các vấn đề đạo đức như thiên lệch, quyền riêng tư và minh bạch. Trong đại học, AI literacy giúp người học sử dụng AI hỗ trợ học tập mà không từ bỏ tư duy độc lập.',
          },
          {
            type: 'table',
            headers: ['Mức độ', 'Prompt', 'Kết quả thử nghiệm'],
            rows: [
              [
                'Cơ bản',
                'Tóm tắt đoạn văn trên.',
                'ChatGPT đưa ra đoạn tóm tắt ngắn, nêu được định nghĩa và ý nghĩa của AI literacy nhưng chưa có cấu trúc rõ ràng và chưa xác định độ dài.',
              ],
              [
                'Cải tiến',
                'Tóm tắt đoạn văn về AI literacy trong 3–4 gạch đầu dòng. Nêu định nghĩa, các thành phần chính và ý nghĩa đối với sinh viên đại học. Sử dụng tiếng Việt dễ hiểu, không thêm thông tin ngoài đoạn văn.',
                'Kết quả có cấu trúc rõ hơn, tập trung vào định nghĩa, khả năng và giới hạn của AI, vấn đề đạo đức và vai trò của AI literacy đối với sinh viên.',
              ],
              [
                'Nâng cao',
                'Bạn là trợ giảng đại học. Hãy thực hiện các bước: (1) Xác định ý trung tâm; (2) chọn tối đa 4 ý hỗ trợ; (3) kiểm tra các ý có trong văn bản gốc; (4) viết đoạn tóm tắt 60–80 từ theo cấu trúc Ý trung tâm – Ý chính – Tóm tắt. Không suy diễn hoặc thêm nguồn ngoài.',
                'Kết quả chia phần rõ ràng, có giới hạn từ và dễ đối chiếu với văn bản gốc; hạn chế tình trạng tóm tắt lan man hoặc thêm thông tin ngoài tài liệu.',
              ],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: '2. Tác vụ 2: Giải thích khái niệm phức tạp (AI Hallucination)',
          },
          {
            type: 'table',
            headers: ['Mức độ', 'Prompt', 'Kết quả thử nghiệm'],
            rows: [
              [
                'Cơ bản',
                'Giải thích AI hallucination là gì.',
                'Định nghĩa ngắn gọn, dễ hiểu nhưng chưa có ví dụ thực tế hoặc hướng dẫn kiểm tra thông tin.',
              ],
              [
                'Cải tiến',
                'Giải thích AI hallucination cho sinh viên năm nhất bằng tiếng Việt dễ hiểu. Gồm định nghĩa, 2 nguyên nhân, 1 ví dụ trong học tập và 3 cách kiểm tra thông tin. Giới hạn khoảng 180 từ.',
                'Kết quả đầy đủ hơn, có định nghĩa, nguyên nhân, ví dụ AI tạo tài liệu tham khảo không có thật và các cách đối chiếu thông tin.',
              ],
              [
                'Nâng cao',
                'Bạn là giảng viên môn Nhập môn AI. Giải thích AI hallucination theo 4 phần: định nghĩa, ví dụ gần gũi, phân biệt câu trả lời nghe hợp lý với câu trả lời có bằng chứng, và 3 bước xác minh. Dùng phép so sánh đơn giản và thêm 1 câu hỏi tự kiểm tra kèm đáp án ngắn.',
                'Kết quả có cấu trúc giống một bài giảng ngắn, giúp người học hiểu khái niệm và biết cách áp dụng vào thực tế.',
              ],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: '3. Tác vụ 3: Tạo bộ câu hỏi ôn tập (Đạo đức AI trong đại học)',
          },
          {
            type: 'table',
            headers: ['Mức độ', 'Prompt', 'Kết quả thử nghiệm'],
            rows: [
              [
                'Cơ bản',
                'Tạo 5 câu hỏi ôn tập về đạo đức AI.',
                'Các câu hỏi cơ bản nhưng dạng câu hỏi, độ khó và đáp án chưa được quy định cụ thể.',
              ],
              [
                'Cải tiến',
                'Tạo 5 câu hỏi về đạo đức AI trong đại học: 3 câu trắc nghiệm (4 lựa chọn), 1 câu đúng/sai, 1 câu trả lời ngắn. Có đáp án và giải thích ngắn cho sinh viên năm nhất.',
                'Số lượng và hình thức rõ ràng, nội dung phù hợp với sinh viên năm nhất và có đáp án tự ôn tập.',
              ],
              [
                'Nâng cao',
                'Bạn là giảng viên thiết kế bài ôn tập cho sinh viên năm nhất. Tạo 5 câu hỏi (3 trắc nghiệm, 1 đúng/sai, 1 tình huống ngắn) kèm ví dụ mẫu cụ thể, đặt đáp án và giải thích ở cuối bài, mỗi câu trắc nghiệm chỉ có một đáp án đúng.',
                'Tính thống nhất cao hơn, kết hợp câu hỏi kiến thức và tình huống vận dụng; tuy nhiên người học vẫn cần kiểm tra lại độ chính xác của đáp án.',
              ],
            ],
          },
          {
            type: 'heading',
            level: 2,
            text: 'III. Bảng so sánh tổng hợp',
          },
          {
            type: 'table',
            headers: ['Tác vụ', 'Prompt cơ bản', 'Prompt cải tiến', 'Prompt nâng cao', 'Đánh giá'],
            rows: [
              [
                'Tóm tắt tài liệu',
                'Ngắn gọn nhưng chưa có cấu trúc cụ thể.',
                'Xác định số ý, nội dung và phạm vi tóm tắt.',
                'Có vai trò, các bước kiểm tra, giới hạn từ và định dạng.',
                'Prompt nâng cao giúp kết quả dễ kiểm tra và hạn chế suy diễn.',
              ],
              [
                'Giải thích khái niệm',
                'Định nghĩa chung, thiếu ví dụ.',
                'Có định nghĩa, nguyên nhân, ví dụ và cách xác minh.',
                'Có vai trò giảng viên, bố cục, ví dụ phong cách và câu tự kiểm tra.',
                'Prompt nâng cao hỗ trợ hiểu sâu và tự đánh giá kiến thức.',
              ],
              [
                'Tạo câu hỏi ôn tập',
                'Chưa xác định dạng câu hỏi và đáp án.',
                'Quy định số lượng, hình thức, trình độ và đáp án.',
                'Có vai trò, mục tiêu, ví dụ mẫu và tiêu chí đáp án.',
                'Prompt nâng cao tạo đầu ra đồng nhất, phù hợp mục tiêu ôn tập.',
              ],
            ],
          },
          {
            type: 'heading',
            level: 2,
            text: 'IV. 10 nguyên tắc viết prompt hiệu quả rút ra từ thực nghiệm',
          },
          {
            type: 'bullets',
            items: [
              'Xác định rõ mục tiêu cần thực hiện, tránh yêu cầu quá chung chung.',
              'Cung cấp đầy đủ ngữ cảnh và tài liệu đầu vào khi cần thiết.',
              'Xác định đối tượng sử dụng để AI điều chỉnh cách diễn đạt phù hợp.',
              'Quy định rõ độ dài, số lượng, cấu trúc và định dạng đầu ra.',
              'Sử dụng role prompting để AI đảm nhận vai trò phù hợp với nhiệm vụ.',
              'Đưa ví dụ mẫu (few-shot) khi muốn AI tạo nội dung theo một định dạng cụ thể.',
              'Chia nhiệm vụ phức tạp thành các bước nhỏ để dễ kiểm tra.',
              'Yêu cầu AI không tự thêm thông tin ngoài nguồn được cung cấp.',
              'Thử nghiệm nhiều phiên bản prompt và so sánh kết quả.',
              'Luôn kiểm tra lại thông tin do AI tạo ra, đặc biệt là số liệu, tài liệu tham khảo và đáp án.',
            ],
          },
          {
            type: 'heading',
            level: 2,
            text: 'V. Kết luận',
          },
          {
            type: 'paragraph',
            text: 'Prompt càng rõ ràng, cụ thể và có cấu trúc thì kết quả càng phù hợp với mục tiêu học tập. Tuy nhiên, AI vẫn chỉ là công cụ hỗ trợ — sinh viên cần chủ động kiểm tra thông tin, vận dụng tư duy phản biện và không phụ thuộc hoàn toàn vào kết quả do AI tạo ra.',
          },
        ],
      },
      {
        id: 'chang-4',
        number: '04',
        shortTitle: 'Làm việc nhóm số',
        assignmentTitle: 'Ứng dụng công cụ hợp tác trực tuyến trong dự án nhóm',
        sourceFile: 'bai-4.docx',
        tools: ['Trello', 'Google Docs', 'Google Drive'],
        summary: {
          goal: 'Ứng dụng đồng bộ các công cụ hợp tác trực tuyến để quản lý tiến độ, soạn thảo cộng tác và lưu trữ tài liệu khoa học trong dự án nhóm "AI và Công nghệ số trong Ngoại ngữ và Giáo dục".',
          process:
            'Kết hợp ba nền tảng liên kết chặt chẽ trong suốt tuần làm việc (09/11 – 15/11): quản lý thẻ việc theo cột To do – Doing – Done trên Trello, viết và góp ý trực tiếp bằng Comment & Version History trên Google Docs, và phân loại thư mục Tài liệu tham khảo / Kịch bản / Hình ảnh / Video tập trung trên Google Drive.',
          memorable:
            'Trải nghiệm thực tế rằng công cụ chỉ thực sự phát huy hiệu quả khi từng thành viên kỷ luật cập nhật trạng thái, thống nhất quy ước đặt tên tệp ngay từ đầu và tránh chỉnh sửa chồng chéo trên tài liệu chung.',
          takeaway:
            'Kỹ năng phối hợp trực tuyến chuyên nghiệp, quản lý thời gian rõ ràng theo tiến độ và tư duy tổ chức kho tài liệu chung minh bạch — hành trang trực tiếp cho học tập và công việc sau này.',
        },
        reportTitle: 'Báo cáo cá nhân: Sử dụng công cụ hợp tác trực tuyến trong dự án nhóm',
        reportSubtitle: 'Dự án "AI và Công nghệ số trong Ngoại ngữ và Giáo dục"',
        reportBlocks: [
          {
            type: 'heading',
            level: 2,
            text: 'I. Giới thiệu và bộ ba công cụ lựa chọn',
          },
          {
            type: 'paragraph',
            text: 'Trong dự án "AI và Công nghệ số trong Ngoại ngữ và Giáo dục", em sử dụng ba công cụ liên kết với nhau để theo dõi nhiệm vụ, đóng góp nội dung và lưu trữ sản phẩm chung.',
          },
          {
            type: 'table',
            headers: ['Loại công cụ', 'Công cụ', 'Mục đích sử dụng'],
            rows: [
              [
                'Quản lý dự án',
                'Trello',
                'Theo dõi nhiệm vụ theo các cột To do – Doing – Done; cập nhật checklist và tiến độ.',
              ],
              [
                'Soạn thảo cộng tác',
                'Google Docs',
                'Viết, chỉnh sửa nội dung chung; nhận xét (Comment) và theo dõi lịch sử phiên bản (Version History).',
              ],
              [
                'Lưu trữ, chia sẻ tệp',
                'Google Drive',
                'Tạo thư mục dự án, phân loại và chia sẻ tài liệu tham khảo, kịch bản, hình ảnh, video.',
              ],
            ],
          },
          {
            type: 'heading',
            level: 2,
            text: 'II. Nhật ký sử dụng công cụ trong tuần (09/11 – 15/11)',
          },
          {
            type: 'table',
            headers: ['Thời gian', 'Công cụ', 'Hoạt động cá nhân'],
            rows: [
              ['09/11', 'Trello', 'Truy cập bảng dự án, xem các đầu việc và xác định nhiệm vụ cá nhân.'],
              ['10/11', 'Google Docs', 'Mở tài liệu chung, đọc phần nội dung liên quan và xác định phần cần đóng góp.'],
              ['11/11', 'Google Drive', 'Kiểm tra cấu trúc thư mục, tìm và sắp xếp tài liệu phụ trách.'],
              ['12/11', 'Trello', 'Cập nhật trạng thái và checklist nhiệm vụ theo tiến độ.'],
              ['13/11', 'Google Docs', 'Bổ sung hoặc chỉnh sửa nội dung; sử dụng bình luận để trao đổi khi cần.'],
              ['14/11', 'Google Drive', 'Rà soát tên tệp, vị trí lưu trữ và quyền chia sẻ.'],
              ['15/11', 'Cả ba công cụ', 'Kiểm tra lại tiến độ, nội dung và tài liệu; tổng hợp phần việc cá nhân.'],
            ],
          },
          {
            type: 'heading',
            level: 2,
            text: 'III. Thách thức và giải pháp',
          },
          {
            type: 'table',
            headers: ['Thách thức', 'Phân tích', 'Giải pháp'],
            rows: [
              [
                'Theo dõi tiến độ trên Trello',
                'Nếu thành viên không cập nhật trạng thái thường xuyên, bảng không phản ánh đúng tiến độ và khó phát hiện việc tồn đọng.',
                'Duy trì thói quen cập nhật ngay sau khi xong mỗi đầu việc; ghi rõ thời hạn; kiểm tra bảng định kỳ.',
              ],
              [
                'Chỉnh sửa trên Google Docs',
                'Nhiều người làm cùng lúc dễ gây trùng lặp, chỉnh sửa nhầm hoặc thiếu thống nhất diễn đạt.',
                'Phân chia phần viết rõ ràng; dùng Comment hoặc Suggesting khi góp ý; kiểm tra Version History trước khi sửa phần chung.',
              ],
              [
                'Sắp xếp tệp trên Google Drive',
                'Nhiều loại tệp và phiên bản khiến thư mục khó tìm nếu tên tệp đặt tùy ý.',
                'Tạo thư mục theo nội dung (Tài liệu tham khảo, Kịch bản, Hình ảnh, Video); đặt tên tệp ngắn gọn, thống nhất và kiểm tra quyền chia sẻ.',
              ],
            ],
          },
          {
            type: 'heading',
            level: 2,
            text: 'IV. Bài học cá nhân và kết luận',
          },
          {
            type: 'paragraph',
            text: 'Hiệu quả làm việc nhóm không chỉ phụ thuộc vào việc có sử dụng công cụ hay không, mà còn phụ thuộc vào cách mỗi thành viên chủ động cập nhật tiến độ, giao tiếp kịp thời và có trách nhiệm với phần việc của mình. Hoạt động này giúp em định hình thói quen quản lý thời gian, giao tiếp trực tuyến và lưu trữ tài liệu có hệ thống cho các dự án học tập và làm việc tương lai.',
          },
        ],
      },
      {
        id: 'chang-5',
        number: '05',
        shortTitle: 'Sáng tạo cùng AI',
        assignmentTitle: 'Ứng dụng các công cụ AI tạo sinh thiết kế Infographic giáo dục',
        sourceFile: 'bai-5.docx',
        tools: ['ChatGPT', 'Microsoft Designer', 'Canva AI'],
        summary: {
          goal: 'Trải nghiệm trọn vẹn quy trình sáng tạo nội dung đa công cụ AI tạo sinh để thiết kế một Infographic trực quan về chủ đề "Sử dụng AI có trách nhiệm trong học tập đại học".',
          process:
            'Phối hợp nối tiếp 3 công cụ qua 9 prompt có chủ đích: dùng ChatGPT (3 prompt) để lên ý tưởng, viết và rút gọn nội dung còn 10–20 từ mỗi ý; dùng Microsoft Designer (3 prompt) tạo 3 hình minh họa đồng bộ; và dùng Canva AI (3 prompt) xây dựng bố cục dọc, sau đó tự biên tập lại tiếng Việt, cỡ chữ và vị trí hình ảnh.',
          memorable:
            'Khoảnh khắc tự tay chỉnh sửa bản thiết kế ban đầu từ Canva AI (vốn sinh ra bằng tiếng Anh và chữ nhỏ) và cắt chỉnh khung hình vuông 1024×1024 từ Microsoft Designer — nhận ra đóng góp sáng tạo cốt lõi nằm ở khả năng định hướng, chọn lọc và biên tập của con người.',
          takeaway:
            'Tư duy điều phối nhiều công cụ AI theo chuỗi công đoạn hợp lý, đồng thời giữ vững 4 trụ cột đạo đức sáng tạo: độ chính xác, bản quyền, tính minh bạch và trách nhiệm cá nhân.',
        },
        reportTitle: 'Báo cáo cá nhân: Ứng dụng AI tạo sinh trong sáng tạo nội dung',
        reportSubtitle: 'Sản phẩm Infographic: "Sử dụng AI có trách nhiệm trong học tập đại học"',
        reportBlocks: [
          {
            type: 'heading',
            level: 2,
            text: 'I. Giới thiệu dự án và cấu trúc sản phẩm',
          },
          {
            type: 'paragraph',
            text: 'Xuất phát từ nhu cầu giúp sinh viên năm nhất hiểu đúng về lợi ích và rủi ro khi dùng AI trong đại học, em thiết kế một Infographic gồm 4 phần chính: (1) Ba lợi ích của AI trong học tập, (2) Ba rủi ro khi dùng AI thiếu kiểm chứng, (3) Năm nguyên tắc sử dụng AI có trách nhiệm, và (4) Thông điệp kết thúc: "Dùng AI thông minh – Học tập chủ động – Sáng tạo có trách nhiệm".',
          },
          {
            type: 'heading',
            level: 2,
            text: 'II. Chuỗi 3 giai đoạn phối hợp công cụ AI',
          },
          {
            type: 'bullets',
            items: [
              'Giai đoạn 1 – ChatGPT (Prompt 1–3): Đề xuất 5 ý tưởng ban đầu, triển khai nội dung chi tiết và đóng vai biên tập viên giáo dục để rút gọn từng gạch đầu dòng còn 10–20 từ (ví dụ rút gọn thành "Chủ động học tập: Dùng AI hỗ trợ, không để AI làm thay mọi việc").',
              'Giai đoạn 2 – Microsoft Designer (Prompt 4–6): Tạo 3 hình minh họa thống nhất tông xanh dương – xanh lá cho 3 mảng nội dung (tổng quan, lợi ích, kiểm chứng thông tin), sau đó tự lựa chọn và cắt chỉnh từ tỷ lệ vuông 1024×1024 để phù hợp bố cục dọc.',
              'Giai đoạn 3 – Canva AI (Prompt 7–9): Gợi ý bố cục dọc 4 khu vực, tối ưu phân cấp tiêu đề và khả năng đọc trên điện thoại; sau đó tự Việt hóa toàn bộ nội dung, tăng cỡ chữ và cân chỉnh vị trí hình ảnh để hỗ trợ trực tiếp cho thông điệp.',
            ],
          },
          {
            type: 'heading',
            level: 2,
            text: 'III. So sánh và đánh giá 3 công cụ AI',
          },
          {
            type: 'table',
            headers: ['Tiêu chí', 'ChatGPT', 'Microsoft Designer', 'Canva AI'],
            rows: [
              ['Nhiệm vụ chính', 'Xây dựng và biên tập nội dung', 'Tạo hình ảnh minh họa', 'Hỗ trợ thiết kế infographic'],
              [
                'Điểm mạnh',
                'Xây dựng nội dung nhanh, có cấu trúc; dễ chỉnh sửa theo đối tượng người đọc.',
                'Tạo hình ảnh sinh động từ mô tả văn bản; dễ điều chỉnh chủ đề qua prompt.',
                'Gợi ý bố cục nhanh; kết hợp văn bản, hình ảnh và màu sắc trong cùng một thiết kế.',
              ],
              [
                'Hạn chế',
                'Nội dung ban đầu đôi khi còn dài, cần người dùng chọn lọc và kiểm chứng.',
                'Kết quả ra khung vuông 1024×1024, đôi khi chi tiết hơn yêu cầu minh họa phẳng.',
                'Bản gợi ý đầu dùng tiếng Anh và cỡ chữ nhỏ, cần biên tập lại cho người đọc Việt Nam.',
              ],
            ],
          },
          {
            type: 'heading',
            level: 2,
            text: 'IV. Vai trò của AI, đóng góp cá nhân và đạo đức sáng tạo',
          },
          {
            type: 'paragraph',
            text: 'AI giúp rút ngắn khâu tạo bản nháp và mở rộng phương án thử nghiệm, nhưng không thể thay thế khả năng xác định vấn đề, thẩm định và quyết định cuối cùng của con người. Quá trình thực hiện cũng nhấn mạnh 4 nguyên tắc đạo đức khi sáng tạo cùng AI: kiểm tra độ chính xác của thông tin, tôn trọng bản quyền và điều khoản sử dụng tài nguyên, minh bạch về mức độ hỗ trợ của AI và chịu trách nhiệm cá nhân với sản phẩm hoàn chỉnh.',
          },
        ],
      },
      {
        id: 'chang-6',
        number: '06',
        shortTitle: 'Trách nhiệm với AI',
        assignmentTitle: 'Sử dụng AI có trách nhiệm trong học tập và nghiên cứu tại ULIS',
        sourceFile: 'bai-6.docx',
        tools: ['ChatGPT', 'Canva AI', 'Chính sách học thuật ULIS'],
        summary: {
          goal: 'Nghiên cứu định hướng và quy định liêm chính học thuật tại ULIS, thực hành ứng dụng AI có trách nhiệm trong viết luận tiếng Anh và xây dựng bộ nguyên tắc cá nhân bền vững.',
          process:
            'Tìm hiểu Quyết định số 3354/QĐ-ĐHNN (01/12/2023) và nghiên cứu trên Tạp chí Nghiên cứu nước ngoài (2025); thực hiện bài luận "The Impact of AI Translation Tools on Foreign Language Learning: Asset or Liability?" qua 4 bước dùng ChatGPT có kiểm soát (ý tưởng, đề cương, phản biện, biên tập từ vựng học thuật); viết mẫu khai báo minh bạch và thiết kế Infographic 6 nguyên tắc cá nhân.',
          memorable:
            'Bước tự đánh giá từng gợi ý biên tập học thuật của AI (chấp nhận "offer benefits", "grasp the overall meaning", cân nhắc "become more confident", và chủ động giữ nguyên câu kết của riêng mình) — cảm nhận rõ quyền làm chủ giọng văn và tư duy của người học ngoại ngữ.',
          takeaway:
            'Bộ 6 nguyên tắc cá nhân sử dụng AI có trách nhiệm cùng thông điệp cốt lõi: "AI supports learning. Your thinking makes it meaningful."',
        },
        reportTitle: 'Sử dụng AI có trách nhiệm trong học tập và nghiên cứu',
        reportSubtitle: 'Nghiên cứu chính sách ULIS, thực hành viết luận tiếng Anh và bộ 6 nguyên tắc cá nhân',
        reportBlocks: [
          {
            type: 'heading',
            level: 2,
            text: 'I. Nghiên cứu chính sách và liêm chính học thuật tại ULIS',
          },
          {
            type: 'paragraph',
            text: 'Qua các tài liệu công khai của Trường Đại học Ngoại ngữ – ĐHQGHN (ULIS), Nhà trường thúc đẩy nghiên cứu và bồi dưỡng ứng dụng AI trong giảng dạy ngoại ngữ theo hướng lấy người học làm trung tâm (như nghiên cứu trên Tạp chí Nghiên cứu nước ngoài năm 2025), đồng thời nhấn mạnh tính trung thực qua Quyết định số 3354/QĐ-ĐHNN ngày 01/12/2023 về kiểm soát và xử lý đạo văn đối với khóa luận tốt nghiệp. Sinh viên cần tuân thủ đồng thời quy định học thuật chung và hướng dẫn cụ thể của từng giảng viên.',
          },
          {
            type: 'heading',
            level: 2,
            text: 'II. Thực hành viết luận tiếng Anh có sự hỗ trợ có kiểm soát của AI',
          },
          {
            type: 'paragraph',
            text: 'Chủ đề bài luận: "The Impact of AI Translation Tools on Foreign Language Learning: Asset or Liability?" (Ảnh hưởng của các công cụ dịch thuật AI đối với việc học ngoại ngữ: Lợi ích hay hạn chế?). Em không nhờ AI viết trọn bài mà chia thành 4 bước rõ ràng: (1) Phát triển 5 hướng ý tưởng cân bằng hai chiều, (2) Xây dựng đề cương bài luận nghị luận, (3) Phản biện lập luận và nhận diện giả định yếu để tinh chỉnh thesis statement, và (4) Nhờ AI đóng vai academic writing tutor góp ý cho đoạn văn do chính em tự viết.',
          },
          {
            type: 'table',
            headers: ['Gợi ý chỉnh sửa từ AI', 'Quyết định của người học'],
            rows: [
              ['"bring several benefits" -> "offer several benefits"', 'Chấp nhận vì cách kết hợp từ (collocation) tự nhiên hơn trong văn phong học thuật.'],
              ['"more quickly" -> "more efficiently"', 'Chấp nhận vì nhấn mạnh đúng hiệu quả học tập thay vì chỉ tốc độ.'],
              ['"general meaning" -> "overall meaning"', 'Chấp nhận vì cách diễn đạt súc tích hơn.'],
              ['"feel more confident" -> "become more confident"', 'Cân nhắc sử dụng vì thể hiện sự phát triển năng lực.'],
              ['Giữ nguyên câu kết của bản thân', 'Chấp nhận giữ nguyên vì đã thể hiện rõ quan điểm độc lập của người viết.'],
            ],
          },
          {
            type: 'quote',
            label: 'Mẫu khai báo minh bạch sử dụng AI',
            text: 'Trong quá trình thực hiện nhiệm vụ, tôi đã sử dụng ChatGPT (OpenAI) để hỗ trợ phát triển ý tưởng, xây dựng đề cương, gợi ý lập luận phản biện và rà soát cách diễn đạt tiếng Anh. Tôi đã xem xét, chọn lọc và chỉnh sửa các gợi ý trước khi tích hợp vào bài làm. Tôi chịu trách nhiệm về nội dung, tính chính xác và sản phẩm cuối cùng của mình.',
          },
          {
            type: 'heading',
            level: 2,
            text: 'III. Ba vấn đề đạo đức cốt lõi trong học thuật',
          },
          {
            type: 'bullets',
            items: [
              'Ranh giới giữa hỗ trợ hợp lý và gian lận học thuật: Phụ thuộc vào mục đích, mức độ can thiệp và sự minh bạch của người học.',
              'Quyền sở hữu trí tuệ và trích dẫn: Luôn kiểm chứng nguồn gốc thông tin, tránh dùng trích dẫn giả do AI tạo ra và trích dẫn đúng tài liệu gốc.',
              'Tác động đến phát triển kỹ năng: Người học ngoại ngữ cần tự hoàn thành bước tư duy và diễn đạt trước, chỉ dùng AI để phản hồi và cải thiện.',
            ],
          },
          {
            type: 'heading',
            level: 2,
            text: 'IV. Bộ 6 nguyên tắc cá nhân về sử dụng AI có trách nhiệm',
          },
          {
            type: 'bullets',
            items: [
              'Nguyên tắc 1 – Tự tư duy trước khi sử dụng AI: Đọc tài liệu, xác định vấn đề và hình thành ý tưởng ban đầu trước khi nhờ AI hỗ trợ.',
              'Nguyên tắc 2 – Sử dụng AI đúng mục đích và giới hạn: Chỉ dùng để giải thích kiến thức, gợi ý ý tưởng, kiểm tra ngữ pháp hoặc tổ chức nội dung; không giao trọn bài tập.',
              'Nguyên tắc 3 – Kiểm chứng thông tin trước khi sử dụng: Luôn đối chiếu số liệu, khái niệm và dẫn chứng với tài liệu học thuật chính thống.',
              'Nguyên tắc 4 – Minh bạch về việc sử dụng AI: Ghi nhận rõ công cụ và mục đích sử dụng theo đúng yêu cầu của giảng viên.',
              'Nguyên tắc 5 – Tôn trọng quyền sở hữu trí tuệ và bảo vệ dữ liệu: Trích dẫn đúng nguồn và không đưa dữ liệu cá nhân nhạy cảm lên công cụ AI công cộng.',
              'Nguyên tắc 6 – Chịu trách nhiệm về sản phẩm cuối cùng: Tự quyết định nội dung chỉnh sửa và chịu hoàn toàn trách nhiệm về tính chính xác, trung thực của bài làm.',
            ],
          },
          {
            type: 'quote',
            label: 'Thông điệp Infographic (Canva AI)',
            text: 'AI supports learning. Your thinking makes it meaningful.',
          },
        ],
      },
    ],
  },

  reflection: {
    sectionTitle: 'Nhìn lại',
    firstDay: {
      title: 'Mình của ngày đầu tiên',
      subtitle: 'Điểm xuất phát',
      description:
        'Những suy nghĩ ban đầu về công nghệ số và AI còn nhiều bỡ ngỡ; mình chủ yếu dùng công cụ theo thói quen đơn lẻ và chưa biết cách đặt câu lệnh hay khai thác chúng một cách có hệ thống và hiệu quả.',
      highlights: [
        'Còn ngập ngừng khi tiếp cận công cụ công nghệ mới.',
        'Đặt câu hỏi cho AI còn chung chung, dễ nhận câu trả lời dàn trải.',
        'Chưa có quy trình rõ ràng để kiểm chứng độ tin cậy thông tin số.',
      ],
    },
    presentDay: {
      title: 'Mình của hiện tại',
      subtitle: 'Hành trình trưởng thành',
      description:
        'Mình đã biết cách chủ động sử dụng AI để hỗ trợ học tập, tìm kiếm và thẩm định thông tin, sáng tạo nội dung trực quan và phối hợp làm việc nhóm hiệu quả; đồng thời thấm nhuần giá trị của tư duy độc lập và trách nhiệm học thuật.',
      highlights: [
        'Làm chủ kỹ thuật viết prompt có cấu trúc và biết kiểm chứng đầu ra.',
        'Phối hợp nhịp nhàng nhiều công cụ số & AI theo từng công đoạn.',
        'Luôn minh bạch, tôn trọng bản quyền và làm chủ tư duy cá nhân.',
      ],
    },
    skillsTitle: 'Dấu ấn học tập',
    digitalSkills: [
      {
        id: 'effective-search',
        title: 'Tìm kiếm thông tin hiệu quả',
        description:
          'Biết cách xác định từ khóa, khai thác kho học liệu uy tín (Elsevier, Springer Nature, ERIC, UNESCO) và tổ chức tài liệu khoa học.',
        iconKey: 'search',
      },
      {
        id: 'critical-evaluation',
        title: 'Đánh giá thông tin và tư duy phản biện',
        description:
          'Thẩm định độ tin cậy theo tiêu chí tác giả, cơ quan xuất bản, phương pháp và luôn đối chiếu chéo để tránh AI hallucination.',
        iconKey: 'compass',
      },
      {
        id: 'digital-communication',
        title: 'Giao tiếp số chuyên nghiệp',
        description:
          'Thiết kế prompt rõ ngữ cảnh, đúng vai trò và giao tiếp mạch lạc, tôn trọng trong môi trường học tập trực tuyến.',
        iconKey: 'message',
      },
      {
        id: 'online-collaboration',
        title: 'Hợp tác và làm việc trực tuyến',
        description:
          'Phối hợp nhịp nhàng qua Trello, Google Docs và Google Drive với quy ước quản lý tiến độ và đặt tên tệp thống nhất.',
        iconKey: 'users',
      },
      {
        id: 'data-safety',
        title: 'Bảo vệ dữ liệu và an toàn số',
        description:
          'Quản lý tệp tin cẩn trọng, kiểm soát quyền chia sẻ và không đưa thông tin cá nhân nhạy cảm lên nền tảng AI công cộng.',
        iconKey: 'shield',
      },
      {
        id: 'academic-integrity',
        title: 'Liêm chính học thuật',
        description:
          'Tự tư duy trước khi nhờ AI, trích dẫn đúng tài liệu gốc, khai báo minh bạch và chịu trách nhiệm với sản phẩm cuối cùng.',
        iconKey: 'book',
      },
    ],
    aiTableTitle: 'Những người bạn AI đồng hành',
    aiCompanions: [
      {
        name: 'ChatGPT',
        role: 'Trợ lý ngôn ngữ & tư duy học thuật',
        highlight:
          'Hỗ trợ phát triển ý tưởng, xây dựng đề cương bài luận tiếng Anh, phản biện luận điểm, tóm tắt tài liệu và biên tập nội dung ngắn gọn.',
      },
      {
        name: 'Canva AI',
        role: 'Công cụ hỗ trợ thiết kế trực quan',
        highlight:
          'Gợi ý bố cục dọc, phối màu hài hòa và kết hợp văn bản cùng hình ảnh minh họa để hoàn thiện Infographic giáo dục.',
      },
      {
        name: 'Notion AI',
        role: 'Không gian ghi chú & tổ chức kiến thức',
        highlight:
          'Tổng hợp ghi chép học phần, hệ thống hóa kế hoạch học tập và sắp xếp tiến độ các bài thực hành mạch lạc.',
      },
      {
        name: 'Grammarly',
        role: 'Cố vấn ngữ pháp & văn phong tiếng Anh',
        highlight:
          'Rà soát lỗi chính tả, cải thiện độ tự nhiên và độ chuẩn xác học thuật cho các đoạn viết tiếng Anh chuyên ngành.',
      },
      {
        name: 'Gemini',
        role: 'Trợ lý tra cứu & mở rộng góc nhìn',
        highlight:
          'Hỗ trợ tìm hiểu khái niệm mới, đối chiếu thông tin đa chiều và gợi ý cách diễn đạt linh hoạt cho các dự án số.',
      },
    ],
    processTitle: 'Quá trình hoàn thiện Portfolio',
    mostValued: {
      title: 'Điều mình tâm đắc nhất',
      content:
        'Những kiến thức, kỹ năng và trải nghiệm quý giá nhất mình tích lũy được là khả năng kết hợp công nghệ số với tư duy sáng tạo và tinh thần tự chủ. Từ chỗ chỉ xem công nghệ là công cụ tra cứu đơn lẻ, mình đã biết cách biến chúng thành người đồng hành giúp nâng cao chất lượng học tập ngoại ngữ mà vẫn giữ trọn dấu ấn cá nhân.',
    },
    challenges: {
      title: 'Những khó khăn mình đã gặp',
      content:
        'Mình từng gặp không ít thử thách khi làm quen với các công cụ mới, sàng lọc nguồn tài liệu học thuật đáng tin cậy, điều chỉnh sản phẩm AI chưa sát ngôn ngữ tiếng Việt và sắp xếp lại toàn bộ nội dung sao cho cô đọng. Nhờ kiên trì thử nghiệm từng bước, tự rà soát và rút kinh nghiệm sau mỗi chặng, mình đã dần vượt qua và hoàn thiện portfolio này.',
    },
    closingTitle: 'Lời kết',
    closingText:
      'Just like a fresh summer breeze, every new experience brings new energy. Mỗi bài học, mỗi thử thách đều là một cơ hội để mình làm mới bản thân và tiến gần hơn đến phiên bản tốt nhất của chính mình.',
  },

  contact: {
    quote: {
      en: 'Keep your mind fresh, your curiosity alive, and your dreams bright.',
      vi: 'Hãy giữ cho tâm trí luôn tươi mới, sự tò mò luôn sống động và những ước mơ luôn rực rỡ.',
    },
    heading: "LET'S CONNECT",
    email: 'tuemainb@gmail.com',
    facebookUrl: 'https://www.facebook.com/vuanhtuemai',
    facebookLabel: 'facebook.com/vuanhtuemai',
    footerLine:
      'Vũ Anh Tuệ Mai – Ngành Ngôn ngữ Anh – Trường Đại học Ngoại ngữ, ĐHQGHN – MSSV: 26040742.',
  },
};
