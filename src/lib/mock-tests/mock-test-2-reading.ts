import type { MockReadingPassage } from './types';

export const MOCK_TEST_2_READING_PASSAGES: MockReadingPassage[] = [
  {
    "passageNumber": 1,
    "title": "Passage 1: The Rise of Vertical Farming",
    "subtitle": "Indoor multi-layer farming, hydroponic vs. aeroponic cultivation, and the economics of urban agriculture",
    "paragraphs": [
      {
        "id": "A",
        "text": "As the global population continues to expand, projecting to reach nearly 10 billion by 2050, traditional agriculture faces unprecedented challenges. Conventional farming requires vast expanses of arable land, significant fresh water resources, and relies heavily on complex supply chains that are increasingly vulnerable to climate change. In response to these pressing limitations, a revolutionary agricultural paradigm has emerged: vertical farming. This highly innovative method involves growing crops in stacked layers within controlled indoor environments, typically located in dense urban areas. By bringing the farm directly into the city, vertical farming drastically reduces transportation emissions and food miles, offering a highly localized solution to a global crisis."
      },
      {
        "id": "B",
        "text": "The mechanics of vertical farming rely entirely on advanced indoor agricultural technologies rather than natural sunlight or soil. Most facilities utilize hydroponics, where roots are submerged in a nutrient-rich water solution instead of traditional earth. Another increasingly common method is aeroponics, a system originally developed by NASA, where roots hang directly in the air and receive a continuous, highly calibrated nutrient mist. Because these environments are completely enclosed, vertical farms do not rely on natural solar cycles; instead, they use sophisticated LED lighting systems programmed to emit specific light spectrums optimized for maximum photosynthesis."
      },
      {
        "id": "C",
        "text": "The environmental benefits of this controlled-environment agriculture are substantial. Because the systems are closed-loop, vertical farming saves up to 95% water compared to conventional field farming, capturing and recycling moisture transpired by the plants. Furthermore, the sterile indoor environment fundamentally changes pest management. By keeping insects out through strict biosecurity protocols, vertical farming completely eliminates the need for chemical pesticides, resulting in cleaner, safer produce. Additionally, independent of external weather conditions, these facilities can guarantee a consistent, year-round yield, harvesting crops multiple times a year regardless of the season."
      },
      {
        "id": "D",
        "text": "Despite its remarkable potential, vertical farming is not without significant drawbacks. The capital required to construct a state-of-the-art facility is enormous, with sensors, climate control systems, and specialized infrastructure driving up initial setup costs. However, the major ongoing expense remains energy consumption. Powering thousands of high-intensity LED lights and maintaining precise environmental controls 24 hours a day demands a massive amount of electricity. This high energy requirement currently makes vertical farming economically viable primarily for fast-growing, high-margin crops like leafy greens and herbs, rather than staple calorie crops like wheat or rice."
      },
      {
        "id": "E",
        "text": "The future outlook for vertical farming hinges on overcoming these economic and energetic hurdles. Engineers and agronomists are actively working on increasing the efficiency of lighting systems and exploring ways of integrating renewable energy sources, such as solar and wind power, directly into facility designs to offset these costs. If the industry can successfully reduce its energy footprint, vertical farming stands to become a crucial pillar of global food security, resilient to a changing climate and capable of sustainably feeding the megacities of tomorrow."
      }
    ],
    "groups": [
      {
        "id": "m2-r-p1-g1",
        "type": "select",
        "title": "Questions 1–4: True / False / Not Given",
        "instructions": "Do the following statements agree with the information given in the passage? Write TRUE, FALSE, or NOT GIVEN.",
        "tip": "Tách nhận định thành từng ý nhỏ để đối chiếu. Chọn FALSE khi bài đọc khẳng định điều ngược lại; chọn NOT GIVEN khi bài đọc không hề đề cập hoặc không so sánh chi tiết đó.",
        "options": [
          {
            "value": "TRUE",
            "label": "TRUE"
          },
          {
            "value": "FALSE",
            "label": "FALSE"
          },
          {
            "value": "NOT GIVEN",
            "label": "NOT GIVEN"
          }
        ],
        "questions": [
          {
            "id": "m2-r-1",
            "number": 1,
            "prompt": "Vertical farming relies heavily on natural sunlight to grow crops efficiently.",
            "answer": "FALSE",
            "explanation": "Đoạn B nêu thông tin trái ngược trực tiếp với câu đề: \"The mechanics of vertical farming rely entirely on advanced indoor agricultural technologies rather than natural sunlight or soil.\".",
            "keywords": [
              "vertical",
              "farming",
              "relies",
              "heavily"
            ],
            "evidence": {
              "ref": "B",
              "quote": "The mechanics of vertical farming rely entirely on advanced indoor agricultural technologies rather than natural sunlight or soil."
            }
          },
          {
            "id": "m2-r-2",
            "number": 2,
            "prompt": "Aeroponics generally uses less water than hydroponic systems.",
            "answer": "NOT GIVEN",
            "explanation": "Đoạn C đề cập bối cảnh liên quan (\"Because the systems are closed-loop, vertical farming saves up to 95% water compared to conventional field farming, capturing and recycling moisture transpired by...\") nhưng không hề xác nhận hay phủ nhận chi tiết so sánh/khẳng định trong câu hỏi, nên đáp án là NOT GIVEN.",
            "keywords": [
              "aeroponics",
              "generally",
              "uses",
              "less"
            ],
            "evidence": {
              "ref": "C",
              "quote": "Because the systems are closed-loop, vertical farming saves up to 95% water compared to conventional field farming, capturing and recycling moisture transpired by the plants."
            }
          },
          {
            "id": "m2-r-3",
            "number": 3,
            "prompt": "Vertical farms are capable of producing harvests regardless of the external season.",
            "answer": "TRUE",
            "explanation": "Đoạn C xác nhận trực tiếp nội dung nhận định này: \"Additionally, independent of external weather conditions, these facilities can guarantee a consistent, year-round yield, harvesting crops multiple times a year re...\".",
            "keywords": [
              "vertical",
              "farms",
              "capable",
              "producing"
            ],
            "evidence": {
              "ref": "C",
              "quote": "Additionally, independent of external weather conditions, these facilities can guarantee a consistent, year-round yield, harvesting crops multiple times a year regardless of the season."
            }
          },
          {
            "id": "m2-r-4",
            "number": 4,
            "prompt": "The initial setup cost of a vertical farm is cheaper than purchasing traditional farmland.",
            "answer": "FALSE",
            "explanation": "Đoạn A nêu thông tin trái ngược trực tiếp với câu đề: \"By bringing the farm directly into the city, vertical farming drastically reduces transportation emissions and food miles, offering a highly localized solution to...\".",
            "keywords": [
              "initial",
              "setup",
              "cost",
              "vertical"
            ],
            "evidence": {
              "ref": "A",
              "quote": "By bringing the farm directly into the city, vertical farming drastically reduces transportation emissions and food miles, offering a highly localized solution to a global crisis."
            }
          }
        ]
      },
      {
        "id": "m2-r-p1-g2",
        "type": "fill",
        "title": "Questions 5–8: Table / Notes Completion",
        "instructions": "Complete the table below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
        "tip": "Quét nhanh các mốc thời gian, tên riêng hoặc thuật ngữ ở cột đầu để định vị chính xác đoạn chứa thông tin, sau đó lấy đúng từ nguyên bản trong bài theo đúng giới hạn từ.",
        "questions": [
          {
            "id": "m2-r-5",
            "number": 5,
            "prompt": "Hydroponics — Nutrient-rich ________ — Uses sophisticated LED lighting",
            "answer": "water",
            "explanation": "Thông tin cần điền là \"water\", xuất hiện trực tiếp trong Đoạn B: \"Most facilities utilize hydroponics, where roots are submerged in a nutrient-rich water solution instead of traditional earth.\".",
            "keywords": [
              "hydroponics",
              "nutrient-rich",
              "uses",
              "sophisticated"
            ],
            "evidence": {
              "ref": "B",
              "quote": "Most facilities utilize hydroponics, where roots are submerged in a nutrient-rich water solution instead of traditional earth."
            }
          },
          {
            "id": "m2-r-6",
            "number": 6,
            "prompt": "Aeroponics — Roots hang in the ________ — Receives continuous nutrient mist",
            "answer": "air",
            "explanation": "Thông tin cần điền là \"air\", xuất hiện trực tiếp trong Đoạn B: \"Another increasingly common method is aeroponics, a system originally developed by NASA, where roots hang directly in the air and receive a continuous, highly cal...\".",
            "keywords": [
              "aeroponics",
              "roots",
              "hang",
              "receives"
            ],
            "evidence": {
              "ref": "B",
              "quote": "Another increasingly common method is aeroponics, a system originally developed by NASA, where roots hang directly in the air and receive a continuous, highly calibrated nutrient mist."
            }
          },
          {
            "id": "m2-r-7",
            "number": 7,
            "prompt": "Closed-loop systems — Sterile indoor environment — Saves up to 95% ________",
            "answer": "water",
            "explanation": "Thông tin cần điền là \"water\", xuất hiện trực tiếp trong Đoạn C: \"Because the systems are closed-loop, vertical farming saves up to 95% water compared to conventional field farming, capturing and recycling moisture transpired by...\".",
            "keywords": [
              "closed-loop",
              "systems",
              "sterile",
              "indoor"
            ],
            "evidence": {
              "ref": "C",
              "quote": "Because the systems are closed-loop, vertical farming saves up to 95% water compared to conventional field farming, capturing and recycling moisture transpired by the plants."
            }
          },
          {
            "id": "m2-r-8",
            "number": 8,
            "prompt": "Biosecurity protocols — No insects — Eliminates need for chemical ________",
            "answer": "pesticides",
            "explanation": "Thông tin cần điền là \"pesticides\", xuất hiện trực tiếp trong Đoạn C: \"By keeping insects out through strict biosecurity protocols, vertical farming completely eliminates the need for chemical pesticides, resulting in cleaner, safer ...\".",
            "keywords": [
              "biosecurity",
              "protocols",
              "insects",
              "eliminates"
            ],
            "evidence": {
              "ref": "C",
              "quote": "By keeping insects out through strict biosecurity protocols, vertical farming completely eliminates the need for chemical pesticides, resulting in cleaner, safer produce."
            }
          }
        ]
      },
      {
        "id": "m2-r-p1-g3",
        "type": "fill",
        "title": "Questions 9–13: Short-Answer Questions",
        "instructions": "Answer the questions below. Choose NO MORE THAN THREE WORDS from the passage for each answer.",
        "tip": "Xác định từ để hỏi (What, Which, Who, When) để biết chính xác loại danh từ cần tìm, giữ nguyên chính tả (kể cả số ít/số nhiều) như văn bản gốc.",
        "questions": [
          {
            "id": "m2-r-9",
            "number": 9,
            "prompt": "What type of locations are vertical farms typically built in?",
            "answer": "urban areas",
            "accepted": [
              "dense urban areas"
            ],
            "explanation": "Thông tin cần điền là \"urban areas\", xuất hiện trực tiếp trong Đoạn A: \"This highly innovative method involves growing crops in stacked layers within controlled indoor environments, typically located in dense urban areas.\".",
            "keywords": [
              "type",
              "locations",
              "vertical",
              "farms"
            ],
            "evidence": {
              "ref": "A",
              "quote": "This highly innovative method involves growing crops in stacked layers within controlled indoor environments, typically located in dense urban areas."
            }
          },
          {
            "id": "m2-r-10",
            "number": 10,
            "prompt": "What specific agricultural method relies on a highly calibrated nutrient mist?",
            "answer": "aeroponics",
            "explanation": "Thông tin cần điền là \"aeroponics\", xuất hiện trực tiếp trong Đoạn B: \"Another increasingly common method is aeroponics, a system originally developed by NASA, where roots hang directly in the air and receive a continuous, highly cal...\".",
            "keywords": [
              "specific",
              "agricultural",
              "method",
              "relies"
            ],
            "evidence": {
              "ref": "B",
              "quote": "Another increasingly common method is aeroponics, a system originally developed by NASA, where roots hang directly in the air and receive a continuous, highly calibrated nutrient mist."
            }
          },
          {
            "id": "m2-r-11",
            "number": 11,
            "prompt": "What is the primary ongoing expense involved in operating a vertical farm?",
            "answer": "energy consumption",
            "explanation": "Thông tin cần điền là \"energy consumption\", xuất hiện trực tiếp trong Đoạn D: \"However, the major ongoing expense remains energy consumption.\".",
            "keywords": [
              "primary",
              "ongoing",
              "expense",
              "involved"
            ],
            "evidence": {
              "ref": "D",
              "quote": "However, the major ongoing expense remains energy consumption."
            }
          },
          {
            "id": "m2-r-12",
            "number": 12,
            "prompt": "What type of produce is currently the most economically viable for indoor farming?",
            "answer": "leafy greens",
            "accepted": [
              "leafy greens and herbs"
            ],
            "explanation": "Thông tin cần điền là \"leafy greens\", xuất hiện trực tiếp trong Đoạn D: \"This high energy requirement currently makes vertical farming economically viable primarily for fast-growing, high-margin crops like leafy greens and herbs, rathe...\".",
            "keywords": [
              "type",
              "produce",
              "currently",
              "economically"
            ],
            "evidence": {
              "ref": "D",
              "quote": "This high energy requirement currently makes vertical farming economically viable primarily for fast-growing, high-margin crops like leafy greens and herbs, rather than staple calorie crops like wheat or rice."
            }
          },
          {
            "id": "m2-r-13",
            "number": 13,
            "prompt": "What type of power sources are being integrated into designs to offset high electricity costs?",
            "answer": "renewable energy sources",
            "accepted": [
              "renewable energy"
            ],
            "explanation": "Thông tin cần điền là \"renewable energy sources\", xuất hiện trực tiếp trong Đoạn E: \"Engineers and agronomists are actively working on increasing the efficiency of lighting systems and exploring ways of integrating renewable energy sources, such a...\".",
            "keywords": [
              "type",
              "power",
              "sources",
              "being"
            ],
            "evidence": {
              "ref": "E",
              "quote": "Engineers and agronomists are actively working on increasing the efficiency of lighting systems and exploring ways of integrating renewable energy sources, such as solar and wind power, directly into facility designs to offset these costs."
            }
          }
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "arable land",
        "definition": "đất canh tác nông nghiệp",
        "phonetic": "/ˈærəbl lænd/",
        "example": "Traditional farming relies on vast expanses of arable land."
      },
      {
        "term": "food miles",
        "definition": "quãng đường vận chuyển thực phẩm từ nơi sản xuất đến người tiêu dùng",
        "phonetic": "/fuːd maɪlz/",
        "example": "Urban vertical farms drastically cut food miles and transit emissions."
      },
      {
        "term": "hydroponics",
        "definition": "kỹ thuật trồng cây thủy canh không dùng đất",
        "phonetic": "/ˌhaɪdrəˈpɒnɪks/",
        "example": "Hydroponics suspends plant roots in a nutrient-rich water solution."
      },
      {
        "term": "aeroponics",
        "definition": "kỹ thuật trồng cây khí canh phun sương dinh dưỡng",
        "phonetic": "/ˌeərəˈpɒnɪks/",
        "example": "Aeroponics misting systems expose suspended roots to oxygen and nutrients."
      },
      {
        "term": "biosecurity",
        "definition": "an toàn sinh học (kiểm soát sâu bệnh, mầm bệnh)",
        "phonetic": "/ˌbaɪəʊsɪˈkjʊərəti/",
        "example": "Strict biosecurity protocols eliminate the need for chemical pesticides."
      },
      {
        "term": "viable",
        "definition": "khả thi về mặt kinh tế hoặc kỹ thuật",
        "phonetic": "/ˈvaɪəbl/",
        "example": "Currently, fast-growing leafy greens are the most economically viable indoor crops."
      }
    ]
  },
  {
    "passageNumber": 2,
    "title": "Passage 2: The Psychology of Urban Design",
    "subtitle": "How biophilic elements, street legibility, and public spaces influence mental health in modern cities",
    "paragraphs": [
      {
        "id": "A",
        "text": "For centuries, urban planners focused primarily on the functional efficiency of cities: traffic flow, sanitation, and industrial zoning. However, contemporary research in environmental psychology has sparked a paradigm shift, demonstrating that cities have a profound impact on human emotional well-being. The built environment is no longer viewed merely as a passive backdrop to human activity, but as an active agent that significantly shapes our cognitive states, stress levels, and social behaviors."
      },
      {
        "id": "B",
        "text": "A foundational concept in this field is biophilia, the psychological principle that explains human attraction to nature and natural systems. Studies consistently show that urban populations with regular access to green spaces exhibit significantly lower baseline levels of cortisol, the primary stress hormone. Parks, tree-lined avenues, and even small community gardens provide crucial cognitive restoration, allowing the brain to recover from the sensory overload typical of dense urban environments. Integrating natural elements into cityscapes is not merely a cosmetic luxury; it is a fundamental public health necessity."
      },
      {
        "id": "C",
        "text": "Navigability, or how easily individuals can orient themselves and move through a city, is another critical psychological factor. Clear, highly legible street layouts with prominent architectural landmarks allow residents to form accurate mental maps. Conversely, confusing street layouts and winding paths without distinct landmarks severely increase anxiety and disorientation. When people feel perpetually lost in their own environment, it fosters an underlying sense of vulnerability and drastically reduces their willingness to explore their surroundings."
      },
      {
        "id": "D",
        "text": "The physical aesthetics of architecture also matter deeply. The materials, scale, and facade of buildings communicate specific emotional cues. Imposing concrete buildings, typical of mid-century Brutalism, often provoke feelings of alienation, intimidation, and unease, emphasizing institutional power over individual comfort. In contrast, architecture that incorporates organic curves, varied textures, and human-scaled proportions tends to foster feelings of safety and warmth. The visual monotony of endless glass skyscrapers can be as psychologically exhausting as an aggressively harsh concrete block."
      },
      {
        "id": "E",
        "text": "Furthermore, the design of social spaces dictates the quality of community interaction. Public squares, wide pedestrian sidewalks, and accessible plazas are essential for fostering community relationships and combating urban loneliness. When cities prioritize automotive traffic over pedestrian infrastructure, they inadvertently design out the casual, serendipitous social encounters that build neighborhood cohesion and trust. A well-designed public square acts as an outdoor living room, a democratic space where diverse demographics can co-exist and interact."
      },
      {
        "id": "F",
        "text": "Looking forward, the future lies in human-centric urban design. City planners are increasingly using data analytics and biometric feedback to monitor urban well-being and design better, more responsive cities. By understanding the intricate psychological mechanisms triggered by urban environments, the next generation of architects and planners can intentionally construct cities that not only house millions of people but actively nurture their mental health and social connectivity."
      }
    ],
    "groups": [
      {
        "id": "m2-r-p2-g1",
        "type": "select",
        "title": "Questions 14–19: Matching Headings",
        "instructions": "The reading passage has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings below.",
        "tip": "Đọc câu chủ đề (đầu/cuối đoạn) và tìm ý bao trùm toàn đoạn thay vì bị lừa bởi một từ vựng trùng khớp nhỏ lẻ chỉ xuất hiện trong một câu ví dụ.",
        "options": [
          {
            "value": "i",
            "label": "i. The importance of clear urban orientation"
          },
          {
            "value": "ii",
            "label": "ii. A shift in how cities are perceived"
          },
          {
            "value": "iii",
            "label": "iii. Spaces that encourage human connection"
          },
          {
            "value": "iv",
            "label": "iv. The emotional impact of building styles"
          },
          {
            "value": "v",
            "label": "v. The biological need for natural elements"
          },
          {
            "value": "vi",
            "label": "vi. Using modern data for future development"
          },
          {
            "value": "vii",
            "label": "vii. The economic cost of public parks"
          },
          {
            "value": "viii",
            "label": "viii. Historical traffic management systems"
          }
        ],
        "optionsTitle": "List of Headings",
        "questions": [
          {
            "id": "m2-r-14",
            "number": 14,
            "prompt": "Choose the most suitable heading for Paragraph A.",
            "answer": "ii",
            "explanation": "Ý chính bao quát toàn bộ Đoạn A tương ứng với tiêu đề ii. A shift in how cities are perceived (xem câu trọng tâm: \"However, contemporary research in environmental psychology has sparked a paradigm shift, demonstrating that cities have a profound impact on human emotional well-...\").",
            "keywords": [
              "suitable",
              "heading"
            ],
            "evidence": {
              "ref": "A",
              "quote": "However, contemporary research in environmental psychology has sparked a paradigm shift, demonstrating that cities have a profound impact on human emotional well-being."
            }
          },
          {
            "id": "m2-r-15",
            "number": 15,
            "prompt": "Choose the most suitable heading for Paragraph B.",
            "answer": "v",
            "explanation": "Ý chính bao quát toàn bộ Đoạn B tương ứng với tiêu đề v. The biological need for natural elements (xem câu trọng tâm: \"Integrating natural elements into cityscapes is not merely a cosmetic luxury; it is a fundamental public health necessity.\").",
            "keywords": [
              "suitable",
              "heading"
            ],
            "evidence": {
              "ref": "B",
              "quote": "Integrating natural elements into cityscapes is not merely a cosmetic luxury; it is a fundamental public health necessity."
            }
          },
          {
            "id": "m2-r-16",
            "number": 16,
            "prompt": "Choose the most suitable heading for Paragraph C.",
            "answer": "i",
            "explanation": "Ý chính bao quát toàn bộ Đoạn C tương ứng với tiêu đề i. The importance of clear urban orientation (xem câu trọng tâm: \"Clear, highly legible street layouts with prominent architectural landmarks allow residents to form accurate mental maps.\").",
            "keywords": [
              "suitable",
              "heading"
            ],
            "evidence": {
              "ref": "C",
              "quote": "Clear, highly legible street layouts with prominent architectural landmarks allow residents to form accurate mental maps."
            }
          },
          {
            "id": "m2-r-17",
            "number": 17,
            "prompt": "Choose the most suitable heading for Paragraph D.",
            "answer": "iv",
            "explanation": "Ý chính bao quát toàn bộ Đoạn D tương ứng với tiêu đề iv. The emotional impact of building styles (xem câu trọng tâm: \"The materials, scale, and facade of buildings communicate specific emotional cues.\").",
            "keywords": [
              "suitable",
              "heading"
            ],
            "evidence": {
              "ref": "D",
              "quote": "The materials, scale, and facade of buildings communicate specific emotional cues."
            }
          },
          {
            "id": "m2-r-18",
            "number": 18,
            "prompt": "Choose the most suitable heading for Paragraph E.",
            "answer": "iii",
            "explanation": "Ý chính bao quát toàn bộ Đoạn E tương ứng với tiêu đề iii. Spaces that encourage human connection (xem câu trọng tâm: \"Furthermore, the design of social spaces dictates the quality of community interaction.\").",
            "keywords": [
              "suitable",
              "heading"
            ],
            "evidence": {
              "ref": "E",
              "quote": "Furthermore, the design of social spaces dictates the quality of community interaction."
            }
          },
          {
            "id": "m2-r-19",
            "number": 19,
            "prompt": "Choose the most suitable heading for Paragraph F.",
            "answer": "vi",
            "explanation": "Ý chính bao quát toàn bộ Đoạn F tương ứng với tiêu đề vi. Using modern data for future development (xem câu trọng tâm: \"City planners are increasingly using data analytics and biometric feedback to monitor urban well-being and design better, more responsive cities.\").",
            "keywords": [
              "suitable",
              "heading"
            ],
            "evidence": {
              "ref": "F",
              "quote": "City planners are increasingly using data analytics and biometric feedback to monitor urban well-being and design better, more responsive cities."
            }
          }
        ]
      },
      {
        "id": "m2-r-p2-g2",
        "type": "select",
        "title": "Questions 20–24: Matching Paragraph Information",
        "instructions": "Which paragraph contains the following information? Write the correct letter, A–F.",
        "tip": "Gạch chân khái niệm cốt lõi cần tìm (ví dụ: nguyên nhân, kết quả nghiên cứu, thuật ngữ tâm lý) rồi scan theo nhóm ý của từng đoạn A–F vì câu hỏi không đi theo thứ tự bài đọc.",
        "options": [
          {
            "value": "A",
            "label": "Paragraph A"
          },
          {
            "value": "B",
            "label": "Paragraph B"
          },
          {
            "value": "C",
            "label": "Paragraph C"
          },
          {
            "value": "D",
            "label": "Paragraph D"
          },
          {
            "value": "E",
            "label": "Paragraph E"
          },
          {
            "value": "F",
            "label": "Paragraph F"
          }
        ],
        "optionsTitle": "Paragraphs (A–F)",
        "questions": [
          {
            "id": "m2-r-20",
            "number": 20,
            "prompt": "An explanation of how confusing street layouts can increase anxiety.",
            "answer": "C",
            "explanation": "Thông tin này được trình bày cụ thể trong Đoạn C: \"Conversely, confusing street layouts and winding paths without distinct landmarks severely increase anxiety and disorientation.\".",
            "keywords": [
              "explanation",
              "confusing",
              "street",
              "layouts"
            ],
            "evidence": {
              "ref": "C",
              "quote": "Conversely, confusing street layouts and winding paths without distinct landmarks severely increase anxiety and disorientation."
            }
          },
          {
            "id": "m2-r-21",
            "number": 21,
            "prompt": "The psychological term describing human attraction to nature.",
            "answer": "B",
            "explanation": "Thông tin này được trình bày cụ thể trong Đoạn B: \"A foundational concept in this field is biophilia, the psychological principle that explains human attraction to nature and natural systems.\".",
            "keywords": [
              "psychological",
              "term",
              "describing",
              "human"
            ],
            "evidence": {
              "ref": "B",
              "quote": "A foundational concept in this field is biophilia, the psychological principle that explains human attraction to nature and natural systems."
            }
          },
          {
            "id": "m2-r-22",
            "number": 22,
            "prompt": "The role of public squares in combating urban loneliness.",
            "answer": "E",
            "explanation": "Thông tin này được trình bày cụ thể trong Đoạn E: \"Public squares, wide pedestrian sidewalks, and accessible plazas are essential for fostering community relationships and combating urban loneliness.\".",
            "keywords": [
              "role",
              "public",
              "squares",
              "combating"
            ],
            "evidence": {
              "ref": "E",
              "quote": "Public squares, wide pedestrian sidewalks, and accessible plazas are essential for fostering community relationships and combating urban loneliness."
            }
          },
          {
            "id": "m2-r-23",
            "number": 23,
            "prompt": "The emotional reaction often caused by imposing concrete structures.",
            "answer": "D",
            "explanation": "Thông tin này được trình bày cụ thể trong Đoạn D: \"Imposing concrete buildings, typical of mid-century Brutalism, often provoke feelings of alienation, intimidation, and unease, emphasizing institutional power ove...\".",
            "keywords": [
              "emotional",
              "reaction",
              "often",
              "caused"
            ],
            "evidence": {
              "ref": "D",
              "quote": "Imposing concrete buildings, typical of mid-century Brutalism, often provoke feelings of alienation, intimidation, and unease, emphasizing institutional power over individual comfort."
            }
          },
          {
            "id": "m2-r-24",
            "number": 24,
            "prompt": "The implementation of biometric feedback to design better cities.",
            "answer": "F",
            "explanation": "Thông tin này được trình bày cụ thể trong Đoạn F: \"City planners are increasingly using data analytics and biometric feedback to monitor urban well-being and design better, more responsive cities.\".",
            "keywords": [
              "implementation",
              "biometric",
              "feedback",
              "design"
            ],
            "evidence": {
              "ref": "F",
              "quote": "City planners are increasingly using data analytics and biometric feedback to monitor urban well-being and design better, more responsive cities."
            }
          }
        ]
      },
      {
        "id": "m2-r-p2-g3",
        "type": "radio",
        "title": "Questions 25–27: Multiple Choice",
        "instructions": "Choose the correct letter, A, B, C or D.",
        "tip": "Định vị đoạn liên quan trước, loại trừ các đáp án suy diễn quá mức (extreme words) hoặc đảo ngược quan hệ nhân quả so với văn bản.",
        "questions": [
          {
            "id": "m2-r-25",
            "number": 25,
            "prompt": "According to Paragraph B, what is a physiological benefit of access to green spaces?",
            "options": [
              {
                "value": "A",
                "label": "A. A significant reduction in the primary stress hormone."
              },
              {
                "value": "B",
                "label": "B. An increase in physical fitness due to more walking."
              },
              {
                "value": "C",
                "label": "C. Complete immunity to sensory overload."
              },
              {
                "value": "D",
                "label": "D. A faster recovery from physical illnesses."
              }
            ],
            "answer": "A",
            "explanation": "Đáp án đúng là A. A significant reduction in the primary stress hormone.. Căn cứ tại Đoạn B: \"Studies consistently show that urban populations with regular access to green spaces exhibit significantly lower baseline levels of cortisol, the primary stress h...\".",
            "keywords": [
              "physiological",
              "benefit",
              "access",
              "green"
            ],
            "evidence": {
              "ref": "B",
              "quote": "Studies consistently show that urban populations with regular access to green spaces exhibit significantly lower baseline levels of cortisol, the primary stress hormone."
            }
          },
          {
            "id": "m2-r-26",
            "number": 26,
            "prompt": "Brutalist architecture is mentioned in Paragraph D primarily to illustrate",
            "options": [
              {
                "value": "A",
                "label": "A. the cost-effectiveness of using concrete in modern cities."
              },
              {
                "value": "B",
                "label": "B. how certain building materials can provoke feelings of alienation."
              },
              {
                "value": "C",
                "label": "C. the historical progression of urban design trends."
              },
              {
                "value": "D",
                "label": "D. why skyscrapers are more psychologically exhausting than smaller buildings."
              }
            ],
            "answer": "B",
            "explanation": "Đáp án đúng là B. how certain building materials can provoke feelings of alienation.. Căn cứ tại Đoạn D: \"Imposing concrete buildings, typical of mid-century Brutalism, often provoke feelings of alienation, intimidation, and unease, emphasizing institutional power ove...\".",
            "keywords": [
              "brutalist",
              "architecture",
              "mentioned",
              "primarily"
            ],
            "evidence": {
              "ref": "D",
              "quote": "Imposing concrete buildings, typical of mid-century Brutalism, often provoke feelings of alienation, intimidation, and unease, emphasizing institutional power over individual comfort."
            }
          },
          {
            "id": "m2-r-27",
            "number": 27,
            "prompt": "What is the overall message of the passage regarding urban design?",
            "options": [
              {
                "value": "A",
                "label": "A. Cities should prioritize traffic flow to reduce economic losses."
              },
              {
                "value": "B",
                "label": "B. Historical architecture should be entirely replaced by modern structures."
              },
              {
                "value": "C",
                "label": "C. The physical environment fundamentally influences human emotional health."
              },
              {
                "value": "D",
                "label": "D. People naturally prefer living in rural areas over urban ones."
              }
            ],
            "answer": "C",
            "explanation": "Đáp án đúng là C. The physical environment fundamentally influences human emotional health.. Căn cứ tại Đoạn A: \"However, contemporary research in environmental psychology has sparked a paradigm shift, demonstrating that cities have a profound impact on human emotional well-...\".",
            "keywords": [
              "overall",
              "message",
              "regarding",
              "urban"
            ],
            "evidence": {
              "ref": "A",
              "quote": "However, contemporary research in environmental psychology has sparked a paradigm shift, demonstrating that cities have a profound impact on human emotional well-being."
            }
          }
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "biophilia",
        "definition": "xu hướng bẩm sinh gắn bó với thiên nhiên của con người",
        "phonetic": "/ˌbaɪəʊˈfɪliə/",
        "example": "The biophilia hypothesis explains why park views lower cortisol levels."
      },
      {
        "term": "legibility",
        "definition": "tính dễ định hướng, dễ nhận biết của không gian đô thị",
        "phonetic": "/ˌledʒəˈbɪləti/",
        "example": "Clear landmarks and street grids improve urban legibility and reduce anxiety."
      },
      {
        "term": "Brutalist architecture",
        "definition": "kiến trúc thô mộc (bê tông trần khối lớn)",
        "phonetic": "/ˈbruːtəlɪst ˈɑːkɪtektʃə/",
        "example": "Windowless Brutalist façades can provoke feelings of alienation."
      },
      {
        "term": "social cohesion",
        "definition": "sự gắn kết cộng đồng",
        "phonetic": "/ˈsəʊʃəl kəʊˈhiːʒən/",
        "example": "Pedestrianised public squares encourage spontaneous encounters and social cohesion."
      },
      {
        "term": "biometric feedback",
        "definition": "dữ liệu phản hồi sinh trắc học (nhịp tim, sóng não...)",
        "phonetic": "/ˌbaɪəʊˈmetrɪk ˈfiːdbæk/",
        "example": "Urban planners now test street prototypes using wearable biometric feedback."
      }
    ]
  },
  {
    "passageNumber": 3,
    "title": "Passage 3: Quantum Computing and the Future of Cryptography",
    "subtitle": "How qubits and Shor’s algorithm challenge RSA encryption and drive the race toward post-quantum security",
    "paragraphs": [
      {
        "id": "A",
        "text": "The digital security infrastructure that currently underpins the modern world—from secure online banking and encrypted messaging to classified government communications—relies almost entirely on classical computing paradigms. Classical computers process information using binary bits, representing data as either a 0 or a 1. However, the rapidly advancing field of quantum computing threatens to entirely upend this established digital order. Quantum computers operate on the mind-bending principles of quantum mechanics, utilizing quantum bits, or \"qubits,\" which possess capabilities that make traditional microprocessors look little more than advanced abacuses."
      },
      {
        "id": "B",
        "text": "The extraordinary power of quantum computers stems from two primary quantum phenomena: superposition and entanglement. While a classical bit must be strictly a 0 or a 1, a qubit in a state of superposition can exist as both a 0 and a 1 simultaneously. This allows quantum systems to evaluate an immense number of potential outcomes concurrently, rather than sequentially. Furthermore, through quantum entanglement, qubits become intricately linked; the state of one instantly influences the state of another, regardless of the physical distance separating them. Together, these properties grant quantum computers exponential processing power for specific types of complex calculations."
      },
      {
        "id": "C",
        "text": "To understand the existential threat this poses, one must examine how current encryption works. The most widely used cryptographic standard today is the RSA algorithm. RSA security relies completely on the immense mathematical difficulty of factoring incredibly large prime numbers. For a classical supercomputer, calculating the prime factors of a 2048-bit number would theoretically take millions of years. Therefore, classical cryptography assumes that brute-force decryption is practically impossible within a human timeframe. Our data is considered \"secure\" merely because the math takes too long for current machines to solve."
      },
      {
        "id": "D",
        "text": "Enter Peter Shor. In 1994, the American mathematician developed Shor’s algorithm, a theoretical quantum algorithm designed specifically for integer factorization. Shor proved that a sufficiently powerful quantum computer could execute this algorithm to find the prime factors of large numbers not in millions of years, but in mere hours or minutes. The moment a fully functional, fault-tolerant quantum computer is built, RSA and similar encryption models instantly become obsolete. Every piece of encrypted data—past, present, and future—could be theoretically exposed and decrypted almost instantly."
      },
      {
        "id": "E",
        "text": "Recognizing this looming \"quantum apocalypse,\" global cybersecurity agencies and cryptographers are aggressively racing to develop \"post-quantum cryptography\" (PQC). The goal is to design entirely new cryptographic algorithms that run on classical computers but rely on mathematical problems so profoundly complex that even a quantum computer cannot easily solve them. The most promising candidates are lattice-based models. These algorithms hide data within multidimensional geometric grids; finding the shortest path between points in a lattice with hundreds of dimensions appears to be a problem that inherently resists even quantum processing speed."
      },
      {
        "id": "F",
        "text": "The transition to post-quantum cryptography is an urgent race against time. The phenomenon known as \"Harvest Now, Decrypt Later\" reveals that malicious actors are already actively stealing and stockpiling massive amounts of encrypted data today. They intend to hold onto this data until quantum technology matures enough to decrypt it. Therefore, achieving quantum supremacy—the point where a quantum computer definitively outperforms the best classical supercomputer on a specific task—is not just an academic milestone; it is a global national security imperative driving rapid, unprecedented innovation."
      }
    ],
    "groups": [
      {
        "id": "m2-r-p3-g1",
        "type": "select",
        "title": "Questions 28–32: Yes / No / Not Given",
        "instructions": "Do the following statements agree with the claims of the writer? Write YES, NO, or NOT GIVEN.",
        "tip": "Dạng Yes/No/Not Given kiểm tra quan điểm/nhận định của tác giả. Chú ý các từ mức độ (unequivocally, completely, merely, generally) vì chỉ cần sai sắc thái khẳng định sẽ chuyển sang NO.",
        "options": [
          {
            "value": "YES",
            "label": "YES"
          },
          {
            "value": "NO",
            "label": "NO"
          },
          {
            "value": "NOT GIVEN",
            "label": "NOT GIVEN"
          }
        ],
        "questions": [
          {
            "id": "m2-r-28",
            "number": 28,
            "prompt": "Qubits are capable of existing in multiple states simultaneously.",
            "answer": "YES",
            "explanation": "Đoạn B xác nhận trực tiếp nội dung nhận định này: \"While a classical bit must be strictly a 0 or a 1, a qubit in a state of superposition can exist as both a 0 and a 1 simultaneously.\".",
            "keywords": [
              "qubits",
              "capable",
              "existing",
              "multiple"
            ],
            "evidence": {
              "ref": "B",
              "quote": "While a classical bit must be strictly a 0 or a 1, a qubit in a state of superposition can exist as both a 0 and a 1 simultaneously."
            }
          },
          {
            "id": "m2-r-29",
            "number": 29,
            "prompt": "The RSA algorithm is easily broken by modern classical supercomputers.",
            "answer": "NO",
            "explanation": "Đoạn E nêu thông tin trái ngược trực tiếp với câu đề: \"The goal is to design entirely new cryptographic algorithms that run on classical computers but rely on mathematical problems so profoundly complex that even a qu...\".",
            "keywords": [
              "rsa",
              "algorithm",
              "easily",
              "broken"
            ],
            "evidence": {
              "ref": "E",
              "quote": "The goal is to design entirely new cryptographic algorithms that run on classical computers but rely on mathematical problems so profoundly complex that even a quantum computer cannot easily solve them."
            }
          },
          {
            "id": "m2-r-30",
            "number": 30,
            "prompt": "Shor's algorithm has already been successfully used to hack major banking systems.",
            "answer": "NOT GIVEN",
            "explanation": "Đoạn C đề cập bối cảnh liên quan (\"The most widely used cryptographic standard today is the RSA algorithm.\") nhưng không hề xác nhận hay phủ nhận chi tiết so sánh/khẳng định trong câu hỏi, nên đáp án là NOT GIVEN.",
            "keywords": [
              "shor's",
              "algorithm",
              "already",
              "successfully"
            ],
            "evidence": {
              "ref": "C",
              "quote": "The most widely used cryptographic standard today is the RSA algorithm."
            }
          },
          {
            "id": "m2-r-31",
            "number": 31,
            "prompt": "Lattice-based cryptography is proven to be completely immune to all future technological advancements.",
            "answer": "NO",
            "explanation": "Đoạn C nêu thông tin trái ngược trực tiếp với câu đề: \"RSA security relies completely on the immense mathematical difficulty of factoring incredibly large prime numbers.\".",
            "keywords": [
              "lattice-based",
              "cryptography",
              "proven",
              "completely"
            ],
            "evidence": {
              "ref": "C",
              "quote": "RSA security relies completely on the immense mathematical difficulty of factoring incredibly large prime numbers."
            }
          },
          {
            "id": "m2-r-32",
            "number": 32,
            "prompt": "Researchers are actively working on developing algorithms resistant to quantum computers.",
            "answer": "YES",
            "explanation": "Đoạn E xác nhận trực tiếp nội dung nhận định này: \"The goal is to design entirely new cryptographic algorithms that run on classical computers but rely on mathematical problems so profoundly complex that even a qu...\".",
            "keywords": [
              "researchers",
              "actively",
              "working",
              "developing"
            ],
            "evidence": {
              "ref": "E",
              "quote": "The goal is to design entirely new cryptographic algorithms that run on classical computers but rely on mathematical problems so profoundly complex that even a quantum computer cannot easily solve them."
            }
          }
        ]
      },
      {
        "id": "m2-r-p3-g2",
        "type": "select",
        "title": "Questions 33–36: Matching Sentence Endings",
        "instructions": "Complete each sentence with the correct ending, A–F, from the box below.",
        "tip": "Đọc kỹ vế đầu để dự đoán ngữ pháp và nội dung vế sau, kiểm tra lại trong bài đọc để chắc chắn vế nối khớp cả nghĩa lẫn lập luận của tác giả.",
        "options": [
          {
            "value": "A",
            "label": "A. the difficulty of factoring large prime numbers."
          },
          {
            "value": "B",
            "label": "B. develop systems secure against quantum attacks."
          },
          {
            "value": "C",
            "label": "C. using binary bits that represent either a 0 or a 1."
          },
          {
            "value": "D",
            "label": "D. stockpiling encrypted data for future use."
          },
          {
            "value": "E",
            "label": "E. existing in multiple physical locations simultaneously."
          },
          {
            "value": "F",
            "label": "F. solve complex factorization problems exponentially faster."
          }
        ],
        "optionsTitle": "List of Sentence Endings",
        "questions": [
          {
            "id": "m2-r-33",
            "number": 33,
            "prompt": "Classical computers process information",
            "answer": "C",
            "explanation": "Đáp án đúng là C. using binary bits that represent either a 0 or a 1.. Căn cứ tại Đoạn A: \"Classical computers process information using binary bits, representing data as either a 0 or a 1.\".",
            "keywords": [
              "classical",
              "computers",
              "process",
              "information"
            ],
            "evidence": {
              "ref": "A",
              "quote": "Classical computers process information using binary bits, representing data as either a 0 or a 1."
            }
          },
          {
            "id": "m2-r-34",
            "number": 34,
            "prompt": "The security of the RSA algorithm relies heavily on",
            "answer": "A",
            "explanation": "Đáp án đúng là A. the difficulty of factoring large prime numbers.. Căn cứ tại Đoạn C: \"RSA security relies completely on the immense mathematical difficulty of factoring incredibly large prime numbers.\".",
            "keywords": [
              "security",
              "rsa",
              "algorithm",
              "relies"
            ],
            "evidence": {
              "ref": "C",
              "quote": "RSA security relies completely on the immense mathematical difficulty of factoring incredibly large prime numbers."
            }
          },
          {
            "id": "m2-r-35",
            "number": 35,
            "prompt": "Shor's algorithm poses a massive security threat because it can",
            "answer": "F",
            "explanation": "Đáp án đúng là F. solve complex factorization problems exponentially faster.. Căn cứ tại Đoạn E: \"The goal is to design entirely new cryptographic algorithms that run on classical computers but rely on mathematical problems so profoundly complex that even a qu...\".",
            "keywords": [
              "shor's",
              "algorithm",
              "poses",
              "massive"
            ],
            "evidence": {
              "ref": "E",
              "quote": "The goal is to design entirely new cryptographic algorithms that run on classical computers but rely on mathematical problems so profoundly complex that even a quantum computer cannot easily solve them."
            }
          },
          {
            "id": "m2-r-36",
            "number": 36,
            "prompt": "The primary goal of post-quantum cryptography is to",
            "answer": "B",
            "explanation": "Đáp án đúng là B. develop systems secure against quantum attacks.. Căn cứ tại Đoạn E: \"Recognizing this looming \"quantum apocalypse,\" global cybersecurity agencies and cryptographers are aggressively racing to develop \"post-quantum cryptography\" (PQC).\".",
            "keywords": [
              "primary",
              "goal",
              "post-quantum",
              "cryptography"
            ],
            "evidence": {
              "ref": "E",
              "quote": "Recognizing this looming \"quantum apocalypse,\" global cybersecurity agencies and cryptographers are aggressively racing to develop \"post-quantum cryptography\" (PQC)."
            }
          }
        ]
      },
      {
        "id": "m2-r-p3-g3",
        "type": "select",
        "title": "Questions 37–40: Summary Completion",
        "instructions": "Complete the summary below. Choose ONE WORD ONLY from the box for each answer.",
        "tip": "Đọc toàn bộ đoạn tóm tắt để nắm mạch ý, xác định từ loại cần điền ở mỗi chỗ trống rồi đối chiếu với ngân hàng từ (word bank) và đoạn văn tương ứng.",
        "options": [
          {
            "value": "cryptography",
            "label": "cryptography"
          },
          {
            "value": "qubits",
            "label": "qubits"
          },
          {
            "value": "superposition",
            "label": "superposition"
          },
          {
            "value": "lattice-based",
            "label": "lattice-based"
          },
          {
            "value": "supremacy",
            "label": "supremacy"
          },
          {
            "value": "bits",
            "label": "bits"
          },
          {
            "value": "security",
            "label": "security"
          },
          {
            "value": "technology",
            "label": "technology"
          }
        ],
        "optionsTitle": "Word Bank",
        "questions": [
          {
            "id": "m2-r-37",
            "number": 37,
            "prompt": "The advent of quantum computers severely threatens traditional ________.",
            "answer": "cryptography",
            "explanation": "Từ phù hợp nhất về cả ngữ nghĩa và ngữ pháp trong ngân hàng từ là \"cryptography\", tương ứng với thông tin tại Đoạn E: \"Recognizing this looming \"quantum apocalypse,\" global cybersecurity agencies and cryptographers are aggressively racing to develop \"post-quantum cryptography\" (PQC).\".",
            "keywords": [
              "advent",
              "quantum",
              "computers",
              "severely"
            ],
            "evidence": {
              "ref": "E",
              "quote": "Recognizing this looming \"quantum apocalypse,\" global cybersecurity agencies and cryptographers are aggressively racing to develop \"post-quantum cryptography\" (PQC)."
            }
          },
          {
            "id": "m2-r-38",
            "number": 38,
            "prompt": "Unlike classical bits, ________ utilise phenomena such as superposition to process vast amounts of data concurrently.",
            "answer": "qubits",
            "explanation": "Từ phù hợp nhất về cả ngữ nghĩa và ngữ pháp trong ngân hàng từ là \"qubits\", tương ứng với thông tin tại Đoạn A: \"Quantum computers operate on the mind-bending principles of quantum mechanics, utilizing quantum bits, or \"qubits,\" which possess capabilities that make tradition...\".",
            "keywords": [
              "unlike",
              "classical",
              "bits",
              "utilise"
            ],
            "evidence": {
              "ref": "A",
              "quote": "Quantum computers operate on the mind-bending principles of quantum mechanics, utilizing quantum bits, or \"qubits,\" which possess capabilities that make traditional microprocessors look little more than advanced abacuses."
            }
          },
          {
            "id": "m2-r-39",
            "number": 39,
            "prompt": "To counter the decryption threat posed by mathematical formulas like Shor's algorithm, scientists are creating entirely new, complex structures, such as ________ models.",
            "answer": "lattice-based",
            "explanation": "Từ phù hợp nhất về cả ngữ nghĩa và ngữ pháp trong ngân hàng từ là \"lattice-based\", tương ứng với thông tin tại Đoạn E: \"The most promising candidates are lattice-based models.\".",
            "keywords": [
              "counter",
              "decryption",
              "threat",
              "posed"
            ],
            "evidence": {
              "ref": "E",
              "quote": "The most promising candidates are lattice-based models."
            }
          },
          {
            "id": "m2-r-40",
            "number": 40,
            "prompt": "The global race to achieve quantum ________ is driving rapid innovation, spurred on by the urgent need to protect encrypted data from future attacks.",
            "answer": "supremacy",
            "explanation": "Từ phù hợp nhất về cả ngữ nghĩa và ngữ pháp trong ngân hàng từ là \"supremacy\", tương ứng với thông tin tại Đoạn F: \"Therefore, achieving quantum supremacy—the point where a quantum computer definitively outperforms the best classical supercomputer on a specific task—is not just...\".",
            "keywords": [
              "global",
              "race",
              "achieve",
              "quantum"
            ],
            "evidence": {
              "ref": "F",
              "quote": "Therefore, achieving quantum supremacy—the point where a quantum computer definitively outperforms the best classical supercomputer on a specific task—is not just an academic milestone; it is a global national security imperative driving rapid, unprecedented innovation."
            }
          }
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "superposition",
        "definition": "trạng thái chồng chập lượng tử (tồn tại đồng thời nhiều trạng thái)",
        "phonetic": "/ˌsuːpəpəˈzɪʃən/",
        "example": "Unlike classical bits, qubits leverage superposition to represent 0 and 1 simultaneously."
      },
      {
        "term": "prime factorisation",
        "definition": "phép phân tích thừa số nguyên tố",
        "phonetic": "/praɪm ˌfæktəraɪˈzeɪʃən/",
        "example": "RSA encryption depends on the computational difficulty of large prime factorisation."
      },
      {
        "term": "decryption",
        "definition": "sự giải mã dữ liệu",
        "phonetic": "/diːˈkrɪpʃən/",
        "example": "Shor’s algorithm accelerates decryption far beyond classical supercomputers."
      },
      {
        "term": "lattice-based cryptography",
        "definition": "mật mã học dựa trên cấu trúc mạng lưới toán học",
        "phonetic": "/ˈlætɪs beɪst krɪpˈtɒɡrəfi/",
        "example": "Lattice-based cryptography is a leading candidate for post-quantum security."
      },
      {
        "term": "quantum supremacy",
        "definition": "ưu thế lượng tử (khi máy tính lượng tử giải bài toán vượt xa máy cổ điển)",
        "phonetic": "/ˈkwɒntəm suːˈpreməsi/",
        "example": "Achieving practical quantum supremacy requires overcoming qubit error rates."
      }
    ]
  }
];
