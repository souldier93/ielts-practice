import type { MockWritingTask } from './types';

export const MOCK_TEST_2_WRITING_TASKS: MockWritingTask[] = [
  {
    taskNumber: 1,
    minWords: 150,
    suggestedMinutes: 20,
    prompt:
      'The bar chart below shows the percentage of electricity generated from renewable energy sources in four Nordic countries (Iceland, Norway, Sweden, and Finland) in 2010, 2015, and 2020.',
    instruction:
      'Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
    chart: {
      chartType: 'bar',
      title: 'Electricity Generated from Renewable Sources (%) — 2010 to 2020',
      subtitle: 'Share of total national electricity output in four Nordic nations',
      unit: '%',
      categories: ['2010', '2015', '2020'],
      maxValue: 60,
      series: [
        { name: 'Iceland', color: '#0284c7', values: [20, 35, 55] },
        { name: 'Norway', color: '#0f766e', values: [15, 25, 40] },
        { name: 'Sweden', color: '#d97706', values: [8, 18, 32] },
        { name: 'Finland', color: '#dc2626', values: [5, 12, 20] },
      ],
      tableTitle: 'Bảng số liệu chi tiết tỷ trọng điện tái tạo (% tổng sản lượng điện)',
      tableHeaders: ['Country', '2010 (%)', '2015 (%)', '2020 (%)', '10-Year Change'],
      tableRows: [
        ['Iceland', 20, 35, 55, '+35 pp'],
        ['Norway', 15, 25, 40, '+25 pp'],
        ['Sweden', 8, 18, 32, '+24 pp'],
        ['Finland', 5, 12, 20, '+15 pp'],
      ],
    },
    outline: [
      {
        heading: 'Introduction (1 câu)',
        points: [
          'Paraphrase đề bài: biểu đồ cột và bảng so sánh tỷ lệ điện sản xuất từ năng lượng tái tạo tại Iceland, Na Uy, Thụy Điển và Phần Lan vào các năm 2010, 2015 và 2020.',
        ],
      },
      {
        heading: 'Overview (2 câu — trọng tâm Task Achievement)',
        points: [
          'Xu hướng chung: cả 4 quốc gia Bắc Âu đều ghi nhận mức tăng trưởng mạnh mẽ và liên tục suốt thập kỷ 2010–2020.',
          'Thứ hạng không thay đổi ở cả 3 mốc thời gian: Iceland luôn dẫn đầu với khoảng cách lớn, tiếp theo lần lượt là Na Uy, Thụy Điển và Phần Lan, dù Thụy Điển và Phần Lan tăng gấp bốn lần so với điểm xuất phát.',
        ],
      },
      {
        heading: 'Body 1 — Hai quốc gia dẫn đầu (Iceland & Norway)',
        points: [
          'Iceland tăng mạnh nhất về điểm phần trăm: từ 20% (2010) lên 35% (2015) và chạm 55% vào năm 2020 (tăng 35 điểm phần trăm).',
          'Na Uy bám sát ở vị trí thứ hai, tăng đều từ 15% lên 25% và đạt 40% năm 2020.',
        ],
      },
      {
        heading: 'Body 2 — Hai quốc gia tăng tốc mạnh từ nền thấp (Sweden & Finland)',
        points: [
          'Thụy Điển xuất phát chỉ 8% năm 2010 nhưng tăng gấp bốn lần lên 32% vào năm 2020 (sau khi đạt 18% năm 2015), thu hẹp đáng kể khoảng cách với Na Uy.',
          'Phần Lan giữ tỷ lệ thấp nhất suốt giai đoạn nhưng cũng tăng bốn lần từ 5% lên 12% rồi 20% năm 2020.',
        ],
      },
    ],
    sample: {
      band: 'Band 8.0 Sample Report (188 words)',
      paragraphs: [
        'The bar chart and accompanying table compare the proportion of total electricity produced from renewable sources in Iceland, Norway, Sweden, and Finland across three years: 2010, 2015, and 2020.',
        'Overall, renewable electricity generation expanded steadily across all four nations throughout the decade, with the ranking among them remaining unchanged in every surveyed year. Iceland consistently generated the highest share, whereas Finland recorded the lowest figures, even though Sweden and Finland both achieved a fourfold increase over the ten-year period.',
        'In 2010, Iceland led the group at 20%, followed by Norway at 15%. Over the next five years, both countries accelerated their transition, climbing to 35% and 25% respectively in 2015. By 2020, Iceland had surpassed the halfway mark at 55%—an overall gain of 35 percentage points—while Norway reached 40%.',
        'Starting from much smaller bases, Sweden and Finland experienced equally impressive relative growth. Sweden rose from just 8% in 2010 to 18% in 2015 before jumping to 32% by 2020, narrowing the gap with Norway to eight percentage points. Finland followed a parallel trajectory, quadrupling from 5% to 20% over the decade.',
      ],
    },
    analysis: [
      {
        criterion: 'Task Achievement (Band 8.0)',
        comment:
          'Overview nêu rõ cả xu hướng tăng đồng đều lẫn thứ hạng bất biến, đồng thời làm nổi bật cả mức tăng tuyệt đối (Iceland +35 điểm %) lẫn mức tăng tương đối (gấp 4 lần ở Thụy Điển và Phần Lan).',
      },
      {
        criterion: 'Coherence & Cohesion (Band 8.0)',
        comment:
          'Chia hai đoạn thân bài theo nhóm dẫn đầu (Iceland, Norway) và nhóm bứt tốc từ nền thấp (Sweden, Finland) giúp tránh lối liệt kê đơn điệu theo từng năm.',
      },
      {
        criterion: 'Lexical Resource (Band 8.0)',
        comment:
          'Dùng chính xác các thuật ngữ miêu tả số liệu học thuật: fourfold increase, surpassed the halfway mark, percentage points, narrowing the gap, parallel trajectory, quadrupling.',
      },
      {
        criterion: 'Grammatical Range & Accuracy (Band 8.0)',
        comment:
          'Kết hợp mượt mà mệnh đề nhượng bộ (even though...), cụm phân từ hiện tại (Starting from..., narrowing...) và thì quá khứ hoàn thành (had surpassed) để nhấn mạnh mốc 2020.',
      },
    ],
    phrases: [
      { phrase: 'achieved a fourfold increase', meaning: 'đạt mức tăng gấp bốn lần' },
      { phrase: 'surpassed the halfway mark', meaning: 'vượt mốc quá nửa (50%)' },
      { phrase: 'percentage points', meaning: 'điểm phần trăm (hiệu số giữa hai tỷ lệ %)' },
      { phrase: 'narrowing the gap with', meaning: 'thu hẹp khoảng cách với' },
      { phrase: 'followed a parallel trajectory', meaning: 'đi theo quỹ đạo tương đồng' },
    ],
  },
  {
    taskNumber: 2,
    minWords: 250,
    suggestedMinutes: 40,
    prompt:
      'Some people think that the most effective way to reduce traffic congestion in cities is to make public transport free. Others believe that charging drivers a heavy fee for entering city centres is a better solution. Discuss both these views and give your own opinion.',
    instruction:
      'Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
    outline: [
      {
        heading: 'Introduction (2 câu)',
        points: [
          'Paraphrase vấn đề ùn tắc giao thông đô thị và hai giải pháp tranh luận: miễn phí giao thông công cộng vs. thu phí cao khi lái xe vào trung tâm.',
          'Thesis Statement: phân tích cả hai góc nhìn và nêu quan điểm cá nhân — thu phí vào nội đô có hiệu quả giảm xe ngay lập tức hơn, nhưng chỉ thực sự công bằng và bền vững khi nguồn thu đó được tái đầu tư để nâng chất lượng và trợ giá giao thông công cộng.',
        ],
      },
      {
        heading: 'Body 1 — Quan điểm 1: Miễn phí giao thông công cộng',
        points: [
          'Lập luận ủng hộ: xóa bỏ rào cản tài chính cho người thu nhập thấp và sinh viên, khuyến khích chuyển sang xe buýt/tàu điện (ví dụ Tallinn ở Estonia hay Luxembourg).',
          'Hạn chế thực tế: người lái ô tô cá nhân thường coi trọng sự tiện lợi, tốc độ và độ đúng giờ hơn là giá vé; đồng thời ngân sách vận hành bị thiếu hụt có thể làm giảm chất lượng bảo trì.',
        ],
      },
      {
        heading: 'Body 2 — Quan điểm 2: Thu phí cao khi lái xe vào trung tâm (và quan điểm cá nhân)',
        points: [
          'Lập luận ủng hộ: cơ chế "congestion pricing" (như London, Singapore, Stockholm) tác động trực tiếp vào chi phí sử dụng xe cá nhân, giảm ngay 15–30% lưu lượng giờ cao điểm và khí thải.',
          'Quan điểm tổng hợp: bản thân việc thu phí có thể gây bất công nếu thiếu phương án thay thế, nên giải pháp tối ưu là kết hợp phí nội đô với việc rót trực tiếp doanh thu vào mở rộng mạng lưới tàu điện/xe buýt giá rẻ và đúng giờ.',
        ],
      },
      {
        heading: 'Conclusion (2 câu)',
        points: [
          'Tóm lược hai chính sách và khẳng định mô hình "đẩy - kéo" kết hợp thu phí nội đô và nâng cấp trợ giá vận tải công cộng mới giải quyết tận gốc ùn tắc đô thị.',
        ],
      },
    ],
    sample: {
      band: 'Band 8.0 Sample Essay (296 words)',
      paragraphs: [
        'As urban populations swell, severe traffic congestion has become one of the most stubborn challenges facing municipal governments. While some argue that abolishing public transit fares is the best remedy, others contend that imposing steep congestion charges on motorists entering city centres yields stronger results. In my view, road pricing is the more decisive deterrent against private car use, provided its revenues are ring-fenced to upgrade and subsidise public transport.',
        'Proponents of fare-free transit rightly emphasise accessibility and social equity. Removing ticket costs relieves financial pressure on low-income commuters and removes the psychological friction of boarding a bus or tram for short urban errands. Experience in cities such as Tallinn and Luxembourg confirms that free transit boosts total ridership. However, transport surveys consistently show that fare-free schemes primarily attract people who previously walked or cycled rather than committed motorists. Drivers rarely abandon their cars simply to save a modest ticket price if buses remain slow, overcrowded, or infrequent, and removing fare revenue can deprive networks of funds needed for expansion.',
        'By contrast, levying a substantial fee on vehicles entering downtown zones directly addresses the root cause of gridlock: the underpriced use of scarce road space. Cities such as London, Stockholm, and Singapore have demonstrated that congestion pricing cuts peak-hour traffic volumes by fifteen to thirty percent almost immediately while curbing urban air pollution. Crucially, rather than acting merely as a punitive tax, these charges generate a dedicated funding stream that authorities can reinvest into faster bus lanes, reliable rail frequencies, and discounted passes for essential workers.',
        'In conclusion, although free public transport broadens mobility for existing non-drivers, it is insufficient on its own to persuade car owners off the road. Combining city-centre congestion fees with targeted investment in reliable, affordable transit offers the most practical and equitable path to freer-flowing cities.',
      ],
    },
    analysis: [
      {
        criterion: 'Task Response (Band 8.0)',
        comment:
          'Thảo luận đầy đủ, khách quan cả hai luồng quan điểm kèm ví dụ thực tế (Tallinn, Luxembourg, London, Stockholm, Singapore) và trình bày rõ lập trường cá nhân có sắc thái xuyên suốt bài.',
      },
      {
        criterion: 'Coherence & Cohesion (Band 8.0)',
        comment:
          'Mạch lập luận chuyển tự nhiên từ đánh giá ưu – nhược điểm của giải pháp miễn phí sang lý giải tại sao phí nội đô giải quyết đúng gốc rễ và tạo nguồn lực cho vận tải công cộng.',
      },
      {
        criterion: 'Lexical Resource (Band 8.0)',
        comment:
          'Từ vựng chuyên ngành quy hoạch giao thông tự nhiên, chính xác: ring-fenced, psychological friction, committed motorists, scarce road space, peak-hour traffic volumes, punitive tax.',
      },
      {
        criterion: 'Grammatical Range & Accuracy (Band 8.0)',
        comment:
          'Sử dụng linh hoạt mệnh đề điều kiện (provided its revenues are...), cụm động từ phân từ (Removing..., Combining...) và câu phức đa mệnh đề không sai lỗi ngữ pháp.',
      },
    ],
    phrases: [
      { phrase: 'ring-fenced to upgrade', meaning: 'được khoanh vùng ngân sách riêng để nâng cấp' },
      { phrase: 'committed motorists', meaning: 'những người quen và gắn chặt với việc lái ô tô cá nhân' },
      { phrase: 'address the root cause of gridlock', meaning: 'giải quyết tận gốc nguyên nhân tắc nghẽn giao thông' },
      { phrase: 'scarce road space', meaning: 'diện tích mặt đường khan hiếm' },
      { phrase: 'dedicated funding stream', meaning: 'nguồn tài chính chuyên biệt' },
    ],
  },
];
