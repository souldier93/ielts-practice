import type { MockWritingTask } from './types';

export const MOCK_TEST_3_WRITING_TASKS: MockWritingTask[] = [
  {
    taskNumber: 1,
    minWords: 150,
    suggestedMinutes: 20,
    prompt:
      'The line graph below shows the percentage of electricity generated from renewable sources in four world regions (Europe, South America, North America, and Asia) between 2000 and 2020.',
    instruction:
      'Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
    chart: {
      chartType: 'line',
      title: 'Electricity Generation from Renewable Sources by Region (2000–2020)',
      subtitle: 'Percentage of total electricity produced from renewable energy across four world regions',
      unit: '%',
      categories: ['2000', '2005', '2010', '2015', '2020'],
      maxValue: 50,
      series: [
        { name: 'Europe', color: '#2563eb', values: [15, 20, 25, 34, 45] },
        { name: 'South America', color: '#0f766e', values: [35, 32, 30, 35, 40] },
        { name: 'North America', color: '#dc2626', values: [10, 10, 11, 15, 20] },
        { name: 'Asia', color: '#d97706', values: [5, 6, 8, 10, 15] },
      ],
      tableTitle: 'Bảng số liệu chi tiết tỷ trọng điện tái tạo theo khu vực (%)',
      tableHeaders: ['Region', '2000', '2005', '2010', '2015', '2020'],
      tableRows: [
        ['Europe', 15, 20, 25, 34, 45],
        ['South America', 35, 32, 30, 35, 40],
        ['North America', 10, 10, 11, 15, 20],
        ['Asia', 5, 6, 8, 10, 15],
      ],
    },
    outline: [
      {
        heading: 'Introduction (1 câu)',
        points: [
          'Paraphrase đề bài: biểu đồ đường và bảng thống kê minh họa tỷ lệ điện năng tạo ra từ các nguồn tái tạo ở châu Âu, Nam Mỹ, Bắc Mỹ và châu Á trong giai đoạn 2000–2020.',
        ],
      },
      {
        heading: 'Overview (2 câu — trọng tâm Task Achievement)',
        points: [
          'Xu hướng tổng quát: tất cả bốn khu vực đều có tỷ trọng điện tái tạo cao hơn vào năm 2020 so với năm 2000, trong đó châu Âu ghi nhận tốc độ bứt phá mạnh nhất.',
          'Điểm giao cắt quan trọng nhất: Nam Mỹ dẫn đầu áp đảo suốt thập kỷ đầu nhưng bị châu Âu vượt qua sau năm 2015; Bắc Mỹ và châu Á luôn duy trì ở nhóm thấp hơn dù đều tăng gấp đôi hoặc gấp ba.',
        ],
      },
      {
        heading: 'Body 1 — Hai khu vực dẫn đầu (Europe & South America)',
        points: [
          'Châu Âu tăng gấp ba lần từ 15% (2000) lên 25% (2010), sau đó tăng tốc mạnh đạt 34% (2015) và đứng đầu bảng ở mức 45% năm 2020.',
          'Nam Mỹ khởi đầu cao nhất ở 35% (2000), giảm nhẹ xuống đáy 30% năm 2010 trước khi phục hồi lên 35% (2015) và kết thúc ở 40% năm 2020.',
        ],
      },
      {
        heading: 'Body 2 — Hai khu vực nhóm sau (North America & Asia)',
        points: [
          'Bắc Mỹ đi ngang quanh mức 10–11% suốt giai đoạn 2000–2010, rồi tăng đều lên 15% (2015) và chạm 20% vào năm 2020 (gấp đôi mức ban đầu).',
          'Châu Á có tỷ trọng thấp nhất xuyên suốt 20 năm nhưng tăng gấp ba từ 5% (2000) lên 10% (2015) và tăng tốc lên 15% vào năm 2020.',
        ],
      },
    ],
    sample: {
      band: 'Band 8.0 Sample Report (194 words)',
      paragraphs: [
        'The line graph and table track changes in the share of total electricity produced from renewable energy across Europe, South America, North America, and Asia over the twenty-year period from 2000 to 2020.',
        'Overall, all four regions ended the period with higher proportions of renewable electricity than at the start, with Europe registering the most dramatic expansion. Notably, Europe overtook South America in the final five years to become the leading region, whereas North America and Asia consistently trailed behind at substantially lower levels.',
        'In 2000, South America stood well ahead of its counterparts at 35%, more than double Europe’s figure of 15%. Over the following decade, however, South America experienced a mild decline, dipping to 30% in 2010 before rebounding to 35% in 2015 and reaching 40% by 2020. By contrast, Europe climbed steadily to 25% in 2010 and then accelerated sharply to 34% in 2015 and 45% in 2020, tripling its initial share.',
        'Meanwhile, North America remained largely stagnant between 2000 and 2010 at around 10% to 11%, after which it rose steadily to 20% by 2020. Asia began as the lowest producer at just 5%, progressed slowly to 10% in 2015, and picked up pace to finish at 15%.',
      ],
    },
    analysis: [
      {
        criterion: 'Task Achievement (Band 8.0)',
        comment:
          'Nắm bắt chính xác điểm giao cắt giữa Europe và South America sau mốc 2015, cùng hai quỹ đạo trái ngược (tăng liên tục ở châu Âu vs. hình chữ U ở Nam Mỹ) và giai đoạn đi ngang của Bắc Mỹ.',
      },
      {
        criterion: 'Coherence & Cohesion (Band 8.0)',
        comment:
          'Nhóm rõ ràng 2 khu vực dẫn đầu vào Body 1 và 2 khu vực nhóm dưới vào Body 2, dùng các phép nối so sánh tự nhiên (By contrast, Meanwhile, overtook).',
      },
      {
        criterion: 'Lexical Resource (Band 8.0)',
        comment:
          'Vốn từ miêu tả biến động biểu đồ đường phong phú: overtook, trailed behind, mild decline, dipping to, rebounding to, largely stagnant, picked up pace.',
      },
      {
        criterion: 'Grammatical Range & Accuracy (Band 8.0)',
        comment:
          'Cấu trúc đa dạng với cụm phân từ (dipping to..., tripling its initial share) và mệnh đề quan hệ trạng ngữ (after which it rose...).',
      },
    ],
    phrases: [
      { phrase: 'overtook [X] in the final five years', meaning: 'vượt qua [X] trong năm năm cuối' },
      { phrase: 'consistently trailed behind', meaning: 'liên tục theo sau ở mức thấp hơn' },
      { phrase: 'dipping to [X] before rebounding to [Y]', meaning: 'giảm nhẹ xuống X trước khi phục hồi lên Y' },
      { phrase: 'remained largely stagnant', meaning: 'nhìn chung đi ngang, ít biến động' },
      { phrase: 'tripling its initial share', meaning: 'tăng gấp ba lần tỷ trọng ban đầu' },
    ],
  },
  {
    taskNumber: 2,
    minWords: 250,
    suggestedMinutes: 40,
    prompt:
      'In many parts of the world, physical money is becoming increasingly obsolete as societies move towards fully digital payment systems. While some view this as a positive step towards a more secure and efficient economy, others believe it restricts personal freedom and disproportionately disadvantages vulnerable populations. Discuss both these views and give your own opinion.',
    instruction:
      'Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
    outline: [
      {
        heading: 'Introduction (2 câu)',
        points: [
          'Giới thiệu xu hướng thanh toán không tiền mặt đang thay thế nhanh chóng tiền giấy và tiền xu trên toàn cầu.',
          'Thesis Statement: phân tích lợi ích hiệu quả – minh bạch của thanh toán số so với rủi ro quyền riêng tư và bất bình đẳng xã hội, từ đó ủng hộ mô hình lai (digital-first nhưng vẫn bảo vệ quyền sử dụng tiền mặt hợp pháp).',
        ],
      },
      {
        heading: 'Body 1 — Lợi ích của nền kinh tế số hóa thanh toán',
        points: [
          'Tốc độ, sự tiện lợi và cắt giảm chi phí in ấn, vận chuyển, bảo quản tiền mặt cho cả doanh nghiệp lẫn ngân hàng trung ương.',
          'Minh bạch tài chính: dấu vết giao dịch điện tử giúp hạn chế trốn thuế, rửa tiền và cướp giật tiền mặt ngoài đường.',
        ],
      },
      {
        heading: 'Body 2 — Lo ngại về tự do cá nhân, nhóm yếu thế & lập trường cá nhân',
        points: [
          'Nhóm dễ bị tổn thương: người cao tuổi ít tiếp cận công nghệ, người thu nhập thấp chưa có tài khoản ngân hàng (unbanked), hoặc cư dân vùng hẻo lánh mạng yếu dễ bị gạt ra ngoài lề.',
          'Rủi ro hệ thống & quyền riêng tư: mọi giao dịch bị doanh nghiệp hoặc cơ quan giám sát theo dõi; mất điện/tấn công mạng có thể làm tê liệt giao thương. Do đó, xã hội nên đẩy mạnh thanh toán số nhưng vẫn bắt buộc duy trì tiền mặt như phương án dự phòng.',
        ],
      },
      {
        heading: 'Conclusion (2 câu)',
        points: [
          'Khẳng định thanh toán số mang lại sức bật kinh tế rõ rệt, nhưng một nền kinh tế thực sự bao trùm và an toàn cần duy trì sự song hành giữa công nghệ số và tiền mặt vật lý.',
        ],
      },
    ],
    sample: {
      band: 'Band 8.0 Sample Essay (299 words)',
      paragraphs: [
        'Contactless cards, mobile wallets, and instant bank transfers have rapidly displaced banknotes and coins across much of the globe. Advocates welcome this shift toward a cashless economy for its speed and transparency, whereas critics warn that eliminating physical currency erodes personal autonomy and marginalises vulnerable groups. Although digital finance delivers undeniable efficiency gains, I believe societies should retain legal access to cash alongside modern payment infrastructure.',
        'Supporters of fully digital transactions highlight compelling macroeconomic advantages. Printing, securing, and transporting physical currency consumes billions annually, costs that electronic payments drastically curtail while speeding up checkout lines and cross-border commerce. Equally important is financial transparency: because digital transfers leave verifiable audit trails, tax evasion, bribery, and cash-based street crime become considerably harder to conceal. During public health emergencies or remote shopping booms, contactless systems also keep commerce functioning smoothly.',
        'Nevertheless, the objections raised by privacy advocates and social researchers carry serious weight. First, a strictly cashless model risks excluding elderly citizens, low-income residents without formal bank accounts, and rural communities facing unreliable internet connectivity. Second, abolishing physical cash concentrates unprecedented oversight in the hands of payment processors and governments, raising legitimate fears that individuals could have their spending profiled or accounts frozen arbitrarily. Even purely technical disruptions—such as power grid failures or cyberattacks—can bring an entirely electronic economy to an abrupt standstill.',
        'In conclusion, digital payment systems clearly enhance economic efficiency and curb certain forms of illicit activity, yet completely phasing out cash exposes society to financial exclusion and systemic fragility. The wisest policy is therefore a hybrid approach that promotes accessible digital innovation while legally safeguarding citizens’ right to pay in cash.',
      ],
    },
    analysis: [
      {
        criterion: 'Task Response (Band 8.0)',
        comment:
          'Giải quyết sâu sắc cả hai vế của đề bài (hiệu quả & an ninh kinh tế vs. tự do cá nhân & nhóm yếu thế) rồi đi tới kết luận có chiều sâu chính sách (mô hình lai bảo vệ quyền dùng tiền mặt).',
      },
      {
        criterion: 'Coherence & Cohesion (Band 8.0)',
        comment:
          'Liên kết nội đoạn chặt chẽ nhờ lập luận nhân – quả rõ ràng, chuyển đoạn mượt mà (Nevertheless, First, Second, The wisest policy is therefore...).',
      },
      {
        criterion: 'Lexical Resource (Band 8.0)',
        comment:
          'Từ vựng tài chính – xã hội Band 8+ chính xác: audit trails, drastically curtail, marginalises vulnerable groups, spending profiled, systemic fragility, financial exclusion.',
      },
      {
        criterion: 'Grammatical Range & Accuracy (Band 8.0)',
        comment:
          'Kết hợp tự nhiên đảo ngữ nhẹ (Equally important is...), mệnh đề quan hệ giải thích và cấu trúc song song mạch lạc.',
      },
    ],
    phrases: [
      { phrase: 'verifiable audit trails', meaning: 'dấu vết kiểm toán có thể xác minh' },
      { phrase: 'marginalises vulnerable groups', meaning: 'đẩy các nhóm yếu thế ra bên lề' },
      { phrase: 'bring [X] to an abrupt standstill', meaning: 'làm [X] tê liệt đột ngột' },
      { phrase: 'financial exclusion', meaning: 'tình trạng bị loại trừ khỏi hệ thống tài chính' },
      { phrase: 'systemic fragility', meaning: 'tính dễ tổn thương mang tính hệ thống' },
    ],
  },
];
