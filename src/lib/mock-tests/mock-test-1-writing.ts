import type { MockWritingTask } from './types';

export const MOCK_TEST_1_WRITING_TASKS: MockWritingTask[] = [
  {
    taskNumber: 1,
    minWords: 150,
    suggestedMinutes: 20,
    prompt:
      'The bar chart and table compare the proportion of commuters using three main modes of transport (public transit, private car, and cycling/walking) in four metropolitan cities in 2010 and 2025.',
    instruction:
      'Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
    chart: {
      chartType: 'bar',
      title: 'Share of Commuters Using Public Transit (%) — 2010 vs. 2025',
      subtitle: 'Percentage of daily work trips made by rail, metro, or bus',
      unit: '%',
      categories: ['Amsterdam', 'Singapore', 'Melbourne', 'Toronto'],
      maxValue: 80,
      series: [
        { name: '2010 Public Transit (%)', color: '#64748b', values: [30, 58, 19, 24] },
        { name: '2025 Public Transit (%)', color: '#0f766e', values: [36, 71, 28, 35] },
      ],
      tableHeaders: [
        'City',
        'Year',
        'Public Transit (%)',
        'Private Car (%)',
        'Cycling / Walking (%)',
      ],
      tableRows: [
        ['Amsterdam', '2010', 30, 26, 44],
        ['Amsterdam', '2025', 36, 15, 49],
        ['Singapore', '2010', 58, 34, 8],
        ['Singapore', '2025', 71, 20, 9],
        ['Melbourne', '2010', 19, 73, 8],
        ['Melbourne', '2025', 28, 60, 12],
        ['Toronto', '2010', 24, 67, 9],
        ['Toronto', '2025', 35, 52, 13],
      ],
    },
    outline: [
      {
        heading: 'Introduction (1 câu)',
        points: [
          'Paraphrase đề bài: biểu đồ và bảng đối chiếu tỷ lệ người đi làm sử dụng giao thông công cộng, ô tô cá nhân và đi bộ/xe đạp tại 4 đô thị năm 2010 và 2025.',
        ],
      },
      {
        heading: 'Overview (2 câu — trọng tâm ăn điểm Task Achievement)',
        points: [
          'Xu hướng chung: cả 4 thành phố đều giảm mạnh tỷ lệ dùng ô tô cá nhân, chuyển dịch sang phương tiện công cộng và đi lại chủ động (xe đạp/đi bộ).',
          'Điểm nổi bật nhất: Singapore dẫn đầu tuyệt đối về giao thông công cộng; Amsterdam nổi trội về đi bộ/xe đạp; Melbourne phụ thuộc ô tô cá nhân cao nhất trong cả hai mốc thời gian.',
        ],
      },
      {
        heading: 'Body 1 — Nhóm phụ thuộc giao thông công cộng & xe đạp (Singapore, Amsterdam)',
        points: [
          'Singapore tăng từ 58% lên 71% giao thông công cộng, đồng thời ô tô cá nhân giảm từ 34% xuống 20%.',
          'Amsterdam giữ vị trí số 1 về đi bộ/xe đạp (tăng từ 44% lên 49%) trong khi ô tô giảm mạnh xuống mức thấp nhất toàn bảng (15%).',
        ],
      },
      {
        heading: 'Body 2 — Nhóm phụ thuộc ô tô cá nhân nhưng đang chuyển dịch (Melbourne, Toronto)',
        points: [
          'Melbourne vẫn có tỷ lệ ô tô cao nhất dù giảm 13 điểm phần trăm (73% → 60%); giao thông công cộng tăng từ 19% lên 28%.',
          'Toronto giảm ô tô rõ rệt (67% → 52%), giao thông công cộng vọt từ 24% lên 35% và đi bộ/xe đạp đạt 13%.',
        ],
      },
    ],
    sample: {
      band: 'Band 8.0 Sample Report (192 words)',
      paragraphs: [
        'The bar chart and table illustrate the percentage of urban commuters travelling by public transport, private car, and cycling or walking in Amsterdam, Singapore, Melbourne, and Toronto in 2010 and 2025.',
        'Overall, car dependency declined substantially across all four cities over the fifteen-year span, accompanied by steady gains in public transit and active commuting. Singapore consistently recorded the highest reliance on public transport, Amsterdam led by a wide margin in cycling and walking, whereas Melbourne remained the most car-dominated city in both years.',
        'In 2010, Singapore already saw 58% of commuters using rail or bus services, and this share climbed to 71% by 2025 as private car usage fell sharply from 34% to 20%. By contrast, active travel formed the backbone of commuting in Amsterdam, rising from 44% to nearly half of all work trips (49%), while car use dropped to just 15%—the lowest figure in the dataset—and public transit grew modestly to 36%.',
        'Although private vehicles still accounted for a majority of journeys in Melbourne and Toronto, both cities experienced notable shifts. Car commuting contracted from 73% to 60% in Melbourne and from 67% to 52% in Toronto, lifting public transit usage to 28% and 35% respectively, alongside minor rises in walking and cycling.',
      ],
    },
    analysis: [
      {
        criterion: 'Task Achievement (Band 8.0)',
        comment:
          'Overview súc tích nắm bắt đúng 2 trục xu hướng chính (giảm ô tô ở cả 4 thành phố + đặc trưng riêng của từng nhóm thành phố). Số liệu đối chiếu chính xác cả từ biểu đồ lẫn bảng.',
      },
      {
        criterion: 'Coherence & Cohesion (Band 8.0)',
        comment:
          'Gom nhóm thông minh theo đặc điểm đô thị (Singapore/Amsterdam vs. Melbourne/Toronto) thay vì liệt kê rời rạc từng dòng bảng, tạo mạch so sánh tự nhiên.',
      },
      {
        criterion: 'Lexical Resource (Band 8.0)',
        comment:
          'Sử dụng tự nhiên các cụm từ học thuật chuyên chủ đề đô thị: car dependency, active commuting, led by a wide margin, formed the backbone of, contracted from... to...',
      },
      {
        criterion: 'Grammatical Range & Accuracy (Band 8.0)',
        comment:
          'Kết hợp mượt mà mệnh đề nhượng bộ (Although...), cụm phân từ rút gọn (accompanied by..., lifting...) và chia thì quá khứ nhất quán cho mốc 2010–2025.',
      },
    ],
    phrases: [
      { phrase: 'car dependency declined substantially', meaning: 'sự phụ thuộc vào ô tô giảm đáng kể' },
      { phrase: 'led by a wide margin', meaning: 'dẫn đầu với khoảng cách rất lớn' },
      { phrase: 'active commuting', meaning: 'di chuyển đi làm chủ động (đi bộ/đạp xe)' },
      { phrase: 'accounted for a majority of journeys', meaning: 'chiếm đa số các chuyến đi' },
      { phrase: 'contracted from X to Y', meaning: 'thu hẹp / giảm từ X xuống Y' },
    ],
  },
  {
    taskNumber: 2,
    minWords: 250,
    suggestedMinutes: 40,
    prompt:
      'In many countries, people increasingly live in smaller households or alone rather than in large extended families. What are the main causes of this trend, and is it a positive or negative development overall?',
    instruction:
      'Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
    outline: [
      {
        heading: 'Introduction (2 câu)',
        points: [
          'Giới thiệu xu hướng hộ gia đình thu nhỏ và sống độc thân ngày càng phổ biến trên toàn cầu.',
          'Thesis Statement trả lời đủ 2 câu hỏi của đề: nguyên nhân chính đến từ đô thị hóa/độc lập tài chính, và xu hướng này vừa mang lại quyền tự chủ cá nhân nhưng nhìn chung tiềm ẩn nhiều hệ lụy xã hội và môi trường hơn nếu thiếu chính sách hỗ trợ.',
        ],
      },
      {
        heading: 'Body 1 — Nguyên nhân chính (Causes)',
        points: [
          'Nguyên nhân 1 (Kinh tế & Đô thị hóa): Thanh niên di cư tới các trung tâm tài chính tìm việc làm và học đại học, rời xa đại gia đình ở quê.',
          'Nguyên nhân 2 (Độc lập tài chính & Giá trị văn hóa): Tỷ lệ phụ nữ tham gia lực lượng lao động tăng, kết hôn muộn hơn và đề cao không gian sống riêng tư.',
        ],
      },
      {
        heading: 'Body 2 — Đánh giá Tích cực vs. Tiêu cực (Evaluation & Position)',
        points: [
          'Điểm tích cực thừa nhận (Concession): Tăng tính tự lập, giảm mâu thuẫn thế hệ trong gia đình.',
          'Hệ lụy tiêu cực lớn hơn: Cô đơn ở người cao tuổi khi thiếu chăm sóc trực tiếp; gia tăng áp lực quỹ nhà ở và tiêu thụ năng lượng bình quân đầu người cao hơn (mỗi hộ nhỏ đều cần thiết bị điện, sưởi/điều hòa riêng).',
        ],
      },
      {
        heading: 'Conclusion (2 câu)',
        points: [
          'Tóm tắt nguyên nhân kinh tế - xã hội và khẳng định lại quan điểm: lợi ích cá nhân là có thật nhưng tổng thể nghiêng về thách thức dài hạn, đòi hỏi mô hình cộng đồng và nhà ở linh hoạt.',
        ],
      },
    ],
    sample: {
      band: 'Band 8.0 Sample Essay (294 words)',
      paragraphs: [
        'Across both industrialised and rapidly developing nations, the traditional multi-generational household is steadily giving way to nuclear families and single-person dwellings. This shift is primarily propelled by urban labour mobility and rising financial independence, and while it offers welcome personal autonomy, I believe its broader social and environmental drawbacks outweigh the advantages.',
        'Two structural forces explain why smaller households have become the norm. First, modern economies concentrate higher education and specialised employment in dense metropolitan hubs, compelling young adults to relocate far from their parents’ hometowns. Second, expanding career opportunities—particularly for women—have made it economically feasible to postpone marriage and rent independent apartments rather than remaining within an extended family unit out of necessity. Cultural attitudes have evolved in tandem, with younger generations placing greater emphasis on privacy and self-determination.',
        'Admittedly, living independently brings tangible benefits: young adults develop practical resilience, and families often experience fewer inter-generational conflicts over lifestyle or child-rearing. Nevertheless, the collective consequences are deeply concerning. Socially, the erosion of extended-family support networks leaves elderly citizens vulnerable to chronic loneliness and forces working parents to spend heavily on formal childcare. Environmentally and economically, smaller households are far less resource-efficient: two people living in separate studio flats consume substantially more electricity, heating, appliances, and urban land per capita than they would under a shared roof, intensifying housing shortages and carbon emissions.',
        'In conclusion, economic migration and personal financial empowerment have reshaped household sizes worldwide. Although smaller living arrangements grant greater individual freedom, the accompanying rise in social isolation, care burdens, and environmental strain makes this trend a predominantly negative development unless cities invest in affordable co-living and community care networks.',
      ],
    },
    analysis: [
      {
        criterion: 'Task Response (Band 8.0)',
        comment:
          'Trả lời cân bằng và trực diện cả 2 phần câu hỏi ("main causes" ở Body 1 và đánh giá "positive or negative overall" ở Body 2) với lập trường rõ ràng xuyên suốt từ Mở bài đến Kết bài.',
      },
      {
        criterion: 'Coherence & Cohesion (Band 8.0)',
        comment:
          'Mỗi đoạn thân bài mở bằng Topic Sentence khái quát, phát triển ý theo cặp cấu trúc rõ ràng (First / Second; Socially / Environmentally) không dùng từ nối rập khuôn.',
      },
      {
        criterion: 'Lexical Resource (Band 8.0)',
        comment:
          'Collocations học thuật chuẩn xác và tự nhiên: urban labour mobility, in tandem, tangible benefits, chronic loneliness, resource-efficient, per capita.',
      },
      {
        criterion: 'Grammatical Range & Accuracy (Band 8.0)',
        comment:
          'Kiểm soát chắc chắn mệnh đề nhượng bộ (Admittedly..., Nevertheless...), câu điều kiện kết thúc (unless cities invest...) và cấu trúc so sánh.',
      },
    ],
    phrases: [
      { phrase: 'urban labour mobility', meaning: 'sự dịch chuyển lao động về đô thị' },
      { phrase: 'evolve in tandem', meaning: 'phát triển song song cùng lúc' },
      { phrase: 'tangible benefits', meaning: 'những lợi ích rõ rệt, hữu hình' },
      { phrase: 'chronic loneliness', meaning: 'tình trạng cô đơn kéo dài' },
      { phrase: 'resource-efficient', meaning: 'sử dụng tài nguyên hiệu quả, tiết kiệm' },
    ],
  },
];
