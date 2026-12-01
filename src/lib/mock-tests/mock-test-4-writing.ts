import type { MockWritingTask } from './types';

export const MOCK_TEST_4_WRITING_TASKS: MockWritingTask[] = [
  {
    taskNumber: 1,
    minWords: 150,
    suggestedMinutes: 20,
    prompt:
      'The line graph and table below show the percentage of households in owned and rented accommodation in England and Wales between 1918 and 2011.',
    instruction:
      'Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
    chart: {
      chartType: 'line',
      title: 'Households in Owned vs. Rented Accommodation — England & Wales (1918–2011)',
      subtitle: 'Percentage of total households by housing tenure across census years',
      unit: '%',
      categories: ['1918', '1939', '1953', '1961', '1971', '1981', '1991', '2001', '2011'],
      maxValue: 90,
      series: [
        { name: 'Owned (%)', color: '#0f766e', values: [23, 32, 32, 42, 50, 60, 68, 69, 64] },
        { name: 'Rented (%)', color: '#64748b', values: [77, 68, 68, 58, 50, 40, 32, 31, 36] },
      ],
      tableTitle: 'Bảng tỷ lệ hộ gia đình sở hữu nhà và thuê nhà tại Anh & xứ Wales (%)',
      tableHeaders: ['Year', 'Owned (%)', 'Rented (%)'],
      tableRows: [
        ['1918', 23, 77],
        ['1939', 32, 68],
        ['1953', 32, 68],
        ['1961', 42, 58],
        ['1971', 50, 50],
        ['1981', 60, 40],
        ['1991', 68, 32],
        ['2001', 69, 31],
        ['2011', 64, 36],
      ],
    },
    outline: [
      {
        heading: 'Introduction (1 câu)',
        points: [
          'Paraphrase đề bài: biểu đồ đường và bảng thống kê cho thấy sự biến đổi tỷ lệ hộ gia đình sống trong nhà sở hữu so với nhà thuê tại Anh và xứ Wales từ năm 1918 đến 2011.',
        ],
      },
      {
        heading: 'Overview (2 câu — trọng tâm Task Achievement)',
        points: [
          'Xu hướng đảo chiều rõ rệt trong gần một thế kỷ: tỷ lệ sở hữu nhà tăng mạnh từ mức thiểu số lên đa số áp đảo, phản chiếu sự sụt giảm tương ứng của nhà thuê.',
          'Hai mốc bản lề: năm 1971 hai nhóm cân bằng đúng 50%–50%, và năm 2001 tỷ lệ sở hữu đạt đỉnh 69% trước khi đảo chiều giảm nhẹ lần đầu vào năm 2011.',
        ],
      },
      {
        heading: 'Body 1 — Giai đoạn 1918–1971 (Nhà thuê chiếm ưu thế đến điểm cân bằng)',
        points: [
          'Năm 1918, gần 4/5 hộ gia đình đi thuê nhà (77%) trong khi chỉ 23% sở hữu nhà.',
          'Tỷ lệ sở hữu tăng lên 32% năm 1939, giữ nguyên đến 1953, rồi tăng nhanh lên 42% (1961) và chạm đúng ngưỡng cân bằng 50%–50% vào năm 1971.',
        ],
      },
      {
        heading: 'Body 2 — Giai đoạn 1971–2011 (Sở hữu nhà vượt trội, đạt đỉnh và điều chỉnh)',
        points: [
          'Từ 1971 đến 1991, tỷ lệ sở hữu vọt lên 60% (1981) rồi 68% (1991), đẩy tỷ lệ đi thuê xuống còn 32%.',
          'Đạt đỉnh 69% vào năm 2001 (thuê nhà chạm đáy 31%), sau đó xu hướng dài hạn lần đầu đảo ngược khi tỷ lệ sở hữu hạ xuống 64% và đi thuê nhích lại 36% năm 2011.',
        ],
      },
    ],
    sample: {
      band: 'Band 8.0 Sample Report (191 words)',
      paragraphs: [
        'The line graph and table illustrate changes in the proportion of households living in owned versus rented accommodation in England and Wales over a 93-year period from 1918 to 2011.',
        'Overall, housing tenure underwent a dramatic reversal across the twentieth century, with homeownership climbing steadily from a small minority to a clear majority before declining slightly at the end of the timeframe. The two categories reached parity in 1971, while homeownership peaked thirty years later in 2001.',
        'In 1918, renting dominated the housing landscape, accounting for 77% of households compared with just 23% who owned their homes. Ownership rose to 32% by 1939 and remained completely unchanged through 1953, leaving rented housing at 68%. Thereafter, homeownership expanded rapidly, climbing ten percentage points to 42% in 1961 and drawing level with renting at exactly 50% each in 1971.',
        'During the next two decades, owned accommodation surged past renting, reaching 60% in 1981 and 68% in 1991, before peaking at 69% in 2001 when renting hit its lowest point of 31%. In the final decade, however, this long-standing trend reversed for the first time, with homeownership falling to 64% and renting rebounding to 36% by 2011.',
      ],
    },
    analysis: [
      {
        criterion: 'Task Achievement (Band 8.0)',
        comment:
          'Xác định chuẩn xác tất cả điểm chuyển ngoặt quan trọng nhất của đồ thị: giai đoạn phẳng 1939–1953, điểm giao 50%–50% năm 1971, đỉnh 69% năm 2001 và nhịp đảo chiều đầu tiên năm 2011.',
      },
      {
        criterion: 'Coherence & Cohesion (Band 8.0)',
        comment:
          'Phân đoạn rành mạch tại mốc lịch sử 1971 giúp người đọc theo dõi sự đảo chiều tỷ lệ sở hữu – đi thuê cực kỳ mạch lạc mà không bị lặp thông tin hai chiều.',
      },
      {
        criterion: 'Lexical Resource (Band 8.0)',
        comment:
          'Từ vựng chuyên đề nhà ở và xu hướng chính xác: housing tenure, underwent a dramatic reversal, reached parity, drawing level with, long-standing trend, rebounding to.',
      },
      {
        criterion: 'Grammatical Range & Accuracy (Band 8.0)',
        comment:
          'Đa dạng cấu trúc câu phức: cụm with + N + V-ing, mệnh đề quan hệ thời gian (when renting hit...), và kiểm soát chặt thì quá khứ đơn.',
      },
    ],
    phrases: [
      { phrase: 'underwent a dramatic reversal', meaning: 'trải qua sự đảo ngược mạnh mẽ' },
      { phrase: 'reached parity', meaning: 'đạt trạng thái ngang bằng nhau' },
      { phrase: 'drawing level with', meaning: 'vươn lên ngang bằng với' },
      { phrase: 'remained completely unchanged', meaning: 'hoàn toàn không thay đổi' },
      { phrase: 'hit its lowest point', meaning: 'chạm mức thấp nhất' },
    ],
  },
  {
    taskNumber: 2,
    minWords: 250,
    suggestedMinutes: 40,
    prompt:
      'Some people think that the best way to reduce crime is to give longer prison sentences. Others, however, believe there are better alternative ways of reducing crime. Discuss both views and give your own opinion.',
    instruction:
      'Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
    outline: [
      {
        heading: 'Introduction (2 câu)',
        points: [
          'Giới thiệu tranh luận trong chính sách hình sự: tăng mức án tù dài hơn vs. đầu tư vào các biện pháp thay thế nhằm giảm tỷ lệ tội phạm.',
          'Thesis Statement: dù án tù dài vẫn cần thiết để cách ly tội phạm bạo lực nghiêm trọng, các giải pháp phòng ngừa và cải tạo tái hòa nhập hiệu quả hơn nhiều trong việc giảm tái phạm lâu dài.',
        ],
      },
      {
        heading: 'Body 1 — Quan điểm ủng hộ án tù dài hơn',
        points: [
          'Tính cách ly (incapacitation): giữ những đối tượng đặc biệt nguy hiểm tránh xa xã hội trong thời gian dài, bảo vệ an toàn cộng đồng.',
          'Tính răn đe (deterrence) & công lý: hình phạt nặng gửi thông điệp rõ ràng, nhưng bằng chứng tội phạm học chỉ ra rằng phần lớn tội phạm ít tính toán độ dài bản án trước khi gây án, và nhà tù quá tải đôi khi trở thành "trường học tội phạm".',
        ],
      },
      {
        heading: 'Body 2 — Các giải pháp thay thế & quan điểm cá nhân',
        points: [
          'Cải tạo và đào tạo nghề (rehabilitation): cung cấp học nghề, điều trị tâm lý/cai nghiện và hỗ trợ việc làm sau khi mãn hạn giúp giảm mạnh tỷ lệ tái phạm (như mô hình Na Uy).',
          'Phòng ngừa từ gốc: nâng cao chất lượng giáo dục, tạo cơ hội kinh tế ở khu vực khó khăn và lao động công ích cho tội nhẹ giúp giải quyết nguyên nhân gốc rễ đồng thời tiết kiệm ngân sách công.',
        ],
      },
      {
        heading: 'Conclusion (2 câu)',
        points: [
          'Tóm lược hai cách tiếp cận và tái khẳng định cần giữ án tù nghiêm khắc cho tội bạo lực nặng nhưng ưu tiên cải tạo và phòng ngừa xã hội làm trụ cột giảm tội phạm bền vững.',
        ],
      },
    ],
    sample: {
      band: 'Band 8.0 Sample Essay (295 words)',
      paragraphs: [
        'Determining how best to curb criminal behaviour remains a central dilemma for governments worldwide. While advocates of tougher sentencing maintain that longer prison terms keep communities safer, others argue that preventative and rehabilitative strategies are far more effective. Although lengthy incarceration remains indispensable for serious violent offenders, I believe alternative measures that address the root causes of crime achieve superior long-term reductions in offending.',
        'Those who favour harsher prison sentences rely on two core principles: incapacitation and deterrence. Removing repeat or violent offenders from public spaces for extended periods undeniably prevents them from committing further offences during their incarceration and reassures victims that justice has been served. In theory, the prospect of losing decades of liberty should also discourage prospective lawbreakers. In practice, however, criminological evidence suggests that many offences are committed impulsively or under financial desperation, meaning longer sentences rarely deter first-time offenders while exposing minor lawbreakers to hardened criminal networks inside overcrowded prisons.',
        'Conversely, alternative approaches target both prevention and reintegration. Investing in quality schooling, youth mentoring, and stable employment in disadvantaged neighbourhoods tackles the poverty and marginalisation that frequently drive young people toward illegal activity. For those who do offend, non-custodial options such as community service, restorative justice, and addiction treatment—paired with vocational training inside correctional facilities—consistently yield lower reoffending rates than purely punitive regimes. Countries such as Norway, which prioritise rehabilitation over prolonged punishment, record among the lowest recidivism rates in the developed world.',
        'In conclusion, extended imprisonment plays a necessary protective role in cases of grave violence, yet it fails to solve the underlying drivers of crime. A balanced justice system that invests primarily in education, economic opportunity, and structured rehabilitation offers a far more humane and durable solution.',
      ],
    },
    analysis: [
      {
        criterion: 'Task Response (Band 8.0)',
        comment:
          'Phân tích cân xứng cả 2 luồng lập luận (cách ly & răn đe vs. phòng ngừa & tái hòa nhập), có đối chiếu thực tế tội phạm học (Norway recidivism rates) và lập trường cá nhân sắc nét.',
      },
      {
        criterion: 'Coherence & Cohesion (Band 8.0)',
        comment:
          'Mỗi đoạn tập trung 1 trục lập luận rõ ràng, chuyển ý sắc bén (In theory... In practice, however...; Conversely...).',
      },
      {
        criterion: 'Lexical Resource (Band 8.0)',
        comment:
          'Hệ thống từ vựng pháp lý – xã hội học thuật chuẩn Band 8+: incapacitation, deterrence, non-custodial options, restorative justice, recidivism rates, purely punitive regimes.',
      },
      {
        criterion: 'Grammatical Range & Accuracy (Band 8.0)',
        comment:
          'Cấu trúc câu đa dạng và chặt chẽ: danh động từ làm chủ ngữ (Determining..., Removing..., Investing...), cụm nhượng bộ và câu chèn mệnh đề giải thích.',
      },
    ],
    phrases: [
      { phrase: 'incapacitation and deterrence', meaning: 'tính cách ly và tính răn đe' },
      { phrase: 'non-custodial options', meaning: 'các biện pháp hình phạt không giam giữ' },
      { phrase: 'restorative justice', meaning: 'công lý phục hồi (bồi thường và hòa giải)' },
      { phrase: 'recidivism rates', meaning: 'tỷ lệ tái phạm tội' },
      { phrase: 'hardened criminal networks', meaning: 'mạng lưới tội phạm chuyên nghiệp/cộm cán' },
    ],
  },
];
