import { MOCK_TEST_2_TRANSCRIPTS } from './mock-test-2-transcripts';
import type { MockListeningPart } from './types';

export const MOCK_TEST_2_LISTENING_PARTS: MockListeningPart[] = [
  {
    partNumber: 1,
    title: "Part 1: Booking a Moving Company",
    context: "You will hear a telephone conversation between a moving company agent and a client booking a residential relocation.",
    audioUrl: "/audio/mock-test-2/part-1.wav",
    transcript: MOCK_TEST_2_TRANSCRIPTS[1],
    groups: [
      {
        "id": "m2-l-p1-g1",
        "type": "fill",
        "title": "Questions 1–10: Form Completion",
        "instructions": "Complete the booking form below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
        "tip": "Đọc trước loại thông tin cần điền (tên riêng, địa chỉ, ngày tháng, giá tiền, số điện thoại) và luôn chú ý distractor khi người nói đổi ý hoặc đính chính con số ngay sau đó.",
        "questions": [
          {
            "id": "m2-l-1",
            "number": 1,
            "prompt": "Client Name: John ________",
            "answer": "Harrison",
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"Harrison\" qua câu thoại: \"Yes, it's John Harrison.\".",
            "keywords": [
              "client",
              "name",
              "john"
            ],
            "evidence": {
              "ref": "3",
              "quote": "Yes, it's John Harrison."
            }
          },
          {
            "id": "m2-l-2",
            "number": 2,
            "prompt": "Current Address: 42 ________ Road",
            "answer": "Westville",
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"Westville\" qua câu thoại: \"It's 42 Westville Road.\".",
            "keywords": [
              "current",
              "address",
              "road"
            ],
            "evidence": {
              "ref": "5",
              "quote": "It's 42 Westville Road."
            }
          },
          {
            "id": "m2-l-3",
            "number": 3,
            "prompt": "Preferred moving date: ________",
            "answer": "14th April",
            "accepted": [
              "14 April",
              "April 14th",
              "14th of April"
            ],
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"14th April\" qua câu thoại: \"The 14th of April.\".",
            "keywords": [
              "preferred",
              "moving",
              "date"
            ],
            "evidence": {
              "ref": "7",
              "quote": "The 14th of April."
            }
          },
          {
            "id": "m2-l-4",
            "number": 4,
            "prompt": "Destination property type: Third-floor ________",
            "answer": "flat",
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"flat\" qua câu thoại: \"A third-floor flat, unfortunately.\".",
            "keywords": [
              "destination",
              "property",
              "type",
              "third-floor"
            ],
            "evidence": {
              "ref": "9",
              "quote": "A third-floor flat, unfortunately."
            }
          },
          {
            "id": "m2-l-5",
            "number": 5,
            "prompt": "Special item to move: An upright ________",
            "answer": "piano",
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"piano\" qua câu thoại: \"It's an upright one, not a grand piano, but it's still quite heavy.\".",
            "keywords": [
              "special",
              "item",
              "move",
              "upright"
            ],
            "evidence": {
              "ref": "11",
              "quote": "It's an upright one, not a grand piano, but it's still quite heavy."
            }
          },
          {
            "id": "m2-l-6",
            "number": 6,
            "prompt": "Service requested: Full ________ service",
            "answer": "packing",
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"packing\" qua câu thoại: \"I work long hours, so I'd like the full packing service, please.\".",
            "keywords": [
              "service",
              "requested",
              "full"
            ],
            "evidence": {
              "ref": "13",
              "quote": "I work long hours, so I'd like the full packing service, please."
            }
          },
          {
            "id": "m2-l-7",
            "number": 7,
            "prompt": "Total cost of move: £________",
            "answer": "650",
            "accepted": [
              "six hundred fifty",
              "650 pounds"
            ],
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"650\" qua câu thoại: \"Taking into account the stairs, the piano, and the full packing service, the total cost comes to £650.\".",
            "keywords": [
              "total",
              "cost",
              "move"
            ],
            "evidence": {
              "ref": "14",
              "quote": "Taking into account the stairs, the piano, and the full packing service, the total cost comes to £650."
            }
          },
          {
            "id": "m2-l-8",
            "number": 8,
            "prompt": "Type of insurance included: ________",
            "answer": "basic",
            "accepted": [
              "basic coverage"
            ],
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"basic\" qua câu thoại: \"Yes, basic coverage is included.\".",
            "keywords": [
              "type",
              "insurance",
              "included"
            ],
            "evidence": {
              "ref": "16",
              "quote": "Yes, basic coverage is included."
            }
          },
          {
            "id": "m2-l-9",
            "number": 9,
            "prompt": "Payment method for deposit: ________",
            "answer": "credit card",
            "accepted": [
              "card"
            ],
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"credit card\" qua câu thoại: \"I'll pay by credit card.\".",
            "keywords": [
              "payment",
              "method",
              "deposit"
            ],
            "evidence": {
              "ref": "19",
              "quote": "I'll pay by credit card."
            }
          },
          {
            "id": "m2-l-10",
            "number": 10,
            "prompt": "Where client heard about the company: On the ________",
            "answer": "radio",
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"radio\" qua câu thoại: \"Oh wait, no, I heard your advert on the radio this morning.\".",
            "keywords": [
              "client",
              "heard",
              "company"
            ],
            "evidence": {
              "ref": "21",
              "quote": "Oh wait, no, I heard your advert on the radio this morning."
            }
          }
        ]
      }
    ],
    vocabulary: [
      {
        "term": "relocation",
        "definition": "sự chuyển chỗ ở / di dời địa điểm",
        "phonetic": "/ˌriːləʊˈkeɪʃən/",
        "example": "The company specialises in residential and commercial relocation."
      },
      {
        "term": "upright piano",
        "definition": "đàn piano đứng",
        "phonetic": "/ˌʌpraɪt piˈænəʊ/",
        "example": "Moving an upright piano requires specialist lifting equipment."
      },
      {
        "term": "fragile",
        "definition": "dễ vỡ, cần đóng gói cẩn thận",
        "phonetic": "/ˈfrædʒaɪl/",
        "example": "Full packing service ensures fragile glassware arrives safely."
      },
      {
        "term": "deposit",
        "definition": "tiền đặt cọc",
        "phonetic": "/dɪˈpɒzɪt/",
        "example": "A small deposit is payable by credit card to confirm the booking."
      },
      {
        "term": "insurance coverage",
        "definition": "phạm vi bảo hiểm",
        "phonetic": "/ɪnˈʃʊərəns ˈkʌvərɪdʒ/",
        "example": "Basic insurance coverage is included in the standard quotation."
      }
    ],
  },
  {
    partNumber: 2,
    title: "Part 2: Oakwood Community Centre Orientation",
    context: "You will hear the manager of the newly renovated Oakwood Community Centre giving an orientation talk about new rules and facility locations.",
    audioUrl: "/audio/mock-test-2/part-2.wav",
    transcript: MOCK_TEST_2_TRANSCRIPTS[2],
    groups: [
      {
        "id": "m2-l-p2-g1",
        "type": "radio",
        "title": "Questions 11–15: Multiple Choice",
        "instructions": "Choose the correct letter, A, B or C.",
        "tip": "Gạch chân từ khóa khác biệt giữa các phương án A/B/C trước khi nghe; cẩn thận các từ phủ định hoặc điều kiện (\"while many assume...\", \"initially... however...\").",
        "questions": [
          {
            "id": "m2-l-11",
            "number": 11,
            "prompt": "What was the main reason for the delayed reopening of the centre?",
            "options": [
              {
                "value": "A",
                "label": "A. A shortage of project funding"
              },
              {
                "value": "B",
                "label": "B. The need to replace old plumbing"
              },
              {
                "value": "C",
                "label": "C. Changes to modern safety codes"
              }
            ],
            "answer": "B",
            "explanation": "Phương án đúng là B. The need to replace old plumbing, khớp trực tiếp với nội dung người nói trình bày: \"We were initially delayed by a funding shortage, but what really pushed us back was discovering outdated plumbing during the lobby renovation, whic...\".",
            "keywords": [
              "main",
              "reason",
              "delayed",
              "reopening"
            ],
            "evidence": {
              "ref": "0",
              "quote": "We were initially delayed by a funding shortage, but what really pushed us back was discovering outdated plumbing during the lobby renovation, which all had to be replaced to meet modern safety codes."
            }
          },
          {
            "id": "m2-l-12",
            "number": 12,
            "prompt": "What is the centre's primary focus for the upcoming year?",
            "options": [
              {
                "value": "A",
                "label": "A. Expanding senior activities"
              },
              {
                "value": "B",
                "label": "B. Upgrading toddler play areas"
              },
              {
                "value": "C",
                "label": "C. Increasing youth engagement"
              }
            ],
            "answer": "C",
            "explanation": "Phương án đúng là C. Increasing youth engagement, khớp trực tiếp với nội dung người nói trình bày: \"While we've always had strong programs for seniors and toddlers, our primary focus for this upcoming year is improving youth engagement.\".",
            "keywords": [
              "centre's",
              "primary",
              "focus",
              "upcoming"
            ],
            "evidence": {
              "ref": "1",
              "quote": "While we've always had strong programs for seniors and toddlers, our primary focus for this upcoming year is improving youth engagement."
            }
          },
          {
            "id": "m2-l-13",
            "number": 13,
            "prompt": "What new rule must visitors follow?",
            "options": [
              {
                "value": "A",
                "label": "A. Wear indoor shoes in activity areas"
              },
              {
                "value": "B",
                "label": "B. Leave all bags in the provided lockers"
              },
              {
                "value": "C",
                "label": "C. Book activity areas in advance"
              }
            ],
            "answer": "A",
            "explanation": "Phương án đúng là A. Wear indoor shoes in activity areas, khớp trực tiếp với nội dung người nói trình bày: \"Before you look around, there is one major new rule: because of the new specialized flooring installed in the sports halls, you must change into cl...\".",
            "keywords": [
              "new",
              "rule",
              "must",
              "visitors"
            ],
            "evidence": {
              "ref": "2",
              "quote": "Before you look around, there is one major new rule: because of the new specialized flooring installed in the sports halls, you must change into clean, indoor-only shoes before entering any activity area."
            }
          },
          {
            "id": "m2-l-14",
            "number": 14,
            "prompt": "What new feature does the Swimming Pool have?",
            "options": [
              {
                "value": "A",
                "label": "A. A viewing gallery"
              },
              {
                "value": "B",
                "label": "B. A pool hoist"
              },
              {
                "value": "C",
                "label": "C. Warmer water temperatures"
              }
            ],
            "answer": "B",
            "explanation": "Phương án đúng là B. A pool hoist, khớp trực tiếp với nội dung người nói trình bày: \"If you walk straight ahead down the central corridor, the first double doors on your right lead into the new Swimming Pool.\".",
            "keywords": [
              "new",
              "feature",
              "swimming",
              "pool"
            ],
            "evidence": {
              "ref": "3",
              "quote": "If you walk straight ahead down the central corridor, the first double doors on your right lead into the new Swimming Pool."
            }
          },
          {
            "id": "m2-l-15",
            "number": 15,
            "prompt": "How are the profits from the Community Café used?",
            "options": [
              {
                "value": "A",
                "label": "A. To pay the café staff"
              },
              {
                "value": "B",
                "label": "B. To fund local community projects"
              },
              {
                "value": "C",
                "label": "C. To maintain the sports equipment"
              }
            ],
            "answer": "B",
            "explanation": "Phương án đúng là B. To fund local community projects, khớp trực tiếp với nội dung người nói trình bày: \"All the revenue from the café goes directly into funding our local community projects, not to an outside corporation.\".",
            "keywords": [
              "profits",
              "community",
              "caf",
              "used"
            ],
            "evidence": {
              "ref": "6",
              "quote": "All the revenue from the café goes directly into funding our local community projects, not to an outside corporation."
            }
          }
        ]
      },
      {
        "id": "m2-l-p2-g2",
        "type": "select",
        "title": "Questions 16–20: Facility Location Matching",
        "instructions": "Match each facility below to its correct location (A–G) based on the speaker’s directions.",
        "tip": "Xác định điểm xuất phát và các từ chỉ phương hướng (to your left, straight ahead, at the end of the corridor, opposite, top-left corner) để lần theo đúng vị trí từng khu vực.",
        "options": [
          {
            "value": "A",
            "label": "A. Immediately to the left as you enter the Main Entrance"
          },
          {
            "value": "B",
            "label": "B. Halfway down the left corridor, opposite the gym entrance"
          },
          {
            "value": "C",
            "label": "C. Large room in the top-left corner overlooking the park"
          },
          {
            "value": "D",
            "label": "D. First double doors on the right along the central corridor"
          },
          {
            "value": "E",
            "label": "E. Small circular room on the right, just past the pool"
          },
          {
            "value": "F",
            "label": "F. Large hall at the very end of the central corridor"
          },
          {
            "value": "G",
            "label": "G. Directly to the right of the Main Entrance"
          }
        ],
        "optionsTitle": "Locations described in the orientation (A–G)",
        "questions": [
          {
            "id": "m2-l-16",
            "number": 16,
            "prompt": "Reception Desk",
            "answer": "A",
            "explanation": "Đáp án là A. Immediately to the left as you enter the Main Entrance. Căn cứ trực tiếp trong bản ghi âm: \"Immediately to your left as you enter is the Reception Desk where you can renew your memberships.\".",
            "keywords": [
              "reception",
              "desk"
            ],
            "evidence": {
              "ref": "3",
              "quote": "Immediately to your left as you enter is the Reception Desk where you can renew your memberships."
            }
          },
          {
            "id": "m2-l-17",
            "number": 17,
            "prompt": "Swimming Pool",
            "answer": "D",
            "explanation": "Đáp án là D. First double doors on the right along the central corridor. Căn cứ trực tiếp trong bản ghi âm: \"If you walk straight ahead down the central corridor, the first double doors on your right lead into the new Swimming Pool.\".",
            "keywords": [
              "swimming",
              "pool"
            ],
            "evidence": {
              "ref": "3",
              "quote": "If you walk straight ahead down the central corridor, the first double doors on your right lead into the new Swimming Pool."
            }
          },
          {
            "id": "m2-l-18",
            "number": 18,
            "prompt": "Meditation Room",
            "answer": "E",
            "explanation": "Đáp án là E. Small circular room on the right, just past the pool. Căn cứ trực tiếp trong bản ghi âm: \"Continuing down the corridor, just past the pool on the same side, is a small circular room; this is the Meditation Room, a quiet space away from t...\".",
            "keywords": [
              "meditation",
              "room"
            ],
            "evidence": {
              "ref": "4",
              "quote": "Continuing down the corridor, just past the pool on the same side, is a small circular room; this is the Meditation Room, a quiet space away from the noise."
            }
          },
          {
            "id": "m2-l-19",
            "number": 19,
            "prompt": "Fitness Gym",
            "answer": "C",
            "explanation": "Đáp án là C. Large room in the top-left corner overlooking the park. Căn cứ trực tiếp trong bản ghi âm: \"If you take the corridor to the left, past the Reception, the large room taking up the top left corner of the building is our brand-new Fitness Gym.\".",
            "keywords": [
              "fitness",
              "gym"
            ],
            "evidence": {
              "ref": "5",
              "quote": "If you take the corridor to the left, past the Reception, the large room taking up the top left corner of the building is our brand-new Fitness Gym."
            }
          },
          {
            "id": "m2-l-20",
            "number": 20,
            "prompt": "Community Café",
            "answer": "B",
            "explanation": "Đáp án là B. Halfway down the left corridor, opposite the gym entrance. Căn cứ trực tiếp trong bản ghi âm: \"Finally, halfway down that left corridor, opposite the gym entrance, is the Community Café, perfect for a coffee after your workout.\".",
            "keywords": [
              "community",
              "caf"
            ],
            "evidence": {
              "ref": "6",
              "quote": "Finally, halfway down that left corridor, opposite the gym entrance, is the Community Café, perfect for a coffee after your workout."
            }
          }
        ]
      }
    ],
    vocabulary: [
      {
        "term": "renovation",
        "definition": "sự cải tạo, nâng cấp công trình",
        "phonetic": "/ˌrenəˈveɪʃən/",
        "example": "Outdated plumbing was discovered during the lobby renovation."
      },
      {
        "term": "inclusive",
        "definition": "mang tính bao trùm, hòa nhập cho mọi nhóm đối tượng",
        "phonetic": "/ɪnˈkluːsɪv/",
        "example": "The redesign aimed to make the community centre more inclusive."
      },
      {
        "term": "youth engagement",
        "definition": "sự gắn kết và tham gia của thanh thiếu niên",
        "phonetic": "/juːθ ɪnˈɡeɪdʒmənt/",
        "example": "After-school drop-in sessions were created to boost youth engagement."
      },
      {
        "term": "pool hoist",
        "definition": "thiết bị nâng hỗ trợ người khuyết tật xuống hồ bơi",
        "phonetic": "/puːl hɔɪst/",
        "example": "The refurbished swimming pool is fully accessible thanks to a new pool hoist."
      },
      {
        "term": "revenue",
        "definition": "doanh thu",
        "phonetic": "/ˈrevənjuː/",
        "example": "All revenue from the café goes directly into local community projects."
      }
    ],
  },
  {
    partNumber: 3,
    title: "Part 3: Green Architecture Project",
    context: "You will hear two architecture students, Liam and Chloe, discussing their research project on sustainable green buildings.",
    audioUrl: "/audio/mock-test-2/part-3.wav",
    transcript: MOCK_TEST_2_TRANSCRIPTS[3],
    groups: [
      {
        "id": "m2-l-p3-g1",
        "type": "radio",
        "title": "Questions 21–25: Multiple Choice",
        "instructions": "Choose the correct letter, A, B or C.",
        "tip": "Gạch chân từ khóa khác biệt giữa các phương án A/B/C trước khi nghe; cẩn thận các từ phủ định hoặc điều kiện (\"while many assume...\", \"initially... however...\").",
        "questions": [
          {
            "id": "m2-l-21",
            "number": 21,
            "prompt": "What did Liam and Chloe find most difficult during their research?",
            "options": [
              {
                "value": "A",
                "label": "A. Understanding structural diagrams"
              },
              {
                "value": "B",
                "label": "B. Finding reliable construction cost data"
              },
              {
                "value": "C",
                "label": "C. Accessing corporate floor plans"
              }
            ],
            "answer": "B",
            "explanation": "Phương án đúng là B. Finding reliable construction cost data, khớp trực tiếp với nội dung người nói trình bày: \"We easily found floor plans and structural diagrams, but tracking down reliable data on the actual construction costs for these eco-buildings took ...\".",
            "keywords": [
              "liam",
              "chloe",
              "find",
              "difficult"
            ],
            "evidence": {
              "ref": "1",
              "quote": "We easily found floor plans and structural diagrams, but tracking down reliable data on the actual construction costs for these eco-buildings took much longer than expected."
            }
          },
          {
            "id": "m2-l-22",
            "number": 22,
            "prompt": "Chloe was surprised to discover that eco-buildings have",
            "options": [
              {
                "value": "A",
                "label": "A. lower routine maintenance costs"
              },
              {
                "value": "B",
                "label": "B. technology that frequently breaks"
              },
              {
                "value": "C",
                "label": "C. cheaper building materials"
              }
            ],
            "answer": "A",
            "explanation": "Phương án đúng là A. lower routine maintenance costs, khớp trực tiếp với nội dung người nói trình bày: \"We easily found floor plans and structural diagrams, but tracking down reliable data on the actual construction costs for these eco-buildings took ...\".",
            "keywords": [
              "chloe",
              "surprised",
              "discover",
              "eco-buildings"
            ],
            "evidence": {
              "ref": "1",
              "quote": "We easily found floor plans and structural diagrams, but tracking down reliable data on the actual construction costs for these eco-buildings took much longer than expected."
            }
          },
          {
            "id": "m2-l-23",
            "number": 23,
            "prompt": "The tutor advises the students to focus their literature review more on",
            "options": [
              {
                "value": "A",
                "label": "A. international building codes"
              },
              {
                "value": "B",
                "label": "B. local zoning laws"
              },
              {
                "value": "C",
                "label": "C. the bottlenecks in corporate development"
              }
            ],
            "answer": "B",
            "explanation": "Phương án đúng là B. local zoning laws, khớp trực tiếp với nội dung người nói trình bày: \"I strongly recommend you reduce that section and instead expand your analysis on local zoning laws.\".",
            "keywords": [
              "tutor",
              "advises",
              "students",
              "focus"
            ],
            "evidence": {
              "ref": "4",
              "quote": "I strongly recommend you reduce that section and instead expand your analysis on local zoning laws."
            }
          },
          {
            "id": "m2-l-24",
            "number": 24,
            "prompt": "What is Liam's opinion on the future of solar glass?",
            "options": [
              {
                "value": "A",
                "label": "A. It will remain too inefficient for commercial use"
              },
              {
                "value": "B",
                "label": "B. It will become the standard for urban skyscrapers"
              },
              {
                "value": "C",
                "label": "C. It is less aesthetically pleasing than roof panels"
              }
            ],
            "answer": "B",
            "explanation": "Phương án đúng là B. It will become the standard for urban skyscrapers, khớp trực tiếp với nội dung người nói trình bày: \"Moving onto future trends, what do you think about the rapid development of solar glass?\".",
            "keywords": [
              "liam's",
              "opinion",
              "future",
              "solar"
            ],
            "evidence": {
              "ref": "5",
              "quote": "Moving onto future trends, what do you think about the rapid development of solar glass?"
            }
          },
          {
            "id": "m2-l-25",
            "number": 25,
            "prompt": "What is the core thesis of their presentation?",
            "options": [
              {
                "value": "A",
                "label": "A. All new buildings should be carbon-neutral"
              },
              {
                "value": "B",
                "label": "B. Constructing new eco-buildings is the best approach"
              },
              {
                "value": "C",
                "label": "C. Retrofitting old buildings is the most sustainable option"
              }
            ],
            "answer": "C",
            "explanation": "Phương án đúng là C. Retrofitting old buildings is the most sustainable option, khớp trực tiếp với nội dung người nói trình bày: \"So our core thesis is that retrofitting older buildings with green tech is far more sustainable than constructing new eco-buildings from scratch.\".",
            "keywords": [
              "core",
              "thesis",
              "presentation"
            ],
            "evidence": {
              "ref": "16",
              "quote": "So our core thesis is that retrofitting older buildings with green tech is far more sustainable than constructing new eco-buildings from scratch."
            }
          }
        ]
      },
      {
        "id": "m2-l-p3-g2",
        "type": "select",
        "title": "Questions 26–30: Matching Features",
        "instructions": "What sustainable feature do the students highlight for each building? Choose the correct letter, A-F.",
        "tip": "Tập trung nghe ý kiến thống nhất cuối cùng hoặc đặc điểm nổi bật gắn với từng đối tượng/khu vực; các phương án nhiễu thường được nhắc tới nhưng gắn cho đối tượng khác.",
        "options": [
          {
            "value": "A",
            "label": "A. Vertical forest"
          },
          {
            "value": "B",
            "label": "B. Wind turbines"
          },
          {
            "value": "C",
            "label": "C. Smart LED lighting"
          },
          {
            "value": "D",
            "label": "D. Composting toilets"
          },
          {
            "value": "E",
            "label": "E. Sun-shade louvres"
          },
          {
            "value": "F",
            "label": "F. Rainwater harvesting"
          }
        ],
        "optionsTitle": "Features / Observations (A–F)",
        "questions": [
          {
            "id": "m2-l-26",
            "number": 26,
            "prompt": "The Edge",
            "answer": "C",
            "explanation": "Đáp án là C. Smart LED lighting. Căn cứ trực tiếp trong bản ghi âm: \"We're focusing on its smart LED lighting system, which is powered by ethernet cables and tracks occupancy to save energy.\".",
            "keywords": [
              "edge"
            ],
            "evidence": {
              "ref": "9",
              "quote": "We're focusing on its smart LED lighting system, which is powered by ethernet cables and tracks occupancy to save energy."
            }
          },
          {
            "id": "m2-l-27",
            "number": 27,
            "prompt": "Bullitt Center",
            "answer": "D",
            "explanation": "Đáp án là D. Composting toilets. Căn cứ trực tiếp trong bản ghi âm: \"For the Bullitt Center in Seattle, it's famous for many things, but we are analyzing its composting toilets, which drastically reduce water consump...\".",
            "keywords": [
              "bullitt",
              "center"
            ],
            "evidence": {
              "ref": "10",
              "quote": "For the Bullitt Center in Seattle, it's famous for many things, but we are analyzing its composting toilets, which drastically reduce water consumption."
            }
          },
          {
            "id": "m2-l-28",
            "number": 28,
            "prompt": "Pixel Building",
            "answer": "E",
            "explanation": "Đáp án là E. Sun-shade louvres. Căn cứ trực tiếp trong bản ghi âm: \"Then there's the Pixel Building in Melbourne.\".",
            "keywords": [
              "pixel",
              "building"
            ],
            "evidence": {
              "ref": "11",
              "quote": "Then there's the Pixel Building in Melbourne."
            }
          },
          {
            "id": "m2-l-29",
            "number": 29,
            "prompt": "Bosco Verticale",
            "answer": "A",
            "explanation": "Đáp án là A. Vertical forest. Căn cứ trực tiếp trong bản ghi âm: \"In Milan, the Bosco Verticale is an incredible residential tower.\".",
            "keywords": [
              "bosco",
              "verticale"
            ],
            "evidence": {
              "ref": "12",
              "quote": "In Milan, the Bosco Verticale is an incredible residential tower."
            }
          },
          {
            "id": "m2-l-30",
            "number": 30,
            "prompt": "Bahrain World Trade Center",
            "answer": "B",
            "explanation": "Đáp án là B. Wind turbines. Căn cứ trực tiếp trong bản ghi âm: \"Finally, the Bahrain World Trade Center.\".",
            "keywords": [
              "bahrain",
              "world",
              "trade",
              "center"
            ],
            "evidence": {
              "ref": "13",
              "quote": "Finally, the Bahrain World Trade Center."
            }
          }
        ]
      }
    ],
    vocabulary: [
      {
        "term": "biophilic design",
        "definition": "thiết kế kiến trúc hòa hợp thiên nhiên",
        "phonetic": "/ˌbaɪəʊˈfɪlɪk dɪˈzaɪn/",
        "example": "Biophilic design integrates living plants and daylight into urban towers."
      },
      {
        "term": "thermal mass",
        "definition": "nhiệt dung công trình (khả năng hấp thụ và giữ nhiệt)",
        "phonetic": "/ˈθɜːməl mæs/",
        "example": "Thick rammed-earth walls provide excellent thermal mass in hot climates."
      },
      {
        "term": "carbon footprint",
        "definition": "dấu chân carbon (tổng lượng phát thải khí nhà kính)",
        "phonetic": "/ˈkɑːbən ˈfʊtprɪnt/",
        "example": "Using cross-laminated timber drastically reduces a building’s carbon footprint."
      },
      {
        "term": "passive cooling",
        "definition": "làm mát thụ động không dùng điều hòa cơ học",
        "phonetic": "/ˈpæsɪv ˈkuːlɪŋ/",
        "example": "Strategic ventilation shafts enable passive cooling throughout summer."
      },
      {
        "term": "feasibility",
        "definition": "tính khả thi",
        "phonetic": "/ˌfiːzəˈbɪləti/",
        "example": "Reliable construction cost data is vital to assess economic feasibility."
      }
    ],
  },
  {
    partNumber: 4,
    title: "Part 4: Lecture: The History and Science of Sleep",
    context: "You will hear a university lecture on the historical patterns and biological science of human sleep.",
    audioUrl: "/audio/mock-test-2/part-4.wav",
    transcript: MOCK_TEST_2_TRANSCRIPTS[4],
    groups: [
      {
        "id": "m2-l-p4-g1",
        "type": "fill",
        "title": "Questions 31–40: Lecture Notes Completion",
        "instructions": "Complete the notes below. Write NO MORE THAN ONE WORD for each answer.",
        "tip": "Trong Part 4 học thuật, theo dõi các từ dẫn chuyển ý (First, However, Moving on, Finally) và dự đoán từ loại cần điền (danh từ, tính từ, con số) đúng giới hạn số từ.",
        "questions": [
          {
            "id": "m2-l-31",
            "number": 31,
            "prompt": "Before the Industrial Revolution, people used the time between two sleeps for activities like ________.",
            "answer": "reading",
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"reading\" qua câu thoại: \"During this waking interval, people didn't just lie there; they used the time for reading, prayer, or socializing with neighbors.\".",
            "keywords": [
              "before",
              "industrial",
              "revolution",
              "people"
            ],
            "evidence": {
              "ref": "1",
              "quote": "During this waking interval, people didn't just lie there; they used the time for reading, prayer, or socializing with neighbors."
            }
          },
          {
            "id": "m2-l-32",
            "number": 32,
            "prompt": "Sleep patterns changed largely due to the introduction of artificial ________.",
            "answer": "light",
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"light\" qua câu thoại: \"The primary catalyst was the invention of artificial light.\".",
            "keywords": [
              "sleep",
              "patterns",
              "changed",
              "largely"
            ],
            "evidence": {
              "ref": "2",
              "quote": "The primary catalyst was the invention of artificial light."
            }
          },
          {
            "id": "m2-l-33",
            "number": 33,
            "prompt": "The industrial workforce relied heavily on ________ to stay awake.",
            "answer": "caffeine",
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"caffeine\" qua câu thoại: \"The mass importation of caffeine, specifically through coffee and tea, became the fuel of the industrial workforce.\".",
            "keywords": [
              "industrial",
              "workforce",
              "relied",
              "heavily"
            ],
            "evidence": {
              "ref": "3",
              "quote": "The mass importation of caffeine, specifically through coffee and tea, became the fuel of the industrial workforce."
            }
          },
          {
            "id": "m2-l-34",
            "number": 34,
            "prompt": "The circadian rhythm relies on ________ to trigger the production of melatonin.",
            "answer": "darkness",
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"darkness\" qua câu thoại: \"The most crucial cue is darkness.\".",
            "keywords": [
              "circadian",
              "rhythm",
              "relies",
              "trigger"
            ],
            "evidence": {
              "ref": "4",
              "quote": "The most crucial cue is darkness."
            }
          },
          {
            "id": "m2-l-35",
            "number": 35,
            "prompt": "Exposure to blue light from screens can lead to ________.",
            "answer": "insomnia",
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"insomnia\" qua câu thoại: \"Conversely, modern screens emit high levels of blue light, which tricks the brain into thinking it is daytime, suppressing melatonin production and...\".",
            "keywords": [
              "exposure",
              "blue",
              "light",
              "screens"
            ],
            "evidence": {
              "ref": "5",
              "quote": "Conversely, modern screens emit high levels of blue light, which tricks the brain into thinking it is daytime, suppressing melatonin production and causing insomnia."
            }
          },
          {
            "id": "m2-l-36",
            "number": 36,
            "prompt": "During the REM phase, the brain focuses on consolidating ________.",
            "answer": "memory",
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"memory\" qua câu thoại: \"REM is vital because it is the phase where dreaming occurs, but more importantly, it's when the brain processes and consolidates memory.\".",
            "keywords": [
              "during",
              "rem",
              "phase",
              "brain"
            ],
            "evidence": {
              "ref": "6",
              "quote": "REM is vital because it is the phase where dreaming occurs, but more importantly, it's when the brain processes and consolidates memory."
            }
          },
          {
            "id": "m2-l-37",
            "number": 37,
            "prompt": "Deep sleep is necessary for physical ________ of the body.",
            "answer": "repair",
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"repair\" qua câu thoại: \"Deep sleep, which occurs before REM, is equally vital but serves a different function: this is when the body focuses on physical repair, releasing ...\".",
            "keywords": [
              "deep",
              "sleep",
              "necessary",
              "physical"
            ],
            "evidence": {
              "ref": "7",
              "quote": "Deep sleep, which occurs before REM, is equally vital but serves a different function: this is when the body focuses on physical repair, releasing growth hormones to heal muscles and tissues."
            }
          },
          {
            "id": "m2-l-38",
            "number": 38,
            "prompt": "The glymphatic system clears out toxic ________ from the brain.",
            "answer": "proteins",
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"proteins\" qua câu thoại: \"During deep sleep, the brain cells actually shrink slightly, allowing cerebrospinal fluid to wash away toxic proteins that accumulate during waking...\".",
            "keywords": [
              "glymphatic",
              "system",
              "clears",
              "out"
            ],
            "evidence": {
              "ref": "8",
              "quote": "During deep sleep, the brain cells actually shrink slightly, allowing cerebrospinal fluid to wash away toxic proteins that accumulate during waking hours."
            }
          },
          {
            "id": "m2-l-39",
            "number": 39,
            "prompt": "To allow the cleaning process, brain cells actually ________ in size.",
            "answer": "shrink",
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"shrink\" qua câu thoại: \"During deep sleep, the brain cells actually shrink slightly, allowing cerebrospinal fluid to wash away toxic proteins that accumulate during waking...\".",
            "keywords": [
              "allow",
              "cleaning",
              "process",
              "brain"
            ],
            "evidence": {
              "ref": "8",
              "quote": "During deep sleep, the brain cells actually shrink slightly, allowing cerebrospinal fluid to wash away toxic proteins that accumulate during waking hours."
            }
          },
          {
            "id": "m2-l-40",
            "number": 40,
            "prompt": "Failing to clear these toxins is linked to ________ disease.",
            "answer": "Alzheimer's",
            "accepted": [
              "Alzheimers"
            ],
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"Alzheimer's\" qua câu thoại: \"This nightly cleaning is essential; in fact, a failure in this system is now strongly linked to the onset of Alzheimer's disease.\".",
            "keywords": [
              "failing",
              "clear",
              "toxins",
              "linked"
            ],
            "evidence": {
              "ref": "9",
              "quote": "This nightly cleaning is essential; in fact, a failure in this system is now strongly linked to the onset of Alzheimer's disease."
            }
          }
        ]
      }
    ],
    vocabulary: [
      {
        "term": "biphasic sleep",
        "definition": "giấc ngủ hai pha (chia thành hai giấc trong đêm)",
        "phonetic": "/baɪˈfeɪzɪk sliːp/",
        "example": "Historical diaries suggest pre-industrial Europeans practised biphasic sleep."
      },
      {
        "term": "circadian rhythm",
        "definition": "nhịp sinh học 24 giờ của cơ thể",
        "phonetic": "/sɜːˈkeɪdiən ˈrɪðəm/",
        "example": "Artificial blue light disrupts the body’s natural circadian rhythm."
      },
      {
        "term": "melatonin",
        "definition": "hormone điều hòa chu kỳ ngủ – thức",
        "phonetic": "/ˌmeləˈtəʊnɪn/",
        "example": "Evening exposure to bright screens suppresses melatonin secretion."
      },
      {
        "term": "sleep deprivation",
        "definition": "tình trạng thiếu ngủ kéo dài",
        "phonetic": "/sliːp ˌdeprɪˈveɪʃən/",
        "example": "Chronic sleep deprivation impairs memory consolidation and immunity."
      },
      {
        "term": "glymphatic system",
        "definition": "hệ thống đào thải chất cặn bã trong não khi ngủ",
        "phonetic": "/ɡlɪmˈfætɪk ˈsɪstəm/",
        "example": "During deep sleep, the glymphatic system clears metabolic waste from brain tissue."
      }
    ],
  },
];
