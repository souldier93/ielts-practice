import type { MockReadingPassage } from './types';

export const MOCK_TEST_1_READING_PASSAGES: MockReadingPassage[] = [
  // =========================================================================
  // PASSAGE 1 (Questions 1–13): The Forgotten Craft of Dry-Stone Walling
  // =========================================================================
  {
    passageNumber: 1,
    title: 'Passage 1: The Forgotten Craft of Dry-Stone Walling',
    subtitle:
      'How mortar-free agricultural boundaries shaped rural landscapes and are finding renewed ecological relevance',
    paragraphs: [
      {
        id: 'A',
        text: 'Across upland Britain, Ireland, and parts of the Mediterranean, thousands of kilometres of field boundaries stand without a single gram of cement or lime mortar. Built solely by interlocking irregular local rocks under gravity and friction, dry-stone walls have endured fierce Atlantic gales and freeze-thaw cycles for centuries. In Yorkshire alone, agricultural surveys estimate more than 8,000 kilometres of these structures still divide sheep pastures, some dating back to the parliamentary enclosure movements of the late eighteenth century.',
      },
      {
        id: 'B',
        text: 'At first glance, assembling a wall without binding material appears precarious, yet the engineering behind a well-built dry-stone wall is remarkably disciplined. A traditional wall begins with a shallow foundation trench lined with large flat stones called footings. Above this base, builders construct two parallel outer faces that taper gently inward as they rise—a slope known as the batter—so the wall is wider at the ground than at the top. The hollow cavity between the two faces is packed tightly with small angular fragments called hearting, which prevents the outer stones from tipping inward.',
      },
      {
        id: 'C',
        text: 'Equally critical to long-term stability are through-stones: elongated slabs placed horizontally across the full width of the wall at regular intervals of roughly one metre. By tying the front and rear faces together, through-stones stop the two sides from bowing outward under soil pressure or livestock rubbing against them. Finally, the crest is sealed with heavy vertical coping stones wedged tightly side by side, whose combined weight locks the entire masonry course beneath.',
      },
      {
        id: 'D',
        text: 'Paradoxically, the absence of mortar is precisely what enables dry-stone walls to outlast many modern brick structures in exposed mountain terrain. Cement mortar is rigid; when winter frost expands moisture trapped inside a cemented wall, cracks propagate rapidly until whole sections shear off. By contrast, a dry-stone wall acts as a flexible, self-draining barrier. Rainwater percolates harmlessly through the tiny gaps between stones, and minor ground settlement causes individual rocks to shift slightly and resettle rather than fracture.',
      },
      {
        id: 'E',
        text: 'During the second half of the twentieth century, however, the craft suffered steep decline. Mechanised farming favoured larger fields for wide tractors, prompting landowners to dismantle older boundaries, while barbed-wire fencing offered a cheaper, faster alternative to hiring skilled wallers. By the 1980s, organisations such as the Dry Stone Walling Association warned that the average age of professional craftsmen exceeded fifty-five and that decades of regional stone-working knowledge risked disappearing.',
      },
      {
        id: 'F',
        text: 'Over the past fifteen years, dry-stone walling has experienced an unexpected revival driven by both conservation science and climate adaptation. Ecologists have documented that the narrow crevices inside mortar-free walls create vital microhabitats for lichens, ferns, solitary bees, and small mammals such as stoats and hedgehogs—species that wire fences cannot shelter. Meanwhile, hydrological trials in upland catchments show that strategically restored dry-stone walls slow surface runoff during extreme storms, reducing downstream flood peaks without blocking natural drainage. Supported by agri-environment grants and accredited apprenticeship programmes, a younger generation of craftspeople is now rebuilding walls that serve simultaneously as cultural heritage and living ecological infrastructure.',
      },
    ],
    groups: [
      {
        id: 'r-p1-g1',
        type: 'select',
        title: 'Questions 1–6: True / False / Not Given',
        instructions:
          'Do the following statements agree with the information given in Passage 1? Choose TRUE, FALSE, or NOT GIVEN.',
        tip: 'Với dạng True/False/Not Given, tách câu đề thành 2–3 mảnh ý nhỏ. Chỉ chọn FALSE khi bài đọc nói NGƯỢC LẠI trực tiếp; chọn NOT GIVEN khi bài không hề nhắc đến mối so sánh hoặc chi tiết đó.',
        options: [
          { value: 'TRUE', label: 'TRUE' },
          { value: 'FALSE', label: 'FALSE' },
          { value: 'NOT GIVEN', label: 'NOT GIVEN' },
        ],
        questions: [
          {
            id: 'r-1',
            number: 1,
            prompt: 'Dry-stone walls in upland Britain rely on small quantities of lime mortar to withstand strong winds.',
            answer: 'FALSE',
            explanation: 'Đoạn A khẳng định tường đá khô đứng vững mà hoàn toàn không dùng dù chỉ một gam xi măng hay vữa vôi.',
            keywords: ['lime mortar', 'withstand strong winds'],
            paraphrase: [['strong winds', 'fierce Atlantic gales']],
            trap: 'Câu hỏi dùng cụm "small quantities" để đánh lừa, nhưng bài đọc nói rõ "without a single gram of cement or lime mortar".',
            evidence: {
              ref: 'A',
              quote: 'thousands of kilometres of field boundaries stand without a single gram of cement or lime mortar.',
            },
          },
          {
            id: 'r-2',
            number: 2,
            prompt: 'A properly constructed dry-stone wall is narrower at its upper edge than at its base.',
            answer: 'TRUE',
            explanation: 'Đoạn B mô tả hai mặt tường thu hẹp dần vào trong khi xây lên cao nên chân tường rộng hơn đỉnh tường.',
            keywords: ['narrower at its upper edge', 'base'],
            paraphrase: [['narrower at its upper edge than at its base', 'wider at the ground than at the top']],
            evidence: {
              ref: 'B',
              quote: 'two parallel outer faces that taper gently inward as they rise—a slope known as the batter—so the wall is wider at the ground than at the top.',
            },
          },
          {
            id: 'r-3',
            number: 3,
            prompt: 'Through-stones must always be imported from distant quarries to match the wall’s thickness.',
            answer: 'NOT GIVEN',
            explanation: 'Đoạn C nói về kích thước và vai trò của through-stones nhưng không hề đề cập chúng phải nhập từ mỏ đá ở xa hay lấy tại chỗ.',
            keywords: ['through-stones', 'imported', 'distant quarries'],
            trap: 'Đoạn A có nhắc "local rocks", nhưng đoạn C không nói riêng through-stones có bị nhập từ xa hay không — không suy diễn ngoài văn bản.',
            evidence: {
              ref: 'C',
              quote: 'Equally critical to long-term stability are through-stones: elongated slabs placed horizontally across the full width of the wall at regular intervals of roughly one metre.',
            },
          },
          {
            id: 'r-4',
            number: 4,
            prompt: 'Cemented walls are more susceptible to frost cracking because trapped water expands when frozen.',
            answer: 'TRUE',
            explanation: 'Đoạn D giải thích vữa xi măng cứng nên khi băng giá mùa đông làm giãn nở hơi ẩm bên trong, vết nứt lan nhanh khiến tường gãy vỡ.',
            keywords: ['cemented walls', 'frost cracking', 'trapped water expands'],
            paraphrase: [['susceptible to frost cracking', 'cracks propagate rapidly until whole sections shear off'], ['trapped water', 'moisture trapped']],
            evidence: {
              ref: 'D',
              quote: 'Cement mortar is rigid; when winter frost expands moisture trapped inside a cemented wall, cracks propagate rapidly until whole sections shear off.',
            },
          },
          {
            id: 'r-5',
            number: 5,
            prompt: 'In the 1980s, barbed-wire fencing became more expensive to install than dry-stone walls.',
            answer: 'FALSE',
            explanation: 'Đoạn E nêu ngược lại: hàng rào dây thép gai là giải pháp rẻ hơn và nhanh hơn ("cheaper, faster alternative") so với thuê thợ xây tường đá.',
            keywords: ['1980s', 'barbed-wire fencing', 'more expensive'],
            paraphrase: [['more expensive', 'cheaper, faster alternative']],
            evidence: {
              ref: 'E',
              quote: 'barbed-wire fencing offered a cheaper, faster alternative to hiring skilled wallers.',
            },
          },
          {
            id: 'r-6',
            number: 6,
            prompt: 'Government apprenticeship programmes in Ireland pay higher wages than those in Britain.',
            answer: 'NOT GIVEN',
            explanation: 'Đoạn F có nhắc tới chương trình học nghề được công nhận nhưng hoàn toàn không so sánh mức lương giữa Ireland và Anh.',
            keywords: ['apprenticeship', 'Ireland', 'higher wages'],
            evidence: {
              ref: 'F',
              quote: 'Supported by agri-environment grants and accredited apprenticeship programmes, a younger generation of craftspeople is now rebuilding walls',
            },
          },
        ],
      },
      {
        id: 'r-p1-g2',
        type: 'fill',
        title: 'Questions 7–13: Notes Completion',
        instructions: 'Choose ONE WORD ONLY from the passage for each answer.',
        tip: 'Với dạng điền ONE WORD ONLY từ bài đọc, tuyệt đối giữ nguyên chính tả (kể cả số ít/số nhiều) như trong văn bản gốc và kiểm tra ngữ pháp sau khi điền.',
        questions: [
          {
            id: 'r-7',
            number: 7,
            prompt: 'Foundation trench contains large flat base rocks referred to as ________.',
            answer: 'footings',
            explanation: 'Đoạn B gọi những phiến đá phẳng lớn lót dưới rãnh móng là "footings".',
            keywords: ['foundation trench', 'large flat'],
            paraphrase: [['referred to as', 'called']],
            evidence: {
              ref: 'B',
              quote: 'A traditional wall begins with a shallow foundation trench lined with large flat stones called footings.',
            },
          },
          {
            id: 'r-8',
            number: 8,
            prompt: 'The gentle inward slope of the outer wall faces is termed the ________.',
            answer: 'batter',
            explanation: 'Độ dốc nghiêng nhẹ vào trong của hai mặt tường được gọi là "batter".',
            keywords: ['inward slope', 'outer faces'],
            paraphrase: [['is termed', 'known as']],
            evidence: {
              ref: 'B',
              quote: 'two parallel outer faces that taper gently inward as they rise—a slope known as the batter',
            },
          },
          {
            id: 'r-9',
            number: 9,
            prompt: 'Small sharp rock fragments known as ________ fill the internal gap to prevent inward collapse.',
            answer: 'hearting',
            explanation: 'Khoang rỗng giữa hai mặt tường được nhồi chặt bằng mảnh đá nhỏ gọi là "hearting".',
            keywords: ['small', 'fragments', 'internal gap'],
            paraphrase: [['internal gap', 'hollow cavity'], ['sharp', 'angular']],
            evidence: {
              ref: 'B',
              quote: 'The hollow cavity between the two faces is packed tightly with small angular fragments called hearting',
            },
          },
          {
            id: 'r-10',
            number: 10,
            prompt: 'Heavy upright ________ stones placed along the top lock the underlying structure together.',
            answer: 'coping',
            explanation: 'Đỉnh tường được khóa chặt bằng những viên đá đặt dọc nặng gọi là "coping stones".',
            keywords: ['heavy upright', 'top', 'lock'],
            paraphrase: [['upright', 'vertical'], ['top', 'crest']],
            evidence: {
              ref: 'C',
              quote: 'Finally, the crest is sealed with heavy vertical coping stones wedged tightly side by side, whose combined weight locks the entire masonry course beneath.',
            },
          },
          {
            id: 'r-11',
            number: 11,
            prompt: 'Wider agricultural machinery such as ________ led farmers to remove older field walls.',
            answer: 'tractors',
            explanation: 'Nông nghiệp cơ giới hóa cần cánh đồng lớn hơn cho máy kéo bản rộng ("wide tractors").',
            keywords: ['wider agricultural machinery', 'remove older'],
            paraphrase: [['remove', 'dismantle']],
            evidence: {
              ref: 'E',
              quote: 'Mechanised farming favoured larger fields for wide tractors, prompting landowners to dismantle older boundaries',
            },
          },
          {
            id: 'r-12',
            number: 12,
            prompt: 'Narrow spaces inside mortar-free walls provide shelter for plants, insects, and small ________.',
            answer: 'mammals',
            explanation: 'Đoạn F liệt kê địa y, dương xỉ, ong đơn độc và động vật có vú nhỏ ("small mammals") như chồn và nhím.',
            keywords: ['narrow spaces', 'shelter', 'small'],
            paraphrase: [['narrow spaces', 'narrow crevices'], ['provide shelter', 'create vital microhabitats']],
            evidence: {
              ref: 'F',
              quote: 'the narrow crevices inside mortar-free walls create vital microhabitats for lichens, ferns, solitary bees, and small mammals such as stoats and hedgehogs',
            },
          },
          {
            id: 'r-13',
            number: 13,
            prompt: 'Restored upland walls slow storm ________ and help lower flood peaks downstream.',
            answer: 'runoff',
            explanation: 'Thử nghiệm thủy văn chỉ ra tường đá khô phục hồi giúp làm chậm dòng chảy tràn bề mặt ("surface runoff") khi mưa bão.',
            keywords: ['slow', 'flood peaks downstream'],
            evidence: {
              ref: 'F',
              quote: 'strategically restored dry-stone walls slow surface runoff during extreme storms, reducing downstream flood peaks without blocking natural drainage.',
            },
          },
        ],
      },
    ],
    vocabulary: [
      {
        term: 'percolate',
        definition: 'thấm dần qua các khe hở nhỏ (nước, chất lỏng)',
        phonetic: '/ˈpɜː.kə.leɪt/',
        example: 'Rainwater percolates harmlessly through the tiny gaps between stones.',
      },
      {
        term: 'precarious',
        definition: 'bấp bênh, dễ sụp đổ / không chắc chắn',
        phonetic: '/prɪˈkeə.ri.əs/',
        example: 'Assembling a wall without binding material appears precarious.',
      },
      {
        term: 'propagate',
        definition: 'lan rộng, truyền đi (vết nứt, sóng)',
        phonetic: '/ˈprɒp.ə.ɡeɪt/',
        example: 'Cracks propagate rapidly until whole sections shear off.',
      },
      {
        term: 'microhabitat',
        definition: 'vi môi trường sống (môi trường sống thu nhỏ)',
        phonetic: '/ˌmaɪ.krəʊˈhæb.ɪ.tæt/',
        example: 'Narrow crevices inside walls create vital microhabitats for insects.',
      },
    ],
  },

  // =========================================================================
  // PASSAGE 2 (Questions 14–26): Why Cities Are Rediscovering Underground Rivers
  // =========================================================================
  {
    passageNumber: 2,
    title: 'Passage 2: Why Cities Are Rediscovering Underground Rivers',
    subtitle:
      'Urban planners from Seoul to Sheffield are unearthing buried waterways to combat flooding and revitalise neighbourhoods',
    paragraphs: [
      {
        id: 'A',
        text: 'Beneath the tarmac of London, Tokyo, Paris, and New York flows an invisible network of forgotten rivers. During the rapid industrial expansion of the nineteenth and early twentieth centuries, municipal engineers routinely channelled urban streams into brick tunnels—a practice known as culverting. At the time, burying waterways seemed rational: streams polluted by tanneries and raw sewage spread cholera, while covering them created flat land for railways, warehouses, and arterial roads.',
      },
      {
        id: 'B',
        text: 'A century later, that engineering legacy has become a liability. Rigid underground culverts were sized for historic rainfall patterns and cannot expand when climate change delivers sudden cloudbursts. When a buried stream hits maximum pipe capacity, water backs up through manholes and inundates basements with little warning. Moreover, sealing rivers beneath impermeable asphalt cuts them off from sunlight and soil microbes, turning living ecosystems into sterile storm drains.',
      },
      {
        id: 'C',
        text: 'In response, an international movement known as "daylighting" aims to demolish concrete culverts and restore rivers to open air. The most celebrated example is Seoul’s Cheonggyecheon stream. After being paved over in the 1960s and topped with an elevated motorway carrying 168,000 vehicles daily, the corridor was excavated in a bold two-year project completed in 2005. Critics predicted traffic gridlock, yet commuters shifted readily to upgraded bus lanes and subway lines, summer air temperatures along the corridor dropped by over three degrees Celsius, and bird and fish species returned within months.',
      },
      {
        id: 'D',
        text: 'European cities have adapted daylighting on smaller, neighbourhood-focused budgets. In Sheffield, northern England, planners uncovered a stretch of the River Porter that had lain hidden beneath a derelict car park for decades, transforming it into a sunken pocket park whose stepped stone banks double as flood storage during winter downpours. Similarly, Zurich has reopened more than twenty kilometres of suburban brooks since the 1980s, diverting clean spring water out of combined sewers and saving millions of francs in wastewater treatment costs.',
      },
      {
        id: 'E',
        text: 'Uncovering buried rivers is rarely straightforward, however. Decades of urban growth have placed fibre-optic cables, gas mains, and historic foundations directly atop old channels, making excavation costly and politically delicate. In dense districts of Tokyo, where land values prohibit full daylighting, engineers have compromised by constructing giant subterranean detention chambers while opening pocket-sized riverside paths wherever redevelopment permits. Urban geographer Dr Hannah Lindholm also cautions that successful river parks can trigger "green gentrification", pushing up commercial rents and displacing long-standing small businesses unless municipalities pair restoration with affordable-space protections.',
      },
    ],
    groups: [
      {
        id: 'r-p2-g1',
        type: 'select',
        title: 'Questions 14–18: Matching Headings',
        instructions:
          'Choose the correct heading for each paragraph (A–E) from the list of headings below (i–vii).',
        tip: 'Với Matching Headings, hãy đọc ý khái quát (câu đầu, câu chuyển ý và câu kết) của TỪNG ĐOẠN trước rồi mới ghép tiêu đề. Tránh bẫy "trùng một từ đơn lẻ" chỉ xuất hiện ở một câu ví dụ phụ.',
        optionsTitle: 'List of Headings',
        options: [
          { value: 'i', label: 'i. Historical motives for burying urban waterways' },
          { value: 'ii', label: 'ii. Why buried channels fail under modern climate pressures' },
          { value: 'iii', label: 'iii. A flagship Asian transformation that defied traffic fears' },
          { value: 'iv', label: 'iv. Modest European schemes linking flood control and cost savings' },
          { value: 'v', label: 'v. Practical engineering hurdles and unintended social side-effects' },
          { value: 'vi', label: 'vi. Legal disputes between neighbouring countries over water rights' },
          { value: 'vii', label: 'vii. How ancient Roman aqueducts inspired modern sewer pipes' },
        ],
        questions: [
          {
            id: 'r-14',
            number: 14,
            prompt: 'Paragraph A',
            answer: 'i',
            explanation: 'Đoạn A giải thích lý do lịch sử thế kỷ 19–20 khiến các đô thị ngầm hóa sông (tránh dịch tả từ nước thải và lấy đất xây đường sắt, đường bộ).',
            paraphrase: [['Historical motives', 'During the rapid industrial expansion..., burying waterways seemed rational']],
            evidence: {
              ref: 'A',
              quote: 'At the time, burying waterways seemed rational: streams polluted by tanneries and raw sewage spread cholera, while covering them created flat land',
            },
          },
          {
            id: 'r-15',
            number: 15,
            prompt: 'Paragraph B',
            answer: 'ii',
            explanation: 'Đoạn B phân tích vì sao cống ngầm cũ trở thành gánh nặng khi biến đổi khí hậu gây mưa cực đoan và phá hủy hệ sinh thái.',
            paraphrase: [['fail under modern climate pressures', 'cannot expand when climate change delivers sudden cloudbursts']],
            evidence: {
              ref: 'B',
              quote: 'Rigid underground culverts were sized for historic rainfall patterns and cannot expand when climate change delivers sudden cloudbursts.',
            },
          },
          {
            id: 'r-16',
            number: 16,
            prompt: 'Paragraph C',
            answer: 'iii',
            explanation: 'Đoạn C tập trung vào dự án tiêu biểu Cheonggyecheon tại Seoul, vốn bị lo ngại gây kẹt xe nhưng thực tế đạt thành công lớn.',
            paraphrase: [['defied traffic fears', 'Critics predicted traffic gridlock, yet commuters shifted readily']],
            evidence: {
              ref: 'C',
              quote: 'The most celebrated example is Seoul’s Cheonggyecheon stream... Critics predicted traffic gridlock, yet commuters shifted readily to upgraded bus lanes and subway lines',
            },
          },
          {
            id: 'r-17',
            number: 17,
            prompt: 'Paragraph D',
            answer: 'iv',
            explanation: 'Đoạn D nêu các dự án quy mô vừa phải ở châu Âu (Sheffield và Zurich) vừa trữ nước lũ vừa tiết kiệm chi phí xử lý nước thải.',
            paraphrase: [['Modest European schemes', 'European cities have adapted daylighting on smaller, neighbourhood-focused budgets']],
            evidence: {
              ref: 'D',
              quote: 'European cities have adapted daylighting on smaller, neighbourhood-focused budgets.',
            },
          },
          {
            id: 'r-18',
            number: 18,
            prompt: 'Paragraph E',
            answer: 'v',
            explanation: 'Đoạn E đề cập cả trở ngại hạ tầng ngầm (cáp quang, ống gas, giá đất Tokyo) lẫn hệ quả xã hội không mong muốn ("green gentrification").',
            paraphrase: [['unintended social side-effects', 'trigger "green gentrification", pushing up commercial rents and displacing long-standing small businesses']],
            evidence: {
              ref: 'E',
              quote: 'Uncovering buried rivers is rarely straightforward, however... successful river parks can trigger "green gentrification"',
            },
          },
        ],
      },
      {
        id: 'r-p2-g2',
        type: 'select',
        title: 'Questions 19–22: Matching Cities',
        instructions:
          'Match each outcome or approach (19–22) with the correct city (A–D). You may use any letter once.',
        tip: 'Quét nhanh tên riêng viết hoa (Seoul, Sheffield, Zurich, Tokyo) trong bài để định vị thông tin chỉ trong vài giây, sau đó đối chiếu kỹ nội dung.',
        optionsTitle: 'Cities',
        options: [
          { value: 'A', label: 'A. Seoul' },
          { value: 'B', label: 'B. Sheffield' },
          { value: 'C', label: 'C. Zurich' },
          { value: 'D', label: 'D. Tokyo' },
        ],
        questions: [
          {
            id: 'r-19',
            number: 19,
            prompt: 'Replaced a busy overhead highway with an open stream that cooled nearby summer air.',
            answer: 'A',
            explanation: 'Seoul phá bỏ đường cao tốc trên cao (168.000 xe/ngày) để khơi dòng Cheonggyecheon, giúp giảm nhiệt độ mùa hè hơn 3°C.',
            paraphrase: [['overhead highway', 'elevated motorway'], ['cooled nearby summer air', 'summer air temperatures along the corridor dropped by over three degrees Celsius']],
            evidence: {
              ref: 'C',
              quote: 'topped with an elevated motorway carrying 168,000 vehicles daily... summer air temperatures along the corridor dropped by over three degrees Celsius',
            },
          },
          {
            id: 'r-20',
            number: 20,
            prompt: 'Reduced sewage-processing expenses by separating clean spring flows from combined sewers.',
            answer: 'C',
            explanation: 'Zurich mở lại hơn 20 km suối ngoại ô, tách nước suối sạch khỏi cống chung và tiết kiệm hàng triệu franc chi phí xử lý nước thải.',
            paraphrase: [['sewage-processing expenses', 'wastewater treatment costs']],
            evidence: {
              ref: 'D',
              quote: 'Zurich has reopened more than twenty kilometres of suburban brooks since the 1980s, diverting clean spring water out of combined sewers and saving millions of francs in wastewater treatment costs.',
            },
          },
          {
            id: 'r-21',
            number: 21,
            prompt: 'Relied partly on massive underground flood-holding chambers where real-estate prices prevent full excavation.',
            answer: 'D',
            explanation: 'Ở các quận đông đúc của Tokyo, giá đất cao ngăn việc khơi mở hoàn toàn nên kỹ sư xây các khoang chứa nước ngầm khổng lồ.',
            paraphrase: [['underground flood-holding chambers', 'giant subterranean detention chambers'], ['real-estate prices', 'land values']],
            evidence: {
              ref: 'E',
              quote: 'In dense districts of Tokyo, where land values prohibit full daylighting, engineers have compromised by constructing giant subterranean detention chambers',
            },
          },
          {
            id: 'r-22',
            number: 22,
            prompt: 'Turned an abandoned parking lot into a small sunken park designed to hold winter floodwater.',
            answer: 'B',
            explanation: 'Sheffield khơi mở đoạn sông Porter bên dưới bãi đỗ xe bỏ hoang thành công viên trũng kiêm hồ chứa nước lũ mùa đông.',
            paraphrase: [['abandoned parking lot', 'derelict car park']],
            evidence: {
              ref: 'D',
              quote: 'In Sheffield, northern England, planners uncovered a stretch of the River Porter that had lain hidden beneath a derelict car park for decades, transforming it into a sunken pocket park whose stepped stone banks double as flood storage',
            },
          },
        ],
      },
      {
        id: 'r-p2-g3',
        type: 'fill',
        title: 'Questions 23–26: Sentence Completion',
        instructions: 'Write ONE WORD ONLY from the passage for each answer.',
        tip: 'Kiểm tra kỹ từ loại trước/sau chỗ trống (ví dụ sau giới từ "by" hoặc trước danh từ) để chọn đúng 1 từ nguyên bản trong bài.',
        questions: [
          {
            id: 'r-23',
            number: 23,
            prompt: 'The nineteenth-century method of enclosing urban streams inside brick tunnels is termed ________.',
            answer: 'culverting',
            explanation: 'Đoạn A định nghĩa kỹ thuật dẫn suối đô thị vào đường hầm gạch là "culverting".',
            paraphrase: [['is termed', 'a practice known as']],
            evidence: {
              ref: 'A',
              quote: 'municipal engineers routinely channelled urban streams into brick tunnels—a practice known as culverting.',
            },
          },
          {
            id: 'r-24',
            number: 24,
            prompt: 'When buried pipes overflow during heavy storms, water surges upward through ________ and floods basements.',
            answer: 'manholes',
            explanation: 'Khi đường ống quá tải, nước dội ngược qua các nắp cống ("manholes") làm ngập tầng hầm.',
            paraphrase: [['surges upward', 'backs up'], ['floods', 'inundates']],
            evidence: {
              ref: 'B',
              quote: 'When a buried stream hits maximum pipe capacity, water backs up through manholes and inundates basements with little warning.',
            },
          },
          {
            id: 'r-25',
            number: 25,
            prompt: 'The global effort to remove concrete coverings and bring buried rivers back to the surface is called ________.',
            answer: 'daylighting',
            explanation: 'Đoạn C gọi phong trào quốc tế phá bỏ cống bê tông đưa sông trở lại mặt đất là "daylighting".',
            evidence: {
              ref: 'C',
              quote: 'In response, an international movement known as "daylighting" aims to demolish concrete culverts and restore rivers to open air.',
            },
          },
          {
            id: 'r-26',
            number: 26,
            prompt: 'Dr Hannah Lindholm warns that new river parks can drive up commercial ________ unless protective policies are enacted.',
            answer: 'rents',
            explanation: 'Tiến sĩ Lindholm cảnh báo hiện tượng "green gentrification" đẩy giá thuê mặt bằng thương mại ("commercial rents") tăng cao.',
            paraphrase: [['drive up', 'pushing up']],
            evidence: {
              ref: 'E',
              quote: 'successful river parks can trigger "green gentrification", pushing up commercial rents and displacing long-standing small businesses',
            },
          },
        ],
      },
    ],
    vocabulary: [
      {
        term: 'inundate',
        definition: 'làm ngập lụt, tràn ngập',
        phonetic: '/ˈɪn.ʌn.deɪt/',
        example: 'Water backs up through manholes and inundates basements.',
      },
      {
        term: 'derelict',
        definition: 'bỏ hoang, xuống cấp trầm trọng',
        phonetic: '/ˈder.ə.lɪkt/',
        example: 'The river had lain hidden beneath a derelict car park for decades.',
      },
      {
        term: 'subterranean',
        definition: 'nằm dưới lòng đất, ngầm',
        phonetic: '/ˌsʌb.təˈreɪ.ni.ən/',
        example: 'Engineers built giant subterranean detention chambers.',
      },
      {
        term: 'gentrification',
        definition: 'quá trình đô thị hóa đẩy giá nhà/thuê tăng làm người cũ phải rời đi',
        phonetic: '/ˌdʒen.trɪ.fɪˈkeɪ.ʃən/',
        example: 'River parks can trigger green gentrification unless affordable spaces are protected.',
      },
    ],
  },

  // =========================================================================
  // PASSAGE 3 (Questions 27–40): The Paradox of Choice in Digital Learning
  // =========================================================================
  {
    passageNumber: 3,
    title: 'Passage 3: The Paradox of Choice in Digital Learning Environments',
    subtitle:
      'Why unlimited online study resources can overwhelm students—and how structured curation restores deep comprehension',
    paragraphs: [
      {
        id: 'A',
        text: 'Early champions of educational technology imagined a straightforward equation: the wider the library of videos, simulations, and open-access articles placed at a learner’s fingertips, the faster knowledge would grow. Yet empirical classroom studies over the past decade paint a subtler picture. When university students are handed an unfiltered catalogue of dozens of optional tutorials before an exam, many spend a disproportionate share of their study session deciding where to begin, switching rapidly between clips without consolidating a single concept.',
      },
      {
        id: 'B',
        text: 'Cognitive psychologists attribute this bottleneck to the interplay between decision fatigue and working-memory limits. Working memory can juggle only a handful of unfamiliar ideas at once; every minute spent evaluating whether Resource A is clearer than Resource B consumes mental bandwidth that could otherwise encode new schemas into long-term storage. In a landmark 2021 experiment at the University of Leiden, undergraduates preparing for a statistics test were split into two cohorts. Group One chose freely from twenty-four high-quality video explanations; Group Two received a tightly sequenced pathway of just four videos selected by their instructor. Although Group One reported higher initial excitement, Group Two scored 19 percent higher on transfer problems requiring novel application of the formulas.',
      },
      {
        id: 'C',
        text: 'Crucially, however, abundance is not universally harmful. Educational theorist Professor Kenji Watanabe argues that the optimal degree of learner autonomy shifts markedly with prior expertise—a phenomenon termed the "expertise reversal effect". Novices lack the mental map needed to judge which explanations are accurate or pitched at the right level, so tight scaffolding accelerates their progress. Advanced learners, by contrast, already possess strong conceptual frameworks; forcing them through rigid step-by-step modules can actually impede motivation and stifle independent inquiry.',
      },
      {
        id: 'D',
        text: 'The commercial design of many consumer study platforms further complicates matters. Recommendation algorithms optimised for "time on site" frequently reward passive binge-watching—auto-playing the next entertaining explainer—rather than prompting the effortful retrieval practice that cognitive science shows is essential for durable memory. As a result, learners experience what psychologists call an "illusion of competence": because a polished animation feels effortless to follow, students overestimate how well they can reconstruct the argument unaided during an actual examination.',
      },
      {
        id: 'E',
        text: 'Rather than retreating from digital abundance, forward-looking educators advocate "guided choice". Under this approach, platforms present a default core sequence anchored by low-stakes retrieval quizzes, while tucking supplementary readings and alternative viewpoints behind deliberate, optional branches. Such architecture honours human cognitive constraints at the entry stage without closing the door to curiosity once foundational mastery is secured. Ultimately, effective digital education depends less on how many resources a portal hosts than on how thoughtfully it sequences attention.',
      },
    ],
    groups: [
      {
        id: 'r-p3-g1',
        type: 'radio',
        title: 'Questions 27–30: Multiple Choice',
        instructions: 'Choose the correct letter, A, B, C or D.',
        tip: 'Passage 3 thường mang tính lập luận học thuật cao. Hãy loại trừ các phương án quá cực đoan ("always", "completely") hoặc đảo ngược quan hệ nhân-quả.',
        questions: [
          {
            id: 'r-27',
            number: 27,
            prompt: 'What problem does Paragraph A highlight when students face an unfiltered catalogue of study materials?',
            options: [
              { value: 'A', label: 'A. Most online videos contain serious factual inaccuracies.' },
              { value: 'B', label: 'B. Learners waste study time selecting and hopping between clips instead of mastering ideas.' },
              { value: 'C', label: 'C. University libraries have stopped purchasing printed textbooks.' },
              { value: 'D', label: 'D. Students refuse to open optional tutorials before exams.' },
            ],
            answer: 'B',
            explanation: 'Đoạn A chỉ ra sinh viên tốn tỷ lệ thời gian lớn để chọn điểm bắt đầu và nhảy nhanh qua lại giữa các clip mà không củng cố nổi một khái niệm nào.',
            paraphrase: [['hopping between clips', 'switching rapidly between clips'], ['mastering ideas', 'consolidating a single concept']],
            evidence: {
              ref: 'A',
              quote: 'many spend a disproportionate share of their study session deciding where to begin, switching rapidly between clips without consolidating a single concept.',
            },
          },
          {
            id: 'r-28',
            number: 28,
            prompt: 'What was the key finding of the 2021 University of Leiden statistics experiment?',
            options: [
              { value: 'A', label: 'A. Both cohorts achieved identical marks on transfer problems.' },
              { value: 'B', label: 'B. Students given 24 videos were less excited at the start of the session.' },
              { value: 'C', label: 'C. Students following a curated 4-video pathway outperformed the free-choice group by 19%.' },
              { value: 'D', label: 'D. Video explanations proved ineffective for learning statistics.' },
            ],
            answer: 'C',
            explanation: 'Nhóm 2 học theo lộ trình chọn lọc 4 video đạt điểm cao hơn 19% ở các bài toán vận dụng mới, dù Nhóm 1 hào hứng hơn lúc ban đầu.',
            paraphrase: [['curated 4-video pathway', 'tightly sequenced pathway of just four videos selected by their instructor'], ['outperformed', 'scored 19 percent higher']],
            trap: 'Bẫy phương án B đảo ngược cảm xúc ban đầu: Nhóm 1 (24 video) mới là nhóm "reported higher initial excitement".',
            evidence: {
              ref: 'B',
              quote: 'Although Group One reported higher initial excitement, Group Two scored 19 percent higher on transfer problems requiring novel application of the formulas.',
            },
          },
          {
            id: 'r-29',
            number: 29,
            prompt: 'According to Professor Kenji Watanabe, how do rigid step-by-step modules affect advanced learners?',
            options: [
              { value: 'A', label: 'A. They help advanced learners build their first mental map.' },
              { value: 'B', label: 'B. They can reduce motivation and hinder independent investigation.' },
              { value: 'C', label: 'C. They eliminate working-memory overload during exams.' },
              { value: 'D', label: 'D. They produce the same benefits as they do for beginners.' },
            ],
            answer: 'B',
            explanation: 'Giáo sư Watanabe lập luận rằng ép người học nâng cao đi theo mô-đun từng bước cứng nhắc có thể làm giảm động lực và kìm hãm tư duy tự khám phá.',
            paraphrase: [['reduce motivation', 'impede motivation'], ['hinder independent investigation', 'stifle independent inquiry']],
            evidence: {
              ref: 'C',
              quote: 'forcing them through rigid step-by-step modules can actually impede motivation and stifle independent inquiry.',
            },
          },
          {
            id: 'r-30',
            number: 30,
            prompt: 'Why does Paragraph D warn about recommendation algorithms designed to maximise "time on site"?',
            options: [
              { value: 'A', label: 'A. They encourage passive watching rather than active memory retrieval.' },
              { value: 'B', label: 'B. They deliberately hide video captions from students.' },
              { value: 'C', label: 'C. They crash school computers during examination weeks.' },
              { value: 'D', label: 'D. They require learners to pay extra fees for every quiz.' },
            ],
            answer: 'A',
            explanation: 'Thuật toán tối ưu thời gian xem thường khuyến khích xem liên tục thụ động thay vì gợi mở thực hành gợi nhớ chủ động (retrieval practice).',
            paraphrase: [['passive watching', 'passive binge-watching'], ['active memory retrieval', 'effortful retrieval practice']],
            evidence: {
              ref: 'D',
              quote: 'Recommendation algorithms optimised for "time on site" frequently reward passive binge-watching—auto-playing the next entertaining explainer—rather than prompting the effortful retrieval practice',
            },
          },
        ],
      },
      {
        id: 'r-p3-g2',
        type: 'select',
        title: 'Questions 31–35: Yes / No / Not Given',
        instructions:
          'Do the following statements agree with the views of the writer in Passage 3? Choose YES, NO, or NOT GIVEN.',
        tip: 'Khác với True/False/Not Given (sự kiện), Yes/No/Not Given kiểm tra QUAN ĐIỂM tác giả. Chú ý các động từ thể hiện thái độ (advocate, crucially, depends less on... than on...).',
        options: [
          { value: 'YES', label: 'YES' },
          { value: 'NO', label: 'NO' },
          { value: 'NOT GIVEN', label: 'NOT GIVEN' },
        ],
        questions: [
          {
            id: 'r-31',
            number: 31,
            prompt: 'Early educational-technology advocates correctly predicted that larger online libraries automatically yield faster learning.',
            answer: 'NO',
            explanation: 'Đoạn A bác bỏ nhận định đơn giản này ("Yet empirical classroom studies over the past decade paint a subtler picture").',
            evidence: {
              ref: 'A',
              quote: 'Early champions of educational technology imagined a straightforward equation... Yet empirical classroom studies over the past decade paint a subtler picture.',
            },
          },
          {
            id: 'r-32',
            number: 32,
            prompt: 'Having abundant digital resources is always detrimental, regardless of a student’s prior knowledge.',
            answer: 'NO',
            explanation: 'Đoạn C khẳng định rõ sự phong phú tài liệu không phải lúc nào cũng có hại ("abundance is not universally harmful") mà phụ thuộc trình độ nền của người học.',
            trap: 'Từ tuyệt đối "always" và "regardless" trái trực tiếp với "not universally harmful".',
            evidence: {
              ref: 'C',
              quote: 'Crucially, however, abundance is not universally harmful. Educational theorist Professor Kenji Watanabe argues that the optimal degree of learner autonomy shifts markedly with prior expertise',
            },
          },
          {
            id: 'r-33',
            number: 33,
            prompt: 'Watching smooth, entertaining animations can mislead learners into overestimating their exam readiness.',
            answer: 'YES',
            explanation: 'Đoạn D mô tả "ảo giác thành thạo" (illusion of competence): hoạt họa mượt dễ theo dõi khiến sinh viên đánh giá quá cao khả năng tự trình bày lại khi đi thi.',
            paraphrase: [['smooth, entertaining animations', 'a polished animation'], ['exam readiness', 'how well they can reconstruct the argument unaided during an actual examination']],
            evidence: {
              ref: 'D',
              quote: 'because a polished animation feels effortless to follow, students overestimate how well they can reconstruct the argument unaided during an actual examination.',
            },
          },
          {
            id: 'r-34',
            number: 34,
            prompt: 'Universities in Europe spend more on digital learning portals than universities in East Asia.',
            answer: 'NOT GIVEN',
            explanation: 'Bài có nhắc Đại học Leiden (châu Âu) và Giáo sư Watanabe, nhưng không hề so sánh ngân sách chi tiêu giữa các khu vực.',
            evidence: {
              ref: 'B',
              quote: 'In a landmark 2021 experiment at the University of Leiden, undergraduates preparing for a statistics test were split into two cohorts.',
            },
          },
          {
            id: 'r-35',
            number: 35,
            prompt: 'How carefully a digital platform organises learners’ attention matters more than the sheer number of resources it contains.',
            answer: 'YES',
            explanation: 'Câu kết đoạn E khẳng định giáo dục số hiệu quả phụ thuộc vào cách sắp xếp sự chú ý tinh tế hơn là số lượng tài nguyên.',
            paraphrase: [['organises learners’ attention', 'sequences attention'], ['sheer number of resources', 'how many resources a portal hosts']],
            evidence: {
              ref: 'E',
              quote: 'Ultimately, effective digital education depends less on how many resources a portal hosts than on how thoughtfully it sequences attention.',
            },
          },
        ],
      },
      {
        id: 'r-p3-g3',
        type: 'select',
        title: 'Questions 36–40: Summary Completion (Word Box)',
        instructions:
          'Complete the summary below using the list of words (A–H). Choose the correct letter for each gap.',
        tip: 'Với Summary Completion có sẵn bảng từ A–H, mỗi phương án thường là từ ĐỒNG NGHĨA (synonym) của từ trong bài đọc chứ không lặp nguyên từ gốc.',
        optionsTitle: 'Word Box',
        options: [
          { value: 'A', label: 'A. bandwidth' },
          { value: 'B', label: 'B. scaffolding' },
          { value: 'C', label: 'C. competence' },
          { value: 'D', label: 'D. branches' },
          { value: 'E', label: 'E. quizzes' },
          { value: 'F', label: 'F. curiosity' },
          { value: 'G', label: 'G. isolation' },
          { value: 'H', label: 'H. funding' },
        ],
        questions: [
          {
            id: 'r-36',
            number: 36,
            prompt: 'Constantly comparing study resources drains valuable mental ________ needed to store new concepts.',
            answer: 'A',
            explanation: 'Đoạn B nêu việc so sánh các tài nguyên tiêu tốn "mental bandwidth" (băng thông nhận thức) lẽ ra dùng để mã hóa kiến thức.',
            evidence: {
              ref: 'B',
              quote: 'every minute spent evaluating whether Resource A is clearer than Resource B consumes mental bandwidth that could otherwise encode new schemas into long-term storage.',
            },
          },
          {
            id: 'r-37',
            number: 37,
            prompt: 'Beginners benefit most from structured ________ because they cannot yet evaluate resource quality on their own.',
            answer: 'B',
            explanation: 'Đoạn C giải thích người mới học thiếu bản đồ tư duy nên khung hỗ trợ chặt chẽ ("tight scaffolding") giúp họ tiến bộ nhanh.',
            paraphrase: [['Beginners', 'Novices'], ['structured', 'tight']],
            evidence: {
              ref: 'C',
              quote: 'Novices lack the mental map needed to judge which explanations are accurate or pitched at the right level, so tight scaffolding accelerates their progress.',
            },
          },
          {
            id: 'r-38',
            number: 38,
            prompt: 'Auto-playing explainer clips often foster a false sense of ________ rather than true retention.',
            answer: 'C',
            explanation: 'Đoạn D gọi hiện tượng hiểu nhầm rằng mình đã thuộc bài là "illusion of competence".',
            paraphrase: [['false sense of', 'illusion of']],
            evidence: {
              ref: 'D',
              quote: 'learners experience what psychologists call an "illusion of competence"',
            },
          },
          {
            id: 'r-39',
            number: 39,
            prompt: 'Under "guided choice", a core study pathway is anchored by low-stakes retrieval ________.',
            answer: 'E',
            explanation: 'Đoạn E đề xuất lộ trình cốt lõi gắn với các bài kiểm tra gợi nhớ áp lực thấp ("low-stakes retrieval quizzes").',
            evidence: {
              ref: 'E',
              quote: 'platforms present a default core sequence anchored by low-stakes retrieval quizzes',
            },
          },
          {
            id: 'r-40',
            number: 40,
            prompt: 'Extra readings are placed inside optional ________ so foundational learning stays focused while still supporting exploration.',
            answer: 'D',
            explanation: 'Tài liệu đọc bổ sung được đặt gọn trong các nhánh tùy chọn ("optional branches").',
            evidence: {
              ref: 'E',
              quote: 'while tucking supplementary readings and alternative viewpoints behind deliberate, optional branches.',
            },
          },
        ],
      },
    ],
    vocabulary: [
      {
        term: 'decision fatigue',
        definition: 'sự mệt mỏi tinh thần do phải đưa ra quá nhiều lựa chọn',
        phonetic: '/dɪˈsɪʒ.ən fəˈtiːɡ/',
        example: 'Cognitive psychologists attribute this bottleneck to decision fatigue.',
      },
      {
        term: 'scaffolding',
        definition: 'khung hỗ trợ học tập từng bước cho người mới',
        phonetic: '/ˈskæf.əʊl.dɪŋ/',
        example: 'Tight scaffolding accelerates progress for novices.',
      },
      {
        term: 'stifle',
        definition: 'kìm hãm, bóp nghẹt (sự sáng tạo, tinh thần khám phá)',
        phonetic: '/ˈstaɪ.fəl/',
        example: 'Rigid modules can stifle independent inquiry.',
      },
      {
        term: 'retrieval practice',
        definition: 'luyện tập chủ động gợi nhớ lại kiến thức từ trí nhớ',
        phonetic: '/rɪˈtriː.vəl ˈpræk.tɪs/',
        example: 'Effortful retrieval practice is essential for durable memory.',
      },
    ],
  },
];
