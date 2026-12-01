import { MOCK_TEST_3_TRANSCRIPTS } from './mock-test-3-transcripts';
import type { MockListeningPart } from './types';

export const MOCK_TEST_3_LISTENING_PARTS: MockListeningPart[] = [
  {
    partNumber: 1,
    title: "Part 1: Commercial Freight Shipping Enquiry",
    context: "You will hear a telephone conversation between a freight logistics agent and a small-business owner arranging an international sea shipment.",
    audioUrl: "/audio/mock-test-3/part-1.wav",
    transcript: MOCK_TEST_3_TRANSCRIPTS[1],
    groups: [
      {
        "id": "m3-l-p1-g1",
        "type": "fill",
        "title": "Questions 1–10: Form Completion",
        "instructions": "Complete the booking form below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
        "tip": "Đọc trước loại thông tin cần điền (tên riêng, địa chỉ, ngày tháng, giá tiền, số điện thoại) và luôn chú ý distractor khi người nói đổi ý hoặc đính chính con số ngay sau đó.",
        "questions": [
          {
            "id": "m3-l-1",
            "number": 1,
            "prompt": "Company Name: ________",
            "answer": "Ironwood Artisans",
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"Ironwood Artisans\" qua câu thoại: \"Yes, it's called Ironwood Artisans.\".",
            "keywords": [
              "company",
              "name"
            ],
            "evidence": {
              "ref": "3",
              "quote": "Yes, it's called Ironwood Artisans."
            }
          },
          {
            "id": "m3-l-2",
            "number": 2,
            "prompt": "Destination Country: ________",
            "answer": "New Zealand",
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"New Zealand\" qua câu thoại: \"One important regulatory point: when shipping timber products to New Zealand, customs is extremely strict about biosecurity.\".",
            "keywords": [
              "destination",
              "country"
            ],
            "evidence": {
              "ref": "16",
              "quote": "One important regulatory point: when shipping timber products to New Zealand, customs is extremely strict about biosecurity."
            }
          },
          {
            "id": "m3-l-3",
            "number": 3,
            "prompt": "Total shipment weight: ________ kg",
            "answer": "520",
            "accepted": [
              "520 kg",
              "520 kilograms"
            ],
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"520\" qua câu thoại: \"The final weight is actually 520 kilograms.\".",
            "keywords": [
              "total",
              "shipment",
              "weight"
            ],
            "evidence": {
              "ref": "9",
              "quote": "The final weight is actually 520 kilograms."
            }
          },
          {
            "id": "m3-l-4",
            "number": 4,
            "prompt": "Cargo height: ________ meters",
            "answer": "1.8",
            "accepted": [
              "1.8 m",
              "1.8 meters"
            ],
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"1.8\" qua câu thoại: \"We usually need the height, width, and length in meters.\".",
            "keywords": [
              "cargo",
              "height",
              "meters"
            ],
            "evidence": {
              "ref": "10",
              "quote": "We usually need the height, width, and length in meters."
            }
          },
          {
            "id": "m3-l-5",
            "number": 5,
            "prompt": "Selected Insurance policy: ________",
            "answer": "comprehensive",
            "accepted": [
              "comprehensive policy"
            ],
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"comprehensive\" qua câu thoại: \"We offer a basic liability cover, which is included in the standard rate, or a comprehensive policy that covers the full retail value against all d...\".",
            "keywords": [
              "selected",
              "insurance",
              "policy"
            ],
            "evidence": {
              "ref": "14",
              "quote": "We offer a basic liability cover, which is included in the standard rate, or a comprehensive policy that covers the full retail value against all damages."
            }
          },
          {
            "id": "m3-l-6",
            "number": 6,
            "prompt": "Must not contain any ________ in the packing.",
            "answer": "seeds",
            "accepted": [
              "plant matter"
            ],
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"seeds\" qua câu thoại: \"You cannot include any plant matter, seeds, or untreated organic material in the packing crates.\".",
            "keywords": [
              "must",
              "contain",
              "packing"
            ],
            "evidence": {
              "ref": "18",
              "quote": "You cannot include any plant matter, seeds, or untreated organic material in the packing crates."
            }
          },
          {
            "id": "m3-l-7",
            "number": 7,
            "prompt": "Collection date: ________",
            "answer": "14th November",
            "accepted": [
              "14 November",
              "November 14th"
            ],
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"14th November\" qua câu thoại: \"We have a truck in your area on Monday, which is the 14th of November.\".",
            "keywords": [
              "collection",
              "date"
            ],
            "evidence": {
              "ref": "22",
              "quote": "We have a truck in your area on Monday, which is the 14th of November."
            }
          },
          {
            "id": "m3-l-8",
            "number": 8,
            "prompt": "Collection time: ________",
            "answer": "morning",
            "accepted": [
              "a morning"
            ],
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"morning\" qua câu thoại: \"We can pencil you in for a morning pickup.\".",
            "keywords": [
              "collection",
              "time"
            ],
            "evidence": {
              "ref": "22",
              "quote": "We can pencil you in for a morning pickup."
            }
          },
          {
            "id": "m3-l-9",
            "number": 9,
            "prompt": "Preferred payment method: ________",
            "answer": "bank transfer",
            "accepted": [
              "a bank transfer"
            ],
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"bank transfer\" qua câu thoại: \"A bank transfer is easiest for my accounting software.\".",
            "keywords": [
              "preferred",
              "payment",
              "method"
            ],
            "evidence": {
              "ref": "25",
              "quote": "A bank transfer is easiest for my accounting software."
            }
          },
          {
            "id": "m3-l-10",
            "number": 10,
            "prompt": "Booking Reference Number: ________",
            "answer": "FRE992",
            "accepted": [
              "F-R-E-9-9-2"
            ],
            "ignoreSpaces": true,
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"FRE992\" qua câu thoại: \"Your reference number is F-R-E-9-9-2.\".",
            "keywords": [
              "booking",
              "reference",
              "number"
            ],
            "evidence": {
              "ref": "26",
              "quote": "Your reference number is F-R-E-9-9-2."
            }
          }
        ]
      }
    ],
    vocabulary: [
      {
        "term": "freight",
        "definition": "hàng hóa vận chuyển đường biển/đường bộ/hàng không",
        "phonetic": "/freɪt/",
        "example": "Freight charges depend on both gross weight and cargo volume."
      },
      {
        "term": "comprehensive policy",
        "definition": "gói bảo hiểm toàn diện",
        "phonetic": "/ˌkɒmprɪˈhensɪv ˈpɒləsi/",
        "example": "High-value custom furniture warrants a comprehensive insurance policy."
      },
      {
        "term": "kiln-dried",
        "definition": "được sấy khô trong lò (gỗ xử lý chống ẩm mốc/côn trùng)",
        "phonetic": "/kɪln draɪd/",
        "example": "Export timber must be kiln-dried and certified free of bark."
      },
      {
        "term": "customs clearance",
        "definition": "thủ tục thông quan hải quan",
        "phonetic": "/ˈkʌstəmz ˈklɪərəns/",
        "example": "Strict biosecurity certificates ensure smooth customs clearance."
      },
      {
        "term": "direct debit",
        "definition": "trích nợ tự động từ tài khoản ngân hàng",
        "phonetic": "/daɪˌrekt ˈdebɪt/",
        "example": "Commercial accounts may settle invoices via bank transfer or direct debit."
      }
    ],
  },
  {
    partNumber: 2,
    title: "Part 2: Greenwich Airport Terminal 3 Expansion Briefing",
    context: "You will hear the lead project manager briefing the public on the expansion, funding, sustainability, and terminal layout of Greenwich Airport Terminal 3.",
    audioUrl: "/audio/mock-test-3/part-2.wav",
    transcript: MOCK_TEST_3_TRANSCRIPTS[2],
    groups: [
      {
        "id": "m3-l-p2-g1",
        "type": "radio",
        "title": "Questions 11–15: Multiple Choice",
        "instructions": "Choose the correct letter, A, B or C.",
        "tip": "Gạch chân từ khóa khác biệt giữa các phương án A/B/C trước khi nghe; cẩn thận các từ phủ định hoặc điều kiện (\"while many assume...\", \"initially... however...\").",
        "questions": [
          {
            "id": "m3-l-11",
            "number": 11,
            "prompt": "What is the primary reason for building Terminal 3?",
            "options": [
              {
                "value": "A",
                "label": "A. To accommodate more international long-haul flights."
              },
              {
                "value": "B",
                "label": "B. To handle the increase in domestic budget airline traffic."
              },
              {
                "value": "C",
                "label": "C. To replace the aging facilities of Terminal 1."
              }
            ],
            "answer": "B",
            "explanation": "Phương án đúng là B. To handle the increase in domestic budget airline traffic., khớp trực tiếp với nội dung người nói trình bày: \"While many assume we are building Terminal 3 to accommodate more international long-haul flights, the reality is that the surge in domestic budget ...\".",
            "keywords": [
              "primary",
              "reason",
              "building",
              "terminal"
            ],
            "evidence": {
              "ref": "1",
              "quote": "While many assume we are building Terminal 3 to accommodate more international long-haul flights, the reality is that the surge in domestic budget airlines has completely overwhelmed our current capacity."
            }
          },
          {
            "id": "m3-l-12",
            "number": 12,
            "prompt": "How is the £400 million expansion being funded?",
            "options": [
              {
                "value": "A",
                "label": "A. Through an increase in local municipal taxes."
              },
              {
                "value": "B",
                "label": "B. Exclusively by government infrastructure grants."
              },
              {
                "value": "C",
                "label": "C. By private investors and retail partners."
              }
            ],
            "answer": "C",
            "explanation": "Phương án đúng là C. By private investors and retail partners., khớp trực tiếp với nội dung người nói trình bày: \"The entire £400 million budget is being fully funded by a consortium of private investors and retail partners who will operate within the terminal.\".",
            "keywords": [
              "400",
              "million",
              "expansion",
              "being"
            ],
            "evidence": {
              "ref": "3",
              "quote": "The entire £400 million budget is being fully funded by a consortium of private investors and retail partners who will operate within the terminal."
            }
          },
          {
            "id": "m3-l-13",
            "number": 13,
            "prompt": "To mitigate environmental impact, the new terminal will feature:",
            "options": [
              {
                "value": "A",
                "label": "A. A massive array of solar panels on the roof."
              },
              {
                "value": "B",
                "label": "B. A rainwater harvesting system for sanitation."
              },
              {
                "value": "C",
                "label": "C. Highly efficient, low-glare glass windows."
              }
            ],
            "answer": "B",
            "explanation": "Phương án đúng là B. A rainwater harvesting system for sanitation., khớp trực tiếp với nội dung người nói trình bày: \"However, due to glare issues affecting air traffic control, we opted instead to incorporate a state-of-the-art rainwater harvesting system, which w...\".",
            "keywords": [
              "mitigate",
              "environmental",
              "impact",
              "new"
            ],
            "evidence": {
              "ref": "5",
              "quote": "However, due to glare issues affecting air traffic control, we opted instead to incorporate a state-of-the-art rainwater harvesting system, which will provide 100% of the non-potable water needed for the terminal's sanitation facilities."
            }
          },
          {
            "id": "m3-l-14",
            "number": 14,
            "prompt": "When is the grand opening of Terminal 3 scheduled?",
            "options": [
              {
                "value": "A",
                "label": "A. Next month."
              },
              {
                "value": "B",
                "label": "B. Late next year."
              },
              {
                "value": "C",
                "label": "C. March 2028."
              }
            ],
            "answer": "C",
            "explanation": "Phương án đúng là C. March 2028., khớp trực tiếp với nội dung người nói trình bày: \"If all goes according to plan, the main structural framework will be completed by late next year, with the grand opening slated for March 2028.\".",
            "keywords": [
              "grand",
              "opening",
              "terminal",
              "scheduled"
            ],
            "evidence": {
              "ref": "6",
              "quote": "If all goes according to plan, the main structural framework will be completed by late next year, with the grand opening slated for March 2028."
            }
          },
          {
            "id": "m3-l-15",
            "number": 15,
            "prompt": "What does the Project Manager consider the biggest challenge to the construction schedule?",
            "options": [
              {
                "value": "A",
                "label": "A. Complex engineering requirements."
              },
              {
                "value": "B",
                "label": "B. Severe winter weather conditions."
              },
              {
                "value": "C",
                "label": "C. Delays in the global supply chain."
              }
            ],
            "answer": "B",
            "explanation": "Phương án đúng là B. Severe winter weather conditions., khớp trực tiếp với nội dung người nói trình bày: \"It's a tight schedule, and frankly, our biggest hurdle isn't the complex engineering or the supply chain; it's managing the severe winter weather t...\".",
            "keywords": [
              "project",
              "manager",
              "consider",
              "biggest"
            ],
            "evidence": {
              "ref": "7",
              "quote": "It's a tight schedule, and frankly, our biggest hurdle isn't the complex engineering or the supply chain; it's managing the severe winter weather that typically halts construction in this region for weeks at a time."
            }
          }
        ]
      },
      {
        "id": "m3-l-p2-g2",
        "type": "select",
        "title": "Questions 16–20: Facility Location Matching",
        "instructions": "Match each facility below to its correct location (A–G) based on the speaker’s directions.",
        "tip": "Xác định điểm xuất phát và các từ chỉ phương hướng (to your left, straight ahead, at the end of the corridor, opposite, top-left corner) để lần theo đúng vị trí từng khu vực.",
        "options": [
          {
            "value": "A",
            "label": "A. Large rectangular space on the left at the end of the right-hand corridor"
          },
          {
            "value": "B",
            "label": "B. Circular structure in the top-left corner overlooking the runway"
          },
          {
            "value": "C",
            "label": "C. Vast area directly in front of the main entrance doors"
          },
          {
            "value": "D",
            "label": "D. Small seating area directly beside the left entrance wall"
          },
          {
            "value": "E",
            "label": "E. Central seating area in the middle of the terminal hub"
          },
          {
            "value": "F",
            "label": "F. Large L-shaped building reached via the first right turn after security"
          },
          {
            "value": "G",
            "label": "G. Extreme right end of the long eastern corridor"
          }
        ],
        "optionsTitle": "Locations described in the orientation (A–G)",
        "questions": [
          {
            "id": "m3-l-16",
            "number": 16,
            "prompt": "Check-in Zone",
            "answer": "C",
            "explanation": "Đáp án là C. Vast area directly in front of the main entrance doors. Căn cứ trực tiếp trong bản ghi âm: \"As you walk through the main entrance doors, the first vast area you encounter, directly in front of you, is the Check-in Zone.\".",
            "keywords": [
              "check-in",
              "zone"
            ],
            "evidence": {
              "ref": "8",
              "quote": "As you walk through the main entrance doors, the first vast area you encounter, directly in front of you, is the Check-in Zone."
            }
          },
          {
            "id": "m3-l-17",
            "number": 17,
            "prompt": "Security Clearance Area",
            "answer": "A",
            "explanation": "Đáp án là A. Large rectangular space on the left at the end of the right-hand corridor. Căn cứ trực tiếp trong bản ghi âm: \"At the end of that corridor, the large rectangular space on your left is the Security Clearance Area.\".",
            "keywords": [
              "security",
              "clearance",
              "area"
            ],
            "evidence": {
              "ref": "9",
              "quote": "At the end of that corridor, the large rectangular space on your left is the Security Clearance Area."
            }
          },
          {
            "id": "m3-l-18",
            "number": 18,
            "prompt": "VIP Lounge",
            "answer": "B",
            "explanation": "Đáp án là B. Circular structure in the top-left corner overlooking the runway. Căn cứ trực tiếp trong bản ghi âm: \"The lounge is located in the circular structure right at the top left corner of the map, offering fantastic views of the runway.\".",
            "keywords": [
              "vip",
              "lounge"
            ],
            "evidence": {
              "ref": "10",
              "quote": "The lounge is located in the circular structure right at the top left corner of the map, offering fantastic views of the runway."
            }
          },
          {
            "id": "m3-l-19",
            "number": 19,
            "prompt": "Duty-Free Emporium",
            "answer": "F",
            "explanation": "Đáp án là F. Large L-shaped building reached via the first right turn after security. Căn cứ trực tiếp trong bản ghi âm: \"From the security exit, walk straight ahead, but instead of going all the way to the lounge, take the first right turn.\".",
            "keywords": [
              "duty-free",
              "emporium"
            ],
            "evidence": {
              "ref": "11",
              "quote": "From the security exit, walk straight ahead, but instead of going all the way to the lounge, take the first right turn."
            }
          },
          {
            "id": "m3-l-20",
            "number": 20,
            "prompt": "Gate 15",
            "answer": "G",
            "explanation": "Đáp án là G. Extreme right end of the long eastern corridor. Căn cứ trực tiếp trong bản ghi âm: \"Gate 15 is the very last boarding area at the extreme right end of that corridor.\".",
            "keywords": [
              "gate"
            ],
            "evidence": {
              "ref": "12",
              "quote": "Gate 15 is the very last boarding area at the extreme right end of that corridor."
            }
          }
        ]
      }
    ],
    vocabulary: [
      {
        "term": "consortium",
        "definition": "liên danh, tập đoàn đối tác cùng đầu tư",
        "phonetic": "/kənˈsɔːtiəm/",
        "example": "The £400 million terminal is funded by a consortium of private investors."
      },
      {
        "term": "mitigate",
        "definition": "giảm nhẹ, làm dịu tác động tiêu cực",
        "phonetic": "/ˈmɪtɪɡeɪt/",
        "example": "Rainwater harvesting helps mitigate the airport’s environmental footprint."
      },
      {
        "term": "non-potable water",
        "definition": "nước không dùng để uống (dùng cho vệ sinh, tưới tiêu)",
        "phonetic": "/nɒn ˈpəʊtəbl ˈwɔːtə/",
        "example": "Harvested rainwater supplies 100% of the terminal’s non-potable water."
      },
      {
        "term": "glare",
        "definition": "ánh sáng chói lóa",
        "phonetic": "/ɡleə/",
        "example": "Rooftop solar panels were ruled out due to glare affecting air traffic control."
      },
      {
        "term": "slated for",
        "definition": "được lên lịch dự kiến vào thời điểm nào đó",
        "phonetic": "/ˈsleɪtɪd fɔː/",
        "example": "The grand opening of Terminal 3 is slated for March 2028."
      }
    ],
  },
  {
    partNumber: 3,
    title: "Part 3: Marine Biology Fieldwork Assignment",
    context: "You will hear two marine biology students discussing the challenges and coral reef zone observations from their fieldwork assignment.",
    audioUrl: "/audio/mock-test-3/part-3.wav",
    transcript: MOCK_TEST_3_TRANSCRIPTS[3],
    groups: [
      {
        "id": "m3-l-p3-g1",
        "type": "radio",
        "title": "Questions 21–25: Multiple Choice",
        "instructions": "Choose the correct letter, A, B or C.",
        "tip": "Gạch chân từ khóa khác biệt giữa các phương án A/B/C trước khi nghe; cẩn thận các từ phủ định hoặc điều kiện (\"while many assume...\", \"initially... however...\").",
        "questions": [
          {
            "id": "m3-l-21",
            "number": 21,
            "prompt": "What did the students find to be the most difficult part of their fieldwork?",
            "options": [
              {
                "value": "A",
                "label": "A. Identifying the different species of coral."
              },
              {
                "value": "B",
                "label": "B. Keeping their temperature sensors calibrated."
              },
              {
                "value": "C",
                "label": "C. Dealing with the strong underwater currents."
              }
            ],
            "answer": "B",
            "explanation": "Phương án đúng là B. Keeping their temperature sensors calibrated., khớp trực tiếp với nội dung người nói trình bày: \"How did you find the fieldwork overall?\".",
            "keywords": [
              "students",
              "find",
              "difficult",
              "part"
            ],
            "evidence": {
              "ref": "0",
              "quote": "How did you find the fieldwork overall?"
            }
          },
          {
            "id": "m3-l-22",
            "number": 22,
            "prompt": "The students were surprised to discover that the most severe coral bleaching happened",
            "options": [
              {
                "value": "A",
                "label": "A. in the shallowest waters."
              },
              {
                "value": "B",
                "label": "B. at mid-depth levels."
              },
              {
                "value": "C",
                "label": "C. in areas with the highest solar radiation."
              }
            ],
            "answer": "B",
            "explanation": "Phương án đúng là B. at mid-depth levels., khớp trực tiếp với nội dung người nói trình bày: \"The most severe bleaching actually occurred at mid-depth levels.\".",
            "keywords": [
              "students",
              "surprised",
              "discover",
              "severe"
            ],
            "evidence": {
              "ref": "5",
              "quote": "The most severe bleaching actually occurred at mid-depth levels."
            }
          },
          {
            "id": "m3-l-23",
            "number": 23,
            "prompt": "What flaw did the tutor identify in the students' sampling methodology?",
            "options": [
              {
                "value": "A",
                "label": "A. They placed the PVC frames incorrectly."
              },
              {
                "value": "B",
                "label": "B. Their quadrat frames were the wrong size."
              },
              {
                "value": "C",
                "label": "C. They only collected data during low tide."
              }
            ],
            "answer": "C",
            "explanation": "Phương án đúng là C. They only collected data during low tide., khớp trực tiếp với nội dung người nói trình bày: \"The issue is that you conducted all your sampling exclusively during low tide.\".",
            "keywords": [
              "flaw",
              "tutor",
              "identify",
              "students'"
            ],
            "evidence": {
              "ref": "8",
              "quote": "The issue is that you conducted all your sampling exclusively during low tide."
            }
          },
          {
            "id": "m3-l-24",
            "number": 24,
            "prompt": "How does the tutor suggest they begin their final report?",
            "options": [
              {
                "value": "A",
                "label": "A. With a statistical analysis of the raw data."
              },
              {
                "value": "B",
                "label": "B. With a comprehensive review of existing literature."
              },
              {
                "value": "C",
                "label": "C. With an explanation of internal waves."
              }
            ],
            "answer": "B",
            "explanation": "Phương án đúng là B. With a comprehensive review of existing literature., khớp trực tiếp với nội dung người nói trình bày: \"I want you to open with a comprehensive literature review.\".",
            "keywords": [
              "tutor",
              "suggest",
              "begin",
              "final"
            ],
            "evidence": {
              "ref": "10",
              "quote": "I want you to open with a comprehensive literature review."
            }
          },
          {
            "id": "m3-l-25",
            "number": 25,
            "prompt": "What must the conclusion of the report focus on?",
            "options": [
              {
                "value": "A",
                "label": "A. Proposing new local conservation policies."
              },
              {
                "value": "B",
                "label": "B. Restricting tourist boat activity."
              },
              {
                "value": "C",
                "label": "C. Predicting future ecological trends."
              }
            ],
            "answer": "C",
            "explanation": "Phương án đúng là C. Predicting future ecological trends., khớp trực tiếp với nội dung người nói trình bày: \"Your conclusion must focus strictly on predicting the future trajectory of the reef's ecosystem based on the data trends you've recorded.\".",
            "keywords": [
              "must",
              "conclusion",
              "report",
              "focus"
            ],
            "evidence": {
              "ref": "12",
              "quote": "Your conclusion must focus strictly on predicting the future trajectory of the reef's ecosystem based on the data trends you've recorded."
            }
          }
        ]
      },
      {
        "id": "m3-l-p3-g2",
        "type": "select",
        "title": "Questions 26–30: Matching Features",
        "instructions": "What biological phenomenon or adaptation was observed in each of the following reef zones? Choose the correct letter, A-F.",
        "tip": "Tập trung nghe ý kiến thống nhất cuối cùng hoặc đặc điểm nổi bật gắn với từng đối tượng/khu vực; các phương án nhiễu thường được nhắc tới nhưng gắn cho đối tượng khác.",
        "options": [
          {
            "value": "A",
            "label": "A. Reliance on capturing plankton for food."
          },
          {
            "value": "B",
            "label": "B. Production of a chemical sunscreen."
          },
          {
            "value": "C",
            "label": "C. Invasion by new, non-native species."
          },
          {
            "value": "D",
            "label": "D. Symbiosis with heat-resistant microalgae."
          },
          {
            "value": "E",
            "label": "E. Brittle and crumbling calcium structures."
          },
          {
            "value": "F",
            "label": "F. Complete death of all living tissue."
          }
        ],
        "optionsTitle": "Features / Observations (A–F)",
        "questions": [
          {
            "id": "m3-l-26",
            "number": 26,
            "prompt": "Zone A",
            "answer": "D",
            "explanation": "Đáp án là D. Symbiosis with heat-resistant microalgae.. Căn cứ trực tiếp trong bản ghi âm: \"We expected total devastation there due to the warming, but surprisingly, we found that the corals there have adapted by forming a symbiotic relati...\".",
            "keywords": [
              "zone"
            ],
            "evidence": {
              "ref": "15",
              "quote": "We expected total devastation there due to the warming, but surprisingly, we found that the corals there have adapted by forming a symbiotic relationship with a heat-resistant strain of microalgae, allowing them to survive higher temperatures."
            }
          },
          {
            "id": "m3-l-27",
            "number": 27,
            "prompt": "Zone B",
            "answer": "C",
            "explanation": "Đáp án là C. Invasion by new, non-native species.. Căn cứ trực tiếp trong bản ghi âm: \"We observed a massive influx of entirely new, non-native coral species that seem to be taking over the dead limestone skeletons.\".",
            "keywords": [
              "zone"
            ],
            "evidence": {
              "ref": "16",
              "quote": "We observed a massive influx of entirely new, non-native coral species that seem to be taking over the dead limestone skeletons."
            }
          },
          {
            "id": "m3-l-28",
            "number": 28,
            "prompt": "Zone C",
            "answer": "A",
            "explanation": "Đáp án là A. Reliance on capturing plankton for food.. Căn cứ trực tiếp trong bản ghi âm: \"However, the corals in this zone have adapted by altering their feeding mechanisms—they now rely primarily on capturing floating plankton rather th...\".",
            "keywords": [
              "zone"
            ],
            "evidence": {
              "ref": "17",
              "quote": "However, the corals in this zone have adapted by altering their feeding mechanisms—they now rely primarily on capturing floating plankton rather than photosynthesis."
            }
          },
          {
            "id": "m3-l-29",
            "number": 29,
            "prompt": "Zone D",
            "answer": "E",
            "explanation": "Đáp án là E. Brittle and crumbling calcium structures.. Căn cứ trực tiếp trong bản ghi âm: \"The corals haven't just bleached; the calcium carbonate structures themselves are becoming brittle and crumbling under the ocean pressure due to in...\".",
            "keywords": [
              "zone"
            ],
            "evidence": {
              "ref": "19",
              "quote": "The corals haven't just bleached; the calcium carbonate structures themselves are becoming brittle and crumbling under the ocean pressure due to increased water acidity."
            }
          },
          {
            "id": "m3-l-30",
            "number": 30,
            "prompt": "Zone E",
            "answer": "B",
            "explanation": "Đáp án là B. Production of a chemical sunscreen.. Căn cứ trực tiếp trong bản ghi âm: \"The corals here naturally secrete a dense, fluorescent protein pigment that essentially acts as a chemical sunscreen, protecting their tissues from...\".",
            "keywords": [
              "zone"
            ],
            "evidence": {
              "ref": "20",
              "quote": "The corals here naturally secrete a dense, fluorescent protein pigment that essentially acts as a chemical sunscreen, protecting their tissues from the intense UV radiation at that shallow depth."
            }
          }
        ]
      }
    ],
    vocabulary: [
      {
        "term": "calibrate",
        "definition": "hiệu chỉnh, cân chỉnh thiết bị đo",
        "phonetic": "/ˈkælɪbreɪt/",
        "example": "Keeping underwater temperature sensors accurately calibrated proved difficult."
      },
      {
        "term": "symbiosis",
        "definition": "mối quan hệ cộng sinh sinh học",
        "phonetic": "/ˌsɪmbaɪˈəʊsɪs/",
        "example": "Reef-building corals survive through symbiosis with heat-tolerant microalgae."
      },
      {
        "term": "non-native species",
        "definition": "loài ngoại lai xâm lấn",
        "phonetic": "/nɒn ˈneɪtɪv ˈspiːʃiːz/",
        "example": "Warming waters enabled invasion by aggressive non-native species."
      },
      {
        "term": "thermal stress",
        "definition": "áp lực / sốc nhiệt",
        "phonetic": "/ˈθɜːməl stres/",
        "example": "Prolonged thermal stress triggers coral bleaching across shallow reefs."
      },
      {
        "term": "sampling transect",
        "definition": "tuyến khảo sát lấy mẫu sinh thái",
        "phonetic": "/ˈsɑːmplɪŋ ˈtrænsekts/",
        "example": "Divers surveyed five distinct reef zones along a fixed transect."
      }
    ],
  },
  {
    partNumber: 4,
    title: "Part 4: Lecture: The Evolution of Global Supply Chains",
    context: "You will hear a business and logistics lecture tracing the evolution of global supply chains from containerisation to AI and green fuels.",
    audioUrl: "/audio/mock-test-3/part-4.wav",
    transcript: MOCK_TEST_3_TRANSCRIPTS[4],
    groups: [
      {
        "id": "m3-l-p4-g1",
        "type": "fill",
        "title": "Questions 31–40: Lecture Notes Completion",
        "instructions": "Complete the notes below. Write NO MORE THAN TWO WORDS for each answer.",
        "tip": "Trong Part 4 học thuật, theo dõi các từ dẫn chuyển ý (First, However, Moving on, Finally) và dự đoán từ loại cần điền (danh từ, tính từ, con số) đúng giới hạn số từ.",
        "questions": [
          {
            "id": "m3-l-31",
            "number": 31,
            "prompt": "The invention of ________ in 1956 drastically reduced port times and shipping costs.",
            "answer": "containerisation",
            "accepted": [
              "containerization"
            ],
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"containerisation\" qua câu thoại: \"The breakthrough that truly globalized trade was the invention of containerisation in 1956.\".",
            "keywords": [
              "invention",
              "1956",
              "drastically",
              "reduced"
            ],
            "evidence": {
              "ref": "1",
              "quote": "The breakthrough that truly globalized trade was the invention of containerisation in 1956."
            }
          },
          {
            "id": "m3-l-32",
            "number": 32,
            "prompt": "The 'Just-in-Time' model minimized storage costs but introduced significant ________ into the supply chain.",
            "answer": "vulnerability",
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"vulnerability\" qua câu thoại: \"However, as we have seen in recent years, this hyper-lean model creates severe vulnerability; a single disruption, like a blocked canal or a factor...\".",
            "keywords": [
              "'just-in-time'",
              "model",
              "minimized",
              "storage"
            ],
            "evidence": {
              "ref": "5",
              "quote": "However, as we have seen in recent years, this hyper-lean model creates severe vulnerability; a single disruption, like a blocked canal or a factory closure, can paralyze an entire production network."
            }
          },
          {
            "id": "m3-l-33",
            "number": 33,
            "prompt": "Companies use ________ technology as an immutable digital ledger to ensure product transparency.",
            "answer": "blockchain",
            "accepted": [
              "block chain"
            ],
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"blockchain\" qua câu thoại: \"While commonly associated with cryptocurrency, in supply chains, a blockchain acts as an immutable digital ledger.\".",
            "keywords": [
              "companies",
              "use",
              "technology",
              "immutable"
            ],
            "evidence": {
              "ref": "6",
              "quote": "While commonly associated with cryptocurrency, in supply chains, a blockchain acts as an immutable digital ledger."
            }
          },
          {
            "id": "m3-l-34",
            "number": 34,
            "prompt": "This transparency helps to significantly reduce occurrences of ________ and counterfeiting.",
            "answer": "fraud",
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"fraud\" qua câu thoại: \"It provides complete transparency, allowing companies to track the origin of a product from the raw material extraction right through to the consum...\".",
            "keywords": [
              "transparency",
              "helps",
              "significantly",
              "reduce"
            ],
            "evidence": {
              "ref": "7",
              "quote": "It provides complete transparency, allowing companies to track the origin of a product from the raw material extraction right through to the consumer, drastically reducing instances of fraud and counterfeiting."
            }
          },
          {
            "id": "m3-l-35",
            "number": 35,
            "prompt": "Inside modern warehouses, the physical movement of goods is managed by autonomous mobile ________.",
            "answer": "robots",
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"robots\" qua câu thoại: \"We are now seeing the deployment of autonomous mobile robots—or AMRs.\".",
            "keywords": [
              "inside",
              "modern",
              "warehouses",
              "physical"
            ],
            "evidence": {
              "ref": "8",
              "quote": "We are now seeing the deployment of autonomous mobile robots—or AMRs."
            }
          },
          {
            "id": "m3-l-36",
            "number": 36,
            "prompt": "Artificial Intelligence is now utilized for accurate demand ________ to position inventory proactively.",
            "answer": "forecasting",
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"forecasting\" qua câu thoại: \"AI systems can analyze vast historical datasets, weather patterns, and consumer trends to achieve highly accurate demand forecasting.\".",
            "keywords": [
              "artificial",
              "intelligence",
              "now",
              "utilized"
            ],
            "evidence": {
              "ref": "9",
              "quote": "AI systems can analyze vast historical datasets, weather patterns, and consumer trends to achieve highly accurate demand forecasting."
            }
          },
          {
            "id": "m3-l-37",
            "number": 37,
            "prompt": "The most pressing ethical dilemma facing modern logistics is environmental ________.",
            "answer": "sustainability",
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"sustainability\" qua câu thoại: \"The most pressing issue facing global supply networks today is sustainability.\".",
            "keywords": [
              "pressing",
              "ethical",
              "dilemma",
              "facing"
            ],
            "evidence": {
              "ref": "10",
              "quote": "The most pressing issue facing global supply networks today is sustainability."
            }
          },
          {
            "id": "m3-l-38",
            "number": 38,
            "prompt": "To eliminate carbon emissions, shipping conglomerates are testing green ________ as an alternative fuel.",
            "answer": "ammonia",
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"ammonia\" qua câu thoại: \"The leading candidate currently being tested by major shipping conglomerates is green ammonia, a fuel source that, when combusted, yields zero carb...\".",
            "keywords": [
              "eliminate",
              "carbon",
              "emissions",
              "shipping"
            ],
            "evidence": {
              "ref": "11",
              "quote": "The leading candidate currently being tested by major shipping conglomerates is green ammonia, a fuel source that, when combusted, yields zero carbon emissions."
            }
          },
          {
            "id": "m3-l-39",
            "number": 39,
            "prompt": "The most costly segment of bringing goods to the consumer is known as the ________ delivery.",
            "answer": "last-mile",
            "accepted": [
              "last mile"
            ],
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"last-mile\" qua câu thoại: \"Lastly, the 'last-mile' delivery—the final step of bringing a product to a customer's doorstep—remains the most inefficient and costly segment of t...\".",
            "keywords": [
              "costly",
              "segment",
              "bringing",
              "goods"
            ],
            "evidence": {
              "ref": "12",
              "quote": "Lastly, the 'last-mile' delivery—the final step of bringing a product to a customer's doorstep—remains the most inefficient and costly segment of the supply chain."
            }
          },
          {
            "id": "m3-l-40",
            "number": 40,
            "prompt": "Urban areas are utilizing micro-fulfillment ________ to slash delivery times to mere hours.",
            "answer": "hubs",
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"hubs\" qua câu thoại: \"While drones have dominated the headlines, the more practical, near-term solution being rolled out in urban centers is the use of micro-fulfillment...\".",
            "keywords": [
              "urban",
              "areas",
              "utilizing",
              "micro-fulfillment"
            ],
            "evidence": {
              "ref": "12",
              "quote": "While drones have dominated the headlines, the more practical, near-term solution being rolled out in urban centers is the use of micro-fulfillment hubs."
            }
          }
        ]
      }
    ],
    vocabulary: [
      {
        "term": "containerisation",
        "definition": "container hóa trong vận tải hàng hóa toàn cầu",
        "phonetic": "/kənˌteɪnəraɪˈzeɪʃən/",
        "example": "Standardised containerisation in 1956 revolutionised global maritime trade."
      },
      {
        "term": "vulnerability",
        "definition": "tính dễ bị tổn thương trước cú sốc",
        "phonetic": "/ˌvʌlnərəˈbɪləti/",
        "example": "Just-in-Time inventories cut warehouse costs but heightened supply-chain vulnerability."
      },
      {
        "term": "immutable ledger",
        "definition": "sổ cái điện tử bất biến không thể sửa đổi",
        "phonetic": "/ɪˈmjuːtəbl ˈledʒə/",
        "example": "Blockchain acts as an immutable digital ledger to curb counterfeiting."
      },
      {
        "term": "demand forecasting",
        "definition": "dự báo nhu cầu thị trường",
        "phonetic": "/dɪˈmɑːnd ˈfɔːkɑːstɪŋ/",
        "example": "AI algorithms improve demand forecasting so stock is positioned proactively."
      },
      {
        "term": "last-mile delivery",
        "definition": "giao hàng chặng cuối đến tay người tiêu dùng",
        "phonetic": "/lɑːst maɪl dɪˈlɪvəri/",
        "example": "Urban micro-fulfillment hubs slash the cost of last-mile delivery."
      }
    ],
  },
];
