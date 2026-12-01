import type { MockReadingPassage } from './types';

export const MOCK_TEST_4_READING_PASSAGES: MockReadingPassage[] = [
  {
    "passageNumber": 1,
    "title": "Passage 1: The Development of the London Underground",
    "subtitle": "From Charles Pearson’s cut-and-cover trenches and Greathead’s shield to electrification and the Elizabeth line",
    "paragraphs": [
      {
        "id": "A",
        "text": "By the mid-19th century, London was experiencing unprecedented demographic growth, making it the largest city in the world. This rapid expansion brought immense wealth, but it also resulted in severe traffic congestion. The streets were choked with horse-drawn omnibuses, carts, and pedestrians, leading to near-paralysis of the city’s transport network. Charles Pearson, a visionary City of London solicitor, recognized that a radical solution was necessary. In 1845, he proposed the construction of an underground railway to link the mainline railway termini and clear the slums. Though initially met with skepticism and mocked by the press, Pearson’s relentless campaigning eventually secured parliamentary approval and the necessary funding from private investors."
      },
      {
        "id": "B",
        "text": "The first underground line, the Metropolitan Railway, opened in January 1863. It was a marvel of Victorian engineering, built using a technique known as \"cut-and-cover.\" This involved digging a massive trench along the route of existing streets, constructing brick walls and a vaulted roof, and then restoring the road surface above. While effective, the cut-and-cover method caused immense disruption. Hundreds of buildings were demolished, and local businesses suffered heavily during the construction phase. Despite these challenges, the railway was an instant success, carrying 38,000 passengers on its opening day in wooden carriages pulled by steam locomotives."
      },
      {
        "id": "C",
        "text": "The use of steam engines underground, however, created significant environmental problems. Despite the installation of ventilation shafts, the tunnels were constantly filled with dense, sulfurous smoke, which blackened the stations and occasionally caused passengers to choke. It was clear that a new approach was needed. The solution arrived in the 1890s with the invention of the Greathead tunneling shield by engineer James Henry Greathead. This cylindrical steel shield allowed workers to excavate deep underground without disturbing the surface, paving the way for the \"deep-level tube\" lines."
      },
      {
        "id": "D",
        "text": "These new tube lines were smaller in diameter and naturally suited to electric traction, which eliminated the smoke problem entirely. The City and South London Railway, opening in 1890, was the first deep-level, electrically operated railway in the world. However, the early tube network was chaotic, operated by several competing private companies. It wasn’t until the early 1900s that American financier Charles Yerkes managed to unify most of the separate lines under a single corporate umbrella, the Underground Electric Railways Company of London (UERL). Yerkes orchestrated the electrification of the older steam lines and funded the rapid expansion of the tube network into the growing suburbs."
      },
      {
        "id": "E",
        "text": "During the Second World War, the London Underground took on an entirely new and unexpected role. As the Blitz devastated the capital, hundreds of thousands of Londoners sought refuge from aerial bombardment by sleeping on the platforms and tracks of the deep-level stations. The government, initially opposed to the idea due to fears of disease and panic, eventually formalized the arrangement, providing bunk beds, chemical toilets, and even library services underground."
      },
      {
        "id": "F",
        "text": "Today, the London Underground remains a vital artery of the city, handling over a billion passenger journeys annually. While modern infrastructure projects like the Elizabeth line have transformed travel times across the capital, the foundational engineering of Pearson, Greathead, and Yerkes continues to underpin one of the most famous transit systems in the world."
      }
    ],
    "groups": [
      {
        "id": "m4-r-p1-g1",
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
            "id": "m4-r-1",
            "number": 1,
            "prompt": "Charles Pearson personally provided all the funding for the Metropolitan Railway.",
            "answer": "FALSE",
            "explanation": "Đoạn A nêu thông tin trái ngược trực tiếp với câu đề: \"Though initially met with skepticism and mocked by the press, Pearson’s relentless campaigning eventually secured parliamentary approval and the necessary funding...\".",
            "keywords": [
              "charles",
              "pearson",
              "personally",
              "provided"
            ],
            "evidence": {
              "ref": "A",
              "quote": "Though initially met with skepticism and mocked by the press, Pearson’s relentless campaigning eventually secured parliamentary approval and the necessary funding from private investors."
            }
          },
          {
            "id": "m4-r-2",
            "number": 2,
            "prompt": "The cut-and-cover construction method severely disrupted street-level businesses.",
            "answer": "TRUE",
            "explanation": "Đoạn B xác nhận trực tiếp nội dung nhận định này: \"While effective, the cut-and-cover method caused immense disruption.\".",
            "keywords": [
              "cut-and-cover",
              "construction",
              "method",
              "severely"
            ],
            "evidence": {
              "ref": "B",
              "quote": "While effective, the cut-and-cover method caused immense disruption."
            }
          },
          {
            "id": "m4-r-3",
            "number": 3,
            "prompt": "The first deep-level tube line was financially successful in its opening year.",
            "answer": "NOT GIVEN",
            "explanation": "Đoạn D đề cập bối cảnh liên quan (\"The City and South London Railway, opening in 1890, was the first deep-level, electrically operated railway in the world.\") nhưng không hề xác nhận hay phủ nhận chi tiết so sánh/khẳng định trong câu hỏi, nên đáp án là NOT GIVEN.",
            "keywords": [
              "first",
              "deep-level",
              "tube",
              "line"
            ],
            "evidence": {
              "ref": "D",
              "quote": "The City and South London Railway, opening in 1890, was the first deep-level, electrically operated railway in the world."
            }
          },
          {
            "id": "m4-r-4",
            "number": 4,
            "prompt": "The British government immediately encouraged citizens to use the Underground as air-raid shelters.",
            "answer": "FALSE",
            "explanation": "Đoạn C nêu thông tin trái ngược trực tiếp với câu đề: \"The use of steam engines underground, however, created significant environmental problems.\".",
            "keywords": [
              "british",
              "government",
              "immediately",
              "encouraged"
            ],
            "evidence": {
              "ref": "C",
              "quote": "The use of steam engines underground, however, created significant environmental problems."
            }
          }
        ]
      },
      {
        "id": "m4-r-p1-g2",
        "type": "fill",
        "title": "Questions 5–9: Table / Notes Completion",
        "instructions": "Complete the table below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
        "tip": "Quét nhanh các mốc thời gian, tên riêng hoặc thuật ngữ ở cột đầu để định vị chính xác đoạn chứa thông tin, sau đó lấy đúng từ nguyên bản trong bài theo đúng giới hạn từ.",
        "questions": [
          {
            "id": "m4-r-5",
            "number": 5,
            "prompt": "1863 — Metropolitan Railway opens: carried ________ passengers on its opening day.",
            "answer": "38,000",
            "accepted": [
              "38000",
              "38,000 passengers",
              "38000 passengers"
            ],
            "explanation": "Thông tin cần điền là \"38,000\", xuất hiện trực tiếp trong Đoạn B: \"Despite these challenges, the railway was an instant success, carrying 38,000 passengers on its opening day in wooden carriages pulled by steam locomotives.\".",
            "keywords": [
              "1863",
              "metropolitan",
              "railway",
              "opens"
            ],
            "evidence": {
              "ref": "B",
              "quote": "Despite these challenges, the railway was an instant success, carrying 38,000 passengers on its opening day in wooden carriages pulled by steam locomotives."
            }
          },
          {
            "id": "m4-r-6",
            "number": 6,
            "prompt": "1840s — Charles Pearson’s proposal — Aimed to address severe ________",
            "answer": "traffic congestion",
            "explanation": "Thông tin cần điền là \"traffic congestion\", xuất hiện trực tiếp trong Đoạn A: \"This rapid expansion brought immense wealth, but it also resulted in severe traffic congestion.\".",
            "keywords": [
              "1840s",
              "charles",
              "pearson",
              "proposal"
            ],
            "evidence": {
              "ref": "A",
              "quote": "This rapid expansion brought immense wealth, but it also resulted in severe traffic congestion."
            }
          },
          {
            "id": "m4-r-7",
            "number": 7,
            "prompt": "1863 — Metropolitan Railway opens — Used the ________ method",
            "answer": "cut-and-cover",
            "explanation": "Thông tin cần điền là \"cut-and-cover\", xuất hiện trực tiếp trong Đoạn B: \"While effective, the cut-and-cover method caused immense disruption.\".",
            "keywords": [
              "1863",
              "metropolitan",
              "railway",
              "opens"
            ],
            "evidence": {
              "ref": "B",
              "quote": "While effective, the cut-and-cover method caused immense disruption."
            }
          },
          {
            "id": "m4-r-8",
            "number": 8,
            "prompt": "1890s — Invention of the ________ shield — Allowed for deep-level lines",
            "answer": "tunneling",
            "explanation": "Thông tin cần điền là \"tunneling\", xuất hiện trực tiếp trong Đoạn C: \"The solution arrived in the 1890s with the invention of the Greathead tunneling shield by engineer James Henry Greathead.\".",
            "keywords": [
              "1890s",
              "invention",
              "shield",
              "allowed"
            ],
            "evidence": {
              "ref": "C",
              "quote": "The solution arrived in the 1890s with the invention of the Greathead tunneling shield by engineer James Henry Greathead."
            }
          },
          {
            "id": "m4-r-9",
            "number": 9,
            "prompt": "1900s — Investment by Charles Yerkes — Led to network unity and ________",
            "answer": "electrification",
            "explanation": "Thông tin cần điền là \"electrification\", xuất hiện trực tiếp trong Đoạn D: \"Yerkes orchestrated the electrification of the older steam lines and funded the rapid expansion of the tube network into the growing suburbs.\".",
            "keywords": [
              "1900s",
              "investment",
              "charles",
              "yerkes"
            ],
            "evidence": {
              "ref": "D",
              "quote": "Yerkes orchestrated the electrification of the older steam lines and funded the rapid expansion of the tube network into the growing suburbs."
            }
          }
        ]
      },
      {
        "id": "m4-r-p1-g3",
        "type": "fill",
        "title": "Questions 10–13: Short-Answer Questions",
        "instructions": "Answer the questions below. Choose NO MORE THAN THREE WORDS from the passage for each answer.",
        "tip": "Xác định từ để hỏi (What, Which, Who, When) để biết chính xác loại danh từ cần tìm, giữ nguyên chính tả (kể cả số ít/số nhiều) như văn bản gốc.",
        "questions": [
          {
            "id": "m4-r-10",
            "number": 10,
            "prompt": "What source of power was used for the locomotives on the opening day in 1863?",
            "answer": "steam",
            "accepted": [
              "steam engines"
            ],
            "explanation": "Thông tin cần điền là \"steam\", xuất hiện trực tiếp trong Đoạn C: \"The use of steam engines underground, however, created significant environmental problems.\".",
            "keywords": [
              "source",
              "power",
              "used",
              "locomotives"
            ],
            "evidence": {
              "ref": "C",
              "quote": "The use of steam engines underground, however, created significant environmental problems."
            }
          },
          {
            "id": "m4-r-11",
            "number": 11,
            "prompt": "What was installed in the early tunnels in an attempt to alleviate the smoke problem?",
            "answer": "ventilation shafts",
            "explanation": "Thông tin cần điền là \"ventilation shafts\", xuất hiện trực tiếp trong Đoạn C: \"Despite the installation of ventilation shafts, the tunnels were constantly filled with dense, sulfurous smoke, which blackened the stations and occasionally caus...\".",
            "keywords": [
              "installed",
              "early",
              "tunnels",
              "attempt"
            ],
            "evidence": {
              "ref": "C",
              "quote": "Despite the installation of ventilation shafts, the tunnels were constantly filled with dense, sulfurous smoke, which blackened the stations and occasionally caused passengers to choke."
            }
          },
          {
            "id": "m4-r-12",
            "number": 12,
            "prompt": "What primary alternative function did underground stations serve during the Blitz?",
            "answer": "air-raid shelters",
            "accepted": [
              "refuge"
            ],
            "explanation": "Thông tin cần điền là \"air-raid shelters\", xuất hiện trực tiếp trong Đoạn E: \"As the Blitz devastated the capital, hundreds of thousands of Londoners sought refuge from aerial bombardment by sleeping on the platforms and tracks of the deep-...\".",
            "keywords": [
              "primary",
              "alternative",
              "function",
              "underground"
            ],
            "evidence": {
              "ref": "E",
              "quote": "As the Blitz devastated the capital, hundreds of thousands of Londoners sought refuge from aerial bombardment by sleeping on the platforms and tracks of the deep-level stations."
            }
          },
          {
            "id": "m4-r-13",
            "number": 13,
            "prompt": "Which contemporary infrastructure project has notably transformed travel times in London?",
            "answer": "Elizabeth line",
            "accepted": [
              "the Elizabeth line"
            ],
            "explanation": "Thông tin cần điền là \"Elizabeth line\", xuất hiện trực tiếp trong Đoạn F: \"While modern infrastructure projects like the Elizabeth line have transformed travel times across the capital, the foundational engineering of Pearson, Greathead,...\".",
            "keywords": [
              "contemporary",
              "infrastructure",
              "project",
              "notably"
            ],
            "evidence": {
              "ref": "F",
              "quote": "While modern infrastructure projects like the Elizabeth line have transformed travel times across the capital, the foundational engineering of Pearson, Greathead, and Yerkes continues to underpin one of the most famous transit systems in the world."
            }
          }
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "demographic growth",
        "definition": "sự gia tăng dân số",
        "phonetic": "/ˌdeməˈɡræfɪk ɡrəʊθ/",
        "example": "Mid-19th-century London experienced unprecedented demographic growth."
      },
      {
        "term": "cut-and-cover",
        "definition": "kỹ thuật đào hào mở rồi lấp mặt đường làm đường hầm",
        "phonetic": "/kʌt ænd ˈkʌvə/",
        "example": "The cut-and-cover method severely disrupted street-level commerce."
      },
      {
        "term": "ventilation shaft",
        "definition": "giếng thông gió đường hầm",
        "phonetic": "/ˌventɪˈleɪʃən ʃɑːft/",
        "example": "Early steam tunnels required ventilation shafts to disperse sulfurous smoke."
      },
      {
        "term": "tunneling shield",
        "definition": "khiên đào hầm sâu bằng thép hình trụ",
        "phonetic": "/ˈtʌnəlɪŋ ʃiːld/",
        "example": "The Greathead tunneling shield enabled deep-level tube lines without disturbing surface roads."
      },
      {
        "term": "electrification",
        "definition": "điện khí hóa hệ thống đường sắt",
        "phonetic": "/ɪˌlektrɪfɪˈkeɪʃən/",
        "example": "Charles Yerkes orchestrated the electrification of older steam lines."
      }
    ]
  },
  {
    "passageNumber": 2,
    "title": "Passage 2: The Architecture of Sound: Acoustics in Concert Halls",
    "subtitle": "How reverberation time, shoebox vs. vineyard geometry, and perceptual psychology shape concert hall acoustics",
    "paragraphs": [
      {
        "id": "A",
        "text": "Until the late 19th century, the acoustic success of a concert hall was largely a matter of architectural luck. Builders relied on intuition and imitation of existing successful venues. The scientific study of room acoustics only began in earnest in 1895 when Wallace Clement Sabine, a physics professor at Harvard University, was asked to fix the terrible acoustics of the Fogg Art Museum's lecture hall. Through rigorous experimentation using organ pipes and stopwatches, Sabine discovered that the duration a sound lingers in a room—which he termed \"reverberation time\"—is mathematically related to the room's volume and the sound-absorbing properties of its surfaces."
      },
      {
        "id": "B",
        "text": "Reverberation time (RT) quickly became the foundational metric of acoustic design. The optimal RT depends entirely on the purpose of the space. For spoken word or rapid, intricate chamber music, a short RT (around 1 to 1.5 seconds) is preferred to maintain clarity, ensuring that rapid notes do not bleed into one another. Conversely, large symphonic works, such as those by Wagner or Mahler, benefit from a longer RT (around 2 to 2.2 seconds). This extended decay allows the sounds of dozens of instruments to blend into a rich, immersive sonic wash, giving the music a sense of warmth and grandeur."
      },
      {
        "id": "C",
        "text": "Historically, the most consistently praised concert halls—such as the Musikverein in Vienna and the Concertgebouw in Amsterdam—share a common architectural shape: the \"shoebox.\" Characterized by a rectangular floor plan, high ceilings, and narrow width, the shoebox design naturally creates excellent acoustic conditions. Its secret lies in \"lateral reflections.\" Because the side walls are relatively close together, sound waves reflecting off them reach the listener’s ears from the sides just milliseconds after the direct sound from the stage. These lateral reflections are interpreted by the human brain as a sense of spaciousness and envelopment, making the listener feel surrounded by the music."
      },
      {
        "id": "D",
        "text": "Despite the proven reliability of the shoebox, the mid-20th century saw a shift toward \"vineyard\" style halls, pioneered by Hans Scharoun’s Berlin Philharmonie in 1963. In a vineyard hall, the seating is divided into steep terraces surrounding the stage on all sides. This design was driven primarily by a desire for visual intimacy and democratic seating, bringing the audience closer to the performers. However, the lack of parallel side walls removes the natural lateral reflections found in shoebox halls. To compensate, acousticians must intricately design the terraced walls and suspend reflective panels from the ceiling to artificially direct sound outward to the audience."
      },
      {
        "id": "E",
        "text": "Modern acousticians no longer rely on guesswork. Before a single brick is laid, contemporary concert halls undergo rigorous virtual and physical testing. Engineers use advanced computer software to trace the path of thousands of simulated sound rays, calculating how they bounce, scatter, and decay. Furthermore, highly detailed physical scale models are built (often at a 1:10 scale) and filled with nitrogen gas to correct for sound wave scaling. By recording miniature sound sources inside these models, acousticians can use a process called \"auralization\" to listen to what the finished hall will sound like, allowing them to adjust the angle of a balcony or the material of a wall to optimize the acoustics."
      },
      {
        "id": "F",
        "text": "Yet, despite the sophistication of modern acoustic science, the perception of sound remains inherently subjective. Psychologists have noted that an audience’s visual environment significantly alters their acoustic evaluation. A hall decorated in warm woods and rich reds is often perceived as having a \"warmer\" sound than a visually stark, concrete hall, even if their objective acoustic measurements are identical. Ultimately, the architecture of sound is not just about physics; it is deeply intertwined with human psychology and expectation."
      }
    ],
    "groups": [
      {
        "id": "m4-r-p2-g1",
        "type": "select",
        "title": "Questions 14–19: Matching Headings",
        "instructions": "The reading passage has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings below.",
        "tip": "Đọc câu chủ đề (đầu/cuối đoạn) và tìm ý bao trùm toàn đoạn thay vì bị lừa bởi một từ vựng trùng khớp nhỏ lẻ chỉ xuất hiện trong một câu ví dụ.",
        "options": [
          {
            "value": "i",
            "label": "i. Visual intimacy versus acoustic complexity"
          },
          {
            "value": "ii",
            "label": "ii. Measuring and optimizing sound decay"
          },
          {
            "value": "iii",
            "label": "iii. The enduring success of a traditional shape"
          },
          {
            "value": "iv",
            "label": "iv. How non-auditory factors affect listening"
          },
          {
            "value": "v",
            "label": "v. The origins of architectural acoustics"
          },
          {
            "value": "vi",
            "label": "vi. The failure of computer modeling in modern design"
          },
          {
            "value": "vii",
            "label": "vii. The role of modern technology in hall design"
          },
          {
            "value": "viii",
            "label": "viii. Why symphonies are harder to perform than chamber music"
          }
        ],
        "optionsTitle": "List of Headings",
        "questions": [
          {
            "id": "m4-r-14",
            "number": 14,
            "prompt": "Choose the most suitable heading for Paragraph A.",
            "answer": "v",
            "explanation": "Ý chính bao quát toàn bộ Đoạn A tương ứng với tiêu đề v. The origins of architectural acoustics (xem câu trọng tâm: \"Until the late 19th century, the acoustic success of a concert hall was largely a matter of architectural luck.\").",
            "keywords": [
              "suitable",
              "heading"
            ],
            "evidence": {
              "ref": "A",
              "quote": "Until the late 19th century, the acoustic success of a concert hall was largely a matter of architectural luck."
            }
          },
          {
            "id": "m4-r-15",
            "number": 15,
            "prompt": "Choose the most suitable heading for Paragraph B.",
            "answer": "ii",
            "explanation": "Ý chính bao quát toàn bộ Đoạn B tương ứng với tiêu đề ii. Measuring and optimizing sound decay (xem câu trọng tâm: \"This extended decay allows the sounds of dozens of instruments to blend into a rich, immersive sonic wash, giving the music a sense of warmth and grandeur.\").",
            "keywords": [
              "suitable",
              "heading"
            ],
            "evidence": {
              "ref": "B",
              "quote": "This extended decay allows the sounds of dozens of instruments to blend into a rich, immersive sonic wash, giving the music a sense of warmth and grandeur."
            }
          },
          {
            "id": "m4-r-16",
            "number": 16,
            "prompt": "Choose the most suitable heading for Paragraph C.",
            "answer": "iii",
            "explanation": "Ý chính bao quát toàn bộ Đoạn C tương ứng với tiêu đề iii. The enduring success of a traditional shape (xem câu trọng tâm: \"\" Characterized by a rectangular floor plan, high ceilings, and narrow width, the shoebox design naturally creates excellent acoustic conditions.\").",
            "keywords": [
              "suitable",
              "heading"
            ],
            "evidence": {
              "ref": "C",
              "quote": "\" Characterized by a rectangular floor plan, high ceilings, and narrow width, the shoebox design naturally creates excellent acoustic conditions."
            }
          },
          {
            "id": "m4-r-17",
            "number": 17,
            "prompt": "Choose the most suitable heading for Paragraph D.",
            "answer": "i",
            "explanation": "Ý chính bao quát toàn bộ Đoạn D tương ứng với tiêu đề i. Visual intimacy versus acoustic complexity (xem câu trọng tâm: \"This design was driven primarily by a desire for visual intimacy and democratic seating, bringing the audience closer to the performers.\").",
            "keywords": [
              "suitable",
              "heading"
            ],
            "evidence": {
              "ref": "D",
              "quote": "This design was driven primarily by a desire for visual intimacy and democratic seating, bringing the audience closer to the performers."
            }
          },
          {
            "id": "m4-r-18",
            "number": 18,
            "prompt": "Choose the most suitable heading for Paragraph E.",
            "answer": "vii",
            "explanation": "Ý chính bao quát toàn bộ Đoạn E tương ứng với tiêu đề vii. The role of modern technology in hall design (xem câu trọng tâm: \"Modern acousticians no longer rely on guesswork.\").",
            "keywords": [
              "suitable",
              "heading"
            ],
            "evidence": {
              "ref": "E",
              "quote": "Modern acousticians no longer rely on guesswork."
            }
          },
          {
            "id": "m4-r-19",
            "number": 19,
            "prompt": "Choose the most suitable heading for Paragraph F.",
            "answer": "iv",
            "explanation": "Ý chính bao quát toàn bộ Đoạn F tương ứng với tiêu đề iv. How non-auditory factors affect listening (xem câu trọng tâm: \"Yet, despite the sophistication of modern acoustic science, the perception of sound remains inherently subjective.\").",
            "keywords": [
              "suitable",
              "heading"
            ],
            "evidence": {
              "ref": "F",
              "quote": "Yet, despite the sophistication of modern acoustic science, the perception of sound remains inherently subjective."
            }
          }
        ]
      },
      {
        "id": "m4-r-p2-g2",
        "type": "select",
        "title": "Questions 20–23: Matching Paragraph Information",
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
            "id": "m4-r-20",
            "number": 20,
            "prompt": "A reference to the earliest scientific measurements of room acoustics.",
            "answer": "A",
            "explanation": "Thông tin này được trình bày cụ thể trong Đoạn A: \"The scientific study of room acoustics only began in earnest in 1895 when Wallace Clement Sabine, a physics professor at Harvard University, was asked to fix the ...\".",
            "keywords": [
              "reference",
              "earliest",
              "scientific",
              "measurements"
            ],
            "evidence": {
              "ref": "A",
              "quote": "The scientific study of room acoustics only began in earnest in 1895 when Wallace Clement Sabine, a physics professor at Harvard University, was asked to fix the terrible acoustics of the Fogg Art Museum's lecture hall."
            }
          },
          {
            "id": "m4-r-21",
            "number": 21,
            "prompt": "An explanation of why narrow concert halls produce superior sound envelopment.",
            "answer": "C",
            "explanation": "Thông tin này được trình bày cụ thể trong Đoạn C: \"\" Characterized by a rectangular floor plan, high ceilings, and narrow width, the shoebox design naturally creates excellent acoustic conditions.\".",
            "keywords": [
              "explanation",
              "narrow",
              "concert",
              "halls"
            ],
            "evidence": {
              "ref": "C",
              "quote": "\" Characterized by a rectangular floor plan, high ceilings, and narrow width, the shoebox design naturally creates excellent acoustic conditions."
            }
          },
          {
            "id": "m4-r-22",
            "number": 22,
            "prompt": "Examples of techniques used by acousticians to predict sound before construction.",
            "answer": "E",
            "explanation": "Thông tin này được trình bày cụ thể trong Đoạn E: \"By recording miniature sound sources inside these models, acousticians can use a process called \"auralization\" to listen to what the finished hall will sound like...\".",
            "keywords": [
              "examples",
              "techniques",
              "used",
              "acousticians"
            ],
            "evidence": {
              "ref": "E",
              "quote": "By recording miniature sound sources inside these models, acousticians can use a process called \"auralization\" to listen to what the finished hall will sound like, allowing them to adjust the angle of a balcony or the material of a wall to optimize the acoustics."
            }
          },
          {
            "id": "m4-r-23",
            "number": 23,
            "prompt": "The idea that what an audience sees visually can alter their evaluation of sound.",
            "answer": "F",
            "explanation": "Thông tin này được trình bày cụ thể trong Đoạn F: \"Psychologists have noted that an audience’s visual environment significantly alters their acoustic evaluation.\".",
            "keywords": [
              "idea",
              "audience",
              "sees",
              "visually"
            ],
            "evidence": {
              "ref": "F",
              "quote": "Psychologists have noted that an audience’s visual environment significantly alters their acoustic evaluation."
            }
          }
        ]
      },
      {
        "id": "m4-r-p2-g3",
        "type": "radio",
        "title": "Questions 24–27: Multiple Choice",
        "instructions": "Choose the correct letter, A, B, C or D.",
        "tip": "Định vị đoạn liên quan trước, loại trừ các đáp án suy diễn quá mức (extreme words) hoặc đảo ngược quan hệ nhân quả so với văn bản.",
        "questions": [
          {
            "id": "m4-r-24",
            "number": 24,
            "prompt": "According to the passage, the \"shoebox\" design is acoustically successful primarily because:",
            "options": [
              {
                "value": "A",
                "label": "A. The high ceilings reduce the need for reverberation time."
              },
              {
                "value": "B",
                "label": "B. It provides strong lateral sound reflections to the audience."
              },
              {
                "value": "C",
                "label": "C. It allows for more democratic and visually intimate seating."
              },
              {
                "value": "D",
                "label": "D. It limits the blending of large symphonic instruments."
              }
            ],
            "answer": "B",
            "explanation": "Đáp án đúng là B. It provides strong lateral sound reflections to the audience.. Căn cứ tại Đoạn D: \"To compensate, acousticians must intricately design the terraced walls and suspend reflective panels from the ceiling to artificially direct sound outward to the ...\".",
            "keywords": [
              "shoebox",
              "design",
              "acoustically",
              "successful"
            ],
            "evidence": {
              "ref": "D",
              "quote": "To compensate, acousticians must intricately design the terraced walls and suspend reflective panels from the ceiling to artificially direct sound outward to the audience."
            }
          },
          {
            "id": "m4-r-25",
            "number": 25,
            "prompt": "The \"vineyard\" style of concert hall was originally developed to:",
            "options": [
              {
                "value": "A",
                "label": "A. Maximize the natural lateral reflections of sound."
              },
              {
                "value": "B",
                "label": "B. Lower the cost of construction by removing parallel walls."
              },
              {
                "value": "C",
                "label": "C. Improve the audience’s visual connection to the performers."
              },
              {
                "value": "D",
                "label": "D. Create a warmer sound using steep wooden terraces."
              }
            ],
            "answer": "C",
            "explanation": "Đáp án đúng là C. Improve the audience’s visual connection to the performers.. Căn cứ tại Đoạn D: \"This design was driven primarily by a desire for visual intimacy and democratic seating, bringing the audience closer to the performers.\".",
            "keywords": [
              "vineyard",
              "style",
              "concert",
              "hall"
            ],
            "evidence": {
              "ref": "D",
              "quote": "This design was driven primarily by a desire for visual intimacy and democratic seating, bringing the audience closer to the performers."
            }
          },
          {
            "id": "m4-r-26",
            "number": 26,
            "prompt": "What does the passage say about reverberation time (RT)?",
            "options": [
              {
                "value": "A",
                "label": "A. Different genres of music require different optimal RTs."
              },
              {
                "value": "B",
                "label": "B. A long RT is always preferable to a short RT."
              },
              {
                "value": "C",
                "label": "C. RT was primarily used to fix the Fogg Art Museum."
              },
              {
                "value": "D",
                "label": "D. A short RT helps blend the sound of large symphonic works."
              }
            ],
            "answer": "A",
            "explanation": "Đáp án đúng là A. Different genres of music require different optimal RTs.. Căn cứ tại Đoạn B: \"Reverberation time (RT) quickly became the foundational metric of acoustic design.\".",
            "keywords": [
              "say",
              "reverberation",
              "time"
            ],
            "evidence": {
              "ref": "B",
              "quote": "Reverberation time (RT) quickly became the foundational metric of acoustic design."
            }
          },
          {
            "id": "m4-r-27",
            "number": 27,
            "prompt": "The writer’s overall conclusion about concert hall acoustics is that:",
            "options": [
              {
                "value": "A",
                "label": "A. Computer modeling will eventually make physical testing obsolete."
              },
              {
                "value": "B",
                "label": "B. The shoebox design is no longer relevant for modern orchestras."
              },
              {
                "value": "C",
                "label": "C. Visual aesthetics are more important than physical acoustics."
              },
              {
                "value": "D",
                "label": "D. It remains a complex blend of objective science and subjective perception."
              }
            ],
            "answer": "D",
            "explanation": "Đáp án đúng là D. It remains a complex blend of objective science and subjective perception.. Căn cứ tại Đoạn F: \"Yet, despite the sophistication of modern acoustic science, the perception of sound remains inherently subjective.\".",
            "keywords": [
              "writer",
              "overall",
              "conclusion",
              "concert"
            ],
            "evidence": {
              "ref": "F",
              "quote": "Yet, despite the sophistication of modern acoustic science, the perception of sound remains inherently subjective."
            }
          }
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "reverberation time",
        "definition": "thời gian vang âm (RT) trong khán phòng",
        "phonetic": "/rɪˌvɜːbəˈreɪʃən taɪm/",
        "example": "Romantic symphonies favour a longer reverberation time than spoken drama."
      },
      {
        "term": "lateral reflections",
        "definition": "sóng âm phản xạ từ hai tường bên tạo cảm giác bao trùm",
        "phonetic": "/ˈlætərəl rɪˈflekʃənz/",
        "example": "Classic shoebox concert halls excel because of strong lateral reflections."
      },
      {
        "term": "acoustician",
        "definition": "chuyên gia âm học kiến trúc",
        "phonetic": "/ˌækuːˈstɪʃən/",
        "example": "Modern acousticians combine 3D computer modelling with physical scale models."
      },
      {
        "term": "envelopment",
        "definition": "cảm giác âm thanh bao quanh trọn vẹn người nghe",
        "phonetic": "/ɪnˈveləpmənt/",
        "example": "Narrow walls create acoustic intimacy and rich listener envelopment."
      },
      {
        "term": "vineyard style",
        "definition": "thiết kế khán phòng dạng bậc thang vây quanh sân khấu",
        "phonetic": "/ˈvɪnjəd staɪl/",
        "example": "The vineyard layout places audiences closer to the orchestra on terraced tiers."
      }
    ]
  },
  {
    "passageNumber": 3,
    "title": "Passage 3: The Evolutionary Puzzle of Animal Play",
    "subtitle": "Competing evolutionary hypotheses explaining why young mammals invest energy and risk in play behaviour",
    "paragraphs": [
      {
        "id": "A",
        "text": "Watch a litter of wolf pups wrestling, or a group of juvenile dolphins riding the bow wave of a boat, and the concept of \"play\" seems intuitively obvious. Yet, for decades, evolutionary biologists found animal play deeply perplexing. In the harsh reality of natural selection, behavior is typically highly efficient, optimized for finding food, avoiding predators, and reproducing. Play, by contrast, appears to be a colossal waste of energy. Furthermore, animals engaged in play are often distracted and noisy, making them significantly more vulnerable to predation. Given these high costs, play must confer a substantial evolutionary advantage, or natural selection would have eliminated it long ago."
      },
      {
        "id": "B",
        "text": "Defining play scientifically is notoriously difficult. The widely accepted framework proposed by Gordon Burghardt establishes several criteria: the behavior must not be fully functional in the context in which it is expressed; it must be voluntary and rewarding; it differs from \"serious\" behavior in form or timing; and it must be performed repeatedly when the animal is healthy and free from immediate stress. Having defined play, scientists have spent years formulating and testing hypotheses regarding its evolutionary function."
      },
      {
        "id": "C",
        "text": "The most traditional explanation is the \"Motor Training\" hypothesis. This suggests that play, particularly locomotor play like running and leaping, helps young animals develop the physical strength, coordination, and neurological wiring necessary for adult survival. While logical, empirical support for this theory is surprisingly mixed. A long-term study of wild meerkats revealed that individuals who engaged in high levels of play-fighting as juveniles were not any more successful at winning real fights or hunting prey as adults. The motor benefits of play, it seems, may be overstated or easily acquired through standard, non-playful movement."
      },
      {
        "id": "D",
        "text": "Another prominent theory is the \"Social Cohesion\" hypothesis. Many highly social mammals, such as rats, chimpanzees, and wolves, engage in extensive social play. This behavior is thought to establish social hierarchies, teach social rules, and forge bonds that hold the group together. During play fighting, animals learn to communicate their intentions and differentiate between a playful nip and an aggressive bite. They learn the boundaries of acceptable behavior, which reduces the likelihood of lethal aggression within the group later in life."
      },
      {
        "id": "E",
        "text": "Recently, a compelling new framework has emerged: the \"Cognitive Flexibility\" hypothesis, championed by Marek Spinka and his colleagues. This theory proposes that play serves to train animals for the unexpected. Wild animals exist in unpredictable environments where a sudden loss of balance or an unexpected attack can be fatal. During play, animals deliberately handicap themselves. They put themselves in disadvantageous positions—rolling on their backs, purposefully losing their balance, or allowing a smaller peer to \"win\" a mock fight. Spinka argues that by actively seeking out and experiencing these minor physical and emotional shocks in a safe environment, animals learn to recover quickly. Play, therefore, is essentially a biological rehearsal for emergencies, building resilience and neurological flexibility."
      },
      {
        "id": "F",
        "text": "Ultimately, the motivation for an animal to risk energy and safety for play boils down to neurochemistry. When mammals play, their brains release high levels of dopamine and endogenous opioids—the brain’s natural reward chemicals. Play feels intrinsically good. If the evolutionary benefits of play (whether cognitive flexibility, social bonding, or physical conditioning) were not reinforced by immediate, powerful feelings of pleasure, young animals simply would not take the risk. As research deepens, it becomes clear that play is not a frivolous byproduct of youth, but a deeply embedded, neurologically driven strategy for survival in an unpredictable world."
      }
    ],
    "groups": [
      {
        "id": "m4-r-p3-g1",
        "type": "select",
        "title": "Questions 28–31: Yes / No / Not Given",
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
            "id": "m4-r-28",
            "number": 28,
            "prompt": "Engaging in play behavior reduces an animal’s risk of being attacked by predators.",
            "answer": "NO",
            "explanation": "Đoạn F nêu thông tin trái ngược trực tiếp với câu đề: \"Ultimately, the motivation for an animal to risk energy and safety for play boils down to neurochemistry.\".",
            "keywords": [
              "engaging",
              "play",
              "behavior",
              "reduces"
            ],
            "evidence": {
              "ref": "F",
              "quote": "Ultimately, the motivation for an animal to risk energy and safety for play boils down to neurochemistry."
            }
          },
          {
            "id": "m4-r-29",
            "number": 29,
            "prompt": "Gordon Burghardt established a widely accepted framework for defining animal play.",
            "answer": "YES",
            "explanation": "Đoạn B xác nhận trực tiếp nội dung nhận định này: \"The widely accepted framework proposed by Gordon Burghardt establishes several criteria: the behavior must not be fully functional in the context in which it is e...\".",
            "keywords": [
              "gordon",
              "burghardt",
              "established",
              "widely"
            ],
            "evidence": {
              "ref": "B",
              "quote": "The widely accepted framework proposed by Gordon Burghardt establishes several criteria: the behavior must not be fully functional in the context in which it is expressed; it must be voluntary and rewarding; it differs from \"serious\" behavior in form or timing; and it must be performed repeatedly when the animal is healthy and free from immediate stress."
            }
          },
          {
            "id": "m4-r-30",
            "number": 30,
            "prompt": "Meerkat pups that play more frequently become more successful hunters as adults.",
            "answer": "NO",
            "explanation": "Đoạn C nêu thông tin trái ngược trực tiếp với câu đề: \"A long-term study of wild meerkats revealed that individuals who engaged in high levels of play-fighting as juveniles were not any more successful at winning real...\".",
            "keywords": [
              "meerkat",
              "pups",
              "play",
              "frequently"
            ],
            "evidence": {
              "ref": "C",
              "quote": "A long-term study of wild meerkats revealed that individuals who engaged in high levels of play-fighting as juveniles were not any more successful at winning real fights or hunting prey as adults."
            }
          },
          {
            "id": "m4-r-31",
            "number": 31,
            "prompt": "Male animals generally spend a greater proportion of their time playing than female animals.",
            "answer": "NOT GIVEN",
            "explanation": "Đoạn E đề cập bối cảnh liên quan (\"This theory proposes that play serves to train animals for the unexpected.\") nhưng không hề xác nhận hay phủ nhận chi tiết so sánh/khẳng định trong câu hỏi, nên đáp án là NOT GIVEN.",
            "keywords": [
              "male",
              "animals",
              "generally",
              "spend"
            ],
            "evidence": {
              "ref": "E",
              "quote": "This theory proposes that play serves to train animals for the unexpected."
            }
          }
        ]
      },
      {
        "id": "m4-r-p3-g2",
        "type": "select",
        "title": "Questions 32–35: Matching Sentence Endings",
        "instructions": "Complete each sentence with the correct ending, A–F, from the box below.",
        "tip": "Đọc kỹ vế đầu để dự đoán ngữ pháp và nội dung vế sau, kiểm tra lại trong bài đọc để chắc chắn vế nối khớp cả nghĩa lẫn lập luận của tác giả.",
        "options": [
          {
            "value": "A",
            "label": "A. develop crucial physical skills needed for adulthood."
          },
          {
            "value": "B",
            "label": "B. practice recovering from sudden or stressful situations."
          },
          {
            "value": "C",
            "label": "C. establish and maintain complex social hierarchies."
          },
          {
            "value": "D",
            "label": "D. are motivated to participate despite the survival risks."
          },
          {
            "value": "E",
            "label": "E. consume excess calories in an environment with abundant food."
          },
          {
            "value": "F",
            "label": "F. differentiate between true aggression and harmless interaction."
          }
        ],
        "optionsTitle": "List of Sentence Endings",
        "questions": [
          {
            "id": "m4-r-32",
            "number": 32,
            "prompt": "The 'Motor Training' hypothesis assumes that play helps young animals",
            "answer": "A",
            "explanation": "Đáp án đúng là A. develop crucial physical skills needed for adulthood.. Căn cứ tại Đoạn C: \"This suggests that play, particularly locomotor play like running and leaping, helps young animals develop the physical strength, coordination, and neurological w...\".",
            "keywords": [
              "'motor",
              "training'",
              "hypothesis",
              "assumes"
            ],
            "evidence": {
              "ref": "C",
              "quote": "This suggests that play, particularly locomotor play like running and leaping, helps young animals develop the physical strength, coordination, and neurological wiring necessary for adult survival."
            }
          },
          {
            "id": "m4-r-33",
            "number": 33,
            "prompt": "Play fighting in highly social species like wolves helps to",
            "answer": "C",
            "explanation": "Đáp án đúng là C. establish and maintain complex social hierarchies.. Căn cứ tại Đoạn D: \"Many highly social mammals, such as rats, chimpanzees, and wolves, engage in extensive social play.\".",
            "keywords": [
              "play",
              "fighting",
              "highly",
              "social"
            ],
            "evidence": {
              "ref": "D",
              "quote": "Many highly social mammals, such as rats, chimpanzees, and wolves, engage in extensive social play."
            }
          },
          {
            "id": "m4-r-34",
            "number": 34,
            "prompt": "According to the 'Cognitive Flexibility' hypothesis, animals play in order to",
            "answer": "B",
            "explanation": "Đáp án đúng là B. practice recovering from sudden or stressful situations.. Căn cứ tại Đoạn F: \"If the evolutionary benefits of play (whether cognitive flexibility, social bonding, or physical conditioning) were not reinforced by immediate, powerful feelings...\".",
            "keywords": [
              "'cognitive",
              "flexibility'",
              "hypothesis",
              "animals"
            ],
            "evidence": {
              "ref": "F",
              "quote": "If the evolutionary benefits of play (whether cognitive flexibility, social bonding, or physical conditioning) were not reinforced by immediate, powerful feelings of pleasure, young animals simply would not take the risk."
            }
          },
          {
            "id": "m4-r-35",
            "number": 35,
            "prompt": "The release of neurochemicals like dopamine during play ensures that animals",
            "answer": "D",
            "explanation": "Đáp án đúng là D. are motivated to participate despite the survival risks.. Căn cứ tại Đoạn C: \"This suggests that play, particularly locomotor play like running and leaping, helps young animals develop the physical strength, coordination, and neurological w...\".",
            "keywords": [
              "release",
              "neurochemicals",
              "like",
              "dopamine"
            ],
            "evidence": {
              "ref": "C",
              "quote": "This suggests that play, particularly locomotor play like running and leaping, helps young animals develop the physical strength, coordination, and neurological wiring necessary for adult survival."
            }
          }
        ]
      },
      {
        "id": "m4-r-p3-g3",
        "type": "select",
        "title": "Questions 36–40: Summary Completion",
        "instructions": "Complete the summary below. Choose ONE WORD from the box for each answer.",
        "tip": "Đọc toàn bộ đoạn tóm tắt để nắm mạch ý, xác định từ loại cần điền ở mỗi chỗ trống rồi đối chiếu với ngân hàng từ (word bank) và đoạn văn tương ứng.",
        "options": [
          {
            "value": "preparation",
            "label": "preparation"
          },
          {
            "value": "vulnerable",
            "label": "vulnerable"
          },
          {
            "value": "recover",
            "label": "recover"
          },
          {
            "value": "emergencies",
            "label": "emergencies"
          },
          {
            "value": "dopamine",
            "label": "dopamine"
          },
          {
            "value": "calories",
            "label": "calories"
          },
          {
            "value": "hierarchies",
            "label": "hierarchies"
          },
          {
            "value": "aggression",
            "label": "aggression"
          },
          {
            "value": "predators",
            "label": "predators"
          }
        ],
        "optionsTitle": "Word Bank",
        "questions": [
          {
            "id": "m4-r-36",
            "number": 36,
            "prompt": "It suggests that play serves as a form of ________ for unexpected real-world events.",
            "answer": "preparation",
            "explanation": "Từ phù hợp nhất về cả ngữ nghĩa và ngữ pháp trong ngân hàng từ là \"preparation\", tương ứng với thông tin tại Đoạn E: \"This theory proposes that play serves to train animals for the unexpected.\".",
            "keywords": [
              "suggests",
              "play",
              "serves",
              "form"
            ],
            "evidence": {
              "ref": "E",
              "quote": "This theory proposes that play serves to train animals for the unexpected."
            }
          },
          {
            "id": "m4-r-37",
            "number": 37,
            "prompt": "During play, animals deliberately place themselves in ________ situations, such as falling over or losing a mock fight.",
            "answer": "vulnerable",
            "explanation": "Từ phù hợp nhất về cả ngữ nghĩa và ngữ pháp trong ngân hàng từ là \"vulnerable\", tương ứng với thông tin tại Đoạn A: \"Furthermore, animals engaged in play are often distracted and noisy, making them significantly more vulnerable to predation.\".",
            "keywords": [
              "during",
              "play",
              "animals",
              "deliberately"
            ],
            "evidence": {
              "ref": "A",
              "quote": "Furthermore, animals engaged in play are often distracted and noisy, making them significantly more vulnerable to predation."
            }
          },
          {
            "id": "m4-r-38",
            "number": 38,
            "prompt": "This intentional self-handicapping helps them learn how to rapidly ________ both physically and emotionally.",
            "answer": "recover",
            "explanation": "Từ phù hợp nhất về cả ngữ nghĩa và ngữ pháp trong ngân hàng từ là \"recover\", tương ứng với thông tin tại Đoạn E: \"Spinka argues that by actively seeking out and experiencing these minor physical and emotional shocks in a safe environment, animals learn to recover quickly.\".",
            "keywords": [
              "intentional",
              "self-handicapping",
              "helps",
              "learn"
            ],
            "evidence": {
              "ref": "E",
              "quote": "Spinka argues that by actively seeking out and experiencing these minor physical and emotional shocks in a safe environment, animals learn to recover quickly."
            }
          },
          {
            "id": "m4-r-39",
            "number": 39,
            "prompt": "Consequently, when faced with genuine ________ in the future, they are better equipped to cope.",
            "answer": "emergencies",
            "explanation": "Từ phù hợp nhất về cả ngữ nghĩa và ngữ pháp trong ngân hàng từ là \"emergencies\", tương ứng với thông tin tại Đoạn E: \"Play, therefore, is essentially a biological rehearsal for emergencies, building resilience and neurological flexibility.\".",
            "keywords": [
              "consequently",
              "faced",
              "genuine",
              "future"
            ],
            "evidence": {
              "ref": "E",
              "quote": "Play, therefore, is essentially a biological rehearsal for emergencies, building resilience and neurological flexibility."
            }
          },
          {
            "id": "m4-r-40",
            "number": 40,
            "prompt": "The underlying mechanism for this behavior relies on the brain’s reward system, particularly the release of ________, which makes the activity inherently pleasurable.",
            "answer": "dopamine",
            "explanation": "Từ phù hợp nhất về cả ngữ nghĩa và ngữ pháp trong ngân hàng từ là \"dopamine\", tương ứng với thông tin tại Đoạn F: \"When mammals play, their brains release high levels of dopamine and endogenous opioids—the brain’s natural reward chemicals.\".",
            "keywords": [
              "underlying",
              "mechanism",
              "behavior",
              "relies"
            ],
            "evidence": {
              "ref": "F",
              "quote": "When mammals play, their brains release high levels of dopamine and endogenous opioids—the brain’s natural reward chemicals."
            }
          }
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "evolutionary paradox",
        "definition": "nghịch lý tiến hóa",
        "phonetic": "/ˌiːvəˈluːʃənəri ˈpærədɒks/",
        "example": "Play appears an evolutionary paradox because it burns calories and exposes young animals to predators."
      },
      {
        "term": "self-handicapping",
        "definition": "tự tạo thế bất lợi có chủ đích khi vui đùa",
        "phonetic": "/self ˈhændikæpɪŋ/",
        "example": "During mock fights, larger animals practise self-handicapping to prolong play."
      },
      {
        "term": "cognitive flexibility",
        "definition": "sự linh hoạt nhận thức khi đối mặt tình huống bất ngờ",
        "phonetic": "/ˈkɒɡnətɪv ˌfleksəˈbɪləti/",
        "example": "Spinka proposed that play trains cognitive flexibility for sudden emergencies."
      },
      {
        "term": "social hierarchy",
        "definition": "hệ thống thứ bậc xã hội trong bầy đàn",
        "phonetic": "/ˈsəʊʃəl ˈhaɪərɑːki/",
        "example": "Play fighting helps juvenile wolves negotiate social hierarchies without severe injury."
      },
      {
        "term": "neurochemical",
        "definition": "chất dẫn truyền thần kinh (như dopamine)",
        "phonetic": "/ˌnjʊərəʊˈkemɪkl/",
        "example": "Dopamine release makes play intrinsically rewarding in mammalian brains."
      }
    ]
  }
];
