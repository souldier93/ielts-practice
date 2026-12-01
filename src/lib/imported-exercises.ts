// Curated IELTS Academic exercises imported from open-licensed web datasets:
// - Apurba94/ielts-mock-test (MIT License): Listening, Reading, Speaking, Writing
// - LuchoBazz/ielts-ai-dataset (CC-BY-4.0): Band 9 Reading & Academic Writing
// - open-lingua/ielts-mastery-hub (MIT License): Academic Writing Task 1
import type { Exercise } from './types';

export const IMPORTED_EXERCISES: Exercise[] = [
  {
    "id": "11111111-1111-4111-8111-111111111103",
    "slug": "listening-millbrook-public-library",
    "skill": "listening",
    "title": "Section 2: Changes at Millbrook Public Library",
    "subtitle": "Thông báo cải tạo thư viện, giờ mở cửa, khu chức năng & phí in ấn (8 câu) • Nguồn MIT",
    "description": "Bài nghe Section 2 kéo từ bộ đề mở Apurba94 (MIT): Thủ thư trưởng giới thiệu thay đổi giờ mở cửa buổi tối, bố cục tầng trệt mới, đặt phòng học nhóm và lịch nói chuyện lịch sử địa phương.",
    "duration_minutes": 10,
    "difficulty": "Academic • Section 2",
    "is_sample": false,
    "order_index": 3,
    "content": {
      "kind": "listening",
      "audioUrl": "/audio/imported/millbrook-public-library.wav",
      "sectionLabel": "Section 2 • Community Briefing",
      "context": "Nguồn mở MIT (Apurba94/ielts-mock-test). Listen carefully to the recording and answer all 8 questions below.",
      "transcript": [
        {
          "speaker": "Head Librarian",
          "time": "00:00",
          "text": "Hello, and welcome to this short talk about the changes at Millbrook Public Library, which reopens next month after the building work. The biggest change is the opening hours."
        },
        {
          "speaker": "Head Librarian",
          "time": "00:12",
          "text": "We used to close at six every evening, but from now on we'll stay open until eight on weekdays, as many of you told us you couldn't get here after work. On Saturdays we'll still close at five, and we remain closed on Sundays, at least for now."
        },
        {
          "speaker": "Head Librarian",
          "time": "00:30",
          "text": "Inside, the layout is quite different. When you come in, the information desk is no longer straight ahead. It's now on your left, next to the new self-service machines, where you can borrow and return books yourself."
        },
        {
          "speaker": "Head Librarian",
          "time": "00:47",
          "text": "The children's section has moved upstairs to the first floor, which is much quieter for everyone, and there's a lift as well as the stairs. Where the children's books used to be, on the ground floor, there's now a café run by a local charity."
        },
        {
          "speaker": "Head Librarian",
          "time": "01:04",
          "text": "We've also created four study rooms. These can be booked online for up to two hours at a time, and they're free for members. Several of you have asked about the computers."
        },
        {
          "speaker": "Head Librarian",
          "time": "01:17",
          "text": "We now have thirty, which is double the number we had before, and printing costs ten pence a page in black and white. Colour printing is fifty pence a page."
        },
        {
          "speaker": "Head Librarian",
          "time": "01:29",
          "text": "Membership is still free for everyone who lives in the area, but you'll need to bring proof of your address, such as a recent bill, as well as some photo identification. Finally, our events."
        },
        {
          "speaker": "Head Librarian",
          "time": "01:44",
          "text": "The reading group meets on the first Tuesday of every month, and the next talk in our local history series will be about the old railway that once ran through the town."
        }
      ],
      "questions": [
        {
          "id": "listening-millbrook-public-library-q1",
          "number": 1,
          "type": "fill_blank",
          "instruction": "Write ONE WORD AND/OR A NUMBER for each answer.",
          "prompt": "On weekdays, the library will now close at ________ pm.",
          "acceptedAnswers": [
            "8",
            "eight",
            "8.00",
            "8:00"
          ],
          "explanation": "Đáp án là \"8\". Căn cứ trong bài nghe: \"We'll stay open until eight on weekdays.\""
        },
        {
          "id": "listening-millbrook-public-library-q2",
          "number": 2,
          "type": "multiple_choice",
          "prompt": "Why has the library changed its opening hours?",
          "options": [
            {
              "value": "A",
              "label": "A. The library hired more staff."
            },
            {
              "value": "B",
              "label": "B. People could not visit after work."
            },
            {
              "value": "C",
              "label": "C. The building work took longer than planned."
            }
          ],
          "acceptedAnswers": [
            "B"
          ],
          "explanation": "Đáp án đúng là B (People could not visit after work.). Căn cứ trong bài nghe: \"Many of you told us you couldn't get here after work.\""
        },
        {
          "id": "listening-millbrook-public-library-q3",
          "number": 3,
          "type": "multiple_choice",
          "prompt": "Where is the information desk now?",
          "options": [
            {
              "value": "A",
              "label": "A. straight ahead of the entrance"
            },
            {
              "value": "B",
              "label": "B. on the first floor"
            },
            {
              "value": "C",
              "label": "C. on the left of the entrance"
            }
          ],
          "acceptedAnswers": [
            "C"
          ],
          "explanation": "Đáp án đúng là C (on the left of the entrance). Căn cứ trong bài nghe: \"It's now on your left, next to the new self-service machines.\""
        },
        {
          "id": "listening-millbrook-public-library-q4",
          "number": 4,
          "type": "multiple_choice",
          "prompt": "What is now on the ground floor where the children's books used to be?",
          "options": [
            {
              "value": "A",
              "label": "A. a café"
            },
            {
              "value": "B",
              "label": "B. the study rooms"
            },
            {
              "value": "C",
              "label": "C. the computers"
            }
          ],
          "acceptedAnswers": [
            "A"
          ],
          "explanation": "Đáp án đúng là A (a café). Căn cứ trong bài nghe: \"Where the children's books used to be ... there's now a café.\""
        },
        {
          "id": "listening-millbrook-public-library-q5",
          "number": 5,
          "type": "fill_blank",
          "instruction": "Write ONE WORD AND/OR A NUMBER.",
          "prompt": "Study rooms can be booked for up to ________ hours.",
          "acceptedAnswers": [
            "2",
            "two"
          ],
          "explanation": "Đáp án là \"2\". Căn cứ trong bài nghe: \"For up to two hours at a time.\""
        },
        {
          "id": "listening-millbrook-public-library-q6",
          "number": 6,
          "type": "fill_blank",
          "instruction": "Write ONE WORD AND/OR A NUMBER.",
          "prompt": "Colour printing costs ________ pence a page.",
          "acceptedAnswers": [
            "50",
            "fifty"
          ],
          "explanation": "Đáp án là \"50\". Căn cứ trong bài nghe: \"Colour printing is fifty pence a page.\" Ten pence is for black and white."
        },
        {
          "id": "listening-millbrook-public-library-q7",
          "number": 7,
          "type": "multiple_choice",
          "prompt": "Which pair of things must new members bring?",
          "options": [
            {
              "value": "A",
              "label": "A. a membership fee & a passport-sized photograph"
            },
            {
              "value": "B",
              "label": "B. photo identification & a reference letter"
            },
            {
              "value": "C",
              "label": "C. proof of address & photo identification"
            },
            {
              "value": "D",
              "label": "D. proof of address & a membership fee"
            }
          ],
          "acceptedAnswers": [
            "C"
          ],
          "explanation": "Đáp án đúng là C (proof of address & photo identification). Căn cứ trong bài nghe: \"You'll need to bring proof of your address ... as well as some photo identification.\" Membership is free."
        },
        {
          "id": "listening-millbrook-public-library-q8",
          "number": 8,
          "type": "fill_blank",
          "instruction": "Write ONE WORD AND/OR A NUMBER.",
          "prompt": "The next local history talk is about an old ________.",
          "acceptedAnswers": [
            "railway"
          ],
          "explanation": "Đáp án là \"railway\". Căn cứ trong bài nghe: \"About the old railway that once ran through the town.\""
        }
      ]
    }
  },
  {
    "id": "11111111-1111-4111-8111-111111111104",
    "slug": "listening-harlow-castle-tour",
    "skill": "listening",
    "title": "Section 2: Guided Tour of Harlow Castle",
    "subtitle": "Hướng dẫn tham quan lâu đài cổ, phòng trưng bày thảm dệt & quy định tháp canh (8 câu) • Nguồn MIT",
    "description": "Bài nghe Section 2 kéo từ bộ đề mở Apurba94 (MIT): Hướng dẫn viên giới thiệu lịch sử xây dựng lâu đài Harlow thế kỷ 15, quy định chụp ảnh không flash tại Great Hall và giờ lên đỉnh tháp.",
    "duration_minutes": 10,
    "difficulty": "Academic • Section 2",
    "is_sample": false,
    "order_index": 4,
    "content": {
      "kind": "listening",
      "audioUrl": "/audio/imported/harlow-castle-tour.wav",
      "sectionLabel": "Section 2 • Heritage Tour",
      "context": "Nguồn mở MIT (Apurba94/ielts-mock-test). Listen carefully to the recording and answer all 8 questions below.",
      "transcript": [
        {
          "speaker": "Tour Guide",
          "time": "00:00",
          "text": "Welcome to Harlow Castle. Before we begin the tour, let me give you a little background. The castle was built in the twelfth century, but very little of the original building remains."
        },
        {
          "speaker": "Tour Guide",
          "time": "00:13",
          "text": "What you see today mostly dates from the fifteenth century, when the castle was rebuilt after a fire. We're standing in the outer courtyard. The building on your right is the old kitchen, which is now our gift shop."
        },
        {
          "speaker": "Tour Guide",
          "time": "00:28",
          "text": "Directly opposite us is the Great Hall, where the family who owned the castle used to hold banquets. It's the largest room in the castle, and it's where you'll find our famous collection of tapestries."
        },
        {
          "speaker": "Tour Guide",
          "time": "00:41",
          "text": "Please don't use flash photography in there, as strong light damages the colours. To the left of the Great Hall is the chapel, which is still used for weddings, so it may be closed on some Saturdays."
        },
        {
          "speaker": "Tour Guide",
          "time": "00:54",
          "text": "Behind the chapel there's a narrow staircase leading up to the tower. The views from the top are wonderful, but there are a hundred and twelve steps, and the staircase isn't suitable for young children or anyone who finds climbing difficult."
        },
        {
          "speaker": "Tour Guide",
          "time": "01:09",
          "text": "If you'd rather not climb, there's a short film about the castle's history in the room at the bottom of the tower, which shows every half hour. Now, the gardens."
        },
        {
          "speaker": "Tour Guide",
          "time": "01:21",
          "text": "The gardens were redesigned two years ago, using old drawings to recreate how they looked in the sixteenth century. The herb garden is particularly popular. In the summer months, our gardeners give free talks there at two o'clock every afternoon."
        },
        {
          "speaker": "Tour Guide",
          "time": "01:37",
          "text": "One last thing: the castle closes at five, but the last entry to the tower is at four, so if you want to climb it, don't leave it too late."
        }
      ],
      "questions": [
        {
          "id": "listening-harlow-castle-tour-q1",
          "number": 1,
          "type": "multiple_choice",
          "prompt": "Most of the castle that visitors see today was built",
          "options": [
            {
              "value": "A",
              "label": "A. in the sixteenth century."
            },
            {
              "value": "B",
              "label": "B. in the fifteenth century."
            },
            {
              "value": "C",
              "label": "C. in the twelfth century."
            }
          ],
          "acceptedAnswers": [
            "B"
          ],
          "explanation": "Đáp án đúng là B (in the fifteenth century.). Căn cứ trong bài nghe: It mostly dates from the fifteenth century, after a fire. The twelfth century is when it was first built."
        },
        {
          "id": "listening-harlow-castle-tour-q2",
          "number": 2,
          "type": "fill_blank",
          "instruction": "Label the places. Write ONE WORD ONLY for each answer.",
          "prompt": "The old kitchen is now the gift ________.",
          "acceptedAnswers": [
            "shop"
          ],
          "explanation": "Đáp án là \"shop\". Căn cứ trong bài nghe: \"The old kitchen, which is now our gift shop.\""
        },
        {
          "id": "listening-harlow-castle-tour-q3",
          "number": 3,
          "type": "fill_blank",
          "instruction": "Write ONE WORD AND/OR A NUMBER.",
          "prompt": "The Great Hall contains a collection of ________.",
          "acceptedAnswers": [
            "tapestries"
          ],
          "explanation": "Đáp án là \"tapestries\". Căn cứ trong bài nghe: \"Our famous collection of tapestries.\""
        },
        {
          "id": "listening-harlow-castle-tour-q4",
          "number": 4,
          "type": "multiple_choice",
          "prompt": "Why is flash photography not allowed in the Great Hall?",
          "options": [
            {
              "value": "A",
              "label": "A. The tapestries are copyrighted."
            },
            {
              "value": "B",
              "label": "B. It damages the colours."
            },
            {
              "value": "C",
              "label": "C. It disturbs other visitors."
            }
          ],
          "acceptedAnswers": [
            "B"
          ],
          "explanation": "Đáp án đúng là B (It damages the colours.). Căn cứ trong bài nghe: \"Strong light damages the colours.\""
        },
        {
          "id": "listening-harlow-castle-tour-q5",
          "number": 5,
          "type": "multiple_choice",
          "prompt": "The chapel may be closed on some Saturdays because",
          "options": [
            {
              "value": "A",
              "label": "A. it is being repaired."
            },
            {
              "value": "B",
              "label": "B. staff are not available."
            },
            {
              "value": "C",
              "label": "C. weddings take place there."
            }
          ],
          "acceptedAnswers": [
            "C"
          ],
          "explanation": "Đáp án đúng là C (weddings take place there.). Căn cứ trong bài nghe: \"It's still used for weddings, so it may be closed on some Saturdays.\""
        },
        {
          "id": "listening-harlow-castle-tour-q6",
          "number": 6,
          "type": "fill_blank",
          "instruction": "Write ONE WORD AND/OR A NUMBER.",
          "prompt": "There are ________ steps up to the top of the tower.",
          "acceptedAnswers": [
            "112",
            "one hundred and twelve",
            "a hundred and twelve"
          ],
          "explanation": "Đáp án là \"112\". Căn cứ trong bài nghe: \"There are a hundred and twelve steps.\""
        },
        {
          "id": "listening-harlow-castle-tour-q7",
          "number": 7,
          "type": "multiple_choice",
          "prompt": "The gardens were redesigned using",
          "options": [
            {
              "value": "A",
              "label": "A. descriptions by visitors."
            },
            {
              "value": "B",
              "label": "B. old drawings."
            },
            {
              "value": "C",
              "label": "C. photographs of the castle."
            }
          ],
          "acceptedAnswers": [
            "B"
          ],
          "explanation": "Đáp án đúng là B (old drawings.). Căn cứ trong bài nghe: \"Using old drawings to recreate how they looked.\""
        },
        {
          "id": "listening-harlow-castle-tour-q8",
          "number": 8,
          "type": "fill_blank",
          "instruction": "Write ONE WORD AND/OR A NUMBER.",
          "prompt": "Last entry to the tower is at ________ o'clock.",
          "acceptedAnswers": [
            "4",
            "four"
          ],
          "explanation": "Đáp án là \"4\". Căn cứ trong bài nghe: \"The castle closes at five, but the last entry to the tower is at four.\""
        }
      ]
    }
  },
  {
    "id": "11111111-1111-4111-8111-111111111105",
    "slug": "listening-urban-gardens-presentation",
    "skill": "listening",
    "title": "Section 3: Planning a Presentation on Urban Gardens",
    "subtitle": "Thảo luận học thuật giữa giảng viên và hai sinh viên về vườn cộng đồng đô thị (6 câu) • Nguồn MIT",
    "description": "Bài nghe Section 3 kéo từ bộ đề mở Apurba94 (MIT): Hai sinh viên Maya và Josh trao đổi với giảng viên về phạm vi nghiên cứu vườn cộng đồng, khó khăn tại Elm Street và cách trình bày slide.",
    "duration_minutes": 10,
    "difficulty": "Academic • Section 3",
    "is_sample": false,
    "order_index": 5,
    "content": {
      "kind": "listening",
      "audioUrl": "/audio/imported/urban-gardens-presentation.wav",
      "sectionLabel": "Section 3 • Academic Discussion",
      "context": "Nguồn mở MIT (Apurba94/ielts-mock-test). Listen carefully to the recording and answer all 6 questions below.",
      "transcript": [
        {
          "speaker": "Tutor",
          "time": "00:00",
          "text": "So, Maya and Josh, how is the presentation on urban gardens coming along?"
        },
        {
          "speaker": "Maya",
          "time": "00:07",
          "text": "Quite well, I think. We've decided to focus on community gardens rather than private ones, because there's more research on them."
        },
        {
          "speaker": "Josh",
          "time": "00:16",
          "text": "And it's more relevant to our course, which is about public planning."
        },
        {
          "speaker": "Tutor",
          "time": "00:21",
          "text": "Good. What sources have you found?"
        },
        {
          "speaker": "Maya",
          "time": "00:26",
          "text": "The most useful has been a report by the city council. It has lots of figures on how many gardens there are and who uses them."
        },
        {
          "speaker": "Josh",
          "time": "00:34",
          "text": "Although some of the figures are quite old. They're from about ten years ago."
        },
        {
          "speaker": "Tutor",
          "time": "00:40",
          "text": "That's worth mentioning in the presentation. Anything else?"
        },
        {
          "speaker": "Josh",
          "time": "00:46",
          "text": "There's a journal article by a researcher called Hendricks. She interviewed gardeners about why they took part."
        },
        {
          "speaker": "Maya",
          "time": "00:53",
          "text": "I thought that was the most interesting part, actually. Most people said the main reason wasn't the food. It was meeting their neighbours."
        },
        {
          "speaker": "Tutor",
          "time": "01:03",
          "text": "That's a common finding. How are you dividing up the work?"
        },
        {
          "speaker": "Josh",
          "time": "01:09",
          "text": "I'll do the history and the figures, and Maya will talk about the social benefits."
        },
        {
          "speaker": "Maya",
          "time": "01:14",
          "text": "And we were going to finish with a case study. We visited the garden on Elm Street last week."
        },
        {
          "speaker": "Tutor",
          "time": "01:21",
          "text": "Excellent. What did you notice there?"
        },
        {
          "speaker": "Josh",
          "time": "01:26",
          "text": "The biggest problem they have is water. There's no tap on site, so they carry it from the houses nearby."
        },
        {
          "speaker": "Maya",
          "time": "01:33",
          "text": "They also said it's hard to get young people involved. Most of the gardeners are retired."
        },
        {
          "speaker": "Tutor",
          "time": "01:40",
          "text": "Those are both good points to raise. Now, the presentation is twenty minutes. Have you timed it?"
        },
        {
          "speaker": "Josh",
          "time": "01:49",
          "text": "Not yet. I think we've got too much material, to be honest."
        },
        {
          "speaker": "Tutor",
          "time": "01:55",
          "text": "Then I'd cut the history section down. The examiners are more interested in your analysis than in background."
        },
        {
          "speaker": "Maya",
          "time": "02:03",
          "text": "That makes sense. Should we use slides?"
        },
        {
          "speaker": "Tutor",
          "time": "02:08",
          "text": "Yes, but keep the text short. Photographs from your visit would work well."
        }
      ],
      "questions": [
        {
          "id": "listening-urban-gardens-presentation-q1",
          "number": 1,
          "type": "multiple_choice",
          "prompt": "Why did the students choose community gardens?",
          "options": [
            {
              "value": "A",
              "label": "A. They are easier to visit."
            },
            {
              "value": "B",
              "label": "B. Their tutor suggested it."
            },
            {
              "value": "C",
              "label": "C. There is more research on them."
            }
          ],
          "acceptedAnswers": [
            "C"
          ],
          "explanation": "Đáp án đúng là C (There is more research on them.). Căn cứ trong bài nghe: Maya: \"There's more research on them.\" Josh adds it suits their course."
        },
        {
          "id": "listening-urban-gardens-presentation-q2",
          "number": 2,
          "type": "multiple_choice",
          "prompt": "What problem does Josh mention with the council report?",
          "options": [
            {
              "value": "A",
              "label": "A. Its figures are out of date."
            },
            {
              "value": "B",
              "label": "B. It is difficult to understand."
            },
            {
              "value": "C",
              "label": "C. It only covers private gardens."
            }
          ],
          "acceptedAnswers": [
            "A"
          ],
          "explanation": "Đáp án đúng là A (Its figures are out of date.). Căn cứ trong bài nghe: \"Some of the figures are quite old.\""
        },
        {
          "id": "listening-urban-gardens-presentation-q3",
          "number": 3,
          "type": "multiple_choice",
          "prompt": "According to Hendricks, people join community gardens mainly to",
          "options": [
            {
              "value": "A",
              "label": "A. get exercise."
            },
            {
              "value": "B",
              "label": "B. meet their neighbours."
            },
            {
              "value": "C",
              "label": "C. grow cheaper food."
            }
          ],
          "acceptedAnswers": [
            "B"
          ],
          "explanation": "Đáp án đúng là B (meet their neighbours.). Căn cứ trong bài nghe: \"The main reason wasn't the food. It was meeting their neighbours.\""
        },
        {
          "id": "listening-urban-gardens-presentation-q4",
          "number": 4,
          "type": "multiple_choice",
          "prompt": "Which pair of problems does the Elm Street garden have?",
          "options": [
            {
              "value": "A",
              "label": "A. attracting young people & poor soil"
            },
            {
              "value": "B",
              "label": "B. getting water & attracting young people"
            },
            {
              "value": "C",
              "label": "C. getting water & finding funding"
            },
            {
              "value": "D",
              "label": "D. finding funding & theft of tools"
            }
          ],
          "acceptedAnswers": [
            "B"
          ],
          "explanation": "Đáp án đúng là B (getting water & attracting young people). Căn cứ trong bài nghe: There's no tap, and \"it's hard to get young people involved\"."
        },
        {
          "id": "listening-urban-gardens-presentation-q5",
          "number": 5,
          "type": "multiple_choice",
          "prompt": "What does the tutor suggest they do?",
          "options": [
            {
              "value": "A",
              "label": "A. shorten the history section"
            },
            {
              "value": "B",
              "label": "B. add more figures"
            },
            {
              "value": "C",
              "label": "C. make the presentation longer"
            }
          ],
          "acceptedAnswers": [
            "A"
          ],
          "explanation": "Đáp án đúng là A (shorten the history section). Căn cứ trong bài nghe: \"I'd cut the history section down.\""
        },
        {
          "id": "listening-urban-gardens-presentation-q6",
          "number": 6,
          "type": "multiple_choice",
          "prompt": "What does the tutor say about slides?",
          "options": [
            {
              "value": "A",
              "label": "A. They should contain detailed notes."
            },
            {
              "value": "B",
              "label": "B. They should include photographs."
            },
            {
              "value": "C",
              "label": "C. They are not necessary."
            }
          ],
          "acceptedAnswers": [
            "B"
          ],
          "explanation": "Đáp án đúng là B (They should include photographs.). Căn cứ trong bài nghe: \"Keep the text short. Photographs from your visit would work well.\""
        }
      ]
    }
  },
  {
    "id": "11111111-1111-4111-8111-111111111106",
    "slug": "listening-how-bees-communicate",
    "skill": "listening",
    "title": "Section 4: How Honeybees Communicate (Waggle Dance)",
    "subtitle": "Bài giảng sinh học về vũ điệu báo hiệu nguồn thức ăn của ong mật (9 câu) • Nguồn MIT",
    "description": "Bài giảng Section 4 kéo từ bộ đề mở Apurba94 (MIT): Phân tích vũ điệu vòng tròn (round dance), vũ điệu lắc bụng (waggle dance), thí nghiệm đoạt giải Nobel của Karl von Frisch và robot ong kiểm chứng.",
    "duration_minutes": 12,
    "difficulty": "Academic • Section 4",
    "is_sample": false,
    "order_index": 6,
    "content": {
      "kind": "listening",
      "audioUrl": "/audio/imported/how-bees-communicate.wav",
      "sectionLabel": "Section 4 • Biology Lecture",
      "context": "Nguồn mở MIT (Apurba94/ielts-mock-test). Listen carefully to the recording and answer all 9 questions below.",
      "transcript": [
        {
          "speaker": "Biology Lecturer",
          "time": "00:00",
          "text": "In this lecture I want to look at one of the most remarkable systems of communication in the animal world: the dance of the honeybee. When a worker bee finds a good source of food, she returns to the hive and performs a dance on the surface of the comb."
        },
        {
          "speaker": "Biology Lecturer",
          "time": "00:15",
          "text": "Other bees gather round and follow her movements, and from them they can work out where the food is. There are two main dances. The round dance is used when the food is close to the hive, usually within about fifty metres."
        },
        {
          "speaker": "Biology Lecturer",
          "time": "00:30",
          "text": "The bee simply runs in small circles, first one way and then the other. This tells the other bees that food is nearby, but not in which direction. For food further away, the bee performs the waggle dance."
        },
        {
          "speaker": "Biology Lecturer",
          "time": "00:45",
          "text": "She runs in a straight line while shaking her body from side to side, then circles back and repeats it. The direction of the straight run tells the others the direction of the food, measured as an angle from the position of the sun."
        },
        {
          "speaker": "Biology Lecturer",
          "time": "00:59",
          "text": "And the length of the waggle run tells them the distance: the longer the run, the further away the food. The quality of the food is shown too."
        },
        {
          "speaker": "Biology Lecturer",
          "time": "01:09",
          "text": "If it is particularly rich, the dancer is more energetic and repeats the dance more times, which recruits more followers. This was worked out in the mid-twentieth century by the Austrian scientist Karl von Frisch, who won a Nobel Prize for the work."
        },
        {
          "speaker": "Biology Lecturer",
          "time": "01:25",
          "text": "He trained bees to visit dishes of sugar water placed at different distances, and watched the dances that followed. Some researchers were sceptical, suggesting that bees simply followed the smell of the food."
        },
        {
          "speaker": "Biology Lecturer",
          "time": "01:39",
          "text": "It was not until much later, when researchers built a small robot bee that performed the dance, and real bees flew to the place it indicated, that most doubts were removed."
        }
      ],
      "questions": [
        {
          "id": "listening-how-bees-communicate-q1",
          "number": 1,
          "type": "fill_blank",
          "instruction": "How bees communicate. Complete the notes.",
          "prompt": "Dance is performed on the ________ inside the hive",
          "acceptedAnswers": [
            "comb"
          ],
          "explanation": "Đáp án là \"comb\". Căn cứ trong bài nghe: \"Performs a dance on the surface of the comb.\""
        },
        {
          "id": "listening-how-bees-communicate-q2",
          "number": 2,
          "type": "fill_blank",
          "instruction": "Write ONE WORD ONLY.",
          "prompt": "Round dance: food is within about fifty ________",
          "acceptedAnswers": [
            "metres",
            "meters"
          ],
          "explanation": "Đáp án là \"metres\". Căn cứ trong bài nghe: \"Usually within about fifty metres.\""
        },
        {
          "id": "listening-how-bees-communicate-q3",
          "number": 3,
          "type": "fill_blank",
          "instruction": "Write ONE WORD ONLY.",
          "prompt": "Round dance does not show the ________ of the food",
          "acceptedAnswers": [
            "direction"
          ],
          "explanation": "Đáp án là \"direction\". Căn cứ trong bài nghe: \"Food is nearby, but not in which direction.\""
        },
        {
          "id": "listening-how-bees-communicate-q4",
          "number": 4,
          "type": "fill_blank",
          "instruction": "Write ONE WORD ONLY.",
          "prompt": "Waggle dance: angle is measured from the ________",
          "acceptedAnswers": [
            "sun"
          ],
          "explanation": "Đáp án là \"sun\". Căn cứ trong bài nghe: \"Measured as an angle from the position of the sun.\""
        },
        {
          "id": "listening-how-bees-communicate-q5",
          "number": 5,
          "type": "fill_blank",
          "instruction": "Write ONE WORD ONLY.",
          "prompt": "Length of the waggle run shows the ________",
          "acceptedAnswers": [
            "distance"
          ],
          "explanation": "Đáp án là \"distance\". Căn cứ trong bài nghe: \"The length of the waggle run tells them the distance.\""
        },
        {
          "id": "listening-how-bees-communicate-q6",
          "number": 6,
          "type": "fill_blank",
          "instruction": "Write ONE WORD ONLY.",
          "prompt": "Rich food: dancer is more ________",
          "acceptedAnswers": [
            "energetic"
          ],
          "explanation": "Đáp án là \"energetic\". Căn cứ trong bài nghe: \"The dancer is more energetic.\""
        },
        {
          "id": "listening-how-bees-communicate-q7",
          "number": 7,
          "type": "fill_blank",
          "instruction": "Write ONE WORD ONLY.",
          "prompt": "Von Frisch used dishes of sugar ________",
          "acceptedAnswers": [
            "water"
          ],
          "explanation": "Đáp án là \"water\". Căn cứ trong bài nghe: \"Dishes of sugar water placed at different distances.\""
        },
        {
          "id": "listening-how-bees-communicate-q8",
          "number": 8,
          "type": "fill_blank",
          "instruction": "Write ONE WORD ONLY.",
          "prompt": "Doubters thought bees followed the ________ of food",
          "acceptedAnswers": [
            "smell"
          ],
          "explanation": "Đáp án là \"smell\". Căn cứ trong bài nghe: \"Bees simply followed the smell of the food.\""
        },
        {
          "id": "listening-how-bees-communicate-q9",
          "number": 9,
          "type": "fill_blank",
          "instruction": "Write ONE WORD ONLY.",
          "prompt": "Final proof came from a ________ bee",
          "acceptedAnswers": [
            "robot"
          ],
          "explanation": "Đáp án là \"robot\". Căn cứ trong bài nghe: \"A small robot bee that performed the dance.\""
        }
      ]
    }
  },
  {
    "id": "22222222-2222-4222-8222-222222222203",
    "slug": "reading-how-tea-conquered-britain",
    "skill": "reading",
    "title": "Passage 3: How Tea Conquered Britain",
    "subtitle": "True/False/Not Given • Fill in the Blank • Multiple Choice (10 câu) • Nguồn MIT",
    "description": "Bài đọc lịch sử – xã hội kéo từ bộ đề mở Apurba94 (MIT): Hành trình trà từ thức uống xa xỉ ở London thế kỷ 17, nạn buôn lậu thuế cao cho tới công nghiệp trồng trà tại Assam (Ấn Độ).",
    "duration_minutes": 20,
    "difficulty": "Academic • Band 6.5–7.0",
    "is_sample": false,
    "order_index": 3,
    "content": {
      "kind": "reading",
      "passageTitle": "How tea conquered Britain",
      "passageSubtitle": "History • Pulled from Apurba94/ielts-mock-test (MIT License)",
      "paragraphs": [
        {
          "id": "A",
          "heading": "Paragraph A",
          "text": "Tea is so closely associated with Britain today that it is easy to forget it was once an exotic luxury. The drink first arrived in London in the 1650s, brought by Dutch traders, and was sold in coffee houses as a medicine. Advertisements of the time claimed that it could cure headaches, aid digestion and even prevent bad dreams. At around ten times the price of coffee, however, it was beyond the reach of most people."
        },
        {
          "id": "B",
          "heading": "Paragraph B",
          "text": "Its rise in popularity owed much to a royal marriage. In 1662 King Charles II married the Portuguese princess Catherine of Braganza, who had grown up drinking tea and brought the habit to court. Where the queen led, the wealthy followed. Tea drinking became a sign of refinement, and an entire industry grew up around it, producing fine porcelain cups, silver teapots and locked wooden boxes called caddies, in which the precious leaves were kept away from servants."
        },
        {
          "id": "C",
          "heading": "Paragraph C",
          "text": "Throughout the eighteenth century, the government taxed tea heavily, at times at more than a hundred per cent of its value. The result was a thriving illegal trade. Smugglers brought tea in from continental Europe and landed it secretly on the south coast, and it has been estimated that by the 1770s more tea entered Britain illegally than legally. Some smuggled tea was mixed with other leaves, or even sheep dung, to make it go further. In 1784 the government finally cut the tax from 119 per cent to just over 12 per cent, and smuggling almost disappeared within a few years."
        },
        {
          "id": "D",
          "heading": "Paragraph D",
          "text": "Cheaper tea transformed the national diet. By the early nineteenth century it was drunk by every class, and for poor families it often replaced beer as the main drink. Some historians argue that this was good for public health, because water had to be boiled to make tea, killing many of the organisms that caused disease. Others point out that tea had little nutritional value, and that families who spent money on tea and sugar sometimes went without more nourishing food."
        },
        {
          "id": "E",
          "heading": "Paragraph E",
          "text": "For most of this period, almost all of Britain's tea came from China, which would only accept silver in payment. To reduce this dependence, the British East India Company began growing tea in India in the 1830s. A botanist, Robert Fortune, was sent to China in disguise to collect plants and seeds and to learn the secrets of tea processing. Although many of the Chinese plants he smuggled out did poorly, a variety native to Assam in north-east India thrived, and by the end of the century India had overtaken China as Britain's main supplier."
        },
        {
          "id": "F",
          "heading": "Paragraph F",
          "text": "The twentieth century brought further change. The tea bag, which was first sold in the United States, was slow to catch on in Britain, accounting for only about three per cent of the market in 1968. Within thirty years, however, it was used for almost all the tea made in British homes. Today tea faces competition from coffee, particularly among younger people, yet Britons still drink roughly a hundred million cups of it every day."
        }
      ],
      "questions": [
        {
          "id": "reading-how-tea-conquered-britain-q1",
          "number": 1,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "Tea was originally more expensive than coffee in London.",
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
          "acceptedAnswers": [
            "TRUE"
          ],
          "explanation": "Đoạn A xác nhận trực tiếp nhận định này: \"The drink first arrived in London in the 1650s, brought by Dutch traders, and was sold in coffee houses as a medicine.\"",
          "evidenceParagraphId": "A",
          "evidenceQuote": "The drink first arrived in London in the 1650s, brought by Dutch traders, and was sold in coffee houses as a medicine."
        },
        {
          "id": "reading-how-tea-conquered-britain-q2",
          "number": 2,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "Catherine of Braganza introduced coffee to the English court.",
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
          "acceptedAnswers": [
            "FALSE"
          ],
          "explanation": "Đoạn B nêu thông tin trái ngược với câu đề: \"In 1662 King Charles II married the Portuguese princess Catherine of Braganza, who had grown up drinking tea and brought the habit to court.\"",
          "evidenceParagraphId": "B",
          "evidenceQuote": "In 1662 King Charles II married the Portuguese princess Catherine of Braganza, who had grown up drinking tea and brought the habit to court."
        },
        {
          "id": "reading-how-tea-conquered-britain-q3",
          "number": 3,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "Smugglers were usually punished with long prison sentences.",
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
          "acceptedAnswers": [
            "NOT GIVEN"
          ],
          "explanation": "Bài đọc không nêu rõ chi tiết này (tham khảo bối cảnh Đoạn C: \"Smugglers brought tea in from continental Europe and landed it secretly on the south coast, and it has been estimated that by the 1770s more tea entered Britain illegally than legally.\").",
          "evidenceParagraphId": "C",
          "evidenceQuote": "Smugglers brought tea in from continental Europe and landed it secretly on the south coast, and it has been estimated that by the 1770s more tea entered Britain illegally than legally."
        },
        {
          "id": "reading-how-tea-conquered-britain-q4",
          "number": 4,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "Some historians believe tea improved public health.",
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
          "acceptedAnswers": [
            "TRUE"
          ],
          "explanation": "Đoạn D xác nhận trực tiếp nhận định này: \"Some historians argue that this was good for public health, because water had to be boiled to make tea, killing many of the organisms that caused disease.\"",
          "evidenceParagraphId": "D",
          "evidenceQuote": "Some historians argue that this was good for public health, because water had to be boiled to make tea, killing many of the organisms that caused disease."
        },
        {
          "id": "reading-how-tea-conquered-britain-q5",
          "number": 5,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "Robert Fortune's Chinese plants were the basis of the Indian tea industry.",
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
          "acceptedAnswers": [
            "FALSE"
          ],
          "explanation": "Đoạn E nêu thông tin trái ngược với câu đề: \"A botanist, Robert Fortune, was sent to China in disguise to collect plants and seeds and to learn the secrets of tea processing.\"",
          "evidenceParagraphId": "E",
          "evidenceQuote": "A botanist, Robert Fortune, was sent to China in disguise to collect plants and seeds and to learn the secrets of tea processing."
        },
        {
          "id": "reading-how-tea-conquered-britain-q6",
          "number": 6,
          "type": "fill_blank",
          "instruction": "Write NO MORE THAN THREE WORDS from the passage.",
          "prompt": "Who brought tea to London in the 1650s?",
          "acceptedAnswers": [
            "Dutch traders",
            "Dutch"
          ],
          "explanation": "Đáp án \"Dutch traders\" được nêu rõ tại Đoạn A: \"The drink first arrived in London in the 1650s, brought by Dutch traders, and was sold in coffee houses as a medicine.\"",
          "evidenceParagraphId": "A",
          "evidenceQuote": "The drink first arrived in London in the 1650s, brought by Dutch traders, and was sold in coffee houses as a medicine."
        },
        {
          "id": "reading-how-tea-conquered-britain-q7",
          "number": 7,
          "type": "fill_blank",
          "instruction": "Write NO MORE THAN THREE WORDS from the passage.",
          "prompt": "What were the locked boxes for tea leaves called?",
          "acceptedAnswers": [
            "caddies"
          ],
          "explanation": "Đáp án \"caddies\" được nêu rõ tại Đoạn B: \"Tea drinking became a sign of refinement, and an entire industry grew up around it, producing fine porcelain cups, silver teapots and locked wooden boxes called caddies, in which the precious leaves were kept away from servants.\"",
          "evidenceParagraphId": "B",
          "evidenceQuote": "Tea drinking became a sign of refinement, and an entire industry grew up around it, producing fine porcelain cups, silver teapots and locked wooden boxes called caddies, in which the precious leaves were kept away from servants."
        },
        {
          "id": "reading-how-tea-conquered-britain-q8",
          "number": 8,
          "type": "fill_blank",
          "instruction": "Write NO MORE THAN THREE WORDS from the passage.",
          "prompt": "In which part of India did a native tea variety thrive?",
          "acceptedAnswers": [
            "Assam",
            "north-east India"
          ],
          "explanation": "Đáp án \"Assam\" được nêu rõ tại Đoạn E: \"Although many of the Chinese plants he smuggled out did poorly, a variety native to Assam in north-east India thrived, and by the end of the century India had overtaken China as Britain's main supplier.\"",
          "evidenceParagraphId": "E",
          "evidenceQuote": "Although many of the Chinese plants he smuggled out did poorly, a variety native to Assam in north-east India thrived, and by the end of the century India had overtaken China as Britain's main supplier."
        },
        {
          "id": "reading-how-tea-conquered-britain-q9",
          "number": 9,
          "type": "multiple_choice",
          "prompt": "Why did the British start growing tea in India?",
          "options": [
            {
              "value": "A",
              "label": "A. because smuggling had become common"
            },
            {
              "value": "B",
              "label": "B. to supply the United States"
            },
            {
              "value": "C",
              "label": "C. to depend less on China"
            },
            {
              "value": "D",
              "label": "D. because Chinese tea was poor quality"
            }
          ],
          "acceptedAnswers": [
            "C"
          ],
          "explanation": "Đáp án đúng là C (to depend less on China). Căn cứ tại Đoạn E: \"To reduce this dependence, the British East India Company began growing tea in India in the 1830s.\"",
          "evidenceParagraphId": "E",
          "evidenceQuote": "To reduce this dependence, the British East India Company began growing tea in India in the 1830s."
        },
        {
          "id": "reading-how-tea-conquered-britain-q10",
          "number": 10,
          "type": "multiple_choice",
          "prompt": "What does the writer say about tea today?",
          "options": [
            {
              "value": "A",
              "label": "A. Younger people now drink more tea than coffee."
            },
            {
              "value": "B",
              "label": "B. Tea bags are losing popularity."
            },
            {
              "value": "C",
              "label": "C. Most tea now comes from China again."
            },
            {
              "value": "D",
              "label": "D. It is still drunk in very large quantities."
            }
          ],
          "acceptedAnswers": [
            "D"
          ],
          "explanation": "Đáp án đúng là D (It is still drunk in very large quantities.). Căn cứ tại Đoạn F: \"Today tea faces competition from coffee, particularly among younger people, yet Britons still drink roughly a hundred million cups of it every day.\"",
          "evidenceParagraphId": "F",
          "evidenceQuote": "Today tea faces competition from coffee, particularly among younger people, yet Britons still drink roughly a hundred million cups of it every day."
        }
      ]
    }
  },
  {
    "id": "22222222-2222-4222-8222-222222222204",
    "slug": "reading-trees-in-the-city",
    "skill": "reading",
    "title": "Passage 4: Trees in the City",
    "subtitle": "True/False/Not Given • Fill in the Blank • Multiple Choice (10 câu) • Nguồn MIT",
    "description": "Bài đọc môi trường đô thị kéo từ bộ đề mở Apurba94 (MIT): Phân tích vai trò làm mát, hấp thụ nước mưa, cải thiện sức khỏe tinh thần và bài toán bảo trì cây xanh đô thị.",
    "duration_minutes": 20,
    "difficulty": "Academic • Band 6.5–7.0",
    "is_sample": false,
    "order_index": 4,
    "content": {
      "kind": "reading",
      "passageTitle": "Trees in the city",
      "passageSubtitle": "Environment • Pulled from Apurba94/ielts-mock-test (MIT License)",
      "paragraphs": [
        {
          "id": "A",
          "heading": "Paragraph A",
          "text": "For much of the twentieth century, city planners saw street trees mainly as decoration. They were planted to make streets look pleasant, and cut down without much thought when roads were widened or pipes needed repairing. Over the past three decades, however, a growing body of research has changed that view. Trees are now increasingly treated as infrastructure, as essential to a city's functioning as its drains or its bus routes."
        },
        {
          "id": "B",
          "heading": "Paragraph B",
          "text": "The most obvious benefit is cooling. A mature tree can lower the temperature of the air around it by several degrees, partly by providing shade and partly through transpiration, the release of water vapour from its leaves. Studies in several cities have found that streets with dense tree cover can be up to five degrees cooler on summer afternoons than similar streets without trees. As heatwaves become more frequent, this effect is becoming a matter of public health."
        },
        {
          "id": "C",
          "heading": "Paragraph C",
          "text": "Trees also help manage water. In a heavy storm, rain falling on roads and roofs runs straight into the drains, which can become overwhelmed and cause flooding. Tree canopies intercept a proportion of the rain before it reaches the ground, and their roots help water soak into the soil. A study in one American city estimated that its trees prevented hundreds of millions of litres of water from entering the drains each year, saving the city the cost of building larger pipes."
        },
        {
          "id": "D",
          "heading": "Paragraph D",
          "text": "The benefits to people are harder to measure but may be just as important. Hospital patients with a view of trees have been found to recover faster and need fewer painkillers than those facing a brick wall. In residential areas, more trees have been linked with lower levels of stress and, in some studies, with lower crime, although researchers are cautious about whether trees themselves are responsible or simply tend to be found in wealthier neighbourhoods."
        },
        {
          "id": "E",
          "heading": "Paragraph E",
          "text": "That last point highlights a problem of fairness. In many cities, tree cover is far higher in wealthy districts than in poor ones, which means the people least able to afford air conditioning are often the most exposed to heat. Some cities have begun mapping tree cover street by street and prioritising planting in the areas with the fewest trees. Others have set targets for the proportion of the city covered by tree canopy, such as thirty per cent by 2040."
        },
        {
          "id": "F",
          "heading": "Paragraph F",
          "text": "Planting trees is not enough on its own, however. Urban trees face difficult conditions: compacted soil, limited space for roots, pollution and damage from vehicles. Many young trees die within a few years of planting, often because they are not watered during their first summers. Experts therefore argue that money for maintenance matters as much as money for planting, and that choosing the right species for each location, including species that can cope with a hotter climate, is essential."
        }
      ],
      "questions": [
        {
          "id": "reading-trees-in-the-city-q1",
          "number": 1,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "In the past, trees were often removed when roads were widened.",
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
          "acceptedAnswers": [
            "TRUE"
          ],
          "explanation": "Đoạn A xác nhận trực tiếp nhận định này: \"They were planted to make streets look pleasant, and cut down without much thought when roads were widened or pipes needed repairing.\"",
          "evidenceParagraphId": "A",
          "evidenceQuote": "They were planted to make streets look pleasant, and cut down without much thought when roads were widened or pipes needed repairing."
        },
        {
          "id": "reading-trees-in-the-city-q2",
          "number": 2,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "Transpiration is the main way trees reduce flooding.",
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
          "acceptedAnswers": [
            "FALSE"
          ],
          "explanation": "Đoạn B nêu thông tin trái ngược với câu đề: \"A mature tree can lower the temperature of the air around it by several degrees, partly by providing shade and partly through transpiration, the release of water vapour from its leaves.\"",
          "evidenceParagraphId": "B",
          "evidenceQuote": "A mature tree can lower the temperature of the air around it by several degrees, partly by providing shade and partly through transpiration, the release of water vapour from its leaves."
        },
        {
          "id": "reading-trees-in-the-city-q3",
          "number": 3,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "Patients facing a brick wall needed more painkillers.",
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
          "acceptedAnswers": [
            "TRUE"
          ],
          "explanation": "Đoạn D xác nhận trực tiếp nhận định này: \"Hospital patients with a view of trees have been found to recover faster and need fewer painkillers than those facing a brick wall.\"",
          "evidenceParagraphId": "D",
          "evidenceQuote": "Hospital patients with a view of trees have been found to recover faster and need fewer painkillers than those facing a brick wall."
        },
        {
          "id": "reading-trees-in-the-city-q4",
          "number": 4,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "Trees reduce crime in every neighbourhood where they are planted.",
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
          "acceptedAnswers": [
            "FALSE"
          ],
          "explanation": "Đoạn D nêu thông tin trái ngược với câu đề: \"In residential areas, more trees have been linked with lower levels of stress and, in some studies, with lower crime, although researchers are cautious about whether trees themselves are responsible or simply tend to be found in wealthier neighbourhoods.\"",
          "evidenceParagraphId": "D",
          "evidenceQuote": "In residential areas, more trees have been linked with lower levels of stress and, in some studies, with lower crime, although researchers are cautious about whether trees themselves are responsible or simply tend to be found in wealthier neighbourhoods."
        },
        {
          "id": "reading-trees-in-the-city-q5",
          "number": 5,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "Most cities have now reached thirty per cent tree cover.",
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
          "acceptedAnswers": [
            "NOT GIVEN"
          ],
          "explanation": "Bài đọc không nêu rõ chi tiết này (tham khảo bối cảnh Đoạn E: \"Others have set targets for the proportion of the city covered by tree canopy, such as thirty per cent by 2040.\").",
          "evidenceParagraphId": "E",
          "evidenceQuote": "Others have set targets for the proportion of the city covered by tree canopy, such as thirty per cent by 2040."
        },
        {
          "id": "reading-trees-in-the-city-q6",
          "number": 6,
          "type": "fill_blank",
          "instruction": "Write NO MORE THAN THREE WORDS from the passage.",
          "prompt": "By how many degrees cooler can tree-lined streets be on summer afternoons?",
          "acceptedAnswers": [
            "five",
            "5",
            "up to five",
            "five degrees"
          ],
          "explanation": "Đáp án \"five\" được nêu rõ tại Đoạn B: \"Studies in several cities have found that streets with dense tree cover can be up to five degrees cooler on summer afternoons than similar streets without trees.\"",
          "evidenceParagraphId": "B",
          "evidenceQuote": "Studies in several cities have found that streets with dense tree cover can be up to five degrees cooler on summer afternoons than similar streets without trees."
        },
        {
          "id": "reading-trees-in-the-city-q7",
          "number": 7,
          "type": "fill_blank",
          "instruction": "Write NO MORE THAN THREE WORDS from the passage.",
          "prompt": "What do some cities now map street by street?",
          "acceptedAnswers": [
            "tree cover"
          ],
          "explanation": "Đáp án \"tree cover\" được nêu rõ tại Đoạn E: \"Some cities have begun mapping tree cover street by street and prioritising planting in the areas with the fewest trees.\"",
          "evidenceParagraphId": "E",
          "evidenceQuote": "Some cities have begun mapping tree cover street by street and prioritising planting in the areas with the fewest trees."
        },
        {
          "id": "reading-trees-in-the-city-q8",
          "number": 8,
          "type": "fill_blank",
          "instruction": "Write NO MORE THAN THREE WORDS from the passage.",
          "prompt": "Besides planting, what do experts say needs money?",
          "acceptedAnswers": [
            "maintenance"
          ],
          "explanation": "Đáp án \"maintenance\" được nêu rõ tại Đoạn F: \"Experts therefore argue that money for maintenance matters as much as money for planting, and that choosing the right species for each location, including species that can cope with a hotter climate, is essential.\"",
          "evidenceParagraphId": "F",
          "evidenceQuote": "Experts therefore argue that money for maintenance matters as much as money for planting, and that choosing the right species for each location, including species that can cope with a hotter climate, is essential."
        },
        {
          "id": "reading-trees-in-the-city-q9",
          "number": 9,
          "type": "multiple_choice",
          "prompt": "What problem of fairness does the writer describe?",
          "options": [
            {
              "value": "A",
              "label": "A. Air conditioning is cheaper in poor areas."
            },
            {
              "value": "B",
              "label": "B. Poorer areas often have fewer trees."
            },
            {
              "value": "C",
              "label": "C. Trees are planted mainly near hospitals."
            },
            {
              "value": "D",
              "label": "D. Wealthy residents pay for trees in poor areas."
            }
          ],
          "acceptedAnswers": [
            "B"
          ],
          "explanation": "Đáp án đúng là B (Poorer areas often have fewer trees.). Căn cứ tại Đoạn F: \"Many young trees die within a few years of planting, often because they are not watered during their first summers.\"",
          "evidenceParagraphId": "F",
          "evidenceQuote": "Many young trees die within a few years of planting, often because they are not watered during their first summers."
        },
        {
          "id": "reading-trees-in-the-city-q10",
          "number": 10,
          "type": "multiple_choice",
          "prompt": "What is the main point of the final paragraph?",
          "options": [
            {
              "value": "A",
              "label": "A. Pollution kills most city trees."
            },
            {
              "value": "B",
              "label": "B. Only native species should be planted."
            },
            {
              "value": "C",
              "label": "C. Planting trees must be followed by long-term care."
            },
            {
              "value": "D",
              "label": "D. Trees should not be planted in cities."
            }
          ],
          "acceptedAnswers": [
            "C"
          ],
          "explanation": "Đáp án đúng là C (Planting trees must be followed by long-term care.). Căn cứ tại Đoạn E: \"Some cities have begun mapping tree cover street by street and prioritising planting in the areas with the fewest trees.\"",
          "evidenceParagraphId": "E",
          "evidenceQuote": "Some cities have begun mapping tree cover street by street and prioritising planting in the areas with the fewest trees."
        }
      ]
    }
  },
  {
    "id": "22222222-2222-4222-8222-222222222205",
    "slug": "reading-rise-of-remote-work",
    "skill": "reading",
    "title": "Passage 5: The Rise of Remote Work",
    "subtitle": "True/False/Not Given • Fill in the Blank • Multiple Choice (10 câu) • Nguồn MIT",
    "description": "Bài đọc kinh tế – quản trị kéo từ bộ đề mở Apurba94 (MIT): Xu hướng làm việc từ xa, tác động lên năng suất, gắn kết đội ngũ và tái cấu trúc văn phòng doanh nghiệp hiện đại.",
    "duration_minutes": 20,
    "difficulty": "Academic • Band 7.0",
    "is_sample": false,
    "order_index": 5,
    "content": {
      "kind": "reading",
      "passageTitle": "The rise of remote work",
      "passageSubtitle": "Business • Pulled from Apurba94/ielts-mock-test (MIT License)",
      "paragraphs": [
        {
          "id": "A",
          "heading": "Paragraph A",
          "text": "Working from home is not a new idea. In the 1970s, an American engineer named Jack Nilles coined the term telecommuting and predicted that computers would allow many office workers to avoid the daily journey. For decades, however, his prediction came true only slowly. Most employers remained convinced that staff needed to be seen in order to work hard, and the technology for working together at a distance was limited."
        },
        {
          "id": "B",
          "heading": "Paragraph B",
          "text": "The situation changed abruptly in 2020, when lockdowns forced millions of office workers to work from home almost overnight. Surveys in several countries found that the proportion of people working mainly from home rose from a few per cent to more than a third within weeks. Video calls, shared documents and messaging tools, which had existed for years, suddenly became part of everyday working life."
        },
        {
          "id": "C",
          "heading": "Paragraph C",
          "text": "Many workers discovered advantages they had not expected. The most commonly mentioned was the time saved by not commuting, which for some amounted to more than an hour a day. Others valued the flexibility to fit work around family responsibilities, or the ability to concentrate without the interruptions of an open-plan office. Some studies found that productivity was maintained or even improved, particularly for tasks that required focused individual work."
        },
        {
          "id": "D",
          "heading": "Paragraph D",
          "text": "There were drawbacks too. Junior employees, in particular, reported that they found it harder to learn from more experienced colleagues when they could not observe them at work or ask quick questions. Many people found it difficult to separate work from home life, and reported working longer hours. Feelings of isolation were common, especially among those who lived alone. Managers worried that creativity and informal problem-solving, which often happen in chance conversations, would suffer."
        },
        {
          "id": "E",
          "heading": "Paragraph E",
          "text": "As restrictions ended, many organisations settled on a compromise known as hybrid working, in which employees spend some days in the office and some at home. The office itself has begun to change as a result. Rather than rows of individual desks, some companies are creating spaces designed for meetings and collaboration, on the grounds that individual work can be done at home. Others have reduced the size of their offices to save on rent."
        },
        {
          "id": "F",
          "heading": "Paragraph F",
          "text": "The long-term effects are still uncertain. City centres that depended on office workers have seen fewer customers in cafés and shops, while some suburbs and smaller towns have benefited. Some economists believe remote work could allow people to live further from expensive cities, reducing housing pressure, while others warn that jobs that can be done from anywhere might eventually be moved to countries where wages are lower."
        }
      ],
      "questions": [
        {
          "id": "reading-rise-of-remote-work-q1",
          "number": 1,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "Jack Nilles was a computer engineer.",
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
          "acceptedAnswers": [
            "NOT GIVEN"
          ],
          "explanation": "Bài đọc không nêu rõ chi tiết này (tham khảo bối cảnh Đoạn A: \"In the 1970s, an American engineer named Jack Nilles coined the term telecommuting and predicted that computers would allow many office workers to avoid the daily journey.\").",
          "evidenceParagraphId": "A",
          "evidenceQuote": "In the 1970s, an American engineer named Jack Nilles coined the term telecommuting and predicted that computers would allow many office workers to avoid the daily journey."
        },
        {
          "id": "reading-rise-of-remote-work-q2",
          "number": 2,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "In 2020 more than a third of workers in some countries worked mainly from home.",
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
          "acceptedAnswers": [
            "TRUE"
          ],
          "explanation": "Đoạn B xác nhận trực tiếp nhận định này: \"Surveys in several countries found that the proportion of people working mainly from home rose from a few per cent to more than a third within weeks.\"",
          "evidenceParagraphId": "B",
          "evidenceQuote": "Surveys in several countries found that the proportion of people working mainly from home rose from a few per cent to more than a third within weeks."
        },
        {
          "id": "reading-rise-of-remote-work-q3",
          "number": 3,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "Everyone who worked from home became more productive.",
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
          "acceptedAnswers": [
            "FALSE"
          ],
          "explanation": "Đoạn B nêu thông tin trái ngược với câu đề: \"The situation changed abruptly in 2020, when lockdowns forced millions of office workers to work from home almost overnight.\"",
          "evidenceParagraphId": "B",
          "evidenceQuote": "The situation changed abruptly in 2020, when lockdowns forced millions of office workers to work from home almost overnight."
        },
        {
          "id": "reading-rise-of-remote-work-q4",
          "number": 4,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "Managers were concerned about creativity.",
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
          "acceptedAnswers": [
            "TRUE"
          ],
          "explanation": "Đoạn D xác nhận trực tiếp nhận định này: \"Managers worried that creativity and informal problem-solving, which often happen in chance conversations, would suffer.\"",
          "evidenceParagraphId": "D",
          "evidenceQuote": "Managers worried that creativity and informal problem-solving, which often happen in chance conversations, would suffer."
        },
        {
          "id": "reading-rise-of-remote-work-q5",
          "number": 5,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "All companies have reduced the size of their offices.",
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
          "acceptedAnswers": [
            "FALSE"
          ],
          "explanation": "Đoạn E nêu thông tin trái ngược với câu đề: \"Others have reduced the size of their offices to save on rent.\"",
          "evidenceParagraphId": "E",
          "evidenceQuote": "Others have reduced the size of their offices to save on rent."
        },
        {
          "id": "reading-rise-of-remote-work-q6",
          "number": 6,
          "type": "fill_blank",
          "instruction": "Write NO MORE THAN THREE WORDS from the passage.",
          "prompt": "In which decade was the term telecommuting coined?",
          "acceptedAnswers": [
            "the 1970s",
            "1970s"
          ],
          "explanation": "Đáp án \"the 1970s\" được nêu rõ tại Đoạn A: \"In the 1970s, an American engineer named Jack Nilles coined the term telecommuting and predicted that computers would allow many office workers to avoid the daily journey.\"",
          "evidenceParagraphId": "A",
          "evidenceQuote": "In the 1970s, an American engineer named Jack Nilles coined the term telecommuting and predicted that computers would allow many office workers to avoid the daily journey."
        },
        {
          "id": "reading-rise-of-remote-work-q7",
          "number": 7,
          "type": "fill_blank",
          "instruction": "Write NO MORE THAN THREE WORDS from the passage.",
          "prompt": "What kind of office layout caused interruptions?",
          "acceptedAnswers": [
            "open-plan",
            "open-plan office",
            "open plan"
          ],
          "explanation": "Đáp án \"open-plan\" được nêu rõ tại Đoạn C: \"Others valued the flexibility to fit work around family responsibilities, or the ability to concentrate without the interruptions of an open-plan office.\"",
          "evidenceParagraphId": "C",
          "evidenceQuote": "Others valued the flexibility to fit work around family responsibilities, or the ability to concentrate without the interruptions of an open-plan office."
        },
        {
          "id": "reading-rise-of-remote-work-q8",
          "number": 8,
          "type": "fill_blank",
          "instruction": "Write NO MORE THAN THREE WORDS from the passage.",
          "prompt": "Apart from suburbs, what kind of places have benefited as city centres lost customers?",
          "acceptedAnswers": [
            "smaller towns"
          ],
          "explanation": "Đáp án \"smaller towns\" được nêu rõ tại Đoạn F: \"City centres that depended on office workers have seen fewer customers in cafés and shops, while some suburbs and smaller towns have benefited.\"",
          "evidenceParagraphId": "F",
          "evidenceQuote": "City centres that depended on office workers have seen fewer customers in cafés and shops, while some suburbs and smaller towns have benefited."
        },
        {
          "id": "reading-rise-of-remote-work-q9",
          "number": 9,
          "type": "multiple_choice",
          "prompt": "Why did remote work grow slowly before 2020?",
          "options": [
            {
              "value": "A",
              "label": "A. Employers wanted to see their staff, and technology was limited."
            },
            {
              "value": "B",
              "label": "B. Workers preferred to commute."
            },
            {
              "value": "C",
              "label": "C. It was not allowed by law."
            },
            {
              "value": "D",
              "label": "D. Computers were too expensive for homes."
            }
          ],
          "acceptedAnswers": [
            "A"
          ],
          "explanation": "Đáp án đúng là A (Employers wanted to see their staff, and technology was limited.). Căn cứ tại Đoạn A: \"Most employers remained convinced that staff needed to be seen in order to work hard, and the technology for working together at a distance was limited.\"",
          "evidenceParagraphId": "A",
          "evidenceQuote": "Most employers remained convinced that staff needed to be seen in order to work hard, and the technology for working together at a distance was limited."
        },
        {
          "id": "reading-rise-of-remote-work-q10",
          "number": 10,
          "type": "multiple_choice",
          "prompt": "What do some economists hope remote work will do?",
          "options": [
            {
              "value": "A",
              "label": "A. make offices larger"
            },
            {
              "value": "B",
              "label": "B. reduce pressure on housing in cities"
            },
            {
              "value": "C",
              "label": "C. increase wages in all countries"
            },
            {
              "value": "D",
              "label": "D. bring more customers to city centres"
            }
          ],
          "acceptedAnswers": [
            "B"
          ],
          "explanation": "Đáp án đúng là B (reduce pressure on housing in cities). Căn cứ tại Đoạn F: \"Some economists believe remote work could allow people to live further from expensive cities, reducing housing pressure, while others warn that jobs that can be done from anywhere might eventually be moved to countries where wages are lower.\"",
          "evidenceParagraphId": "F",
          "evidenceQuote": "Some economists believe remote work could allow people to live further from expensive cities, reducing housing pressure, while others warn that jobs that can be done from anywhere might eventually be moved to countries where wages are lower."
        }
      ]
    }
  },
  {
    "id": "22222222-2222-4222-8222-222222222206",
    "slug": "reading-decipherment-linear-elamite",
    "skill": "reading",
    "title": "Passage 6: The Linguistic Decipherment of Linear Elamite (Band 9)",
    "subtitle": "True/False/Not Given • Short Answer (8 câu) • Nguồn CC-BY-4.0",
    "description": "Bài đọc khảo cổ – ngôn ngữ học nâng cao kéo từ LuchoBazz (CC-BY-4.0): Quá trình giải mã hệ chữ viết cổ Linear Elamite ở Iran thế kỷ 3 TCN thông qua các chiếc cốc bạc khắc văn tự.",
    "duration_minutes": 20,
    "difficulty": "Academic • Band 8.5–9.0",
    "is_sample": false,
    "order_index": 6,
    "content": {
      "kind": "reading",
      "passageTitle": "The Linguistic Decipherment of Linear Elamite",
      "passageSubtitle": "Band 9.0 Academic Reading • Pulled from LuchoBazz/ielts-ai-dataset (CC-BY-4.0)",
      "paragraphs": [
        {
          "id": "A",
          "heading": "Paragraph A",
          "text": "For over a century, the ancient script known as Linear Elamite stood as one of the great unresolved enigmas of early epigraphy. Originating in the contemporary region of southwestern Iran during the late 3rd millennium BCE, the script was coeval with the famed Mesopotamian Cuneiform but remained stubbornly undeciphered. This was largely due to a severe paucity of bilingual texts. Unlike the Rosetta Stone, which provided a direct isomorphic bridge between Egyptian Hieroglyphs and ancient Greek, the extant corpus of Linear Elamite comprised a mere 40 fragmentary inscriptions. These fragmented remnants, discovered primarily in the ancient metropolis of Susa, offered linguists an exceptionally narrow statistical dataset from which to extract grammatical or phonetic patterns."
        },
        {
          "id": "B",
          "heading": "Paragraph B",
          "text": "The breakthrough in decipherment did not occur through a singular, monolithic discovery, but rather through the meticulous, cumulative efforts of a team led by French archaeologist François Desset in the late 2010s. The turning point hinged upon the analysis of a specific group of artifacts known as the \"gunagi\" vessels—intricately engraved silver beakers recovered from the Kamtiri region. Crucially, these beakers bore inscriptions in both Mesopotamian Cuneiform and Linear Elamite, detailing the names and titularies of local rulers. By cross-referencing the known cuneiform phonetic values of these royal names with the unknown Elamite symbols, Desset's team established a reliable phonetic anchor."
        },
        {
          "id": "C",
          "heading": "Paragraph C",
          "text": "What emerged from this linguistic excavation profoundly challenged established historiographical orthodoxies. Previously, prevailing scholarly consensus held that the development of writing was a strictly unilateral phenomenon, radiating outward from a single origin point in southern Mesopotamia. However, the structure of Linear Elamite suggested an independent, indigenous evolution of writing in the Iranian plateau. Furthermore, while early Mesopotamian scripts were heavily logophonetic—utilizing hundreds of symbols to represent entire words alongside syllables—Linear Elamite was revealed to be a highly streamlined, almost purely phonetic system utilizing merely 80 to 100 signs."
        },
        {
          "id": "D",
          "heading": "Paragraph D",
          "text": "The decipherment of Linear Elamite fundamentally restructures our understanding of Bronze Age communication networks. It indicates a sophisticated intellectual milieu in Elam, characterized by a deliberate departure from the cumbersome logographic systems of their western neighbors. The phonetic elegance of Linear Elamite arguably democratized record-keeping, allowing scribes to draft administrative, royal, and perhaps even literary texts with unprecedented efficiency."
        },
        {
          "id": "E",
          "heading": "Paragraph E",
          "text": "Despite this monumental triumph, the translation of the entire Elamite corpus remains an ongoing endeavor. The script has been unlocked, but the underlying Elamite language itself—a language isolate with no known living relatives—continues to present formidable semantic challenges. Epigraphers now face the arduous task of reconstructing the lexicon and syntax of a civilization that has been silent for over four millennia, relying on the structural framework that Desset's phonetic key has finally provided."
        }
      ],
      "questions": [
        {
          "id": "reading-decipherment-linear-elamite-q1",
          "number": 1,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "The Rosetta Stone was utilized by François Desset to translate Linear Elamite.",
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
          "acceptedAnswers": [
            "FALSE"
          ],
          "explanation": "Đoạn A nêu thông tin ngược lại trực tiếp: \"Unlike the Rosetta Stone, which provided a direct isomorphic bridge between Egyptian Hieroglyphs and ancient Greek, the extant corpus of Linear Elamite comprised a mere 40 fragmentary inscriptions.\"",
          "evidenceParagraphId": "A",
          "evidenceQuote": "Unlike the Rosetta Stone, which provided a direct isomorphic bridge between Egyptian Hieroglyphs and ancient Greek, the extant corpus of Linear Elamite comprised a mere 40 fragmentary inscriptions."
        },
        {
          "id": "reading-decipherment-linear-elamite-q2",
          "number": 2,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "The surviving examples of Linear Elamite inscriptions were statistically limited.",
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
          "acceptedAnswers": [
            "TRUE"
          ],
          "explanation": "Đoạn A khẳng định đúng nội dung này: \"Unlike the Rosetta Stone, which provided a direct isomorphic bridge between Egyptian Hieroglyphs and ancient Greek, the extant corpus of Linear Elamite comprised a mere 40 fragmentary inscriptions.\"",
          "evidenceParagraphId": "A",
          "evidenceQuote": "Unlike the Rosetta Stone, which provided a direct isomorphic bridge between Egyptian Hieroglyphs and ancient Greek, the extant corpus of Linear Elamite comprised a mere 40 fragmentary inscriptions."
        },
        {
          "id": "reading-decipherment-linear-elamite-q3",
          "number": 3,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "The decipherment proved that writing originated exclusively in southern Mesopotamia.",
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
          "acceptedAnswers": [
            "FALSE"
          ],
          "explanation": "Đoạn C nêu thông tin ngược lại trực tiếp: \"Previously, prevailing scholarly consensus held that the development of writing was a strictly unilateral phenomenon, radiating outward from a single origin point in southern Mesopotamia.\"",
          "evidenceParagraphId": "C",
          "evidenceQuote": "Previously, prevailing scholarly consensus held that the development of writing was a strictly unilateral phenomenon, radiating outward from a single origin point in southern Mesopotamia."
        },
        {
          "id": "reading-decipherment-linear-elamite-q4",
          "number": 4,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "Linear Elamite was predominantly used for agricultural accounting.",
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
          "acceptedAnswers": [
            "NOT GIVEN"
          ],
          "explanation": "Đoạn A có đề cập chủ đề liên quan nhưng không xác nhận chi tiết này, nên đáp án là NOT GIVEN.",
          "evidenceParagraphId": "A",
          "evidenceQuote": "For over a century, the ancient script known as Linear Elamite stood as one of the great unresolved enigmas of early epigraphy."
        },
        {
          "id": "reading-decipherment-linear-elamite-q5",
          "number": 5,
          "type": "fill_blank",
          "instruction": "Answer the questions below. Choose NO MORE THAN THREE WORDS from the passage for each answer.",
          "prompt": "What type of texts were notoriously lacking, hindering early decipherment efforts?",
          "acceptedAnswers": [
            "bilingual texts",
            "bilingual"
          ],
          "explanation": "Đáp án \"bilingual texts\" xuất hiện trực tiếp tại Đoạn A: \"This was largely due to a severe paucity of bilingual texts.\"",
          "evidenceParagraphId": "A",
          "evidenceQuote": "This was largely due to a severe paucity of bilingual texts."
        },
        {
          "id": "reading-decipherment-linear-elamite-q6",
          "number": 6,
          "type": "fill_blank",
          "instruction": "Answer the questions below. Choose NO MORE THAN THREE WORDS from the passage for each answer.",
          "prompt": "What specific term refers to the artifacts that ultimately provided the phonetic anchor?",
          "acceptedAnswers": [
            "gunagi vessels",
            "gunagi"
          ],
          "explanation": "Đáp án \"gunagi vessels\" xuất hiện trực tiếp tại Đoạn B: \"The turning point hinged upon the analysis of a specific group of artifacts known as the \"gunagi\" vessels—intricately engraved silver beakers recovered from the Kamtiri region.\"",
          "evidenceParagraphId": "B",
          "evidenceQuote": "The turning point hinged upon the analysis of a specific group of artifacts known as the \"gunagi\" vessels—intricately engraved silver beakers recovered from the Kamtiri region."
        },
        {
          "id": "reading-decipherment-linear-elamite-q7",
          "number": 7,
          "type": "fill_blank",
          "instruction": "Answer the questions below. Choose NO MORE THAN THREE WORDS from the passage for each answer.",
          "prompt": "How many signs approximately did the Linear Elamite writing system utilize?",
          "acceptedAnswers": [
            "80 to 100",
            "80-100"
          ],
          "explanation": "Đáp án \"80 to 100\" xuất hiện trực tiếp tại Đoạn C: \"Furthermore, while early Mesopotamian scripts were heavily logophonetic—utilizing hundreds of symbols to represent entire words alongside syllables—Linear Elamite was revealed to be a highly streamlined, almost purely phonetic system utilizing merely 80 to 100 signs.\"",
          "evidenceParagraphId": "C",
          "evidenceQuote": "Furthermore, while early Mesopotamian scripts were heavily logophonetic—utilizing hundreds of symbols to represent entire words alongside syllables—Linear Elamite was revealed to be a highly streamlined, almost purely phonetic system utilizing merely 80 to 100 signs."
        },
        {
          "id": "reading-decipherment-linear-elamite-q8",
          "number": 8,
          "type": "fill_blank",
          "instruction": "Answer the questions below. Choose NO MORE THAN THREE WORDS from the passage for each answer.",
          "prompt": "How is the Elamite language classified linguistically by modern epigraphers?",
          "acceptedAnswers": [
            "language isolate",
            "a language isolate"
          ],
          "explanation": "Đáp án \"language isolate\" xuất hiện trực tiếp tại Đoạn E: \"The script has been unlocked, but the underlying Elamite language itself—a language isolate with no known living relatives—continues to present formidable semantic challenges.\"",
          "evidenceParagraphId": "E",
          "evidenceQuote": "The script has been unlocked, but the underlying Elamite language itself—a language isolate with no known living relatives—continues to present formidable semantic challenges."
        }
      ]
    }
  },
  {
    "id": "22222222-2222-4222-8222-222222222207",
    "slug": "reading-economics-of-attention",
    "skill": "reading",
    "title": "Passage 7: The Economics of Attention in the Digital Anthropocene (Band 9)",
    "subtitle": "Matching Information • Multiple Choice (8 câu) • Nguồn CC-BY-4.0",
    "description": "Bài đọc kinh tế số nâng cao kéo từ LuchoBazz (CC-BY-4.0): Nền kinh tế sự chú ý, cơ chế giữ chân người dùng của thuật toán mạng xã hội và hệ lụy đối với nhận thức & thảo luận dân chủ.",
    "duration_minutes": 20,
    "difficulty": "Academic • Band 8.5–9.0",
    "is_sample": false,
    "order_index": 7,
    "content": {
      "kind": "reading",
      "passageTitle": "The Economics of Attention in the Digital Anthropocene",
      "passageSubtitle": "Band 9.0 Academic Reading • Pulled from LuchoBazz/ielts-ai-dataset (CC-BY-4.0)",
      "paragraphs": [
        {
          "id": "A",
          "heading": "Paragraph A",
          "text": "In the contemporary epoch, frequently colloquially termed the 'Digital Anthropocene', human attention has been systematically transmuted from a cognitive faculty into a highly fungible macroeconomic commodity. The genesis of the \"attention economy\"—a paradigm initially postulated by polymath Herbert A. Simon in 1971—posits that an overabundance of information inexorably engenders a scarcity of attention. Today, this theoretical framework has been operationalised by ubiquitous algorithmic architectures designed to extract, quantify, and monetise human cognitive engagement with unprecedented granular precision."
        },
        {
          "id": "B",
          "heading": "Paragraph B",
          "text": "The fundamental friction in this economy arises from a profound biological bottleneck. While global data generation expands at an exponential velocity, the neurobiological capacity of the human brain to process sensory input remains strictly bounded by evolutionary constraints. We possess roughly 86 billion neurons, capable of processing only a finite bandwidth of stimuli before cognitive overload triggers profound executive dysfunction. Silicon Valley conglomerates actively exploit this asymmetry, deploying sophisticated interface designs that bypass higher-order rational deliberation, appealing directly to the primitive dopaminergic pathways of the basal ganglia."
        },
        {
          "id": "C",
          "heading": "Paragraph C",
          "text": "Chief among these exploitative mechanisms is the 'variable ratio schedule' of reinforcement, a psychological principle imported directly from B.F. Skinner's mid-20th-century operant conditioning paradigms. Features such as the 'infinite scroll' or the unpredictable delivery of social validation notifications transform digital platforms into veritable psychological slot machines. Because the reward (a compelling piece of news, a humorous image, a social \"like\") is delivered at entirely randomized intervals, the user is locked into a compulsive loop of continuous checking, effectively surrendering their volitional autonomy to the architectural dictates of the application."
        },
        {
          "id": "D",
          "heading": "Paragraph D",
          "text": "The macroeconomic implications of this shift have been delineated by Harvard sociologist Shoshana Zuboff under the nomenclature of \"surveillance capitalism.\" In this paradigm, digital conglomerates do not merely sell targeted advertising; they aggregate vast oceans of behavioral data to construct predictive models of future human action. These \"behavioral futures\" are traded in opaque secondary markets, rendering the human experience itself the raw material for algorithmic capital accumulation. The user is no longer the customer, nor even the product; rather, the user is the uncompensated terra nullius from which cognitive resources are ruthlessly strip-mined."
        },
        {
          "id": "E",
          "heading": "Paragraph E",
          "text": "The psychological externalities of this system are becoming increasingly quantifiable. Sociologists note a rising epidemic of \"continuous partial attention, an unnatural cognitive state wherein an individual maintains a superficial, high-alert scan of multiple digital streams simultaneously, never achieving the deep, unfragmented focus required for complex analytical reasoning or meaningful empathetic connection. Longitudinal studies suggest this chronic attentional fragmentation correlates strongly with elevated cortisol levels, pervasive societal anxiety, and a measurable degradation in democratic discourse, as emotionally incendiary micro-content reliably outcompetes nuanced argumentation in algorithmic visibility."
        },
        {
          "id": "F",
          "heading": "Paragraph F",
          "text": "In response to this cognitive crisis, a nascent movement advocating for \"cognitive ergonomics\" and \"time well spent\" is gaining legislative traction. European regulatory bodies have begun floating the concept of a \"Right to Disconnect, alongside proposals to strictly regulate persuasive design patterns. However, transitioning away from an attention-extractive economy necessitates a fundamental realignment of digital incentive structures—shifting the core metrics of technological success from raw \"time-on-site\" to the qualitative enhancement of human agency and well-being."
        }
      ],
      "questions": [
        {
          "id": "reading-economics-of-attention-q1",
          "number": 1,
          "type": "multiple_choice",
          "instruction": "Which paragraph contains the following information?",
          "prompt": "A description of how unstructured, volatile digital streams degrade democratic interactions.",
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
          "acceptedAnswers": [
            "E"
          ],
          "explanation": "Thông tin này nằm ở Đoạn E: \"Sociologists note a rising epidemic of \"continuous partial attention, an unnatural cognitive state wherein an individual maintains a superficial, high-alert scan of multiple digital streams simultaneously, never achieving the deep, unfragmented focus required for complex analytical reasoning or meaningful empathetic connection.\"",
          "evidenceParagraphId": "E",
          "evidenceQuote": "Sociologists note a rising epidemic of \"continuous partial attention, an unnatural cognitive state wherein an individual maintains a superficial, high-alert scan of multiple digital streams simultaneously, never achieving the deep, unfragmented focus required for complex analytical reasoning or meaningful empathetic connection."
        },
        {
          "id": "reading-economics-of-attention-q2",
          "number": 2,
          "type": "multiple_choice",
          "instruction": "Which paragraph contains the following information?",
          "prompt": "An explanation of why the unpredictability of digital rewards forces compulsive user behavior.",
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
          "acceptedAnswers": [
            "C"
          ],
          "explanation": "Thông tin này nằm ở Đoạn C: \"Because the reward (a compelling piece of news, a humorous image, a social \"like\") is delivered at entirely randomized intervals, the user is locked into a compulsive loop of continuous checking, effectively surrendering their volitional autonomy to the architectural dictates of the application.\"",
          "evidenceParagraphId": "C",
          "evidenceQuote": "Because the reward (a compelling piece of news, a humorous image, a social \"like\") is delivered at entirely randomized intervals, the user is locked into a compulsive loop of continuous checking, effectively surrendering their volitional autonomy to the architectural dictates of the application."
        },
        {
          "id": "reading-economics-of-attention-q3",
          "number": 3,
          "type": "multiple_choice",
          "instruction": "Which paragraph contains the following information?",
          "prompt": "The assertion that users are treated merely as territories to be mined for data.",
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
          "acceptedAnswers": [
            "D"
          ],
          "explanation": "Thông tin này nằm ở Đoạn D: \"\" In this paradigm, digital conglomerates do not merely sell targeted advertising; they aggregate vast oceans of behavioral data to construct predictive models of future human action.\"",
          "evidenceParagraphId": "D",
          "evidenceQuote": "\" In this paradigm, digital conglomerates do not merely sell targeted advertising; they aggregate vast oceans of behavioral data to construct predictive models of future human action."
        },
        {
          "id": "reading-economics-of-attention-q4",
          "number": 4,
          "type": "multiple_choice",
          "instruction": "Which paragraph contains the following information?",
          "prompt": "Mention of a proposal to legally safeguard an individual's right to detach from digital networks.",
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
          "acceptedAnswers": [
            "F"
          ],
          "explanation": "Thông tin này nằm ở Đoạn F: \"European regulatory bodies have begun floating the concept of a \"Right to Disconnect, alongside proposals to strictly regulate persuasive design patterns.\"",
          "evidenceParagraphId": "F",
          "evidenceQuote": "European regulatory bodies have begun floating the concept of a \"Right to Disconnect, alongside proposals to strictly regulate persuasive design patterns."
        },
        {
          "id": "reading-economics-of-attention-q5",
          "number": 5,
          "type": "multiple_choice",
          "prompt": "According to Paragraph B, tech companies successfully manipulate users by:",
          "options": [
            {
              "value": "A",
              "label": "A. Expanding the neurobiological capacity of the human brain."
            },
            {
              "value": "B",
              "label": "B. Overwhelming users with rational, highly complex arguments."
            },
            {
              "value": "C",
              "label": "C. Circumventing rational thought to stimulate foundational reward pathways."
            },
            {
              "value": "D",
              "label": "D. Decreasing the exponential velocity of global data generation."
            }
          ],
          "acceptedAnswers": [
            "C"
          ],
          "explanation": "Đáp án đúng là C. Circumventing rational thought to stimulate foundational reward pathways.. Căn cứ tại Đoạn B: \"Silicon Valley conglomerates actively exploit this asymmetry, deploying sophisticated interface designs that bypass higher-order rational deliberation, appealing directly to the primitive dopaminergic pathways of the basal ganglia.\"",
          "evidenceParagraphId": "B",
          "evidenceQuote": "Silicon Valley conglomerates actively exploit this asymmetry, deploying sophisticated interface designs that bypass higher-order rational deliberation, appealing directly to the primitive dopaminergic pathways of the basal ganglia."
        },
        {
          "id": "reading-economics-of-attention-q6",
          "number": 6,
          "type": "multiple_choice",
          "prompt": "Shoshana Zuboff's concept of \"surveillance capitalism\" implies that:",
          "options": [
            {
              "value": "A",
              "label": "A. Users directly purchase predictive models from technology conglomerates."
            },
            {
              "value": "B",
              "label": "B. Human experiences are commodified into speculative assets traded by algorithms."
            },
            {
              "value": "C",
              "label": "C. Targeted advertising is the sole mechanism of revenue generation."
            },
            {
              "value": "D",
              "label": "D. Consumers maintain ownership over their granular behavioral data."
            }
          ],
          "acceptedAnswers": [
            "B"
          ],
          "explanation": "Đáp án đúng là B. Human experiences are commodified into speculative assets traded by algorithms.. Căn cứ tại Đoạn D: \"These \"behavioral futures\" are traded in opaque secondary markets, rendering the human experience itself the raw material for algorithmic capital accumulation.\"",
          "evidenceParagraphId": "D",
          "evidenceQuote": "These \"behavioral futures\" are traded in opaque secondary markets, rendering the human experience itself the raw material for algorithmic capital accumulation."
        },
        {
          "id": "reading-economics-of-attention-q7",
          "number": 7,
          "type": "multiple_choice",
          "prompt": "What is the primary consequence of \"continuous partial attention\" as identified in the text?",
          "options": [
            {
              "value": "A",
              "label": "A. A heightened ability to process emotionally incendiary content."
            },
            {
              "value": "B",
              "label": "B. An improvement in multi-tasking and operational efficiency."
            },
            {
              "value": "C",
              "label": "C. A decrease in cortisol levels during prolonged digital exposure."
            },
            {
              "value": "D",
              "label": "D. An inability to engage in profound focus or meaningful empathy."
            }
          ],
          "acceptedAnswers": [
            "D"
          ],
          "explanation": "Đáp án đúng là D. An inability to engage in profound focus or meaningful empathy.. Căn cứ tại Đoạn E: \"Sociologists note a rising epidemic of \"continuous partial attention, an unnatural cognitive state wherein an individual maintains a superficial, high-alert scan of multiple digital streams simultaneously, never achieving the deep, unfragmented focus required for complex analytical reasoning or meaningful empathetic connection.\"",
          "evidenceParagraphId": "E",
          "evidenceQuote": "Sociologists note a rising epidemic of \"continuous partial attention, an unnatural cognitive state wherein an individual maintains a superficial, high-alert scan of multiple digital streams simultaneously, never achieving the deep, unfragmented focus required for complex analytical reasoning or meaningful empathetic connection."
        },
        {
          "id": "reading-economics-of-attention-q8",
          "number": 8,
          "type": "multiple_choice",
          "prompt": "The author's stance on resolving the cognitive crisis involves:",
          "options": [
            {
              "value": "A",
              "label": "A. Shifting corporate metrics from engagement duration to user well-being."
            },
            {
              "value": "B",
              "label": "B. Enhancing the variable ratio schedules used in platform interfaces."
            },
            {
              "value": "C",
              "label": "C. Rejecting all forms of European technological regulation."
            },
            {
              "value": "D",
              "label": "D. Acknowledging that information abundance is fundamentally irreversible."
            }
          ],
          "acceptedAnswers": [
            "A"
          ],
          "explanation": "Đáp án đúng là A. Shifting corporate metrics from engagement duration to user well-being.. Căn cứ tại Đoạn F: \"However, transitioning away from an attention-extractive economy necessitates a fundamental realignment of digital incentive structures—shifting the core metrics of technological success from raw \"time-on-site\" to the qualitative enhancement of human agency and well-being.\"",
          "evidenceParagraphId": "F",
          "evidenceQuote": "However, transitioning away from an attention-extractive economy necessitates a fundamental realignment of digital incentive structures—shifting the core metrics of technological success from raw \"time-on-site\" to the qualitative enhancement of human agency and well-being."
        }
      ]
    }
  },
  {
    "id": "22222222-2222-4222-8222-222222222208",
    "slug": "reading-quantum-biology-frontier",
    "skill": "reading",
    "title": "Passage 8: Quantum Biology: Navigating the Subatomic Frontier of Life (Band 9)",
    "subtitle": "True/False/Not Given • Summary Completion (9 câu) • Nguồn CC-BY-4.0",
    "description": "Bài đọc khoa học tự nhiên nâng cao kéo từ LuchoBazz (CC-BY-4.0): Hiện tượng cơ học lượng tử trong sinh học như quang hợp hiệu suất cao và khả năng định hướng từ trường của chim cổ đỏ châu Âu.",
    "duration_minutes": 20,
    "difficulty": "Academic • Band 8.5–9.0",
    "is_sample": false,
    "order_index": 8,
    "content": {
      "kind": "reading",
      "passageTitle": "Quantum Biology: Navigating the Subatomic Frontier of Life",
      "passageSubtitle": "Band 9.0 Academic Reading • Pulled from LuchoBazz/ielts-ai-dataset (CC-BY-4.0)",
      "paragraphs": [
        {
          "id": "A",
          "heading": "Paragraph A",
          "text": "The intersection of quantum mechanics and molecular biology—two disciplines traditionally isolated by vastly disparate spatial and temporal scales—has birthed the profoundly disruptive paradigm of quantum biology. For decades, classical biochemistry presupposed that the warm, chaotic, and macroscopic environment of living organisms would instantaneously collapse any delicate quantum superpositions, rendering phenomena like entanglement and quantum tunneling biologically inert. However, recent empirical breakthroughs have unequivocally demonstrated that life not only tolerates quantum anomalies but actively exploits them to achieve physiological efficiencies entirely unattainable by classical thermodynamics."
        },
        {
          "id": "B",
          "heading": "Paragraph B",
          "text": "Perhaps the most extensively corroborated instance of macroscopic quantum biology is avian magnetoreception. The European Robin (Erithacus rubecula) undertakes transcontinental migrations by navigating along the Earth's extraordinarily weak magnetic field. Classical chemical reactions lack the sensitivity required to detect such minute magnetic variations. However, researchers have identified a light-sensitive protein in the avian retina called cryptochrome. When a photon strikes this protein, it creates a \"radical pair\" of electrons that exist in a state of quantum entanglement. The microscopic spin states of these entangled electrons oscillate in a manner exquisitely sensitive to the Earth's magnetic inclination, effectively providing the bird with a subatomic quantum compass."
        },
        {
          "id": "C",
          "heading": "Paragraph C",
          "text": "Equally astonishing is the application of quantum coherence in photosynthesis. The Fenna-Matthews-Olson (FMO) complex, a pigment-protein structure found in green sulfur bacteria, operates as an energy funnel, transporting solar photons to a reaction center with an astoundingly near-perfect efficiency of 99 percent. Classical models, representing energy transfer as a random, localized 'drunkard's walk', fail entirely to account for this speed and efficiency. Advanced femtosecond spectroscopy has revealed that the excitation energy propagates through the FMO complex in a state of quantum coherence—simultaneously exploring every possible route to the reaction center and instantaneously collapsing into the most efficient pathway."
        },
        {
          "id": "D",
          "heading": "Paragraph D",
          "text": "The phenomenon of quantum tunneling—where a particle passes through an insurmountable energy barrier by virtue of its probabilistic wave function—has also been identified as a cornerstone of cellular enzymology. Enzymes are biological catalysts that accelerate chemical reactions by lowering activation energy barriers. However, experimental data shows that protons and electrons frequently bypass these barriers altogether via quantum tunneling. Without this subatomic shortcut, essential biological processes, including cellular respiration and DNA mutation, would proceed at rates far too sluggish to sustain complex biological life."
        },
        {
          "id": "E",
          "heading": "Paragraph E",
          "text": "A more speculative, yet highly compelling, frontier involves the physiology of olfaction. The traditional 'lock-and-key' model of smell posits that odorant molecules fit perfectly into matching receptor proteins. Yet, molecules with entirely different shapes can smell identical, while molecular isotopes—which share the same shape but differ slightly in mass—smell distinct. The controversial 'vibration theory' of olfaction suggests that olfactory receptors operate as nanoscale quantum spectrometers. When an odorant binds to a receptor, an electron quantum tunnels across the receptor, a process governed precisely by the molecular vibrational frequency of the odorant."
        },
        {
          "id": "F",
          "heading": "Paragraph F",
          "text": "The implications of these discoveries stretch deeply into evolutionary theory. If biological systems have evolved to maintain quantum coherence within the supposedly prohibitive 'hot and wet' environment of a cell, it suggests that natural selection operates effectively at the deepest, most fundamental layers of physical reality. The biological exploitation of the quantum realm is not a bizarre anomaly; rather, it appears to be an inexorable, highly optimized strategy of life itself. As instrumentation continues to attain unprecedented precision, the artificial boundary demarcating classical biology from quantum physics will likely dissolve entirely."
        }
      ],
      "questions": [
        {
          "id": "reading-quantum-biology-frontier-q1",
          "number": 1,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "Classical biochemists initially believed that a living organism's internal environment would destroy quantum states.",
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
          "acceptedAnswers": [
            "TRUE"
          ],
          "explanation": "Đoạn A khẳng định đúng nội dung này: \"For decades, classical biochemistry presupposed that the warm, chaotic, and macroscopic environment of living organisms would instantaneously collapse any delicate quantum superpositions, rendering phenomena like entanglement and quantum tunneling biologically inert.\"",
          "evidenceParagraphId": "A",
          "evidenceQuote": "For decades, classical biochemistry presupposed that the warm, chaotic, and macroscopic environment of living organisms would instantaneously collapse any delicate quantum superpositions, rendering phenomena like entanglement and quantum tunneling biologically inert."
        },
        {
          "id": "reading-quantum-biology-frontier-q2",
          "number": 2,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "The cryptochrome protein relies on sound vibrations to maintain its quantum entanglement.",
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
          "acceptedAnswers": [
            "FALSE"
          ],
          "explanation": "Đoạn B nêu thông tin ngược lại trực tiếp: \"When a photon strikes this protein, it creates a \"radical pair\" of electrons that exist in a state of quantum entanglement.\"",
          "evidenceParagraphId": "B",
          "evidenceQuote": "When a photon strikes this protein, it creates a \"radical pair\" of electrons that exist in a state of quantum entanglement."
        },
        {
          "id": "reading-quantum-biology-frontier-q3",
          "number": 3,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "Energy transfer in the FMO complex can be adequately explained by the classical \"drunkard's walk\" model.",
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
          "acceptedAnswers": [
            "FALSE"
          ],
          "explanation": "Đoạn C nêu thông tin ngược lại trực tiếp: \"The Fenna-Matthews-Olson (FMO) complex, a pigment-protein structure found in green sulfur bacteria, operates as an energy funnel, transporting solar photons to a reaction center with an astoundingly near-perfect efficiency of 99 percent.\"",
          "evidenceParagraphId": "C",
          "evidenceQuote": "The Fenna-Matthews-Olson (FMO) complex, a pigment-protein structure found in green sulfur bacteria, operates as an energy funnel, transporting solar photons to a reaction center with an astoundingly near-perfect efficiency of 99 percent."
        },
        {
          "id": "reading-quantum-biology-frontier-q4",
          "number": 4,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "Quantum tunneling is primarily responsible for preventing detrimental DNA mutations in humans.",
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
          "acceptedAnswers": [
            "NOT GIVEN"
          ],
          "explanation": "Đoạn A có đề cập chủ đề liên quan nhưng không xác nhận chi tiết này, nên đáp án là NOT GIVEN.",
          "evidenceParagraphId": "A",
          "evidenceQuote": "For decades, classical biochemistry presupposed that the warm, chaotic, and macroscopic environment of living organisms would instantaneously collapse any delicate quantum superpositions, rendering phenomena like entanglement and quantum tunneling biologically inert."
        },
        {
          "id": "reading-quantum-biology-frontier-q5",
          "number": 5,
          "type": "tfng",
          "instruction": "Choose TRUE, FALSE or NOT GIVEN.",
          "prompt": "The vibration theory of olfaction proposes that receptors measure an odorant's molecular vibrational frequency.",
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
          "acceptedAnswers": [
            "TRUE"
          ],
          "explanation": "Đoạn E khẳng định đúng nội dung này: \"When an odorant binds to a receptor, an electron quantum tunnels across the receptor, a process governed precisely by the molecular vibrational frequency of the odorant.\"",
          "evidenceParagraphId": "E",
          "evidenceQuote": "When an odorant binds to a receptor, an electron quantum tunnels across the receptor, a process governed precisely by the molecular vibrational frequency of the odorant."
        },
        {
          "id": "reading-quantum-biology-frontier-q6",
          "number": 6,
          "type": "fill_blank",
          "instruction": "Choose ONE WORD from: entanglement, coherence, tunneling, anomalies, spectrometers, vibrational, thermodynamics.",
          "prompt": "Quantum biology explains how living organisms exploit quantum ________ to perform highly efficient processes.",
          "acceptedAnswers": [
            "anomalies"
          ],
          "explanation": "Từ đúng trong ngân hàng từ là \"anomalies\". Căn cứ tại Đoạn A: \"However, recent empirical breakthroughs have unequivocally demonstrated that life not only tolerates quantum anomalies but actively exploits them to achieve physiological efficiencies entirely unattainable by classical thermodynamics.\"",
          "evidenceParagraphId": "A",
          "evidenceQuote": "However, recent empirical breakthroughs have unequivocally demonstrated that life not only tolerates quantum anomalies but actively exploits them to achieve physiological efficiencies entirely unattainable by classical thermodynamics."
        },
        {
          "id": "reading-quantum-biology-frontier-q7",
          "number": 7,
          "type": "fill_blank",
          "instruction": "Choose ONE WORD from: entanglement, coherence, tunneling, anomalies, spectrometers, vibrational, thermodynamics.",
          "prompt": "For example, avian magnetoreception relies on the quantum ________ of radical electron pairs.",
          "acceptedAnswers": [
            "entanglement"
          ],
          "explanation": "Từ đúng trong ngân hàng từ là \"entanglement\". Căn cứ tại Đoạn B: \"When a photon strikes this protein, it creates a \"radical pair\" of electrons that exist in a state of quantum entanglement.\"",
          "evidenceParagraphId": "B",
          "evidenceQuote": "When a photon strikes this protein, it creates a \"radical pair\" of electrons that exist in a state of quantum entanglement."
        },
        {
          "id": "reading-quantum-biology-frontier-q8",
          "number": 8,
          "type": "fill_blank",
          "instruction": "Choose ONE WORD from: entanglement, coherence, tunneling, anomalies, spectrometers, vibrational, thermodynamics.",
          "prompt": "Similarly, the near-perfect efficiency of photosynthesis is driven by quantum ________, allowing energy to find optimal pathways.",
          "acceptedAnswers": [
            "coherence"
          ],
          "explanation": "Từ đúng trong ngân hàng từ là \"coherence\". Căn cứ tại Đoạn C: \"Advanced femtosecond spectroscopy has revealed that the excitation energy propagates through the FMO complex in a state of quantum coherence—simultaneously exploring every possible route to the reaction center and instantaneously collapsing into the most efficient pathway.\"",
          "evidenceParagraphId": "C",
          "evidenceQuote": "Advanced femtosecond spectroscopy has revealed that the excitation energy propagates through the FMO complex in a state of quantum coherence—simultaneously exploring every possible route to the reaction center and instantaneously collapsing into the most efficient pathway."
        },
        {
          "id": "reading-quantum-biology-frontier-q9",
          "number": 9,
          "type": "fill_blank",
          "instruction": "Choose ONE WORD from: entanglement, coherence, tunneling, anomalies, spectrometers, vibrational, thermodynamics.",
          "prompt": "Furthermore, enzymes rapidly catalyze reactions via quantum ________, enabling particles to bypass massive energy barriers.",
          "acceptedAnswers": [
            "tunneling"
          ],
          "explanation": "Từ đúng trong ngân hàng từ là \"tunneling\". Căn cứ tại Đoạn D: \"However, experimental data shows that protons and electrons frequently bypass these barriers altogether via quantum tunneling.\"",
          "evidenceParagraphId": "D",
          "evidenceQuote": "However, experimental data shows that protons and electrons frequently bypass these barriers altogether via quantum tunneling."
        }
      ]
    }
  },
  {
    "id": "33333333-3333-4333-8333-333333333303",
    "slug": "speaking-people-role-models",
    "skill": "speaking",
    "title": "Full Test 3: Home, Influential People & Role Models",
    "subtitle": "Đủ 3 phần Part 1 • Part 2 (Cue Card) • Part 3 kèm ghi âm & tự đánh giá • Nguồn MIT",
    "description": "Bộ đề Speaking 3 phần kéo từ bộ đề mở Apurba94 (MIT): Phỏng vấn về không gian sống (Part 1), mô tả người ảnh hưởng lớn tới bạn (Part 2 Cue Card) và thảo luận về hình mẫu xã hội (Part 3).",
    "duration_minutes": 14,
    "difficulty": "Academic • Full 3 Parts",
    "is_sample": false,
    "order_index": 3,
    "content": {
      "kind": "speaking",
      "topic": "Home Life, Influential Individuals & Role Models",
      "parts": [
        {
          "partNumber": 1,
          "title": "Part 1: Introduction & Interview (Home)",
          "instructions": "Trả lời tự nhiên từng câu hỏi trong khoảng 20–30 giây/câu (tổng 1 phút 30 giây).",
          "prepSeconds": 15,
          "speakSeconds": 90,
          "questions": [
            "Do you live in a house or a flat?",
            "What do you like most about your home?",
            "Is there anything you would like to change about it?",
            "Do you think you will live there for a long time?"
          ]
        },
        {
          "partNumber": 2,
          "title": "Part 2: Individual Long Turn (Cue Card)",
          "instructions": "Chuẩn bị dàn ý trong 60 giây, sau đó nói liên tục từ 1 đến 2 phút phủ hết mọi gợi ý.",
          "prepSeconds": 60,
          "speakSeconds": 120,
          "cueCard": {
            "topicLine": "Describe a person who has influenced you.",
            "bullets": [
              "who this person is",
              "how you know them",
              "what they have done",
              "and explain how they have influenced you."
            ],
            "followUp": "Rounding-off question: Do you still stay in close contact with this person today?"
          },
          "questions": [
            "Deliver a continuous 1–2 minute talk addressing every bullet point on the cue card."
          ]
        },
        {
          "partNumber": 3,
          "title": "Part 3: Two-Way Abstract Discussion",
          "instructions": "Phân tích mở rộng vấn đề ở góc độ xã hội và đưa ví dụ minh họa khách quan (khoảng 2 phút 30 giây).",
          "prepSeconds": 15,
          "speakSeconds": 150,
          "questions": [
            "What qualities make someone a good role model?",
            "Do young people today have different role models from their parents?",
            "Should famous people behave well because others copy them?"
          ]
        }
      ],
      "rubric": [
        {
          "id": "fc",
          "criterion": "Fluency and Coherence (Độ trôi chảy & Mạch lạc)",
          "description": "Duy trì nhịp nói tự nhiên, phát triển đủ ý và nối chuyển mạch lạc giữa các luận điểm.",
          "checklist": [
            "Trả lời trọn vẹn câu hỏi Part 1 khoảng 2–4 câu, không chỉ đáp Yes/No",
            "Part 2 duy trì nói liên tục 90–120 giây phủ hết 4 gạch đầu dòng Cue Card",
            "Mở rộng phân tích nguyên nhân – hệ quả – ví dụ xã hội ở Part 3"
          ]
        },
        {
          "id": "lr",
          "criterion": "Lexical Resource (Vốn từ vựng)",
          "description": "Dùng collocations đúng chủ đề, tránh lặp từ và diễn đạt sắc thái chính xác.",
          "checklist": [
            "Paraphrase đề bài ngay câu mở đầu thay vì đọc lại nguyên văn",
            "Sử dụng ít nhất 4–5 cụm từ tự nhiên đúng chủ đề"
          ]
        },
        {
          "id": "gra",
          "criterion": "Grammatical Range and Accuracy (Đa dạng & Chính xác ngữ pháp)",
          "description": "Kết hợp thì quá khứ/hiện tại/giả định và câu phức mệnh đề quan hệ tự nhiên.",
          "checklist": [
            "Chia đúng thì quá khứ khi kể trải nghiệm ở Part 2",
            "Dùng cấu trúc so sánh, điều kiện hoặc nhượng bộ ở Part 3"
          ]
        },
        {
          "id": "pr",
          "criterion": "Pronunciation (Phát âm)",
          "description": "Rõ phụ âm cuối, nhấn đúng trọng âm từ khóa và ngữ điệu tự nhiên.",
          "checklist": [
            "Phát âm rõ âm cuối (-s, -ed, -t, -d)",
            "Ngắt nghỉ đúng cụm nghĩa, ngữ điệu lên xuống rõ ràng"
          ]
        }
      ]
    }
  },
  {
    "id": "33333333-3333-4333-8333-333333333304",
    "slug": "speaking-technology-daily-life",
    "skill": "speaking",
    "title": "Full Test 4: Mobile Phones, Useful Technology & Digital Society",
    "subtitle": "Đủ 3 phần Part 1 • Part 2 (Cue Card) • Part 3 kèm ghi âm & tự đánh giá • Nguồn MIT",
    "description": "Bộ đề Speaking 3 phần kéo từ bộ đề mở Apurba94 (MIT): Thói quen dùng điện thoại di động (Part 1), mô tả một công nghệ hữu ích trong cuộc sống (Part 2 Cue Card) và thảo luận tác động của công nghệ (Part 3).",
    "duration_minutes": 14,
    "difficulty": "Academic • Full 3 Parts",
    "is_sample": false,
    "order_index": 4,
    "content": {
      "kind": "speaking",
      "topic": "Mobile Phones, Useful Technology & Digital Transformation",
      "parts": [
        {
          "partNumber": 1,
          "title": "Part 1: Introduction & Interview (Mobile phones)",
          "instructions": "Trả lời tự nhiên từng câu hỏi trong khoảng 20–30 giây/câu (tổng 1 phút 30 giây).",
          "prepSeconds": 15,
          "speakSeconds": 90,
          "questions": [
            "How often do you use your phone?",
            "What do you use it for most?",
            "Could you live without your phone for a week?",
            "Do you think children should have phones?"
          ]
        },
        {
          "partNumber": 2,
          "title": "Part 2: Individual Long Turn (Cue Card)",
          "instructions": "Chuẩn bị dàn ý trong 60 giây, sau đó nói liên tục từ 1 đến 2 phút phủ hết mọi gợi ý.",
          "prepSeconds": 60,
          "speakSeconds": 120,
          "cueCard": {
            "topicLine": "Describe a piece of technology you find useful.",
            "bullets": [
              "what it is",
              "how you use it",
              "how long you have used it",
              "and explain why it is useful to you."
            ],
            "followUp": "Rounding-off question: Could you easily manage a whole week without using this technology?"
          },
          "questions": [
            "Deliver a continuous 1–2 minute talk addressing every bullet point on the cue card."
          ]
        },
        {
          "partNumber": 3,
          "title": "Part 3: Two-Way Abstract Discussion",
          "instructions": "Phân tích mở rộng vấn đề ở góc độ xã hội và đưa ví dụ minh họa khách quan (khoảng 2 phút 30 giây).",
          "prepSeconds": 15,
          "speakSeconds": 150,
          "questions": [
            "How has technology changed the way people communicate?",
            "Are there any disadvantages to relying on technology?",
            "Do older people find new technology difficult?"
          ]
        }
      ],
      "rubric": [
        {
          "id": "fc",
          "criterion": "Fluency and Coherence (Độ trôi chảy & Mạch lạc)",
          "description": "Duy trì nhịp nói tự nhiên, phát triển đủ ý và nối chuyển mạch lạc giữa các luận điểm.",
          "checklist": [
            "Trả lời trọn vẹn câu hỏi Part 1 khoảng 2–4 câu, không chỉ đáp Yes/No",
            "Part 2 duy trì nói liên tục 90–120 giây phủ hết 4 gạch đầu dòng Cue Card",
            "Mở rộng phân tích nguyên nhân – hệ quả – ví dụ xã hội ở Part 3"
          ]
        },
        {
          "id": "lr",
          "criterion": "Lexical Resource (Vốn từ vựng)",
          "description": "Dùng collocations đúng chủ đề, tránh lặp từ và diễn đạt sắc thái chính xác.",
          "checklist": [
            "Paraphrase đề bài ngay câu mở đầu thay vì đọc lại nguyên văn",
            "Sử dụng ít nhất 4–5 cụm từ tự nhiên đúng chủ đề"
          ]
        },
        {
          "id": "gra",
          "criterion": "Grammatical Range and Accuracy (Đa dạng & Chính xác ngữ pháp)",
          "description": "Kết hợp thì quá khứ/hiện tại/giả định và câu phức mệnh đề quan hệ tự nhiên.",
          "checklist": [
            "Chia đúng thì quá khứ khi kể trải nghiệm ở Part 2",
            "Dùng cấu trúc so sánh, điều kiện hoặc nhượng bộ ở Part 3"
          ]
        },
        {
          "id": "pr",
          "criterion": "Pronunciation (Phát âm)",
          "description": "Rõ phụ âm cuối, nhấn đúng trọng âm từ khóa và ngữ điệu tự nhiên.",
          "checklist": [
            "Phát âm rõ âm cuối (-s, -ed, -t, -d)",
            "Ngắt nghỉ đúng cụm nghĩa, ngữ điệu lên xuống rõ ràng"
          ]
        }
      ]
    }
  },
  {
    "id": "33333333-3333-4333-8333-333333333305",
    "slug": "speaking-travel-memorable-places",
    "skill": "speaking",
    "title": "Full Test 5: Hometown, Memorable Destinations & Tourism",
    "subtitle": "Đủ 3 phần Part 1 • Part 2 (Cue Card) • Part 3 kèm ghi âm & tự đánh giá • Nguồn MIT",
    "description": "Bộ đề Speaking 3 phần kéo từ bộ đề mở Apurba94 (MIT): Quê hương của bạn (Part 1), mô tả một địa điểm bạn từng đến và muốn quay lại (Part 2 Cue Card) và thảo luận về du lịch hiện đại (Part 3).",
    "duration_minutes": 14,
    "difficulty": "Academic • Full 3 Parts",
    "is_sample": false,
    "order_index": 5,
    "content": {
      "kind": "speaking",
      "topic": "Hometown, Memorable Places & Modern Tourism",
      "parts": [
        {
          "partNumber": 1,
          "title": "Part 1: Introduction & Interview (Hometown)",
          "instructions": "Trả lời tự nhiên từng câu hỏi trong khoảng 20–30 giây/câu (tổng 1 phút 30 giây).",
          "prepSeconds": 15,
          "speakSeconds": 90,
          "questions": [
            "Where is your hometown?",
            "What is it known for?",
            "How has it changed in recent years?",
            "Would you recommend it to visitors? Why?"
          ]
        },
        {
          "partNumber": 2,
          "title": "Part 2: Individual Long Turn (Cue Card)",
          "instructions": "Chuẩn bị dàn ý trong 60 giây, sau đó nói liên tục từ 1 đến 2 phút phủ hết mọi gợi ý.",
          "prepSeconds": 60,
          "speakSeconds": 120,
          "cueCard": {
            "topicLine": "Describe a place you visited that you would like to go back to.",
            "bullets": [
              "where it is",
              "when you went there",
              "what you did there",
              "and explain why you would like to go back."
            ],
            "followUp": "Rounding-off question: Would you recommend this destination to international visitors?"
          },
          "questions": [
            "Deliver a continuous 1–2 minute talk addressing every bullet point on the cue card."
          ]
        },
        {
          "partNumber": 3,
          "title": "Part 3: Two-Way Abstract Discussion",
          "instructions": "Phân tích mở rộng vấn đề ở góc độ xã hội và đưa ví dụ minh họa khách quan (khoảng 2 phút 30 giây).",
          "prepSeconds": 15,
          "speakSeconds": 150,
          "questions": [
            "Why do people like to visit the same places again?",
            "How has tourism changed in your country?",
            "What are the effects of tourism on local people?"
          ]
        }
      ],
      "rubric": [
        {
          "id": "fc",
          "criterion": "Fluency and Coherence (Độ trôi chảy & Mạch lạc)",
          "description": "Duy trì nhịp nói tự nhiên, phát triển đủ ý và nối chuyển mạch lạc giữa các luận điểm.",
          "checklist": [
            "Trả lời trọn vẹn câu hỏi Part 1 khoảng 2–4 câu, không chỉ đáp Yes/No",
            "Part 2 duy trì nói liên tục 90–120 giây phủ hết 4 gạch đầu dòng Cue Card",
            "Mở rộng phân tích nguyên nhân – hệ quả – ví dụ xã hội ở Part 3"
          ]
        },
        {
          "id": "lr",
          "criterion": "Lexical Resource (Vốn từ vựng)",
          "description": "Dùng collocations đúng chủ đề, tránh lặp từ và diễn đạt sắc thái chính xác.",
          "checklist": [
            "Paraphrase đề bài ngay câu mở đầu thay vì đọc lại nguyên văn",
            "Sử dụng ít nhất 4–5 cụm từ tự nhiên đúng chủ đề"
          ]
        },
        {
          "id": "gra",
          "criterion": "Grammatical Range and Accuracy (Đa dạng & Chính xác ngữ pháp)",
          "description": "Kết hợp thì quá khứ/hiện tại/giả định và câu phức mệnh đề quan hệ tự nhiên.",
          "checklist": [
            "Chia đúng thì quá khứ khi kể trải nghiệm ở Part 2",
            "Dùng cấu trúc so sánh, điều kiện hoặc nhượng bộ ở Part 3"
          ]
        },
        {
          "id": "pr",
          "criterion": "Pronunciation (Phát âm)",
          "description": "Rõ phụ âm cuối, nhấn đúng trọng âm từ khóa và ngữ điệu tự nhiên.",
          "checklist": [
            "Phát âm rõ âm cuối (-s, -ed, -t, -d)",
            "Ngắt nghỉ đúng cụm nghĩa, ngữ điệu lên xuống rõ ràng"
          ]
        }
      ]
    }
  },
  {
    "id": "33333333-3333-4333-8333-333333333306",
    "slug": "speaking-work-practical-skills",
    "skill": "speaking",
    "title": "Full Test 6: Work or Study, New Skills & Lifelong Learning",
    "subtitle": "Đủ 3 phần Part 1 • Part 2 (Cue Card) • Part 3 kèm ghi âm & tự đánh giá • Nguồn MIT",
    "description": "Bộ đề Speaking 3 phần kéo từ bộ đề mở Apurba94 (MIT): Công việc hoặc học tập hiện tại (Part 1), mô tả một kỹ năng bạn muốn học (Part 2 Cue Card) và thảo luận về học tập suốt đời (Part 3).",
    "duration_minutes": 14,
    "difficulty": "Academic • Full 3 Parts",
    "is_sample": false,
    "order_index": 6,
    "content": {
      "kind": "speaking",
      "topic": "Work, Practical Skills & Lifelong Learning",
      "parts": [
        {
          "partNumber": 1,
          "title": "Part 1: Introduction & Interview (Work or study)",
          "instructions": "Trả lời tự nhiên từng câu hỏi trong khoảng 20–30 giây/câu (tổng 1 phút 30 giây).",
          "prepSeconds": 15,
          "speakSeconds": 90,
          "questions": [
            "Do you work or are you a student?",
            "Why did you choose that job or subject?",
            "What do you find most interesting about it?",
            "What would you like to do in the future?"
          ]
        },
        {
          "partNumber": 2,
          "title": "Part 2: Individual Long Turn (Cue Card)",
          "instructions": "Chuẩn bị dàn ý trong 60 giây, sau đó nói liên tục từ 1 đến 2 phút phủ hết mọi gợi ý.",
          "prepSeconds": 60,
          "speakSeconds": 120,
          "cueCard": {
            "topicLine": "Describe a skill you would like to learn.",
            "bullets": [
              "what the skill is",
              "how you would learn it",
              "how long it would take",
              "and explain why you would like to learn it."
            ],
            "followUp": "Rounding-off question: Do you think it is easier to learn practical skills in childhood or adulthood?"
          },
          "questions": [
            "Deliver a continuous 1–2 minute talk addressing every bullet point on the cue card."
          ]
        },
        {
          "partNumber": 3,
          "title": "Part 3: Two-Way Abstract Discussion",
          "instructions": "Phân tích mở rộng vấn đề ở góc độ xã hội và đưa ví dụ minh họa khách quan (khoảng 2 phút 30 giây).",
          "prepSeconds": 15,
          "speakSeconds": 150,
          "questions": [
            "Which skills are most useful for young people today?",
            "Is it better to learn skills from a teacher or online?",
            "Should schools teach more practical skills?"
          ]
        }
      ],
      "rubric": [
        {
          "id": "fc",
          "criterion": "Fluency and Coherence (Độ trôi chảy & Mạch lạc)",
          "description": "Duy trì nhịp nói tự nhiên, phát triển đủ ý và nối chuyển mạch lạc giữa các luận điểm.",
          "checklist": [
            "Trả lời trọn vẹn câu hỏi Part 1 khoảng 2–4 câu, không chỉ đáp Yes/No",
            "Part 2 duy trì nói liên tục 90–120 giây phủ hết 4 gạch đầu dòng Cue Card",
            "Mở rộng phân tích nguyên nhân – hệ quả – ví dụ xã hội ở Part 3"
          ]
        },
        {
          "id": "lr",
          "criterion": "Lexical Resource (Vốn từ vựng)",
          "description": "Dùng collocations đúng chủ đề, tránh lặp từ và diễn đạt sắc thái chính xác.",
          "checklist": [
            "Paraphrase đề bài ngay câu mở đầu thay vì đọc lại nguyên văn",
            "Sử dụng ít nhất 4–5 cụm từ tự nhiên đúng chủ đề"
          ]
        },
        {
          "id": "gra",
          "criterion": "Grammatical Range and Accuracy (Đa dạng & Chính xác ngữ pháp)",
          "description": "Kết hợp thì quá khứ/hiện tại/giả định và câu phức mệnh đề quan hệ tự nhiên.",
          "checklist": [
            "Chia đúng thì quá khứ khi kể trải nghiệm ở Part 2",
            "Dùng cấu trúc so sánh, điều kiện hoặc nhượng bộ ở Part 3"
          ]
        },
        {
          "id": "pr",
          "criterion": "Pronunciation (Phát âm)",
          "description": "Rõ phụ âm cuối, nhấn đúng trọng âm từ khóa và ngữ điệu tự nhiên.",
          "checklist": [
            "Phát âm rõ âm cuối (-s, -ed, -t, -d)",
            "Ngắt nghỉ đúng cụm nghĩa, ngữ điệu lên xuống rõ ràng"
          ]
        }
      ]
    }
  },
  {
    "id": "33333333-3333-4333-8333-333333333307",
    "slug": "speaking-parks-nature-weather",
    "skill": "speaking",
    "title": "Full Test 7: Weather, Urban Parks & Environmental Spaces",
    "subtitle": "Đủ 3 phần Part 1 • Part 2 (Cue Card) • Part 3 kèm ghi âm & tự đánh giá • Nguồn MIT",
    "description": "Bộ đề Speaking 3 phần kéo từ bộ đề mở Apurba94 (MIT): Thời tiết và các mùa (Part 1), mô tả một công viên hoặc khu vườn bạn thích ghé thăm (Part 2 Cue Card) và thảo luận về không gian xanh đô thị (Part 3).",
    "duration_minutes": 14,
    "difficulty": "Academic • Full 3 Parts",
    "is_sample": false,
    "order_index": 7,
    "content": {
      "kind": "speaking",
      "topic": "Weather, Urban Green Spaces & Environmental Quality",
      "parts": [
        {
          "partNumber": 1,
          "title": "Part 1: Introduction & Interview (Weather)",
          "instructions": "Trả lời tự nhiên từng câu hỏi trong khoảng 20–30 giây/câu (tổng 1 phút 30 giây).",
          "prepSeconds": 15,
          "speakSeconds": 90,
          "questions": [
            "What is the weather usually like where you live?",
            "What is your favourite kind of weather?",
            "Does the weather affect your mood?",
            "Has the weather in your country changed recently?"
          ]
        },
        {
          "partNumber": 2,
          "title": "Part 2: Individual Long Turn (Cue Card)",
          "instructions": "Chuẩn bị dàn ý trong 60 giây, sau đó nói liên tục từ 1 đến 2 phút phủ hết mọi gợi ý.",
          "prepSeconds": 60,
          "speakSeconds": 120,
          "cueCard": {
            "topicLine": "Describe a park or garden you like to visit.",
            "bullets": [
              "where it is",
              "what it looks like",
              "what you do there",
              "and explain why you like visiting it."
            ],
            "followUp": "Rounding-off question: How often do you visit parks or gardens during busy work weeks?"
          },
          "questions": [
            "Deliver a continuous 1–2 minute talk addressing every bullet point on the cue card."
          ]
        },
        {
          "partNumber": 3,
          "title": "Part 3: Two-Way Abstract Discussion",
          "instructions": "Phân tích mở rộng vấn đề ở góc độ xã hội và đưa ví dụ minh họa khách quan (khoảng 2 phút 30 giây).",
          "prepSeconds": 15,
          "speakSeconds": 150,
          "questions": [
            "Why are green spaces important in cities?",
            "Who should pay for public parks?",
            "Do children today spend enough time outdoors?"
          ]
        }
      ],
      "rubric": [
        {
          "id": "fc",
          "criterion": "Fluency and Coherence (Độ trôi chảy & Mạch lạc)",
          "description": "Duy trì nhịp nói tự nhiên, phát triển đủ ý và nối chuyển mạch lạc giữa các luận điểm.",
          "checklist": [
            "Trả lời trọn vẹn câu hỏi Part 1 khoảng 2–4 câu, không chỉ đáp Yes/No",
            "Part 2 duy trì nói liên tục 90–120 giây phủ hết 4 gạch đầu dòng Cue Card",
            "Mở rộng phân tích nguyên nhân – hệ quả – ví dụ xã hội ở Part 3"
          ]
        },
        {
          "id": "lr",
          "criterion": "Lexical Resource (Vốn từ vựng)",
          "description": "Dùng collocations đúng chủ đề, tránh lặp từ và diễn đạt sắc thái chính xác.",
          "checklist": [
            "Paraphrase đề bài ngay câu mở đầu thay vì đọc lại nguyên văn",
            "Sử dụng ít nhất 4–5 cụm từ tự nhiên đúng chủ đề"
          ]
        },
        {
          "id": "gra",
          "criterion": "Grammatical Range and Accuracy (Đa dạng & Chính xác ngữ pháp)",
          "description": "Kết hợp thì quá khứ/hiện tại/giả định và câu phức mệnh đề quan hệ tự nhiên.",
          "checklist": [
            "Chia đúng thì quá khứ khi kể trải nghiệm ở Part 2",
            "Dùng cấu trúc so sánh, điều kiện hoặc nhượng bộ ở Part 3"
          ]
        },
        {
          "id": "pr",
          "criterion": "Pronunciation (Phát âm)",
          "description": "Rõ phụ âm cuối, nhấn đúng trọng âm từ khóa và ngữ điệu tự nhiên.",
          "checklist": [
            "Phát âm rõ âm cuối (-s, -ed, -t, -d)",
            "Ngắt nghỉ đúng cụm nghĩa, ngữ điệu lên xuống rõ ràng"
          ]
        }
      ]
    }
  },
  {
    "id": "33333333-3333-4333-8333-333333333308",
    "slug": "speaking-reading-books-culture",
    "skill": "speaking",
    "title": "Full Test 8: Reading Habits, Memorable Books & Literature",
    "subtitle": "Đủ 3 phần Part 1 • Part 2 (Cue Card) • Part 3 kèm ghi âm & tự đánh giá • Nguồn MIT",
    "description": "Bộ đề Speaking 3 phần kéo từ bộ đề mở Apurba94 (MIT): Thói quen đọc sách (Part 1), mô tả một cuốn sách thú vị bạn từng đọc (Part 2 Cue Card) và thảo luận văn hóa đọc trong kỷ nguyên số (Part 3).",
    "duration_minutes": 14,
    "difficulty": "Academic • Full 3 Parts",
    "is_sample": false,
    "order_index": 8,
    "content": {
      "kind": "speaking",
      "topic": "Reading Habits, Influential Books & Digital Culture",
      "parts": [
        {
          "partNumber": 1,
          "title": "Part 1: Introduction & Interview (Reading)",
          "instructions": "Trả lời tự nhiên từng câu hỏi trong khoảng 20–30 giây/câu (tổng 1 phút 30 giây).",
          "prepSeconds": 15,
          "speakSeconds": 90,
          "questions": [
            "Do you enjoy reading?",
            "What kinds of things do you usually read?",
            "Did you read a lot as a child?",
            "Do you prefer paper books or e-books?"
          ]
        },
        {
          "partNumber": 2,
          "title": "Part 2: Individual Long Turn (Cue Card)",
          "instructions": "Chuẩn bị dàn ý trong 60 giây, sau đó nói liên tục từ 1 đến 2 phút phủ hết mọi gợi ý.",
          "prepSeconds": 60,
          "speakSeconds": 120,
          "cueCard": {
            "topicLine": "Describe a book you have read that you found interesting.",
            "bullets": [
              "what the book was",
              "when you read it",
              "what it was about",
              "and explain why you found it interesting."
            ],
            "followUp": "Rounding-off question: Do you prefer reading printed books or e-books?"
          },
          "questions": [
            "Deliver a continuous 1–2 minute talk addressing every bullet point on the cue card."
          ]
        },
        {
          "partNumber": 3,
          "title": "Part 3: Two-Way Abstract Discussion",
          "instructions": "Phân tích mở rộng vấn đề ở góc độ xã hội và đưa ví dụ minh họa khách quan (khoảng 2 phút 30 giây).",
          "prepSeconds": 15,
          "speakSeconds": 150,
          "questions": [
            "Do people read less than they used to?",
            "What are the benefits of reading for children?",
            "Will printed books disappear in the future?"
          ]
        }
      ],
      "rubric": [
        {
          "id": "fc",
          "criterion": "Fluency and Coherence (Độ trôi chảy & Mạch lạc)",
          "description": "Duy trì nhịp nói tự nhiên, phát triển đủ ý và nối chuyển mạch lạc giữa các luận điểm.",
          "checklist": [
            "Trả lời trọn vẹn câu hỏi Part 1 khoảng 2–4 câu, không chỉ đáp Yes/No",
            "Part 2 duy trì nói liên tục 90–120 giây phủ hết 4 gạch đầu dòng Cue Card",
            "Mở rộng phân tích nguyên nhân – hệ quả – ví dụ xã hội ở Part 3"
          ]
        },
        {
          "id": "lr",
          "criterion": "Lexical Resource (Vốn từ vựng)",
          "description": "Dùng collocations đúng chủ đề, tránh lặp từ và diễn đạt sắc thái chính xác.",
          "checklist": [
            "Paraphrase đề bài ngay câu mở đầu thay vì đọc lại nguyên văn",
            "Sử dụng ít nhất 4–5 cụm từ tự nhiên đúng chủ đề"
          ]
        },
        {
          "id": "gra",
          "criterion": "Grammatical Range and Accuracy (Đa dạng & Chính xác ngữ pháp)",
          "description": "Kết hợp thì quá khứ/hiện tại/giả định và câu phức mệnh đề quan hệ tự nhiên.",
          "checklist": [
            "Chia đúng thì quá khứ khi kể trải nghiệm ở Part 2",
            "Dùng cấu trúc so sánh, điều kiện hoặc nhượng bộ ở Part 3"
          ]
        },
        {
          "id": "pr",
          "criterion": "Pronunciation (Phát âm)",
          "description": "Rõ phụ âm cuối, nhấn đúng trọng âm từ khóa và ngữ điệu tự nhiên.",
          "checklist": [
            "Phát âm rõ âm cuối (-s, -ed, -t, -d)",
            "Ngắt nghỉ đúng cụm nghĩa, ngữ điệu lên xuống rõ ràng"
          ]
        }
      ]
    }
  },
  {
    "id": "44444444-4444-4444-8444-444444444403",
    "slug": "writing-task1-global-renewable-regions-line",
    "skill": "writing",
    "title": "Task 1: Renewable Electricity Across Four World Regions (2000–2020)",
    "subtitle": "Biểu đồ đường (Line Graph) & bảng số liệu • Tối thiểu 150 từ (20 phút) • Nguồn CC-BY-4.0",
    "description": "Đề Task 1 kéo từ bộ dữ liệu mở LuchoBazz (CC-BY-4.0): Phân tích biểu đồ đường so sánh tỷ lệ điện tái tạo tại Châu Âu, Nam Mỹ, Bắc Mỹ và Châu Á trong hai thập kỷ 2000–2020.",
    "duration_minutes": 20,
    "difficulty": "Academic • Writing Task 1 (Line)",
    "is_sample": false,
    "order_index": 3,
    "content": {
      "kind": "writing",
      "taskType": "task1",
      "minWords": 150,
      "recommendedMinutes": 20,
      "prompt": "The line graph below shows the percentage of electricity generated from renewable sources in four world regions (Europe, South America, North America, and Asia) between 2000 and 2020.",
      "instruction": "Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
      "chartData": {
        "chartType": "line",
        "title": "Electricity Generation from Renewable Sources by Region (2000–2020)",
        "subtitle": "Percentage of total electricity produced from renewable sources",
        "unit": "%",
        "categories": [
          "2000",
          "2005",
          "2010",
          "2015",
          "2020"
        ],
        "maxValue": 50,
        "series": [
          {
            "name": "Europe",
            "color": "#2563eb",
            "values": [
              15,
              20,
              25,
              34,
              45
            ]
          },
          {
            "name": "South America",
            "color": "#0f766e",
            "values": [
              35,
              32,
              30,
              35,
              40
            ]
          },
          {
            "name": "North America",
            "color": "#dc2626",
            "values": [
              10,
              10,
              11,
              15,
              20
            ]
          },
          {
            "name": "Asia",
            "color": "#d97706",
            "values": [
              5,
              6,
              8,
              10,
              15
            ]
          }
        ],
        "tableTitle": "Bảng số liệu chi tiết tỷ trọng điện tái tạo theo khu vực (%)",
        "tableHeaders": [
          "Region",
          "2000",
          "2005",
          "2010",
          "2015",
          "2020"
        ],
        "tableRows": [
          [
            "Europe",
            15,
            20,
            25,
            34,
            45
          ],
          [
            "South America",
            35,
            32,
            30,
            35,
            40
          ],
          [
            "North America",
            10,
            10,
            11,
            15,
            20
          ],
          [
            "Asia",
            5,
            6,
            8,
            10,
            15
          ]
        ]
      },
      "sampleEssay": {
        "band": "Band 8.0 Reference Report (194 words)",
        "keyFeatures": [
          "Nêu rõ cả 4 khu vực đều tăng tỷ trọng điện tái tạo sau 20 năm, với châu Âu tăng mạnh nhất (gấp ba từ 15% lên 45%).",
          "Nhấn mạnh điểm giao cắt quan trọng: châu Âu vượt qua Nam Mỹ sau năm 2015 để vươn lên vị trí số 1.",
          "Mô tả chính xác nhịp giảm nhẹ rồi phục hồi của Nam Mỹ (35% → 30% → 40%) và giai đoạn đi ngang 2000–2010 của Bắc Mỹ."
        ],
        "paragraphs": [
          "The line graph and table track changes in the share of total electricity produced from renewable energy across Europe, South America, North America, and Asia over the twenty-year period from 2000 to 2020.",
          "Overall, all four regions ended the period with higher proportions of renewable electricity than at the start, with Europe registering the most dramatic expansion. Notably, Europe overtook South America in the final five years to become the leading region, whereas North America and Asia consistently trailed behind at substantially lower levels.",
          "In 2000, South America stood well ahead of its counterparts at 35%, more than double Europe’s figure of 15%. Over the following decade, however, South America experienced a mild decline, dipping to 30% in 2010 before rebounding to 35% in 2015 and reaching 40% by 2020. By contrast, Europe climbed steadily to 25% in 2010 and then accelerated sharply to 34% in 2015 and 45% in 2020, tripling its initial share.",
          "Meanwhile, North America remained largely stagnant between 2000 and 2010 at around 10% to 11%, after which it rose steadily to 20% by 2020. Asia began as the lowest producer at just 5%, progressed slowly to 10% in 2015, and picked up pace to finish at 15%."
        ]
      },
      "rubric": [
        {
          "id": "ta",
          "criterion": "Task Achievement (Hoàn thành yêu cầu bài)",
          "description": "Đạt tối thiểu 150 từ, có Overview súc tích tóm tắt xu hướng chính và dẫn chứng số liệu chính xác.",
          "checklist": [
            "Đạt từ 150 từ trở lên, không suy diễn nguyên nhân ngoài biểu đồ",
            "Có Overview rõ ràng nêu xu hướng chung và điểm cao nhất/thấp nhất/giao cắt",
            "Chọn lọc và đối chiếu số liệu then chốt chính xác theo đơn vị biểu đồ"
          ]
        },
        {
          "id": "cc",
          "criterion": "Coherence and Cohesion (Mạch lạc & Liên kết)",
          "description": "Chia 4 đoạn rõ ràng (Intro – Overview – Body 1 – Body 2) và gom nhóm thông minh.",
          "checklist": [
            "Gom nhóm số liệu logic theo xu hướng thay vì liệt kê từng điểm rời rạc",
            "Dùng từ nối đối chiếu tự nhiên (By contrast, Meanwhile, Whereas, Respectively)"
          ]
        },
        {
          "id": "lr",
          "criterion": "Lexical Resource (Vốn từ vựng mô tả số liệu)",
          "description": "Đa dạng cách diễn đạt xu hướng tăng/giảm/đi ngang và tỷ lệ phần trăm.",
          "checklist": [
            "Paraphrase đề bài tự nhiên trong câu mở bài",
            "Phân biệt chính xác \"percent\" và \"percentage points\""
          ]
        },
        {
          "id": "gra",
          "criterion": "Grammatical Range and Accuracy (Ngữ pháp)",
          "description": "Kiểm soát thì quá khứ nhất quán, kết hợp câu phức và cụm phân từ.",
          "checklist": [
            "Chia thì quá khứ nhất quán cho các mốc thời gian trong quá khứ",
            "Sử dụng linh hoạt mệnh đề quan hệ, cụm phân từ và cấu trúc so sánh"
          ]
        }
      ]
    }
  },
  {
    "id": "44444444-4444-4444-8444-444444444404",
    "slug": "writing-task1-england-wales-housing-tenure",
    "skill": "writing",
    "title": "Task 1: Owned vs. Rented Accommodation in England & Wales (1918–2011)",
    "subtitle": "Biểu đồ đường (Line Graph) lịch sử nhà ở • Tối thiểu 150 từ (20 phút) • Nguồn MIT",
    "description": "Đề Task 1 kéo từ open-lingua/ielts-mastery-hub (MIT): Phân tích sự đảo chiều kéo dài gần một thế kỷ giữa tỷ lệ hộ gia đình sở hữu nhà và thuê nhà tại Anh và xứ Wales.",
    "duration_minutes": 20,
    "difficulty": "Academic • Writing Task 1 (Line)",
    "is_sample": false,
    "order_index": 4,
    "content": {
      "kind": "writing",
      "taskType": "task1",
      "minWords": 150,
      "recommendedMinutes": 20,
      "prompt": "The line graph and table below show the percentage of households in owned and rented accommodation in England and Wales between 1918 and 2011.",
      "instruction": "Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
      "chartData": {
        "chartType": "line",
        "title": "Households in Owned vs. Rented Accommodation — England & Wales (1918–2011)",
        "subtitle": "Percentage of total households by housing tenure",
        "unit": "%",
        "categories": [
          "1918",
          "1939",
          "1953",
          "1961",
          "1971",
          "1981",
          "1991",
          "2001",
          "2011"
        ],
        "maxValue": 90,
        "series": [
          {
            "name": "Owned (%)",
            "color": "#0f766e",
            "values": [
              23,
              32,
              32,
              42,
              50,
              60,
              68,
              69,
              64
            ]
          },
          {
            "name": "Rented (%)",
            "color": "#64748b",
            "values": [
              77,
              68,
              68,
              58,
              50,
              40,
              32,
              31,
              36
            ]
          }
        ],
        "tableTitle": "Bảng tỷ lệ hộ gia đình sở hữu và thuê nhà tại Anh & xứ Wales (%)",
        "tableHeaders": [
          "Year",
          "Owned (%)",
          "Rented (%)"
        ],
        "tableRows": [
          [
            "1918",
            23,
            77
          ],
          [
            "1939",
            32,
            68
          ],
          [
            "1953",
            32,
            68
          ],
          [
            "1961",
            42,
            58
          ],
          [
            "1971",
            50,
            50
          ],
          [
            "1981",
            60,
            40
          ],
          [
            "1991",
            68,
            32
          ],
          [
            "2001",
            69,
            31
          ],
          [
            "2011",
            64,
            36
          ]
        ]
      },
      "sampleEssay": {
        "band": "Band 8.0 Reference Report (191 words)",
        "keyFeatures": [
          "Làm rõ sự đảo chiều gần như đối xứng hoàn toàn giữa sở hữu nhà và thuê nhà trong 93 năm.",
          "Nêu đúng 3 mốc bản lề: giai đoạn chững 1939–1953, điểm giao cân bằng 50%–50% năm 1971, đỉnh 69% năm 2001 và nhịp giảm đầu tiên năm 2011.",
          "Sử dụng linh hoạt từ vựng chuyên ngành: housing tenure, reached parity, drawing level with, rebounding to."
        ],
        "paragraphs": [
          "The line graph and table illustrate changes in the proportion of households living in owned versus rented accommodation in England and Wales over a 93-year period from 1918 to 2011.",
          "Overall, housing tenure underwent a dramatic reversal across the twentieth century, with homeownership climbing steadily from a small minority to a clear majority before declining slightly at the end of the timeframe. The two categories reached parity in 1971, while homeownership peaked thirty years later in 2001.",
          "In 1918, renting dominated the housing landscape, accounting for 77% of households compared with just 23% who owned their homes. Ownership rose to 32% by 1939 and remained completely unchanged through 1953, leaving rented housing at 68%. Thereafter, homeownership expanded rapidly, climbing ten percentage points to 42% in 1961 and drawing level with renting at exactly 50% each in 1971.",
          "During the next two decades, owned accommodation surged past renting, reaching 60% in 1981 and 68% in 1991, before peaking at 69% in 2001 when renting hit its lowest point of 31%. In the final decade, however, this long-standing trend reversed for the first time, with homeownership falling to 64% and renting rebounding to 36% by 2011."
        ]
      },
      "rubric": [
        {
          "id": "ta",
          "criterion": "Task Achievement (Hoàn thành yêu cầu bài)",
          "description": "Đạt tối thiểu 150 từ, có Overview súc tích tóm tắt xu hướng chính và dẫn chứng số liệu chính xác.",
          "checklist": [
            "Đạt từ 150 từ trở lên, không suy diễn nguyên nhân ngoài biểu đồ",
            "Có Overview rõ ràng nêu xu hướng chung và điểm cao nhất/thấp nhất/giao cắt",
            "Chọn lọc và đối chiếu số liệu then chốt chính xác theo đơn vị biểu đồ"
          ]
        },
        {
          "id": "cc",
          "criterion": "Coherence and Cohesion (Mạch lạc & Liên kết)",
          "description": "Chia 4 đoạn rõ ràng (Intro – Overview – Body 1 – Body 2) và gom nhóm thông minh.",
          "checklist": [
            "Gom nhóm số liệu logic theo xu hướng thay vì liệt kê từng điểm rời rạc",
            "Dùng từ nối đối chiếu tự nhiên (By contrast, Meanwhile, Whereas, Respectively)"
          ]
        },
        {
          "id": "lr",
          "criterion": "Lexical Resource (Vốn từ vựng mô tả số liệu)",
          "description": "Đa dạng cách diễn đạt xu hướng tăng/giảm/đi ngang và tỷ lệ phần trăm.",
          "checklist": [
            "Paraphrase đề bài tự nhiên trong câu mở bài",
            "Phân biệt chính xác \"percent\" và \"percentage points\""
          ]
        },
        {
          "id": "gra",
          "criterion": "Grammatical Range and Accuracy (Ngữ pháp)",
          "description": "Kiểm soát thì quá khứ nhất quán, kết hợp câu phức và cụm phân từ.",
          "checklist": [
            "Chia thì quá khứ nhất quán cho các mốc thời gian trong quá khứ",
            "Sử dụng linh hoạt mệnh đề quan hệ, cụm phân từ và cấu trúc so sánh"
          ]
        }
      ]
    }
  },
  {
    "id": "44444444-4444-4444-8444-444444444405",
    "slug": "writing-task2-free-university-education",
    "skill": "writing",
    "title": "Task 2: Should University Education Be Free for All Students?",
    "subtitle": "Bài luận Agree / Disagree chủ đề Giáo dục • Tối thiểu 250 từ (40 phút) • Nguồn MIT",
    "description": "Đề Writing Task 2 kéo từ bộ đề mở Apurba94 (MIT): Phân tích lợi ích bình đẳng cơ hội của miễn học phí đại học so với áp lực ngân sách công và đề xuất chính sách cân bằng.",
    "duration_minutes": 40,
    "difficulty": "Academic • Writing Task 2",
    "is_sample": false,
    "order_index": 5,
    "content": {
      "kind": "writing",
      "taskType": "task2",
      "minWords": 250,
      "recommendedMinutes": 40,
      "prompt": "Some people believe that university education should be free for all students. To what extent do you agree or disagree?",
      "instruction": "Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
      "sampleEssay": {
        "band": "Band 8.0 Reference Essay (290 words)",
        "keyFeatures": [
          "Trả lời trực diện câu hỏi \"To what extent\" với lập trường rõ ràng (đồng ý một phần: miễn phí theo thu nhập/học bổng thay vì cào bằng toàn bộ).",
          "Cân bằng giữa lập luận công bằng xã hội – phát triển nhân lực và giới hạn ngân sách công – chất lượng đào tạo.",
          "Collocations học thuật chuẩn: social mobility, upward economic ladder, regressive subsidy, means-tested grants."
        ],
        "paragraphs": [
          "Whether higher education should be funded entirely by the state remains a fiercely contested policy question. While eliminating university tuition altogether is often championed as a catalyst for equality, I believe that universal free tuition is fiscally unsustainable and that targeted financial support for disadvantaged students is a fairer alternative.",
          "Undeniably, removing tuition fees lowers barriers to social mobility. Talented young people from low-income households are frequently deterred from pursuing demanding degrees such as medicine or engineering out of fear of lifelong debt. Countries like Germany and Norway demonstrate that publicly funded universities can cultivate a highly skilled workforce, expand innovation, and boost long-term tax revenues as graduates enter specialised professions.",
          "Nevertheless, making university free for every student regardless of family wealth carries hidden inequities and financial strain. Because higher education is funded through general taxation, universal free tuition can paradoxically act as a regressive subsidy in which working-class taxpayers who never attend university help finance degrees for affluent families. Furthermore, when public budgets tighten, fully state-funded institutions often struggle with overcrowded lecture halls, outdated laboratories, and underpaid faculty. A means-tested model—combining full scholarships for low-income students with income-contingent loans for wealthier graduates—preserves open access while protecting academic quality and freeing public funds for primary schools and vocational training.",
          "In conclusion, although no capable student should be excluded from university due to poverty, blanket tuition abolition is neither the most equitable nor the most practical policy. Governments can achieve stronger social and economic outcomes by directing free education specifically toward those who genuinely need financial assistance."
        ]
      },
      "rubric": [
        {
          "id": "tr",
          "criterion": "Task Response (Đáp ứng yêu cầu đề bài)",
          "description": "Đạt tối thiểu 250 từ, trả lời trực diện câu hỏi đề bài với lập trường nhất quán và ví dụ thuyết phục.",
          "checklist": [
            "Đạt từ 250 từ trở lên và bám sát trọng tâm câu hỏi",
            "Lập trường rõ ràng ngay từ Mở bài đến Kết luận",
            "Mỗi luận điểm đều có giải thích nguyên nhân – hệ quả và ví dụ cụ thể"
          ]
        },
        {
          "id": "cc",
          "criterion": "Coherence and Cohesion (Mạch lạc & Liên kết)",
          "description": "Mỗi đoạn thân bài tập trung 1 trục ý rõ ràng, mở đầu bằng Topic Sentence.",
          "checklist": [
            "Bố cục 4 đoạn cân đối (Introduction – Body 1 – Body 2 – Conclusion)",
            "Dùng phép quy chiếu và liên từ tự nhiên, không lạm dụng khuôn mẫu cứng nhắc"
          ]
        },
        {
          "id": "lr",
          "criterion": "Lexical Resource (Vốn từ vựng học thuật)",
          "description": "Dùng từ vựng chuyên chủ đề và collocations học thuật chính xác.",
          "checklist": [
            "Tránh văn phong khẩu ngữ và từ vựng lặp lại đơn điệu",
            "Dùng chính xác các collocations học thuật đúng ngữ cảnh"
          ]
        },
        {
          "id": "gra",
          "criterion": "Grammatical Range and Accuracy (Ngữ pháp)",
          "description": "Đa dạng cấu trúc câu phức (nhượng bộ, điều kiện, mệnh đề quan hệ) với độ chính xác cao.",
          "checklist": [
            "Kết hợp câu đơn ngắn nhấn mạnh và câu phức triển khai ý",
            "Kiểm soát chính xác sự hòa hợp chủ – vị, mạo từ và dấu câu"
          ]
        }
      ]
    }
  },
  {
    "id": "44444444-4444-4444-8444-444444444406",
    "slug": "writing-task2-sugar-tax-public-health",
    "skill": "writing",
    "title": "Task 2: Taxing Unhealthy Foods to Improve Public Health",
    "subtitle": "Bài luận Agree / Disagree chủ đề Y tế công cộng • Tối thiểu 250 từ (40 phút) • Nguồn MIT",
    "description": "Đề Writing Task 2 kéo từ bộ đề mở Apurba94 (MIT): Đánh giá hiệu quả của chính sách đánh thuế thực phẩm không lành mạnh và đồ uống có đường đối với sức khỏe cộng đồng.",
    "duration_minutes": 40,
    "difficulty": "Academic • Writing Task 2",
    "is_sample": false,
    "order_index": 6,
    "content": {
      "kind": "writing",
      "taskType": "task2",
      "minWords": 250,
      "recommendedMinutes": 40,
      "prompt": "The government should tax unhealthy foods such as sugary drinks to improve public health. To what extent do you agree or disagree?",
      "instruction": "Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
      "sampleEssay": {
        "band": "Band 8.0 Reference Essay (292 words)",
        "keyFeatures": [
          "Lập trường rõ ràng ủng hộ thuế đường như một công cụ thúc đẩy nhà sản xuất cải tiến công thức, kết hợp trợ giá thực phẩm lành mạnh.",
          "Đưa dẫn chứng thực tế thuyết phục (UK Soft Drinks Industry Levy) để chứng minh cơ chế reformulation.",
          "Từ vựng học thuật chủ đề y tế công cộng sắc nét: diet-related illnesses, product reformulation, healthcare expenditure, price-sensitive consumers."
        ],
        "paragraphs": [
          "Rising rates of obesity, type 2 diabetes, and cardiovascular disease have prompted many governments to consider taxing sugary beverages and ultra-processed foods. Although taxation alone cannot transform national eating habits overnight, I largely agree that targeted levies on unhealthy products are a justified and effective public health measure, especially when paired with subsidies for nutritious alternatives.",
          "The strongest argument in favour of health taxes lies in their dual impact on both consumers and manufacturers. Higher retail prices nudge price-sensitive shoppers away from sugar-laden drinks, much as tobacco duties dramatically curtailed smoking over recent decades. Equally significant is corporate behaviour: following the introduction of the United Kingdom’s Soft Drinks Industry Levy, numerous beverage companies voluntarily reduced sugar content across their product lines to avoid higher tax brackets. Moreover, revenue collected from such taxes can help offset escalating public healthcare expenditure caused by diet-related illnesses.",
          "Critics contend that food taxes unfairly burden lower-income households, who spend a larger share of their earnings on groceries and may lack access to affordable fresh produce. This concern is valid, which is why fiscal penalties must not operate in isolation. If governments reinvest sugar-tax proceeds directly into subsidising fruit and vegetables, improving school meals, and enforcing clear front-of-pack nutritional labelling, low-income families gain healthier, cheaper choices rather than merely facing higher checkout bills.",
          "In conclusion, taxing sugary drinks and heavily processed foods is a practical way to curb excess sugar intake and incentivise industry reformulation. Provided the revenue is used to make nutritious food more accessible and affordable, such taxes can deliver substantial long-term gains for public health."
        ]
      },
      "rubric": [
        {
          "id": "tr",
          "criterion": "Task Response (Đáp ứng yêu cầu đề bài)",
          "description": "Đạt tối thiểu 250 từ, trả lời trực diện câu hỏi đề bài với lập trường nhất quán và ví dụ thuyết phục.",
          "checklist": [
            "Đạt từ 250 từ trở lên và bám sát trọng tâm câu hỏi",
            "Lập trường rõ ràng ngay từ Mở bài đến Kết luận",
            "Mỗi luận điểm đều có giải thích nguyên nhân – hệ quả và ví dụ cụ thể"
          ]
        },
        {
          "id": "cc",
          "criterion": "Coherence and Cohesion (Mạch lạc & Liên kết)",
          "description": "Mỗi đoạn thân bài tập trung 1 trục ý rõ ràng, mở đầu bằng Topic Sentence.",
          "checklist": [
            "Bố cục 4 đoạn cân đối (Introduction – Body 1 – Body 2 – Conclusion)",
            "Dùng phép quy chiếu và liên từ tự nhiên, không lạm dụng khuôn mẫu cứng nhắc"
          ]
        },
        {
          "id": "lr",
          "criterion": "Lexical Resource (Vốn từ vựng học thuật)",
          "description": "Dùng từ vựng chuyên chủ đề và collocations học thuật chính xác.",
          "checklist": [
            "Tránh văn phong khẩu ngữ và từ vựng lặp lại đơn điệu",
            "Dùng chính xác các collocations học thuật đúng ngữ cảnh"
          ]
        },
        {
          "id": "gra",
          "criterion": "Grammatical Range and Accuracy (Ngữ pháp)",
          "description": "Đa dạng cấu trúc câu phức (nhượng bộ, điều kiện, mệnh đề quan hệ) với độ chính xác cao.",
          "checklist": [
            "Kết hợp câu đơn ngắn nhấn mạnh và câu phức triển khai ý",
            "Kiểm soát chính xác sự hòa hợp chủ – vị, mạo từ và dấu câu"
          ]
        }
      ]
    }
  }
];
