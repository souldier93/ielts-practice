import { IMPORTED_EXERCISES } from './imported-exercises';
import type { Exercise } from './types';

const CORE_SAMPLE_EXERCISES: Exercise[] = [
  // =========================================================================
  // 1. LISTENING - Exercise 1 (Sample)
  // =========================================================================
  {
    id: '11111111-1111-4111-8111-111111111101',
    slug: 'listening-university-library-orientation',
    skill: 'listening',
    title: 'Section 1: Central University Library Orientation',
    subtitle: 'Hội thoại đăng ký thẻ nghiên cứu & đặt phòng học nhóm (6 câu)',
    description:
      'Nghe cuộc hội thoại giữa thủ thư Sarah Jenkins và nghiên cứu sinh mới nhập học Liam Carter về quy định mượn sách, giờ mở cửa Chủ nhật, đặt phòng đa phương tiện và hội thảo trích dẫn học thuật.',
    duration_minutes: 10,
    difficulty: 'Academic • Section 1',
    is_sample: true,
    order_index: 1,
    content: {
      kind: 'listening',
      audioUrl: '/audio/listening-campus-library.wav',
      sectionLabel: 'Section 1 • Campus Dialogue',
      context:
        'You will hear a conversation between a university librarian and a new postgraduate student inquiring about library services. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for fill-in-the-blank questions.',
      transcript: [
        {
          speaker: 'Librarian (Sarah)',
          time: '00:00',
          text: 'Good morning, welcome to the Central University Library. My name is Sarah Jenkins. How can I help you today?',
        },
        {
          speaker: 'Student (Liam)',
          time: '00:09',
          text: "Good morning! I'm a new postgraduate student in Environmental Engineering, and I'd like to register for research borrowing privileges and book a study room.",
        },
        {
          speaker: 'Librarian (Sarah)',
          time: '00:20',
          text: 'Certainly. First, let me explain our borrowing rules for postgraduate students. Standard undergraduates can borrow up to ten books, whereas postgraduate students are allowed to borrow up to eighteen books at any one time.',
        },
        {
          speaker: 'Student (Liam)',
          time: '00:37',
          text: "Eighteen books? That's very generous. How long is the loan period?",
        },
        {
          speaker: 'Librarian (Sarah)',
          time: '00:43',
          text: 'Regular items can be kept for four weeks, except for high-demand journals, which are located in the North Wing on the second floor.',
        },
        {
          speaker: 'Student (Liam)',
          time: '00:53',
          text: "Got it, the North Wing. What about the library's opening hours during the semester?",
        },
        {
          speaker: 'Librarian (Sarah)',
          time: '01:00',
          text: 'From Monday to Friday, we open at 8:00 in the morning and close at 10:00 at night. On Sundays, however, we open later, at 9:30 in the morning, and close at 6:00 in the evening.',
        },
        {
          speaker: 'Student (Liam)',
          time: '01:15',
          text: 'And if I want to reserve an individual multimedia booth for data analysis, is there a fee?',
        },
        {
          speaker: 'Librarian (Sarah)',
          time: '01:21',
          text: 'No, the booths are completely free for enrolled students, though you must book at least 24 hours in advance using the online portal, not by telephone or email.',
        },
        {
          speaker: 'Student (Liam)',
          time: '01:33',
          text: "That makes sense. I also heard there's an academic referencing workshop this week?",
        },
        {
          speaker: 'Librarian (Sarah)',
          time: '01:40',
          text: "Yes! Dr. Hargreaves—that's spelled H-A-R-G-R-E-A-V-E-S—is running a workshop on citation management this Thursday afternoon in Seminar Room C.",
        },
        {
          speaker: 'Student (Liam)',
          time: '01:58',
          text: 'H-A-R-G-R-E-A-V-E-S. What should participants bring to the session?',
        },
        {
          speaker: 'Librarian (Sarah)',
          time: '02:08',
          text: "We provide printed handouts, so you don't need textbooks—just bring your own laptop with the university Wi-Fi configured so you can install the reference software during the session.",
        },
        {
          speaker: 'Student (Liam)',
          time: '02:22',
          text: 'Wonderful, thank you so much for your help!',
        },
      ],
      questions: [
        {
          id: 'l1-q1',
          number: 1,
          type: 'fill_blank',
          instruction: 'Write ONE NUMBER OR WORD ONLY.',
          prompt:
            'Maximum number of books a postgraduate student may borrow at once:',
          acceptedAnswers: ['18', 'eighteen', '18 books', 'eighteen books'],
          explanation:
            'Thủ thư nêu rõ: sinh viên đại học mượn tối đa 10 cuốn, còn nghiên cứu sinh (postgraduate students) được mượn tối đa 18 cuốn ("up to eighteen books").',
        },
        {
          id: 'l1-q2',
          number: 2,
          type: 'fill_blank',
          instruction: 'Write NO MORE THAN TWO WORDS.',
          prompt:
            'High-demand academic journals are shelved on the second floor in the:',
          acceptedAnswers: ['North Wing', 'the North Wing'],
          explanation:
            'Ở mốc 00:43, thủ thư cho biết các tạp chí có nhu cầu cao được đặt tại "North Wing" trên tầng hai.',
        },
        {
          id: 'l1-q3',
          number: 3,
          type: 'fill_blank',
          instruction: 'Write A TIME / NO MORE THAN TWO WORDS.',
          prompt: 'Library opening time on Sundays (morning):',
          acceptedAnswers: [
            '9:30',
            '9:30 am',
            '9:30 a.m',
            '9.30',
            '9.30 am',
            'nine thirty',
            '09:30',
          ],
          explanation:
            'Ở mốc 01:00, thủ thư giải thích vào Chủ nhật thư viện mở cửa muộn hơn lúc 9:30 sáng ("open later, at 9:30 in the morning").',
        },
        {
          id: 'l1-q4',
          number: 4,
          type: 'multiple_choice',
          prompt: 'How must students reserve an individual multimedia booth?',
          options: [
            { value: 'A', label: 'A. By emailing the main library desk' },
            {
              value: 'B',
              label: 'B. Via the online portal at least 24 hours ahead',
            },
            { value: 'C', label: 'C. By phoning the IT support office' },
            { value: 'D', label: 'D. In person on the morning of use' },
          ],
          acceptedAnswers: ['B'],
          explanation:
            'Ở mốc 01:21, thủ thư nhấn mạnh sinh viên phải đặt trước ít nhất 24 giờ qua cổng trực tuyến ("book at least 24 hours in advance using the online portal, not by telephone or email").',
        },
        {
          id: 'l1-q5',
          number: 5,
          type: 'fill_blank',
          instruction: 'Write ONE WORD ONLY (check spelling carefully).',
          prompt:
            'Surname of the academic running the citation workshop: Dr. ________',
          acceptedAnswers: ['Hargreaves', 'Dr Hargreaves', 'Dr. Hargreaves'],
          explanation:
            'Ở mốc 01:40, thủ thư đánh vần rõ tên giảng viên: H-A-R-G-R-E-A-V-E-S (Hargreaves).',
        },
        {
          id: 'l1-q6',
          number: 6,
          type: 'multiple_choice',
          prompt:
            "What are participants advised to bring to Thursday's referencing workshop?",
          options: [
            { value: 'A', label: 'A. Printed course textbooks' },
            { value: 'B', label: 'B. A blank USB drive for handouts' },
            {
              value: 'C',
              label: 'C. Their own laptop configured with campus Wi-Fi',
            },
            { value: 'D', label: 'D. Two signed registration forms' },
          ],
          acceptedAnswers: ['C'],
          explanation:
            'Ở mốc 02:08, tài liệu giấy đã được phát sẵn, sinh viên chỉ cần mang laptop cá nhân đã kết nối Wi-Fi trường để cài phần mềm trích dẫn.',
        },
      ],
    },
  },

  // =========================================================================
  // 2. LISTENING - Exercise 2
  // =========================================================================
  {
    id: '11111111-1111-4111-8111-111111111102',
    slug: 'listening-urban-microclimates-green-roofs',
    skill: 'listening',
    title: 'Section 4: Urban Microclimates and Green Roofs',
    subtitle: 'Bài giảng học thuật về sinh thái đô thị & mái nhà xanh (5 câu)',
    description:
      'Nghe trích đoạn bài giảng đại học về hiệu ứng đảo nhiệt đô thị, khả năng giảm điện năng làm mát tại Melbourne và lưu giữ nước mưa của hệ mái xanh.',
    duration_minutes: 8,
    difficulty: 'Academic • Section 4',
    is_sample: false,
    order_index: 2,
    content: {
      kind: 'listening',
      audioUrl: '/audio/listening-green-roofs.wav',
      sectionLabel: 'Section 4 • University Lecture',
      context:
        'You will hear part of an urban ecology lecture about vegetated roofs in cities. Answer the multiple-choice and note-completion questions below.',
      transcript: [
        {
          speaker: 'Lecturer',
          time: '00:00',
          text: "Welcome to today's urban ecology lecture. We will examine how green roofs help mitigate the urban heat island effect in densely populated cities.",
        },
        {
          speaker: 'Lecturer',
          time: '00:10',
          text: 'Conventional dark asphalt roofs absorb solar radiation and can reach surface temperatures of up to 70 degrees Celsius in summer. By contrast, an extensive green roof planted with drought-resistant sedum keeps roof surfaces close to ambient air temperature.',
        },
        {
          speaker: 'Lecturer',
          time: '00:29',
          text: 'In a three-year study conducted in Melbourne, buildings fitted with vegetated roofs reduced summer air-conditioning energy demand by 32 percent on the top floor.',
        },
        {
          speaker: 'Lecturer',
          time: '00:40',
          text: 'Beyond cooling, the substrate layer acts like a sponge during heavy rainfall. Specifically, a substrate depth of 15 centimetres can retain up to 65 percent of annual stormwater runoff, easing pressure on municipal drainage networks.',
        },
        {
          speaker: 'Lecturer',
          time: '00:59',
          text: 'However, structural engineers warn that retrofitting older commercial buildings often fails not because of waterproofing, but due to insufficient load-bearing capacity in existing steel beams.',
        },
      ],
      questions: [
        {
          id: 'l2-q1',
          number: 1,
          type: 'fill_blank',
          instruction: 'Write ONE NUMBER ONLY.',
          prompt:
            'Conventional dark asphalt roofs can reach summer surface temperatures of up to ________ degrees Celsius.',
          acceptedAnswers: ['70', 'seventy'],
          explanation:
            'Ở mốc 00:10, giảng viên nêu mái nhựa đường tối màu có thể đạt tới 70 độ C vào mùa hè.',
        },
        {
          id: 'l2-q2',
          number: 2,
          type: 'fill_blank',
          instruction: 'Write ONE WORD ONLY.',
          prompt:
            'Extensive green roofs are commonly planted with drought-resistant ________.',
          acceptedAnswers: ['sedum'],
          explanation:
            'Ở mốc 00:10, cây chịu hạn được trồng phổ biến trên mái xanh quảng canh là "sedum".',
        },
        {
          id: 'l2-q3',
          number: 3,
          type: 'multiple_choice',
          prompt:
            'In the Melbourne study, by how much did vegetated roofs cut top-floor summer air-conditioning demand?',
          options: [
            { value: 'A', label: 'A. 15%' },
            { value: 'B', label: 'B. 32%' },
            { value: 'C', label: 'C. 65%' },
            { value: 'D', label: 'D. 70%' },
          ],
          acceptedAnswers: ['B'],
          explanation:
            'Ở mốc 00:29, nghiên cứu kéo dài 3 năm tại Melbourne ghi nhận mức giảm 32% nhu cầu điện điều hòa tầng áp mái.',
        },
        {
          id: 'l2-q4',
          number: 4,
          type: 'fill_blank',
          instruction: 'Write A NUMBER ONLY.',
          prompt:
            'A substrate layer measuring ________ centimetres deep can retain up to 65% of annual stormwater runoff.',
          acceptedAnswers: ['15', 'fifteen'],
          explanation:
            'Ở mốc 00:40, độ dày lớp giá thể được nêu là 15 cm ("a substrate depth of 15 centimetres").',
        },
        {
          id: 'l2-q5',
          number: 5,
          type: 'multiple_choice',
          prompt:
            'According to structural engineers, what is the main reason green-roof retrofits fail on older commercial buildings?',
          options: [
            { value: 'A', label: 'A. Defective waterproof membranes' },
            { value: 'B', label: 'B. Blocked municipal drainage pipes' },
            {
              value: 'C',
              label: 'C. Inadequate load-bearing capacity in existing steel beams',
            },
            { value: 'D', label: 'D. Excessive wind erosion on high floors' },
          ],
          acceptedAnswers: ['C'],
          explanation:
            'Ở mốc 00:59, nguyên nhân thất bại chính không phải chống thấm mà là khả năng chịu tải không đủ của dầm thép hiện hữu.',
        },
      ],
    },
  },

  // =========================================================================
  // 3. READING - Exercise 1 (Sample)
  // =========================================================================
  {
    id: '22222222-2222-4222-8222-222222222201',
    slug: 'reading-sleep-architecture-memory',
    skill: 'reading',
    title: 'Passage 1: The Architecture of Sleep and Memory Consolidation',
    subtitle: 'Multiple Choice • True/False/Not Given • Fill in the Blank (7 câu)',
    description:
      'Bài đọc học thuật tâm lý - thần kinh học phân tích vai trò của giấc ngủ sóng chậm (SWS) và giấc ngủ REM đối với quá trình củng cố trí nhớ dài hạn.',
    duration_minutes: 20,
    difficulty: 'Academic • Passage 1',
    is_sample: true,
    order_index: 1,
    content: {
      kind: 'reading',
      passageTitle: 'The Architecture of Sleep and Memory Consolidation',
      passageSubtitle:
        'How distinct nocturnal stages transform fragile daily experiences into durable neural networks',
      paragraphs: [
        {
          id: 'A',
          heading: 'Paragraph A',
          text: 'For much of the twentieth century, sleep was widely regarded by behavioural scientists as a passive restorative state whose primary biological function was to conserve metabolic energy and repair cellular tissue. Over the past three decades, however, neuroimaging and electroencephalography (EEG) studies have overturned that assumption. Rather than shutting down, the sleeping human brain cycles through a highly orchestrated sequence of electrical stages every ninety minutes, actively sorting, replaying, and restructuring information acquired during waking hours.',
        },
        {
          id: 'B',
          heading: 'Paragraph B',
          text: 'Central to this nocturnal processing is the division between non-rapid eye movement (NREM) sleep—particularly its deepest phase, slow-wave sleep (SWS)—and rapid eye movement (REM) sleep. During the first half of a typical night, SWS predominates. In this stage, cortical neurons fire in slow, synchronised oscillations while sharp-wave ripples originate in the hippocampus, a seahorse-shaped structure deep in the temporal lobe that acts as a temporary buffer for episodic facts and events. Through this dialogue, fragile short-term traces in the hippocampus are gradually transferred to the neocortex for permanent storage.',
        },
        {
          id: 'C',
          heading: 'Paragraph C',
          text: 'Experimental evidence for slow-wave replay emerged strikingly from a 2007 investigation led by neuroscientist Björn Rasch. Volunteers learned the locations of object pairs on a grid while inhaling the scent of roses. When researchers re-exposed half of the sleeping participants to the same rose odour specifically during SWS, functional MRI scans revealed heightened hippocampal activation, and those participants recalled 97 percent of the locations the next morning, compared with 86 percent in the control group. Crucially, presenting the odour during waking rest or during REM sleep produced no memory advantage whatsoever.',
        },
        {
          id: 'D',
          heading: 'Paragraph D',
          text: 'Whereas SWS stabilises declarative facts, REM sleep—which lengthens markedly in the final hours before dawn—excels at procedural refinement and creative abstraction. During REM, levels of the stress-related neurotransmitter noradrenaline plummet in the cerebral cortex, allowing distant associative networks to connect without emotional hyper-arousal. Individuals deprived selectively of late-night REM sleep can still recite vocabulary lists learned the previous afternoon, yet they perform significantly worse on complex motor sequences and pattern-recognition puzzles.',
        },
        {
          id: 'E',
          heading: 'Paragraph E',
          text: 'Alongside strengthening key circuits, sleep also performs indispensable synaptic pruning. According to the synaptic homeostasis hypothesis proposed by Giulio Tononi and Chiara Cirelli, waking learning continuously potentiates neural connections, consuming space and metabolic resources. Overnight, global synaptic weight is scaled down by roughly twenty percent so that weak, incidental impressions fade while salient connections retain a clearer signal-to-noise ratio. Consequently, chronic sleep restriction impairs not only the retention of yesterday’s lessons but also the brain’s capacity to encode new knowledge the following day.',
        },
      ],
      questions: [
        {
          id: 'r1-q1',
          number: 1,
          type: 'tfng',
          instruction: 'Choose TRUE, FALSE or NOT GIVEN.',
          prompt:
            'Early twentieth-century scientists generally believed that the sleeping brain remained actively engaged in reorganising memories.',
          options: [
            { value: 'TRUE', label: 'TRUE' },
            { value: 'FALSE', label: 'FALSE' },
            { value: 'NOT GIVEN', label: 'NOT GIVEN' },
          ],
          acceptedAnswers: ['FALSE'],
          explanation:
            'Trái ngược với nhận định: các nhà khoa học thế kỷ 20 coi giấc ngủ là trạng thái nghỉ ngơi thụ động ("passive restorative state") để tiết kiệm năng lượng, chứ không phải chủ động tái cấu trúc trí nhớ.',
          evidenceParagraphId: 'A',
          evidenceQuote:
            'For much of the twentieth century, sleep was widely regarded by behavioural scientists as a passive restorative state whose primary biological function was to conserve metabolic energy and repair cellular tissue.',
        },
        {
          id: 'r1-q2',
          number: 2,
          type: 'fill_blank',
          instruction: 'Write ONE WORD ONLY from the passage.',
          prompt:
            'The ________ serves as a temporary storage buffer for newly formed episodic memories before they move to the neocortex.',
          acceptedAnswers: ['hippocampus'],
          explanation:
            'Đoạn B mô tả "hippocampus" đóng vai trò bộ đệm tạm thời ("temporary buffer") cho dữ kiện và sự kiện trước khi chuyển sang neocortex.',
          evidenceParagraphId: 'B',
          evidenceQuote:
            '...while sharp-wave ripples originate in the hippocampus, a seahorse-shaped structure deep in the temporal lobe that acts as a temporary buffer for episodic facts and events.',
        },
        {
          id: 'r1-q3',
          number: 3,
          type: 'tfng',
          instruction: 'Choose TRUE, FALSE or NOT GIVEN.',
          prompt:
            'In Björn Rasch’s 2007 experiment, releasing the rose scent during REM sleep improved participants’ recall just as effectively as releasing it during slow-wave sleep.',
          options: [
            { value: 'TRUE', label: 'TRUE' },
            { value: 'FALSE', label: 'FALSE' },
            { value: 'NOT GIVEN', label: 'NOT GIVEN' },
          ],
          acceptedAnswers: ['FALSE'],
          explanation:
            'Đoạn C khẳng định việc phát mùi hoa hồng trong giai đoạn REM không mang lại bất kỳ lợi thế ghi nhớ nào ("produced no memory advantage whatsoever").',
          evidenceParagraphId: 'C',
          evidenceQuote:
            'Crucially, presenting the odour during waking rest or during REM sleep produced no memory advantage whatsoever.',
        },
        {
          id: 'r1-q4',
          number: 4,
          type: 'tfng',
          instruction: 'Choose TRUE, FALSE or NOT GIVEN.',
          prompt:
            'Older adults experience a faster decline in slow-wave sleep than in REM sleep after the age of sixty.',
          options: [
            { value: 'TRUE', label: 'TRUE' },
            { value: 'FALSE', label: 'FALSE' },
            { value: 'NOT GIVEN', label: 'NOT GIVEN' },
          ],
          acceptedAnswers: ['NOT GIVEN'],
          explanation:
            'Toàn bộ bài đọc không đề cập đến sự khác biệt theo độ tuổi hay người trên 60 tuổi.',
          evidenceParagraphId: 'B',
          evidenceQuote:
            'During the first half of a typical night, SWS predominates.',
        },
        {
          id: 'r1-q5',
          number: 5,
          type: 'multiple_choice',
          prompt:
            'What happens when learners are selectively deprived of late-night REM sleep?',
          options: [
            {
              value: 'A',
              label:
                'A. They lose all ability to recall vocabulary lists studied the day before.',
            },
            {
              value: 'B',
              label:
                'B. Cortical noradrenaline drops to zero during daytime testing.',
            },
            {
              value: 'C',
              label:
                'C. Their performance on complex motor skills and pattern recognition suffers.',
            },
            {
              value: 'D',
              label:
                'D. Their hippocampus permanently stops communicating with the neocortex.',
            },
          ],
          acceptedAnswers: ['C'],
          explanation:
            'Đoạn D nêu rõ người bị thiếu ngủ REM cuối đêm vẫn nhớ từ vựng nhưng làm kém hơn đáng kể ở chuỗi vận động phức tạp và giải đố nhận diện quy luật.',
          evidenceParagraphId: 'D',
          evidenceQuote:
            'Individuals deprived selectively of late-night REM sleep can still recite vocabulary lists learned the previous afternoon, yet they perform significantly worse on complex motor sequences and pattern-recognition puzzles.',
        },
        {
          id: 'r1-q6',
          number: 6,
          type: 'fill_blank',
          instruction: 'Write ONE WORD ONLY from the passage.',
          prompt:
            'During REM sleep, levels of the neurotransmitter ________ fall sharply in the cerebral cortex.',
          acceptedAnswers: ['noradrenaline'],
          explanation:
            'Đoạn D chỉ rõ nồng độ chất dẫn truyền thần kinh liên quan đến căng thẳng "noradrenaline" giảm mạnh ("plummet") trong vỏ não khi ngủ REM.',
          evidenceParagraphId: 'D',
          evidenceQuote:
            'During REM, levels of the stress-related neurotransmitter noradrenaline plummet in the cerebral cortex, allowing distant associative networks to connect...',
        },
        {
          id: 'r1-q7',
          number: 7,
          type: 'multiple_choice',
          prompt:
            'According to Tononi and Cirelli’s synaptic homeostasis hypothesis, why is synaptic scaling-down essential?',
          options: [
            {
              value: 'A',
              label:
                'A. It eliminates unimportant traces and preserves capacity for new learning the next day.',
            },
            {
              value: 'B',
              label:
                'B. It doubles the total number of synapses in the temporal lobe overnight.',
            },
            {
              value: 'C',
              label:
                'C. It prevents the brain from entering ninety-minute electrical cycles.',
            },
            {
              value: 'D',
              label:
                'D. It replaces neocortical storage with hippocampal storage.',
            },
          ],
          acceptedAnswers: ['A'],
          explanation:
            'Đoạn E giải thích việc giảm ~20% trọng số khớp thần kinh giúp làm mờ các ấn tượng vụn vặt, tăng tỷ lệ tín hiệu/nhiễu và duy trì khả năng tiếp nhận kiến thức mới vào ngày hôm sau.',
          evidenceParagraphId: 'E',
          evidenceQuote:
            'Overnight, global synaptic weight is scaled down by roughly twenty percent so that weak, incidental impressions fade while salient connections retain a clearer signal-to-noise ratio.',
        },
      ],
    },
  },

  // =========================================================================
  // 4. READING - Exercise 2
  // =========================================================================
  {
    id: '22222222-2222-4222-8222-222222222202',
    slug: 'reading-desalination-freshwater-deficit',
    skill: 'reading',
    title: 'Passage 2: Desalination and the Global Freshwater Deficit',
    subtitle: 'Multiple Choice • True/False/Not Given • Fill in the Blank (6 câu)',
    description:
      'Bài đọc học thuật về công nghệ khử mặn thẩm thấu ngược (Reverse Osmosis), bài toán tiêu thụ năng lượng và tác động của nước muối đậm đặc đối với hệ sinh thái đáy biển.',
    duration_minutes: 20,
    difficulty: 'Academic • Passage 2',
    is_sample: false,
    order_index: 2,
    content: {
      kind: 'reading',
      passageTitle: 'Desalination and the Global Freshwater Deficit',
      passageSubtitle:
        'Technological breakthroughs and ecological trade-offs in turning seawater into municipal supply',
      paragraphs: [
        {
          id: 'A',
          heading: 'Paragraph A',
          text: 'Although water covers more than seventy percent of Earth’s surface, less than one percent exists as accessible liquid freshwater in rivers, lakes, and shallow aquifers. As prolonged droughts and coastal urbanisation strain traditional reservoirs, more than 16,000 desalination plants now operate worldwide, supplying roughly 95 million cubic metres of potable water every day.',
        },
        {
          id: 'B',
          heading: 'Paragraph B',
          text: 'Historically, desalination relied on thermal distillation—boiling seawater and condensing the vapour—a process feasible chiefly in oil-rich Gulf states. Since the 1990s, however, membrane-based seawater reverse osmosis (SWRO) has captured nearly seventy percent of global capacity. By forcing pressurised seawater through semi-permeable polyamide membranes and recovering pressure from the outgoing stream via isobaric energy-recovery devices, modern SWRO facilities consume around 3 kilowatt-hours per cubic metre, less than a quarter of the energy required forty years ago.',
        },
        {
          id: 'C',
          heading: 'Paragraph C',
          text: 'Despite impressive efficiency gains, ecological concerns centre on hyper-saline brine, the concentrated by-product pumped back into coastal waters. For every litre of freshwater produced, plants typically discharge 1.5 litres of brine containing nearly twice the salinity of ambient seawater, along with trace anti-scalants. Because dense brine sinks rapidly, poorly diffused outfalls can deplete dissolved oxygen along the seabed and harm benthic organisms such as seagrass meadows and coral larvae.',
        },
        {
          id: 'D',
          heading: 'Paragraph D',
          text: 'To address brine disposal, chemical engineers are piloting “brine mining” systems that extract commercially valuable minerals—including magnesium, lithium, and sodium hydroxide—before discharge. While mineral recovery does not yet offset the full capital cost of membrane plants, coupling multi-port ocean diffusers with solar-powered SWRO arrays offers coastal municipalities a realistic pathway toward climate-resilient water security.',
        },
      ],
      questions: [
        {
          id: 'r2-q1',
          number: 1,
          type: 'tfng',
          instruction: 'Choose TRUE, FALSE or NOT GIVEN.',
          prompt:
            'Thermal distillation still accounts for more than seventy percent of global desalination capacity today.',
          options: [
            { value: 'TRUE', label: 'TRUE' },
            { value: 'FALSE', label: 'FALSE' },
            { value: 'NOT GIVEN', label: 'NOT GIVEN' },
          ],
          acceptedAnswers: ['FALSE'],
          explanation:
            'Đoạn B chỉ ra rằng từ thập niên 1990, công nghệ màng thẩm thấu ngược (SWRO) mới chiếm gần 70% công suất toàn cầu, chứ không phải chưng cất nhiệt.',
          evidenceParagraphId: 'B',
          evidenceQuote:
            'Since the 1990s, however, membrane-based seawater reverse osmosis (SWRO) has captured nearly seventy percent of global capacity.',
        },
        {
          id: 'r2-q2',
          number: 2,
          type: 'fill_blank',
          instruction: 'Write ONE WORD ONLY from the passage.',
          prompt:
            'Modern SWRO plants force pressurised seawater through semi-permeable ________ membranes.',
          acceptedAnswers: ['polyamide'],
          explanation:
            'Đoạn B nêu rõ nước biển có áp suất được đẩy qua màng bán thấm bằng chất liệu "polyamide".',
          evidenceParagraphId: 'B',
          evidenceQuote:
            'By forcing pressurised seawater through semi-permeable polyamide membranes...',
        },
        {
          id: 'r2-q3',
          number: 3,
          type: 'multiple_choice',
          prompt:
            'Why can discharged brine threaten organisms living on the ocean floor?',
          options: [
            {
              value: 'A',
              label:
                'A. It floats on the ocean surface and blocks sunlight completely.',
            },
            {
              value: 'B',
              label:
                'B. Its high density causes it to sink and lower dissolved oxygen near the seabed.',
            },
            {
              value: 'C',
              label:
                'C. It raises coastal water temperatures by more than thirty degrees.',
            },
            {
              value: 'D',
              label: 'D. It removes all lithium from natural marine ecosystems.',
            },
          ],
          acceptedAnswers: ['B'],
          explanation:
            'Đoạn C giải thích nước muối đặc (brine) nặng nên chìm nhanh xuống đáy biển và làm suy giảm oxy hòa tan nếu không được khuếch tán tốt.',
          evidenceParagraphId: 'C',
          evidenceQuote:
            'Because dense brine sinks rapidly, poorly diffused outfalls can deplete dissolved oxygen along the seabed and harm benthic organisms...',
        },
        {
          id: 'r2-q4',
          number: 4,
          type: 'fill_blank',
          instruction: 'Write ONE NUMBER ONLY from the passage.',
          prompt:
            'Producing one litre of freshwater typically generates ________ litres of concentrated brine.',
          acceptedAnswers: ['1.5'],
          explanation:
            'Đoạn C ghi rõ: cứ mỗi lít nước ngọt sản xuất ra, nhà máy thường thải ra 1.5 lít nước muối đậm đặc.',
          evidenceParagraphId: 'C',
          evidenceQuote:
            'For every litre of freshwater produced, plants typically discharge 1.5 litres of brine...',
        },
        {
          id: 'r2-q5',
          number: 5,
          type: 'tfng',
          instruction: 'Choose TRUE, FALSE or NOT GIVEN.',
          prompt:
            'Revenue from extracting lithium and magnesium already pays for the entire construction cost of SWRO plants.',
          options: [
            { value: 'TRUE', label: 'TRUE' },
            { value: 'FALSE', label: 'FALSE' },
            { value: 'NOT GIVEN', label: 'NOT GIVEN' },
          ],
          acceptedAnswers: ['FALSE'],
          explanation:
            'Đoạn D nêu rõ việc thu hồi khoáng sản hiện chưa bù đắp được toàn bộ chi phí vốn đầu tư của nhà máy màng lọc.',
          evidenceParagraphId: 'D',
          evidenceQuote:
            'While mineral recovery does not yet offset the full capital cost of membrane plants...',
        },
        {
          id: 'r2-q6',
          number: 6,
          type: 'tfng',
          instruction: 'Choose TRUE, FALSE or NOT GIVEN.',
          prompt:
            'Australia currently operates more solar-powered desalination plants than any European nation.',
          options: [
            { value: 'TRUE', label: 'TRUE' },
            { value: 'FALSE', label: 'FALSE' },
            { value: 'NOT GIVEN', label: 'NOT GIVEN' },
          ],
          acceptedAnswers: ['NOT GIVEN'],
          explanation:
            'Bài đọc không so sánh số lượng nhà máy khử mặn chạy điện mặt trời giữa Úc và châu Âu.',
          evidenceParagraphId: 'A',
          evidenceQuote:
            '...more than 16,000 desalination plants now operate worldwide...',
        },
      ],
    },
  },

  // =========================================================================
  // 5. SPEAKING - Exercise 1 (Sample)
  // =========================================================================
  {
    id: '33333333-3333-4333-8333-333333333301',
    slug: 'speaking-academic-research-digital-learning',
    skill: 'speaking',
    title: 'Full Test 1: Study Habits, Memorable Research & Higher Education',
    subtitle: 'Đủ 3 phần Part 1 • Part 2 (Cue Card) • Part 3 kèm ghi âm & tự đánh giá',
    description:
      'Bộ đề luyện nói IELTS đầy đủ 3 phần: phỏng vấn thói quen học tập (Part 1), bài nói độc lập 2 phút với Cue Card về một dự án/nghiên cứu đáng nhớ (Part 2) và thảo luận chuyên sâu về giáo dục đại học (Part 3).',
    duration_minutes: 14,
    difficulty: 'Academic • Full 3 Parts',
    is_sample: true,
    order_index: 1,
    content: {
      kind: 'speaking',
      topic: 'Study Habits, Rewarding Research & Digital Higher Education',
      parts: [
        {
          partNumber: 1,
          title: 'Part 1: Introduction & Interview',
          instructions:
            'Trả lời tự nhiên từng câu hỏi trong khoảng 20–30 giây/câu (tổng thời gian nói gợi ý 1 phút 30 giây). Bạn có 15 giây xem nhanh câu hỏi.',
          prepSeconds: 15,
          speakSeconds: 90,
          questions: [
            'Do you prefer studying early in the morning or late in the evening? Why?',
            'What kind of environment helps you concentrate best when reading complex material?',
            'How often do you take handwritten notes compared with typing on a laptop or tablet?',
            'Has the way you organise your study schedule changed over the past few years?',
          ],
        },
        {
          partNumber: 2,
          title: 'Part 2: Individual Long Turn (Cue Card)',
          instructions:
            'Bạn có đúng 1 phút (60 giây) để chuẩn bị và ghi dàn ý, sau đó nói liên tục từ 1 đến 2 phút (120 giây) về chủ đề trên Cue Card.',
          prepSeconds: 60,
          speakSeconds: 120,
          cueCard: {
            topicLine:
              'Describe an academic project, presentation, or piece of research that you found particularly rewarding.',
            bullets: [
              'what the topic of the project or research was',
              'who you worked with and how long it took',
              'what challenges you encountered while completing it',
              'and explain why you found this experience intellectually rewarding.',
            ],
            followUp:
              'Rounding-off question: Would you like to explore a similar topic again in the future?',
          },
          questions: [
            'Deliver a continuous 1–2 minute talk covering all four prompts on the cue card.',
          ],
        },
        {
          partNumber: 3,
          title: 'Part 3: Two-Way Abstract Discussion',
          instructions:
            'Mở rộng lập luận mang tính phân tích, khách quan (khoảng 35–45 giây mỗi câu, tổng thời gian gợi ý 2 phút 30 giây).',
          prepSeconds: 15,
          speakSeconds: 150,
          questions: [
            'Why do many universities place increasing emphasis on collaborative group projects rather than individual exams?',
            'In what ways have digital databases and online lectures changed the relationship between students and professors?',
            'Do you think undergraduate students should be taught scientific research methods even if they do not plan an academic career?',
          ],
        },
      ],
      rubric: [
        {
          id: 'fc',
          criterion: 'Fluency and Coherence (Độ trôi chảy & Mạch lạc)',
          description:
            'Duy trì mạch nói tự nhiên, ít ngập ngừng tìm từ; phát triển ý đầy đủ và dùng từ nối (discourse markers) linh hoạt.',
          checklist: [
            'Trả lời trọn vẹn câu hỏi mà không dừng quá lâu (>3 giây) để tìm ý',
            'Part 2 kéo dài ít nhất 90–120 giây với bố cục mở - thân - kết rõ ràng',
            'Dùng linh hoạt từ nối tự nhiên (for instance, having said that, consequently)',
          ],
        },
        {
          id: 'lr',
          criterion: 'Lexical Resource (Vốn từ vựng)',
          description:
            'Sử dụng từ vựng học thuật/chủ đề chính xác, có collocations tự nhiên và khả năng diễn đạt lại (paraphrase).',
          checklist: [
            'Tránh lặp lại nguyên văn từ ngữ trong câu hỏi (biết paraphrase)',
            'Sử dụng được ít nhất 4–5 collocations đúng ngữ cảnh giáo dục/nghiên cứu',
            'Ít nhầm lẫn sắc thái từ vựng gây khó hiểu',
          ],
        },
        {
          id: 'gra',
          criterion: 'Grammatical Range and Accuracy (Đa dạng & Chính xác ngữ pháp)',
          description:
            'Kết hợp câu đơn và câu phức tự nhiên; kiểm soát tốt thì động từ (quá khứ ở Part 2, hiện tại/giả định ở Part 3).',
          checklist: [
            'Dùng đúng thì quá khứ khi kể lại dự án ở Part 2',
            'Có câu phức (mệnh đề quan hệ, câu điều kiện, mệnh đề nhượng bộ) ở Part 3',
            'Hạn chế lỗi chia động từ số ít/số nhiều và mạo từ cơ bản',
          ],
        },
        {
          id: 'pr',
          criterion: 'Pronunciation (Phát âm)',
          description:
            'Phát âm rõ âm cuối, nhấn đúng trọng âm từ/câu và có ngữ điệu lên xuống tự nhiên dễ nghe.',
          checklist: [
            'Phát âm rõ phụ âm cuối (/s/, /z/, /t/, /d/)',
            'Nhấn trọng âm câu (sentence stress) vào từ khóa mang thông tin mới',
            'Tốc độ nói vừa phải, dễ hiểu khi nghe lại bản thu âm',
          ],
        },
      ],
    },
  },

  // =========================================================================
  // 6. SPEAKING - Exercise 2
  // =========================================================================
  {
    id: '33333333-3333-4333-8333-333333333302',
    slug: 'speaking-architecture-public-spaces',
    skill: 'speaking',
    title: 'Full Test 2: Neighbourhoods, Public Buildings & Sustainable Cities',
    subtitle: 'Đủ 3 phần Part 1 • Part 2 (Cue Card) • Part 3 kèm ghi âm & tự đánh giá',
    description:
      'Luyện nói IELTS 3 phần về không gian sống, mô tả một công trình công cộng có thiết kế ấn tượng (Cue Card) và thảo luận quy hoạch đô thị bền vững.',
    duration_minutes: 14,
    difficulty: 'Academic • Full 3 Parts',
    is_sample: false,
    order_index: 2,
    content: {
      kind: 'speaking',
      topic: 'Public Spaces, Impressive Architecture & Urban Planning',
      parts: [
        {
          partNumber: 1,
          title: 'Part 1: Introduction & Interview',
          instructions:
            'Trả lời ngắn gọn, tự nhiên cho các câu hỏi về khu vực bạn sinh sống và công viên công cộng.',
          prepSeconds: 15,
          speakSeconds: 90,
          questions: [
            'What do you like most about the neighbourhood where you currently live?',
            'Are there enough green parks or pedestrian areas near your home?',
            'Do people in your city often use public libraries or community centres?',
          ],
        },
        {
          partNumber: 2,
          title: 'Part 2: Individual Long Turn (Cue Card)',
          instructions:
            'Chuẩn bị dàn ý trong 60 giây, sau đó trình bày liên tục 1–2 phút.',
          prepSeconds: 60,
          speakSeconds: 120,
          cueCard: {
            topicLine:
              'Describe a public building or civic space (such as a museum, station, or library) whose design impressed you.',
            bullets: [
              'where this building or space is located and when you visited it',
              'what its exterior and interior look like',
              'how people in the community use this place',
              'and explain why its architectural design left a strong impression on you.',
            ],
            followUp:
              'Rounding-off question: Do you prefer modern glass buildings or historic architecture?',
          },
          questions: [
            'Speak for up to 2 minutes addressing every bullet point on the cue card.',
          ],
        },
        {
          partNumber: 3,
          title: 'Part 3: Two-Way Abstract Discussion',
          instructions:
            'Phân tích sâu quan điểm xã hội và quy hoạch đô thị (khoảng 2 phút 30 giây).',
          prepSeconds: 15,
          speakSeconds: 150,
          questions: [
            'Should municipal governments prioritise preserving historic buildings or constructing affordable high-rise housing?',
            'How does the design of public spaces influence social interaction among residents of different ages?',
            'What changes do you expect to see in city transport and building design over the next twenty years?',
          ],
        },
      ],
      rubric: [
        {
          id: 'fc',
          criterion: 'Fluency and Coherence (Độ trôi chảy & Mạch lạc)',
          description:
            'Phát triển luận điểm có ví dụ minh họa cụ thể, mạch nói liền mạch.',
          checklist: [
            'Không dừng ngắt quãng dài giữa các câu',
            'Triển khai đủ 4 gợi ý trong Cue Card',
            'Mở rộng lý do và ví dụ khách quan ở Part 3',
          ],
        },
        {
          id: 'lr',
          criterion: 'Lexical Resource (Vốn từ vựng)',
          description:
            'Dùng tốt từ vựng mô tả không gian, kiến trúc và quy hoạch đô thị.',
          checklist: [
            'Dùng từ vựng chủ đề (pedestrian-friendly, natural lighting, heritage preservation)',
            'Biết paraphrase khi chưa nhớ ra từ chuyên ngành',
          ],
        },
        {
          id: 'gra',
          criterion: 'Grammatical Range and Accuracy (Ngữ pháp)',
          description: 'Kết hợp mệnh đề phân từ, câu bị động và câu điều kiện chính xác.',
          checklist: [
            'Dùng câu bị động tự nhiên khi mô tả công trình (was designed by, is surrounded by)',
            'Kiểm soát tốt thì động từ trong toàn bài',
          ],
        },
        {
          id: 'pr',
          criterion: 'Pronunciation (Phát âm)',
          description: 'Trọng âm từ đa âm tiết chính xác (architecture, sustainability).',
          checklist: [
            'Phát âm đúng trọng âm các từ 3–4 âm tiết',
            'Ngữ điệu tự nhiên, không đều đều như đọc văn bản',
          ],
        },
      ],
    },
  },

  // =========================================================================
  // 7. WRITING - Exercise 1: Task 1 (Sample)
  // =========================================================================
  {
    id: '44444444-4444-4444-8444-444444444401',
    slug: 'writing-task1-renewable-electricity-share',
    skill: 'writing',
    title: 'Task 1: Renewable Electricity Share Across Four Countries (2010 & 2025)',
    subtitle: 'Biểu đồ cột & bảng số liệu năng lượng tái tạo • Tối thiểu 150 từ (20 phút)',
    description:
      'Phân tích biểu đồ cột và bảng thống kê tỷ trọng điện năng sản xuất từ năng lượng Mặt trời, Gió và Thủy điện tại Đan Mạch, Đức, Tây Ban Nha và Nhật Bản trong hai năm 2010 và 2025.',
    duration_minutes: 20,
    difficulty: 'Academic • Writing Task 1',
    is_sample: true,
    order_index: 1,
    content: {
      kind: 'writing',
      taskType: 'task1',
      minWords: 150,
      recommendedMinutes: 20,
      prompt:
        'The bar chart and accompanying table show the percentage of total electricity generated from renewable sources (wind, solar, and hydroelectric combined) and the breakdown by source across four countries in 2010 and 2025.',
      instruction:
        'Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      chartData: {
        chartType: 'bar',
        title: 'Share of Total Electricity Generated from Renewables (%)',
        subtitle: 'Combined renewable output (Wind + Solar + Hydro) in 2010 vs. 2025',
        unit: '%',
        categories: ['Denmark', 'Germany', 'Spain', 'Japan'],
        maxValue: 90,
        series: [
          {
            name: '2010 Total Renewable (%)',
            color: '#64748b',
            values: [32, 17, 33, 10],
          },
          {
            name: '2025 Total Renewable (%)',
            color: '#0f766e',
            values: [82, 56, 54, 24],
          },
        ],
        tableHeaders: [
          'Country',
          'Year',
          'Wind (%)',
          'Solar (%)',
          'Hydro (%)',
          'Total Renewable (%)',
        ],
        tableRows: [
          ['Denmark', '2010', 28, 4, 0, 32],
          ['Denmark', '2025', 58, 24, 0, 82],
          ['Germany', '2010', 6, 8, 3, 17],
          ['Germany', '2025', 31, 21, 4, 56],
          ['Spain', '2010', 16, 3, 14, 33],
          ['Spain', '2025', 25, 19, 10, 54],
          ['Japan', '2010', 1, 1, 8, 10],
          ['Japan', '2025', 2, 13, 9, 24],
        ],
      },
      sampleEssay: {
        band: 'Band 8.0 Reference Report (194 words)',
        keyFeatures: [
          'Overview rõ ràng: cả 4 quốc gia đều tăng mạnh tỷ trọng điện tái tạo giai đoạn 2010–2025, trong đó Đan Mạch dẫn đầu năm 2025 còn Nhật Bản luôn thấp nhất.',
          'Xu hướng nguồn điện: điện gió và điện mặt trời là động lực tăng trưởng chính, trong khi thủy điện gần như đi ngang hoặc giảm nhẹ (Tây Ban Nha).',
          'Dẫn chứng số liệu đối chiếu chính xác (Đan Mạch từ 32% vọt lên 82%; Đức tăng hơn gấp ba từ 17% lên 56%).',
        ],
        paragraphs: [
          'The bar chart and table compare the proportion of electricity produced from wind, solar, and hydroelectric power across Denmark, Germany, Spain, and Japan between 2010 and 2025.',
          'Overall, renewable electricity generation expanded substantially in all four nations over the fifteen-year period, driven primarily by surges in wind and solar capacity while hydropower remained relatively static. By 2025, Denmark generated by far the highest share of clean electricity, whereas Japan recorded the lowest figures in both years.',
          'In 2010, Spain and Denmark led the group with roughly one-third of their electricity coming from renewables (33% and 32% respectively). However, Denmark experienced the most dramatic growth, climbing by 50 percentage points to reach 82% in 2025, fuelled by wind power more than doubling to 58% and solar rising sixfold to 24%, despite negligible hydro output. Similarly, Germany more than tripled its renewable share from 17% to 56%, overtaking Spain, whose total rose more moderately to 54% as a slight decline in hydroelectricity (from 14% to 10%) partially offset rapid solar expansion (19%).',
          'By contrast, Japan started at just 10% in 2010—mostly hydroelectric at 8%—and reached 24% in 2025, largely thanks to solar power climbing from 1% to 13%.',
        ],
      },
      rubric: [
        {
          id: 'ta',
          criterion: 'Task Achievement (Hoàn thành yêu cầu bài)',
          description:
            'Đạt tối thiểu 150 từ, có đoạn Overview nêu xu hướng nổi bật nhất (không liệt kê máy móc) và chọn lọc số liệu so sánh chính xác.',
          checklist: [
            'Bài viết đạt từ 150 từ trở lên và không đưa ý kiến chủ quan/dự đoán ngoài biểu đồ',
            'Có đoạn Overview rõ ràng tóm tắt xu hướng tăng chung và vị trí cao nhất/thấp nhất',
            'Kết hợp đối chiếu số liệu từ cả biểu đồ tổng và bảng thành phần (Wind/Solar/Hydro)',
          ],
        },
        {
          id: 'cc',
          criterion: 'Coherence and Cohesion (Mạch lạc & Liên kết)',
          description:
            'Chia đoạn hợp lý (Introduction - Overview - Body 1 - Body 2), liên kết câu tự nhiên.',
          checklist: [
            'Chia 3–4 đoạn văn mạch lạc theo nhóm quốc gia hoặc giai đoạn',
            'Sử dụng từ nối so sánh hiệu quả (By contrast, Similarly, whereas, respectively)',
          ],
        },
        {
          id: 'lr',
          criterion: 'Lexical Resource (Vốn từ vựng mô tả số liệu)',
          description:
            'Đa dạng động từ/danh từ chỉ xu hướng và tỷ lệ mà không lặp từ.',
          checklist: [
            'Biết paraphrase cụm "percentage of electricity generated" (proportion, share, output)',
            'Dùng chính xác cụm từ định lượng (more than tripled, climbed by 50 percentage points)',
          ],
        },
        {
          id: 'gra',
          criterion: 'Grammatical Range and Accuracy (Ngữ pháp)',
          description:
            'Chia đúng thì quá khứ/hoàn thành cho mốc 2010–2025, dùng đúng giới từ chỉ mức tăng giảm.',
          checklist: [
            'Phân biệt đúng "rose to 82%" và "rose by 50 percentage points"',
            'Có cấu trúc câu ghép/mệnh đề phân từ rút gọn chính xác',
          ],
        },
      ],
    },
  },

  // =========================================================================
  // 8. WRITING - Exercise 2: Task 2
  // =========================================================================
  {
    id: '44444444-4444-4444-8444-444444444402',
    slug: 'writing-task2-university-theoretical-vs-vocational',
    skill: 'writing',
    title: 'Task 2: University Curricula — Theoretical Disciplines vs Job-Ready Skills',
    subtitle: 'Bài luận nghị luận học thuật • Tối thiểu 250 từ (40 phút)',
    description:
      'Thảo luận hai quan điểm trái chiều về việc ngân sách đại học nên ưu tiên đào tạo kỹ năng nghề nghiệp thực tiễn hay duy trì nghiên cứu lý thuyết nền tảng, kèm quan điểm cá nhân.',
    duration_minutes: 40,
    difficulty: 'Academic • Writing Task 2',
    is_sample: false,
    order_index: 2,
    content: {
      kind: 'writing',
      taskType: 'task2',
      minWords: 250,
      recommendedMinutes: 40,
      prompt:
        'Some people argue that universities should allocate most of their funding to practical courses that prepare graduates directly for employment, whereas others believe higher education must continue to invest heavily in theoretical sciences and the humanities. Discuss both these views and give your own opinion.',
      instruction:
        'Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      sampleEssay: {
        band: 'Band 8.0 Reference Essay (296 words)',
        keyFeatures: [
          'Trả lời trọn vẹn cả 3 phần của đề: phân tích lập luận ưu tiên kỹ năng nghề nghiệp, phân tích giá trị của khoa học lý thuyết/nhân văn, và nêu rõ lập trường cân bằng ngay từ mở bài đến kết bài.',
          'Mỗi đoạn thân bài có câu chủ đề (topic sentence) rõ ràng, giải thích nguyên nhân - hệ quả và ví dụ thực tế (khoa học máy tính/mật mã học, đạo đức AI).',
          'Từ vựng học thuật chính xác, tự nhiên, không lạm dụng khuôn mẫu sáo rỗng.',
        ],
        paragraphs: [
          'Rising tuition fees and rapidly shifting labour markets have intensified debate over how public and private universities should distribute their budgets. While many contend that higher education ought to prioritise vocationally oriented programmes, others maintain that pure sciences and the humanities remain indispensable. In my view, universities must strike a deliberate balance rather than sacrificing foundational inquiry for short-term employability.',
          'Advocates of career-focused curricula point out that both students and taxpayers expect a tangible economic return on educational investment. Industries such as software engineering, healthcare management, and renewable-energy maintenance face acute skill shortages; equipping undergraduates with hands-on laboratory training, internships, and industry certifications enables smoother transitions into the workforce. Moreover, when graduates secure stable employment quickly, national productivity rises and student debt burdens become far more manageable.',
          'Nevertheless, reducing universities to mere vocational training centres would be dangerously short-sighted. Virtually every transformative technology—from mRNA vaccines to modern cryptography—originated in curiosity-driven theoretical biology, physics, or pure mathematics decades before any commercial application was foreseeable. Equally vital are the humanities, which cultivate critical reasoning, historical perspective, and ethical judgement. As societies grapple with algorithmic bias, climate justice, and bioethics, technical competence divorced from philosophical rigour proves inadequate.',
          'In conclusion, practical training and theoretical scholarship are mutually reinforcing rather than mutually exclusive. Universities should collaborate with employers to embed applied skills into degree pathways, yet they must simultaneously safeguard robust funding for fundamental sciences and humanities so that societies remain capable of both innovation and wise self-governance.',
        ],
      },
      rubric: [
        {
          id: 'tr',
          criterion: 'Task Response (Đáp ứng yêu cầu đề bài)',
          description:
            'Đạt tối thiểu 250 từ, thảo luận công bằng cả hai quan điểm và thể hiện rõ quan điểm cá nhân xuyên suốt bài.',
          checklist: [
            'Bài viết đạt từ 250 từ trở lên',
            'Phân tích đầy đủ cả 2 vế (practical courses & theoretical disciplines) thay vì chỉ nói 1 chiều',
            'Quan điểm cá nhân (opinion) nhất quán ở Mở bài và Kết luận',
          ],
        },
        {
          id: 'cc',
          criterion: 'Coherence and Cohesion (Mạch lạc & Liên kết)',
          description:
            'Mỗi đoạn thân bài tập trung vào một trọng tâm rõ ràng, phát triển luận điểm từ câu chủ đề đến giải thích và ví dụ.',
          checklist: [
            'Mỗi đoạn Body mở đầu bằng một Topic Sentence khái quát luận điểm chính',
            'Dùng đại từ quy chiếu (this, such programmes, these disciplines) mạch lạc',
          ],
        },
        {
          id: 'lr',
          criterion: 'Lexical Resource (Vốn từ vựng học thuật)',
          description:
            'Sử dụng collocations học thuật chính xác, tránh văn phong khẩu ngữ.',
          checklist: [
            'Tránh từ ngữ quá khẩu ngữ (kids, stuff, a lot of, get a good job)',
            'Sử dụng collocations tự nhiên (vocationally oriented, curiosity-driven, mutually reinforcing)',
          ],
        },
        {
          id: 'gra',
          criterion: 'Grammatical Range and Accuracy (Đa dạng & Chính xác ngữ pháp)',
          description:
            'Đa dạng cấu trúc câu phức, câu nhượng bộ, danh động từ làm chủ ngữ và dấu câu chuẩn xác.',
          checklist: [
            'Sử dụng thành thạo cấu trúc nhượng bộ (While..., Nevertheless...)',
            'Không mắc lỗi câu cụt (fragment) hoặc nối hai mệnh đề độc lập bằng dấu phẩy (comma splice)',
          ],
        },
      ],
    },
  },
];

export const SAMPLE_EXERCISES: Exercise[] = [
  ...CORE_SAMPLE_EXERCISES,
  ...IMPORTED_EXERCISES,
];

export function getSampleExercisesBySkill(skill: Exercise['skill']): Exercise[] {
  return SAMPLE_EXERCISES.filter((ex) => ex.skill === skill).sort(
    (a, b) => a.order_index - b.order_index
  );
}

export function findSampleExerciseByIdOrSlug(idOrSlug: string): Exercise | undefined {
  return SAMPLE_EXERCISES.find(
    (ex) => ex.id === idOrSlug || ex.slug === idOrSlug
  );
}
