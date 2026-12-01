import { MOCK_TEST_4_TRANSCRIPTS } from './mock-test-4-transcripts';
import type { MockListeningPart } from './types';

export const MOCK_TEST_4_LISTENING_PARTS: MockListeningPart[] = [
  {
    partNumber: 1,
    title: "Part 1: Riverside Hotel — Room Booking Enquiry",
    context: "You will hear a telephone conversation between a hotel receptionist and a guest booking a weekend stay and airport transfer.",
    audioUrl: "/audio/mock-test-4/part-1.wav",
    transcript: MOCK_TEST_4_TRANSCRIPTS[1],
    groups: [
      {
        "id": "m4-l-p1-g1",
        "type": "fill",
        "title": "Questions 1–10: Hotel Reservation Form",
        "instructions": "Complete the booking form below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
        "tip": "Đọc trước loại thông tin cần điền (tên riêng, địa chỉ, ngày tháng, giá tiền, số điện thoại) và luôn chú ý distractor khi người nói đổi ý hoặc đính chính con số ngay sau đó.",
        "questions": [
          {
            "id": "m4-l-1",
            "number": 1,
            "prompt": "Guest name: Margaret ________",
            "answer": "Thornton",
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"Thornton\" qua câu thoại: \"Yes, it's Margaret Thornton.\".",
            "keywords": [
              "guest",
              "name",
              "margaret"
            ],
            "evidence": {
              "ref": "3",
              "quote": "Yes, it's Margaret Thornton."
            }
          },
          {
            "id": "m4-l-2",
            "number": 2,
            "prompt": "Check-in date: ________ March",
            "answer": "14th",
            "accepted": [
              "14",
              "14th of"
            ],
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"14th\" qua câu thoại: \"I'd like to check in on Friday the 14th of March and check out on Monday the 17th.\".",
            "keywords": [
              "check-in",
              "date",
              "march"
            ],
            "evidence": {
              "ref": "5",
              "quote": "I'd like to check in on Friday the 14th of March and check out on Monday the 17th."
            }
          },
          {
            "id": "m4-l-3",
            "number": 3,
            "prompt": "Number of nights: ________",
            "answer": "3",
            "accepted": [
              "three"
            ],
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"3\" qua câu thoại: \"So that's three nights.\".",
            "keywords": [
              "number",
              "nights"
            ],
            "evidence": {
              "ref": "5",
              "quote": "So that's three nights."
            }
          },
          {
            "id": "m4-l-4",
            "number": 4,
            "prompt": "Room type: ________",
            "answer": "standard",
            "accepted": [
              "standard room"
            ],
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"standard\" qua câu thoại: \"Would you prefer a standard room or a deluxe suite?\".",
            "keywords": [
              "room",
              "type"
            ],
            "evidence": {
              "ref": "6",
              "quote": "Would you prefer a standard room or a deluxe suite?"
            }
          },
          {
            "id": "m4-l-5",
            "number": 5,
            "prompt": "Price per night: ________ pounds",
            "answer": "85",
            "accepted": [
              "£85",
              "85 pounds"
            ],
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"85\" qua câu thoại: \"A standard room is 85 pounds per night and the deluxe suite is 140 pounds per night.\".",
            "keywords": [
              "price",
              "per",
              "night",
              "pounds"
            ],
            "evidence": {
              "ref": "8",
              "quote": "A standard room is 85 pounds per night and the deluxe suite is 140 pounds per night."
            }
          },
          {
            "id": "m4-l-6",
            "number": 6,
            "prompt": "Phone number: ________",
            "answer": "07742 539 168",
            "accepted": [
              "07742539168"
            ],
            "ignoreSpaces": true,
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"07742 539 168\" qua câu thoại: \"Yes, it's 07742 539 168.\".",
            "keywords": [
              "phone",
              "number"
            ],
            "evidence": {
              "ref": "11",
              "quote": "Yes, it's 07742 539 168."
            }
          },
          {
            "id": "m4-l-7",
            "number": 7,
            "prompt": "Airport transfer from: ________",
            "answer": "Heathrow",
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"Heathrow\" qua câu thoại: \"Actually, could you arrange an airport transfer for me?\".",
            "keywords": [
              "airport",
              "transfer"
            ],
            "evidence": {
              "ref": "15",
              "quote": "Actually, could you arrange an airport transfer for me?"
            }
          },
          {
            "id": "m4-l-8",
            "number": 8,
            "prompt": "Arrival time: ________",
            "answer": "2.30 pm",
            "accepted": [
              "2:30 pm",
              "2.30",
              "14:30"
            ],
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"2.30 pm\" qua câu thoại: \"Hello, I'd like to book a room for next weekend, please.\".",
            "keywords": [
              "arrival",
              "time"
            ],
            "evidence": {
              "ref": "1",
              "quote": "Hello, I'd like to book a room for next weekend, please."
            }
          },
          {
            "id": "m4-l-9",
            "number": 9,
            "prompt": "Transfer cost (one way): ________ pounds",
            "answer": "45",
            "accepted": [
              "£45",
              "45 pounds"
            ],
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"45\" qua câu thoại: \"The transfer service costs 45 pounds each way.\".",
            "keywords": [
              "transfer",
              "cost",
              "way",
              "pounds"
            ],
            "evidence": {
              "ref": "16",
              "quote": "The transfer service costs 45 pounds each way."
            }
          },
          {
            "id": "m4-l-10",
            "number": 10,
            "prompt": "Parking: ________",
            "answer": "complimentary",
            "accepted": [
              "free"
            ],
            "explanation": "Trong Part 1, người nói nêu rõ thông tin đáp án \"complimentary\" qua câu thoại: \"Parking is complimentary for all guests.\".",
            "keywords": [
              "parking"
            ],
            "evidence": {
              "ref": "14",
              "quote": "Parking is complimentary for all guests."
            }
          }
        ]
      }
    ],
    vocabulary: [
      {
        "term": "complimentary",
        "definition": "miễn phí (dịch vụ tặng kèm cho khách lưu trú)",
        "phonetic": "/ˌkɒmplɪˈmentəri/",
        "example": "On-site parking is complimentary for all hotel guests."
      },
      {
        "term": "airport transfer",
        "definition": "dịch vụ xe đưa đón sân bay",
        "phonetic": "/ˈeəpɔːt ˈtrænsfɜː/",
        "example": "A one-way airport transfer from Heathrow costs 45 pounds."
      },
      {
        "term": "availability",
        "definition": "tình trạng phòng trống / sẵn có",
        "phonetic": "/əˌveɪləˈbɪləti/",
        "example": "Let me check room availability for Friday the 14th of March."
      },
      {
        "term": "deluxe suite",
        "definition": "phòng hạng sang cao cấp",
        "phonetic": "/dɪˈlʌks swiːt/",
        "example": "Both the standard room and the deluxe suite include breakfast."
      }
    ],
  },
  {
    partNumber: 2,
    title: "Part 2: City Museum Guided Tour",
    context: "You will hear a museum guide introducing the history, galleries, planetarium tickets, and visitor guidelines at the City Museum.",
    audioUrl: "/audio/mock-test-4/part-2.wav",
    transcript: MOCK_TEST_4_TRANSCRIPTS[2],
    groups: [
      {
        "id": "m4-l-p2-g1",
        "type": "radio",
        "title": "Questions 11–15: Multiple Choice",
        "instructions": "Choose the correct letter, A, B or C.",
        "tip": "Gạch chân từ khóa khác biệt giữa các phương án A/B/C trước khi nghe; cẩn thận các từ phủ định hoặc điều kiện (\"while many assume...\", \"initially... however...\").",
        "questions": [
          {
            "id": "m4-l-11",
            "number": 11,
            "prompt": "The museum building was originally used as",
            "options": [
              {
                "value": "A",
                "label": "A. a government office"
              },
              {
                "value": "B",
                "label": "B. a private home"
              },
              {
                "value": "C",
                "label": "C. a school"
              }
            ],
            "answer": "B",
            "explanation": "Phương án đúng là B. a private home, khớp trực tiếp với nội dung người nói trình bày: \"The museum was originally built in 1856 as a private residence for the industrialist William Harding.\".",
            "keywords": [
              "museum",
              "building",
              "originally",
              "used"
            ],
            "evidence": {
              "ref": "0",
              "quote": "The museum was originally built in 1856 as a private residence for the industrialist William Harding."
            }
          },
          {
            "id": "m4-l-12",
            "number": 12,
            "prompt": "How many artefacts does the museum currently contain?",
            "options": [
              {
                "value": "A",
                "label": "A. over 5,000"
              },
              {
                "value": "B",
                "label": "B. over 10,000"
              },
              {
                "value": "C",
                "label": "C. over 15,000"
              }
            ],
            "answer": "C",
            "explanation": "Phương án đúng là C. over 15,000, khớp trực tiếp với nội dung người nói trình bày: \"The museum now houses over 15,000 artefacts across three floors.\".",
            "keywords": [
              "artefacts",
              "museum",
              "currently",
              "contain"
            ],
            "evidence": {
              "ref": "0",
              "quote": "The museum now houses over 15,000 artefacts across three floors."
            }
          },
          {
            "id": "m4-l-13",
            "number": 13,
            "prompt": "The current rotating exhibition features",
            "options": [
              {
                "value": "A",
                "label": "A. paintings from Europe"
              },
              {
                "value": "B",
                "label": "B. photography from South-East Asia"
              },
              {
                "value": "C",
                "label": "C. sculptures from Africa"
              }
            ],
            "answer": "B",
            "explanation": "Phương án đúng là B. photography from South-East Asia, khớp trực tiếp với nội dung người nói trình bày: \"The first floor has the Art and Culture wing with a current exhibition of contemporary photography from South-East Asia.\".",
            "keywords": [
              "current",
              "rotating",
              "exhibition",
              "features"
            ],
            "evidence": {
              "ref": "1",
              "quote": "The first floor has the Art and Culture wing with a current exhibition of contemporary photography from South-East Asia."
            }
          },
          {
            "id": "m4-l-14",
            "number": 14,
            "prompt": "The planetarium ticket for an adult costs",
            "options": [
              {
                "value": "A",
                "label": "A. 3 pounds"
              },
              {
                "value": "B",
                "label": "B. 4 pounds"
              },
              {
                "value": "C",
                "label": "C. 5 pounds"
              }
            ],
            "answer": "C",
            "explanation": "Phương án đúng là C. 5 pounds, khớp trực tiếp với nội dung người nói trình bày: \"The planetarium runs shows every hour — tickets are 5 pounds for adults.\".",
            "keywords": [
              "planetarium",
              "ticket",
              "adult",
              "costs"
            ],
            "evidence": {
              "ref": "2",
              "quote": "The planetarium runs shows every hour — tickets are 5 pounds for adults."
            }
          },
          {
            "id": "m4-l-15",
            "number": 15,
            "prompt": "Flash photography is not allowed in",
            "options": [
              {
                "value": "A",
                "label": "A. the Natural History gallery"
              },
              {
                "value": "B",
                "label": "B. the Art and Culture wing"
              },
              {
                "value": "C",
                "label": "C. the Science and Technology floor"
              }
            ],
            "answer": "B",
            "explanation": "Phương án đúng là B. the Art and Culture wing, khớp trực tiếp với nội dung người nói trình bày: \"Photography is permitted but please do not use flash in the Art and Culture wing.\".",
            "keywords": [
              "flash",
              "photography",
              "allowed"
            ],
            "evidence": {
              "ref": "2",
              "quote": "Photography is permitted but please do not use flash in the Art and Culture wing."
            }
          }
        ]
      }
    ],
    vocabulary: [
      {
        "term": "artefact",
        "definition": "cổ vật, hiện vật khảo cổ / lịch sử",
        "phonetic": "/ˈɑːtɪfækt/",
        "example": "The City Museum houses over 15,000 artefacts across three floors."
      },
      {
        "term": "industrialist",
        "definition": "nhà tư sản công nghiệp",
        "phonetic": "/ɪnˈdʌstriəlɪst/",
        "example": "The building was originally constructed in 1856 for a wealthy industrialist."
      },
      {
        "term": "contemporary",
        "definition": "đương đại",
        "phonetic": "/kənˈtempərəri/",
        "example": "The first floor hosts a rotating exhibition of contemporary photography."
      },
      {
        "term": "planetarium",
        "definition": "nhà chiếu hình vũ trụ / cung thiên văn",
        "phonetic": "/ˌplænɪˈteəriəm/",
        "example": "Planetarium shows run every hour on the top floor."
      }
    ],
  },
  {
    partNumber: 3,
    title: "Part 3: Renewable Energy Research Project Discussion",
    context: "You will hear a conversation between a university tutor and a student named James discussing survey progress, qualitative interviews, and submission deadlines.",
    audioUrl: "/audio/mock-test-4/part-3.wav",
    transcript: MOCK_TEST_4_TRANSCRIPTS[3],
    groups: [
      {
        "id": "m4-l-p3-g1",
        "type": "fill",
        "title": "Questions 16–25: Research Planning Notes",
        "instructions": "Complete the notes below. Write NO MORE THAN THREE WORDS AND/OR A NUMBER for each answer.",
        "tip": "Trong Part 4 học thuật, theo dõi các từ dẫn chuyển ý (First, However, Moving on, Finally) và dự đoán từ loại cần điền (danh từ, tính từ, con số) đúng giới hạn số từ.",
        "questions": [
          {
            "id": "m4-l-16",
            "number": 16,
            "prompt": "Research topic: ________ energy",
            "answer": "renewable",
            "explanation": "Trong Part 3, người nói nêu rõ thông tin đáp án \"renewable\" qua câu thoại: \"So, James, how is your research project on renewable energy coming along?\".",
            "keywords": [
              "research",
              "topic",
              "energy"
            ],
            "evidence": {
              "ref": "0",
              "quote": "So, James, how is your research project on renewable energy coming along?"
            }
          },
          {
            "id": "m4-l-17",
            "number": 17,
            "prompt": "Number of survey responses received so far: ________",
            "answer": "43",
            "accepted": [
              "forty-three"
            ],
            "explanation": "Trong Part 3, người nói nêu rõ thông tin đáp án \"43\" qua câu thoại: \"I've finished the literature review and started collecting data, but the survey response rate has been low — only 43 responses from 200 households.\".",
            "keywords": [
              "number",
              "survey",
              "responses",
              "received"
            ],
            "evidence": {
              "ref": "1",
              "quote": "I've finished the literature review and started collecting data, but the survey response rate has been low — only 43 responses from 200 households."
            }
          },
          {
            "id": "m4-l-18",
            "number": 18,
            "prompt": "Mei suggests interviewing ________ households in depth.",
            "answer": "15 to 20",
            "accepted": [
              "15-20",
              "fifteen to twenty"
            ],
            "explanation": "Trong Part 3, người nói nêu rõ thông tin đáp án \"15 to 20\" qua câu thoại: \"My partner Mei suggested interviewing 15 to 20 households in depth.\".",
            "keywords": [
              "mei",
              "suggests",
              "interviewing",
              "households"
            ],
            "evidence": {
              "ref": "3",
              "quote": "My partner Mei suggested interviewing 15 to 20 households in depth."
            }
          },
          {
            "id": "m4-l-19",
            "number": 19,
            "prompt": "Focus interviews on households that have installed ________.",
            "answer": "solar panels",
            "explanation": "Trong Part 3, người nói nêu rõ thông tin đáp án \"solar panels\" qua câu thoại: \"Focus on households with solar panels.\".",
            "keywords": [
              "focus",
              "interviews",
              "households",
              "installed"
            ],
            "evidence": {
              "ref": "4",
              "quote": "Focus on households with solar panels."
            }
          },
          {
            "id": "m4-l-20",
            "number": 20,
            "prompt": "James is not confident with ________ modelling.",
            "answer": "regression",
            "explanation": "Trong Part 3, người nói nêu rõ thông tin đáp án \"regression\" qua câu thoại: \"Since you mentioned you are not confident with regression modelling, attend Dr Patel's statistics workshop on Thursdays for extra help.\".",
            "keywords": [
              "james",
              "confident",
              "modelling"
            ],
            "evidence": {
              "ref": "4",
              "quote": "Since you mentioned you are not confident with regression modelling, attend Dr Patel's statistics workshop on Thursdays for extra help."
            }
          },
          {
            "id": "m4-l-21",
            "number": 21,
            "prompt": "Statistics workshop leader: Dr ________",
            "answer": "Patel",
            "explanation": "Trong Part 3, người nói nêu rõ thông tin đáp án \"Patel\" qua câu thoại: \"Since you mentioned you are not confident with regression modelling, attend Dr Patel's statistics workshop on Thursdays for extra help.\".",
            "keywords": [
              "statistics",
              "workshop",
              "leader"
            ],
            "evidence": {
              "ref": "4",
              "quote": "Since you mentioned you are not confident with regression modelling, attend Dr Patel's statistics workshop on Thursdays for extra help."
            }
          },
          {
            "id": "m4-l-22",
            "number": 22,
            "prompt": "Report submission deadline: ________ November",
            "answer": "28th",
            "accepted": [
              "28",
              "28th of"
            ],
            "explanation": "Trong Part 3, người nói nêu rõ thông tin đáp án \"28th\" qua câu thoại: \"The 28th of November.\".",
            "keywords": [
              "report",
              "submission",
              "deadline",
              "november"
            ],
            "evidence": {
              "ref": "6",
              "quote": "The 28th of November."
            }
          },
          {
            "id": "m4-l-23",
            "number": 23,
            "prompt": "First draft should be ready by the ________ of November.",
            "answer": "14th",
            "accepted": [
              "14"
            ],
            "explanation": "Trong Part 3, người nói nêu rõ thông tin đáp án \"14th\" qua câu thoại: \"Have a first draft ready by the 14th.\".",
            "keywords": [
              "first",
              "draft",
              "ready",
              "november"
            ],
            "evidence": {
              "ref": "6",
              "quote": "Have a first draft ready by the 14th."
            }
          },
          {
            "id": "m4-l-24",
            "number": 24,
            "prompt": "James has already received approval for the ________ form.",
            "answer": "ethics",
            "accepted": [
              "ethics approval"
            ],
            "explanation": "Trong Part 3, người nói nêu rõ thông tin đáp án \"ethics\" qua câu thoại: \"Include survey data and interview transcripts in the appendix, and address ethical considerations — your ethics approval was approved last week.\".",
            "keywords": [
              "james",
              "already",
              "received",
              "approval"
            ],
            "evidence": {
              "ref": "6",
              "quote": "Include survey data and interview transcripts in the appendix, and address ethical considerations — your ethics approval was approved last week."
            }
          },
          {
            "id": "m4-l-25",
            "number": 25,
            "prompt": "Appendix should include survey data and interview ________.",
            "answer": "transcripts",
            "explanation": "Trong Part 3, người nói nêu rõ thông tin đáp án \"transcripts\" qua câu thoại: \"Include survey data and interview transcripts in the appendix, and address ethical considerations — your ethics approval was approved last week.\".",
            "keywords": [
              "appendix",
              "include",
              "survey",
              "data"
            ],
            "evidence": {
              "ref": "6",
              "quote": "Include survey data and interview transcripts in the appendix, and address ethical considerations — your ethics approval was approved last week."
            }
          }
        ]
      }
    ],
    vocabulary: [
      {
        "term": "literature review",
        "definition": "tổng quan tài liệu nghiên cứu",
        "phonetic": "/ˈlɪtrətʃə rɪˈvjuː/",
        "example": "James has completed the literature review and begun collecting household data."
      },
      {
        "term": "qualitative data",
        "definition": "dữ liệu định tính (phỏng vấn sâu, quan sát)",
        "phonetic": "/ˈkwɒlɪtətɪv ˈdeɪtə/",
        "example": "In-depth interviews provide qualitative data to supplement low survey responses."
      },
      {
        "term": "regression modelling",
        "definition": "mô hình hóa hồi quy thống kê",
        "phonetic": "/rɪˈɡreʃən ˈmɒdəlɪŋ/",
        "example": "Dr Patel’s Thursday workshop covers regression modelling techniques."
      },
      {
        "term": "appendix",
        "definition": "phần phụ lục cuối báo cáo nghiên cứu",
        "phonetic": "/əˈpendɪks/",
        "example": "Full interview transcripts and survey tables belong in the appendix."
      }
    ],
  },
  {
    partNumber: 4,
    title: "Part 4: Lecture — Coral Reef Ecosystems",
    context: "You will hear a marine biology lecture on coral reef biodiversity, coral bleaching events, localised threats, and conservation strategies.",
    audioUrl: "/audio/mock-test-4/part-4.wav",
    transcript: MOCK_TEST_4_TRANSCRIPTS[4],
    groups: [
      {
        "id": "m4-l-p4-g1",
        "type": "radio",
        "title": "Questions 26–30: Multiple Choice",
        "instructions": "Choose the correct letter, A, B, C or D.",
        "tip": "Gạch chân từ khóa khác biệt giữa các phương án A/B/C trước khi nghe; cẩn thận các từ phủ định hoặc điều kiện (\"while many assume...\", \"initially... however...\").",
        "questions": [
          {
            "id": "m4-l-26",
            "number": 26,
            "prompt": "What percentage of the ocean floor do coral reefs cover?",
            "options": [
              {
                "value": "A",
                "label": "A. less than 1%"
              },
              {
                "value": "B",
                "label": "B. about 5%"
              },
              {
                "value": "C",
                "label": "C. approximately 10%"
              },
              {
                "value": "D",
                "label": "D. around 25%"
              }
            ],
            "answer": "A",
            "explanation": "Phương án đúng là A. less than 1%, khớp trực tiếp với nội dung người nói trình bày: \"They cover less than one percent of the ocean floor yet host about 25 percent of all marine species.\".",
            "keywords": [
              "percentage",
              "ocean",
              "floor",
              "coral"
            ],
            "evidence": {
              "ref": "0",
              "quote": "They cover less than one percent of the ocean floor yet host about 25 percent of all marine species."
            }
          },
          {
            "id": "m4-l-27",
            "number": 27,
            "prompt": "Zooxanthellae provide corals with",
            "options": [
              {
                "value": "A",
                "label": "A. calcium carbonate"
              },
              {
                "value": "B",
                "label": "B. protection from predators"
              },
              {
                "value": "C",
                "label": "C. energy through photosynthesis"
              },
              {
                "value": "D",
                "label": "D. reproductive cells"
              }
            ],
            "answer": "C",
            "explanation": "Phương án đúng là C. energy through photosynthesis, khớp trực tiếp với nội dung người nói trình bày: \"They live in symbiosis with zooxanthellae algae that provide up to 90 percent of their energy.\".",
            "keywords": [
              "zooxanthellae",
              "provide",
              "corals"
            ],
            "evidence": {
              "ref": "1",
              "quote": "They live in symbiosis with zooxanthellae algae that provide up to 90 percent of their energy."
            }
          },
          {
            "id": "m4-l-28",
            "number": 28,
            "prompt": "Coral bleaching is caused by",
            "options": [
              {
                "value": "A",
                "label": "A. predation by fish"
              },
              {
                "value": "B",
                "label": "B. lack of sunlight"
              },
              {
                "value": "C",
                "label": "C. elevated water temperatures"
              },
              {
                "value": "D",
                "label": "D. chemical pollution"
              }
            ],
            "answer": "C",
            "explanation": "Phương án đúng là C. elevated water temperatures, khớp trực tiếp với nội dung người nói trình bày: \"Elevated water temperatures cause coral bleaching.\".",
            "keywords": [
              "coral",
              "bleaching",
              "caused"
            ],
            "evidence": {
              "ref": "1",
              "quote": "Elevated water temperatures cause coral bleaching."
            }
          },
          {
            "id": "m4-l-29",
            "number": 29,
            "prompt": "The 2016-2017 bleaching affected approximately what proportion of the Great Barrier Reef?",
            "options": [
              {
                "value": "A",
                "label": "A. one quarter"
              },
              {
                "value": "B",
                "label": "B. one third"
              },
              {
                "value": "C",
                "label": "C. one half"
              },
              {
                "value": "D",
                "label": "D. two thirds"
              }
            ],
            "answer": "D",
            "explanation": "Phương án đúng là D. two thirds, khớp trực tiếp với nội dung người nói trình bày: \"The Great Barrier Reef's 2016-2017 bleaching affected two-thirds of the reef.\".",
            "keywords": [
              "2016-2017",
              "bleaching",
              "affected",
              "approximately"
            ],
            "evidence": {
              "ref": "1",
              "quote": "The Great Barrier Reef's 2016-2017 bleaching affected two-thirds of the reef."
            }
          },
          {
            "id": "m4-l-30",
            "number": 30,
            "prompt": "Since 2009, the world has lost roughly what percentage of its coral reefs?",
            "options": [
              {
                "value": "A",
                "label": "A. 5%"
              },
              {
                "value": "B",
                "label": "B. 14%"
              },
              {
                "value": "C",
                "label": "C. 25%"
              },
              {
                "value": "D",
                "label": "D. 50%"
              }
            ],
            "answer": "B",
            "explanation": "Phương án đúng là B. 14%, khớp trực tiếp với nội dung người nói trình bày: \"Since 2009, roughly 14 percent of global reefs have been lost.\".",
            "keywords": [
              "since",
              "2009",
              "world",
              "lost"
            ],
            "evidence": {
              "ref": "2",
              "quote": "Since 2009, roughly 14 percent of global reefs have been lost."
            }
          }
        ]
      },
      {
        "id": "m4-l-p4-g2",
        "type": "fill",
        "title": "Questions 31–40: Lecture Summary Completion",
        "instructions": "Complete the sentences below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
        "tip": "Trong Part 4 học thuật, theo dõi các từ dẫn chuyển ý (First, However, Moving on, Finally) và dự đoán từ loại cần điền (danh từ, tính từ, con số) đúng giới hạn số từ.",
        "questions": [
          {
            "id": "m4-l-31",
            "number": 31,
            "prompt": "Coral reefs are often called the ________ of the sea.",
            "answer": "rainforests",
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"rainforests\" qua câu thoại: \"Today we look at coral reefs — the rainforests of the sea.\".",
            "keywords": [
              "coral",
              "reefs",
              "often",
              "called"
            ],
            "evidence": {
              "ref": "0",
              "quote": "Today we look at coral reefs — the rainforests of the sea."
            }
          },
          {
            "id": "m4-l-32",
            "number": 32,
            "prompt": "Individual coral animals are called ________.",
            "answer": "polyps",
            "accepted": [
              "polyp"
            ],
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"polyps\" qua câu thoại: \"Corals are colonial animals (phylum Cnidaria) whose polyps secrete calcium carbonate skeletons.\".",
            "keywords": [
              "individual",
              "coral",
              "animals",
              "called"
            ],
            "evidence": {
              "ref": "0",
              "quote": "Corals are colonial animals (phylum Cnidaria) whose polyps secrete calcium carbonate skeletons."
            }
          },
          {
            "id": "m4-l-33",
            "number": 33,
            "prompt": "Coral skeletons are made of ________.",
            "answer": "calcium carbonate",
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"calcium carbonate\" qua câu thoại: \"Corals are colonial animals (phylum Cnidaria) whose polyps secrete calcium carbonate skeletons.\".",
            "keywords": [
              "coral",
              "skeletons",
              "made"
            ],
            "evidence": {
              "ref": "0",
              "quote": "Corals are colonial animals (phylum Cnidaria) whose polyps secrete calcium carbonate skeletons."
            }
          },
          {
            "id": "m4-l-34",
            "number": 34,
            "prompt": "At current rates, most reef systems could reach functional extinction by ________.",
            "answer": "2050",
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"2050\" qua câu thoại: \"Scientists warn that at current rates of warming, most reef systems could reach functional extinction by 2050.\".",
            "keywords": [
              "current",
              "rates",
              "reef",
              "systems"
            ],
            "evidence": {
              "ref": "3",
              "quote": "Scientists warn that at current rates of warming, most reef systems could reach functional extinction by 2050."
            }
          },
          {
            "id": "m4-l-35",
            "number": 35,
            "prompt": "Heat-resistant corals are being developed through selective breeding and ________.",
            "answer": "genetic modification",
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"genetic modification\" qua câu thoại: \"Conservation includes marine protected areas, heat-resistant breeding, genetic modification, and transplanting laboratory-grown fragments.\".",
            "keywords": [
              "heat-resistant",
              "corals",
              "being",
              "developed"
            ],
            "evidence": {
              "ref": "3",
              "quote": "Conservation includes marine protected areas, heat-resistant breeding, genetic modification, and transplanting laboratory-grown fragments."
            }
          },
          {
            "id": "m4-l-36",
            "number": 36,
            "prompt": "Reef restoration involves transplanting ________ coral fragments.",
            "answer": "laboratory-grown",
            "accepted": [
              "lab-grown",
              "laboratory grown"
            ],
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"laboratory-grown\" qua câu thoại: \"Conservation includes marine protected areas, heat-resistant breeding, genetic modification, and transplanting laboratory-grown fragments.\".",
            "keywords": [
              "reef",
              "restoration",
              "involves",
              "transplanting"
            ],
            "evidence": {
              "ref": "3",
              "quote": "Conservation includes marine protected areas, heat-resistant breeding, genetic modification, and transplanting laboratory-grown fragments."
            }
          },
          {
            "id": "m4-l-37",
            "number": 37,
            "prompt": "Corals belong to the phylum ________.",
            "answer": "Cnidaria",
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"Cnidaria\" qua câu thoại: \"Corals are colonial animals (phylum Cnidaria) whose polyps secrete calcium carbonate skeletons.\".",
            "keywords": [
              "corals",
              "belong",
              "phylum"
            ],
            "evidence": {
              "ref": "0",
              "quote": "Corals are colonial animals (phylum Cnidaria) whose polyps secrete calcium carbonate skeletons."
            }
          },
          {
            "id": "m4-l-38",
            "number": 38,
            "prompt": "A localised threat to reefs is pollution from ________ runoff.",
            "answer": "agricultural",
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"agricultural\" qua câu thoại: \"Alongside warming oceans, a major localised threat to reefs is coastal pollution from agricultural runoff.\".",
            "keywords": [
              "localised",
              "threat",
              "reefs",
              "pollution"
            ],
            "evidence": {
              "ref": "2",
              "quote": "Alongside warming oceans, a major localised threat to reefs is coastal pollution from agricultural runoff."
            }
          },
          {
            "id": "m4-l-39",
            "number": 39,
            "prompt": "Marine ________ areas are one conservation strategy.",
            "answer": "protected",
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"protected\" qua câu thoại: \"Conservation includes marine protected areas, heat-resistant breeding, genetic modification, and transplanting laboratory-grown fragments.\".",
            "keywords": [
              "marine",
              "areas",
              "conservation",
              "strategy"
            ],
            "evidence": {
              "ref": "3",
              "quote": "Conservation includes marine protected areas, heat-resistant breeding, genetic modification, and transplanting laboratory-grown fragments."
            }
          },
          {
            "id": "m4-l-40",
            "number": 40,
            "prompt": "Reefs support about ________ percent of all marine species.",
            "answer": "25",
            "accepted": [
              "twenty-five"
            ],
            "explanation": "Trong Part 4, người nói nêu rõ thông tin đáp án \"25\" qua câu thoại: \"They cover less than one percent of the ocean floor yet host about 25 percent of all marine species.\".",
            "keywords": [
              "reefs",
              "support",
              "percent",
              "marine"
            ],
            "evidence": {
              "ref": "0",
              "quote": "They cover less than one percent of the ocean floor yet host about 25 percent of all marine species."
            }
          }
        ]
      }
    ],
    vocabulary: [
      {
        "term": "polyp",
        "definition": "thủy tức / cá thể san hô đơn lẻ",
        "phonetic": "/ˈpɒlɪp/",
        "example": "Millions of tiny coral polyps secrete calcium carbonate skeletons."
      },
      {
        "term": "coral bleaching",
        "definition": "hiện tượng tẩy trắng san hô do nhiệt độ nước tăng",
        "phonetic": "/ˈkɒrəl ˈbliːtʃɪŋ/",
        "example": "Elevated ocean temperatures trigger widespread coral bleaching."
      },
      {
        "term": "agricultural runoff",
        "definition": "dòng chảy thải nông nghiệp (phân bón, thuốc trừ sâu ra biển)",
        "phonetic": "/ˌæɡrɪˈkʌltʃərəl ˈrʌnɒf/",
        "example": "Coastal reefs face localised pollution from agricultural runoff."
      },
      {
        "term": "functional extinction",
        "definition": "tuyệt chủng chức năng (hệ sinh thái không còn tự duy trì được)",
        "phonetic": "/ˈfʌŋkʃənl ɪkˈstɪŋkʃən/",
        "example": "Without rapid intervention, many reefs risk functional extinction by 2050."
      }
    ],
  },
];
