import type { MockReadingPassage } from './types';

export const MOCK_TEST_3_READING_PASSAGES: MockReadingPassage[] = [
  {
    "passageNumber": 1,
    "title": "Passage 1: The Mechanics of Ancient Astronomy: The Antikythera Mechanism",
    "subtitle": "How microfocus X-ray tomography unlocked the ancient Greek astronomical calculator recovered from a Mediterranean shipwreck",
    "paragraphs": [
      {
        "id": "A",
        "text": "In 1901, a group of Greek sponge divers sheltering from a severe storm off the coast of the island of Antikythera inadvertently discovered a sprawling Roman shipwreck. Resting at a depth of 45 metres, the wreck yielded a treasure trove of magnificent bronze and marble statues, exquisite glassware, and ancient silver coins. Among these spectacular artistic treasures was a heavily corroded, unassuming lump of bronze and wood. Initially ignored by marine archaeologists in favour of the more aesthetically pleasing artefacts, the calcified block sat undisturbed in the National Archaeological Museum in Athens. It was not until 1902 that archaeologist Valerios Stais, while examining the crumbling artefact, noticed a small, precisely cut gear wheel embedded in the rock, revealing it to be a highly sophisticated mechanical device rather than a mere statue fragment."
      },
      {
        "id": "B",
        "text": "For decades, the artefact completely baffled historians and classicists alike. Its sheer mechanical complexity seemed entirely anachronistic for its estimated construction date of the 2nd century BC. At the time, conventional historical narratives dictated that while the ancient Greeks were exceptionally adept at theoretical mathematics and geometry, they lacked the practical metallurgical and engineering skills required to create such a precise machine. The intricate gear trains within the Antikythera Mechanism rivalled the complexity of 18th-century European clocks. This staggering disparity led some early researchers to mistakenly assume it was a modern astrolabe that had been accidentally dropped into the ancient wreck centuries later."
      },
      {
        "id": "C",
        "text": "The true function and origin of the mechanism were slowly unveiled through successive technological advancements in the late 20th and early 21st centuries. In the 1970s, British science historian Derek de Solla Price used early 2D X-ray imaging to count the gear teeth, proposing it was an astronomical computer designed to calculate celestial positions. Later, in 2005, the Antikythera Mechanism Research Project (AMRP) employed cutting-edge microfocus X-ray computed tomography to peer inside the remaining fragments without causing physical damage. They revealed a sophisticated, hand-powered orrery capable of tracking the Metonic cycle (the 19-year lunar calendar), charting the movements of the five classical planets, and accurately predicting lunar and solar eclipses using the 223-month Saros cycle."
      },
      {
        "id": "D",
        "text": "The specific creator of the device remains entirely unknown, though many prominent scholars theorise it may have been constructed by, or under the guidance of, the eminent ancient Greek astronomer Hipparchus. This hypothesis is supported by the machine's mechanical incorporation of Hipparchus's theory regarding the moon's elliptical orbit, which explained its variable speed across the sky. Tragically, the trajectory of this mechanical genius was abruptly cut short. The expanding Roman conquest of the Mediterranean, which culminated in the systematic looting of Greek city-states, fundamentally shifted the regional cultural focus from scientific inquiry and philosophy to imperial administration, military engineering, and warfare. The ship carrying the mechanism was, in all likelihood, a Roman vessel transporting looted Greek treasures back to Rome when it sank."
      },
      {
        "id": "E",
        "text": "The Antikythera Mechanism fundamentally rewrites the history of technology. It proves unequivocally that ancient engineers possessed a profound, applied understanding of kinematics, capable of translating highly complex astronomical cycles into miniature bronze gears. Following the eventual collapse of the Greco-Roman world, this astonishing level of mechanical sophistication disappeared entirely from the historical record, only re-emerging during the European Renaissance over a millennium later. It stands as a profound testament to a lost technological revolution, leaving modern historians to wonder what other mechanical marvels the ancient world might have produced had its intellectual trajectory not been severed."
      }
    ],
    "groups": [
      {
        "id": "m3-r-p1-g1",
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
            "id": "m3-r-1",
            "number": 1,
            "prompt": "The sponge divers immediately recognised the scientific significance of the bronze mechanism in 1901.",
            "answer": "FALSE",
            "explanation": "Đoạn A nêu thông tin trái ngược trực tiếp với câu đề: \"In 1901, a group of Greek sponge divers sheltering from a severe storm off the coast of the island of Antikythera inadvertently discovered a sprawling Roman shipw...\".",
            "keywords": [
              "sponge",
              "divers",
              "immediately",
              "recognised"
            ],
            "evidence": {
              "ref": "A",
              "quote": "In 1901, a group of Greek sponge divers sheltering from a severe storm off the coast of the island of Antikythera inadvertently discovered a sprawling Roman shipwreck."
            }
          },
          {
            "id": "m3-r-2",
            "number": 2,
            "prompt": "Early historians believed the ancient Greeks were incapable of producing such precise metallurgical engineering.",
            "answer": "TRUE",
            "explanation": "Đoạn B xác nhận trực tiếp nội dung nhận định này: \"At the time, conventional historical narratives dictated that while the ancient Greeks were exceptionally adept at theoretical mathematics and geometry, they lack...\".",
            "keywords": [
              "early",
              "historians",
              "believed",
              "ancient"
            ],
            "evidence": {
              "ref": "B",
              "quote": "At the time, conventional historical narratives dictated that while the ancient Greeks were exceptionally adept at theoretical mathematics and geometry, they lacked the practical metallurgical and engineering skills required to create such a precise machine."
            }
          },
          {
            "id": "m3-r-3",
            "number": 3,
            "prompt": "Derek de Solla Price built a fully functioning physical replica of the device to prove his theories.",
            "answer": "NOT GIVEN",
            "explanation": "Đoạn C đề cập bối cảnh liên quan (\"In the 1970s, British science historian Derek de Solla Price used early 2D X-ray imaging to count the gear teeth, proposing it was an astronomical computer design...\") nhưng không hề xác nhận hay phủ nhận chi tiết so sánh/khẳng định trong câu hỏi, nên đáp án là NOT GIVEN.",
            "keywords": [
              "derek",
              "solla",
              "price",
              "built"
            ],
            "evidence": {
              "ref": "C",
              "quote": "In the 1970s, British science historian Derek de Solla Price used early 2D X-ray imaging to count the gear teeth, proposing it was an astronomical computer designed to calculate celestial positions."
            }
          },
          {
            "id": "m3-r-4",
            "number": 4,
            "prompt": "The device incorporated mathematical theories regarding the variable speed of the moon.",
            "answer": "TRUE",
            "explanation": "Đoạn D xác nhận trực tiếp nội dung nhận định này: \"This hypothesis is supported by the machine's mechanical incorporation of Hipparchus's theory regarding the moon's elliptical orbit, which explained its variable ...\".",
            "keywords": [
              "device",
              "incorporated",
              "mathematical",
              "theories"
            ],
            "evidence": {
              "ref": "D",
              "quote": "This hypothesis is supported by the machine's mechanical incorporation of Hipparchus's theory regarding the moon's elliptical orbit, which explained its variable speed across the sky."
            }
          }
        ]
      },
      {
        "id": "m3-r-p1-g2",
        "type": "fill",
        "title": "Questions 5–8: Table / Notes Completion",
        "instructions": "Complete the table below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
        "tip": "Quét nhanh các mốc thời gian, tên riêng hoặc thuật ngữ ở cột đầu để định vị chính xác đoạn chứa thông tin, sau đó lấy đúng từ nguyên bản trong bài theo đúng giới hạn từ.",
        "questions": [
          {
            "id": "m3-r-5",
            "number": 5,
            "prompt": "1902 — Valerios Stais — Identified a ________ — inside the rock",
            "answer": "gear wheel",
            "explanation": "Thông tin cần điền là \"gear wheel\", xuất hiện trực tiếp trong Đoạn A: \"It was not until 1902 that archaeologist Valerios Stais, while examining the crumbling artefact, noticed a small, precisely cut gear wheel embedded in the rock, r...\".",
            "keywords": [
              "1902",
              "valerios",
              "stais",
              "identified"
            ],
            "evidence": {
              "ref": "A",
              "quote": "It was not until 1902 that archaeologist Valerios Stais, while examining the crumbling artefact, noticed a small, precisely cut gear wheel embedded in the rock, revealing it to be a highly sophisticated mechanical device rather than a mere statue fragment."
            }
          },
          {
            "id": "m3-r-6",
            "number": 6,
            "prompt": "1970s — Derek de Solla Price — Used early X-ray imaging to count the ________",
            "answer": "gear teeth",
            "explanation": "Thông tin cần điền là \"gear teeth\", xuất hiện trực tiếp trong Đoạn C: \"In the 1970s, British science historian Derek de Solla Price used early 2D X-ray imaging to count the gear teeth, proposing it was an astronomical computer design...\".",
            "keywords": [
              "1970s",
              "derek",
              "solla",
              "price"
            ],
            "evidence": {
              "ref": "C",
              "quote": "In the 1970s, British science historian Derek de Solla Price used early 2D X-ray imaging to count the gear teeth, proposing it was an astronomical computer designed to calculate celestial positions."
            }
          },
          {
            "id": "m3-r-7",
            "number": 7,
            "prompt": "2005 — AMRP — Employed microfocus ________ — to view internal fragments",
            "answer": "X-ray tomography",
            "explanation": "Thông tin cần điền là \"X-ray tomography\", xuất hiện trực tiếp trong Đoạn C: \"Later, in 2005, the Antikythera Mechanism Research Project (AMRP) employed cutting-edge microfocus X-ray computed tomography to peer inside the remaining fragment...\".",
            "keywords": [
              "2005",
              "amrp",
              "employed",
              "microfocus"
            ],
            "evidence": {
              "ref": "C",
              "quote": "Later, in 2005, the Antikythera Mechanism Research Project (AMRP) employed cutting-edge microfocus X-ray computed tomography to peer inside the remaining fragments without causing physical damage."
            }
          },
          {
            "id": "m3-r-8",
            "number": 8,
            "prompt": "1st Century BC — Romans — Looted the device during their expanding ________ — of the Mediterranean",
            "answer": "Roman conquest",
            "explanation": "Thông tin cần điền là \"Roman conquest\", xuất hiện trực tiếp trong Đoạn D: \"The expanding Roman conquest of the Mediterranean, which culminated in the systematic looting of Greek city-states, fundamentally shifted the regional cultural fo...\".",
            "keywords": [
              "1st",
              "century",
              "romans",
              "looted"
            ],
            "evidence": {
              "ref": "D",
              "quote": "The expanding Roman conquest of the Mediterranean, which culminated in the systematic looting of Greek city-states, fundamentally shifted the regional cultural focus from scientific inquiry and philosophy to imperial administration, military engineering, and warfare."
            }
          }
        ]
      },
      {
        "id": "m3-r-p1-g3",
        "type": "fill",
        "title": "Questions 9–13: Short-Answer Questions",
        "instructions": "Answer the questions below. Choose NO MORE THAN THREE WORDS from the passage for each answer.",
        "tip": "Xác định từ để hỏi (What, Which, Who, When) để biết chính xác loại danh từ cần tìm, giữ nguyên chính tả (kể cả số ít/số nhiều) như văn bản gốc.",
        "questions": [
          {
            "id": "m3-r-9",
            "number": 9,
            "prompt": "What specific celestial cycle did the mechanism utilise to predict eclipses?",
            "answer": "Saros cycle",
            "accepted": [
              "the Saros cycle"
            ],
            "explanation": "Thông tin cần điền là \"Saros cycle\", xuất hiện trực tiếp trong Đoạn C: \"They revealed a sophisticated, hand-powered orrery capable of tracking the Metonic cycle (the 19-year lunar calendar), charting the movements of the five classica...\".",
            "keywords": [
              "specific",
              "celestial",
              "cycle",
              "mechanism"
            ],
            "evidence": {
              "ref": "C",
              "quote": "They revealed a sophisticated, hand-powered orrery capable of tracking the Metonic cycle (the 19-year lunar calendar), charting the movements of the five classical planets, and accurately predicting lunar and solar eclipses using the 223-month Saros cycle."
            }
          },
          {
            "id": "m3-r-10",
            "number": 10,
            "prompt": "Which eminent Greek astronomer is most commonly theorised to be the device's creator?",
            "answer": "Hipparchus",
            "explanation": "Thông tin cần điền là \"Hipparchus\", xuất hiện trực tiếp trong Đoạn D: \"The specific creator of the device remains entirely unknown, though many prominent scholars theorise it may have been constructed by, or under the guidance of, th...\".",
            "keywords": [
              "eminent",
              "greek",
              "astronomer",
              "commonly"
            ],
            "evidence": {
              "ref": "D",
              "quote": "The specific creator of the device remains entirely unknown, though many prominent scholars theorise it may have been constructed by, or under the guidance of, the eminent ancient Greek astronomer Hipparchus."
            }
          },
          {
            "id": "m3-r-11",
            "number": 11,
            "prompt": "What was the primary material the device was originally manufactured from?",
            "answer": "bronze",
            "explanation": "Thông tin cần điền là \"bronze\", xuất hiện trực tiếp trong Đoạn A: \"Resting at a depth of 45 metres, the wreck yielded a treasure trove of magnificent bronze and marble statues, exquisite glassware, and ancient silver coins.\".",
            "keywords": [
              "primary",
              "material",
              "device",
              "originally"
            ],
            "evidence": {
              "ref": "A",
              "quote": "Resting at a depth of 45 metres, the wreck yielded a treasure trove of magnificent bronze and marble statues, exquisite glassware, and ancient silver coins."
            }
          },
          {
            "id": "m3-r-12",
            "number": 12,
            "prompt": "During which later historical period did comparable mechanical complexity finally reappear in Europe?",
            "answer": "European Renaissance",
            "accepted": [
              "the European Renaissance"
            ],
            "explanation": "Thông tin cần điền là \"European Renaissance\", xuất hiện trực tiếp trong Đoạn E: \"Following the eventual collapse of the Greco-Roman world, this astonishing level of mechanical sophistication disappeared entirely from the historical record, onl...\".",
            "keywords": [
              "during",
              "later",
              "historical",
              "period"
            ],
            "evidence": {
              "ref": "E",
              "quote": "Following the eventual collapse of the Greco-Roman world, this astonishing level of mechanical sophistication disappeared entirely from the historical record, only re-emerging during the European Renaissance over a millennium later."
            }
          },
          {
            "id": "m3-r-13",
            "number": 13,
            "prompt": "What type of ancient vessel was likely transporting the mechanism when it sank?",
            "answer": "Roman vessel",
            "accepted": [
              "a Roman vessel"
            ],
            "explanation": "Thông tin cần điền là \"Roman vessel\", xuất hiện trực tiếp trong Đoạn D: \"The ship carrying the mechanism was, in all likelihood, a Roman vessel transporting looted Greek treasures back to Rome when it sank.\".",
            "keywords": [
              "type",
              "ancient",
              "vessel",
              "likely"
            ],
            "evidence": {
              "ref": "D",
              "quote": "The ship carrying the mechanism was, in all likelihood, a Roman vessel transporting looted Greek treasures back to Rome when it sank."
            }
          }
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "metallurgy",
        "definition": "ngành luyện kim",
        "phonetic": "/meˈtælədʒi/",
        "example": "Early historians doubted ancient Greeks possessed such precision metallurgy."
      },
      {
        "term": "epicyclic gearing",
        "definition": "hệ thống bánh răng hành tinh / ngoại luân",
        "phonetic": "/ˌepɪˈsaɪklɪk ˈɡɪərɪŋ/",
        "example": "The mechanism employed differential gearing to track lunar anomalies."
      },
      {
        "term": "tomography",
        "definition": "kỹ thuật chụp cắt lớp (X-quang vi tiêu điểm)",
        "phonetic": "/təˈmɒɡrəfi/",
        "example": "Microfocus X-ray tomography revealed hidden Greek inscriptions inside corroded fragments."
      },
      {
        "term": "Saros cycle",
        "definition": "chu kỳ Saros dự báo nhật thực và nguyệt thực",
        "phonetic": "/ˈseərɒs ˈsaɪkl/",
        "example": "Ancient astronomers used the 18-year Saros cycle to forecast eclipses."
      },
      {
        "term": "corroded",
        "definition": "bị ăn mòn, rỉ sét theo thời gian",
        "phonetic": "/kəˈrəʊdɪd/",
        "example": "Two millennia underwater left the bronze device heavily corroded."
      }
    ]
  },
  {
    "passageNumber": 2,
    "title": "Passage 2: The Ecology of Soil Microbiomes and Agricultural Resilience",
    "subtitle": "How mycorrhizal fungi, microbial communities, and regenerative practices sustain soil structure and crop resilience",
    "paragraphs": [
      {
        "id": "A",
        "text": "For much of modern agricultural history, soil has been treated fundamentally as an inert physical medium—a mere structural anchor designed to hold roots and absorb synthetic chemical inputs. However, contemporary ecological science has completely overturned this reductive paradigm, revealing the soil, particularly the rhizosphere (the narrow biological region immediately surrounding plant roots), as one of the most biodiverse, competitive, and biologically active ecosystems on Earth. To provide scale, a single teaspoon of healthy, undisturbed agricultural soil can contain over a billion bacteria, several miles of microscopic fungal filaments, and tens of thousands of species of protozoa and nematodes, all locked in a ceaseless biochemical dialogue."
      },
      {
        "id": "B",
        "text": "Central to this subterranean ecosystem are mycorrhizal fungi, ancient organisms which form deeply symbiotic relationships with over 80 percent of all terrestrial plant species. These microscopic fungi effectively act as secondary root systems. They extend their hyphae—thread-like structures—far beyond the plant's own roots to access remote moisture and extract essential, chemically bound minerals, particularly phosphorus, from the soil matrix. In return for these vital services, the host plant deliberately secretes a substantial portion of its photosynthesised carbon directly into the soil as root exudates—a highly targeted, sugary chemical cocktail designed to feed and cultivate its specific microbial community. Furthermore, these fungal networks produce a sticky, recalcitrant glycoprotein called glomalin, which binds loose soil particles into highly stable aggregates, thereby preventing catastrophic erosion and vastly improving the soil's water infiltration and retention capacities."
      },
      {
        "id": "C",
        "text": "The global advent of conventional, industrialised farming has, unfortunately, severely compromised this delicate microbial matrix. Deep mechanical tillage, a standard practice for weed control and seedbed preparation, routinely slices through delicate fungal networks, physically destroying the structural and biological integrity of the soil. Simultaneously, the heavy, continual application of synthetic nitrogen and phosphorus fertilisers creates a state of artificial nutrient abundance. Consequently, plants register this abundance and actively cease releasing root exudates, effectively starving their symbiotic microbial partners. Over time, the soil microbiome collapses entirely, leaving the crops exclusively dependent on continuous artificial inputs—a dangerous ecological spiral that leading agronomists refer to as chemical dependency."
      },
      {
        "id": "D",
        "text": "As the global climate inevitably becomes increasingly volatile, the severe consequences of operating with degraded soil microbiomes are becoming painfully apparent. Conversely, robust microbial communities confer extraordinary, multifaceted resilience to environmental stressors. Certain strains of soil bacteria naturally produce specific enzymatic compounds that actively prime the host plant's innate immune system, enabling it to fend off viral pathogens and voracious pests much more effectively than isolated plants. During periods of severe drought, intact, vast fungal networks can physically transport retained water from deep subterranean reserves directly to the plant roots, significantly enhancing drought tolerance and ensuring crop survival even when adjacent, conventionally managed fields succumb to the heat."
      },
      {
        "id": "E",
        "text": "Acknowledging these complex dynamics, a rapidly growing vanguard of commercial farmers and academic researchers are pioneering regenerative agricultural practices aimed strictly at microbial recovery. Techniques such as continuous no-till farming, the strategic integration of multi-species cover crops to ensure living roots are present year-round, and the precise application of biologically rich bio-inoculants are purposefully designed to re-establish and nurture soil life. However, transitioning to these regenerative methods requires considerable patience and financial fortitude; as the soil biology painstakingly regenerates, farmers almost universally experience a temporary, albeit sharp, decline in crop yields before the new ecological balance stabilises and natural fertility is fully restored."
      },
      {
        "id": "F",
        "text": "Looking forward, the seamless integration of microbiology with cutting-edge digital technology promises to revolutionise global farming operations. Precision agriculture is increasingly incorporating advanced microbial mapping, allowing farmers to understand and target the specific biological deficits of their land at a granular level. Furthermore, rapid advancements in genomic sequencing are actively enabling scientists to isolate, identify, and cultivate highly specific microbial strains that can drastically enhance soil carbon sequestration and natural nitrogen fixation, paving the way for a truly sustainable, resilient, and highly productive agricultural future."
      }
    ],
    "groups": [
      {
        "id": "m3-r-p2-g1",
        "type": "select",
        "title": "Questions 14–19: Matching Headings",
        "instructions": "The reading passage has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings below.",
        "tip": "Đọc câu chủ đề (đầu/cuối đoạn) và tìm ý bao trùm toàn đoạn thay vì bị lừa bởi một từ vựng trùng khớp nhỏ lẻ chỉ xuất hiện trong một câu ví dụ.",
        "options": [
          {
            "value": "i",
            "label": "i. The vital role of fungal networks"
          },
          {
            "value": "ii",
            "label": "ii. A paradigm shift in soil perception"
          },
          {
            "value": "iii",
            "label": "iii. Navigating the regenerative transition"
          },
          {
            "value": "iv",
            "label": "iv. Technological frontiers in soil mapping"
          },
          {
            "value": "v",
            "label": "v. The chemical dependency of modern farming"
          },
          {
            "value": "vi",
            "label": "vi. Enhancing drought and disease resistance"
          },
          {
            "value": "vii",
            "label": "vii. The historical origins of agriculture"
          },
          {
            "value": "viii",
            "label": "viii. Synthesizing artificial fertilizers"
          }
        ],
        "optionsTitle": "List of Headings",
        "questions": [
          {
            "id": "m3-r-14",
            "number": 14,
            "prompt": "Choose the most suitable heading for Paragraph A.",
            "answer": "ii",
            "explanation": "Ý chính bao quát toàn bộ Đoạn A tương ứng với tiêu đề ii. A paradigm shift in soil perception (xem câu trọng tâm: \"However, contemporary ecological science has completely overturned this reductive paradigm, revealing the soil, particularly the rhizosphere (the narrow biologica...\").",
            "keywords": [
              "suitable",
              "heading"
            ],
            "evidence": {
              "ref": "A",
              "quote": "However, contemporary ecological science has completely overturned this reductive paradigm, revealing the soil, particularly the rhizosphere (the narrow biological region immediately surrounding plant roots), as one of the most biodiverse, competitive, and biologically active ecosystems on Earth."
            }
          },
          {
            "id": "m3-r-15",
            "number": 15,
            "prompt": "Choose the most suitable heading for Paragraph B.",
            "answer": "i",
            "explanation": "Ý chính bao quát toàn bộ Đoạn B tương ứng với tiêu đề i. The vital role of fungal networks (xem câu trọng tâm: \"Furthermore, these fungal networks produce a sticky, recalcitrant glycoprotein called glomalin, which binds loose soil particles into highly stable aggregates, th...\").",
            "keywords": [
              "suitable",
              "heading"
            ],
            "evidence": {
              "ref": "B",
              "quote": "Furthermore, these fungal networks produce a sticky, recalcitrant glycoprotein called glomalin, which binds loose soil particles into highly stable aggregates, thereby preventing catastrophic erosion and vastly improving the soil's water infiltration and retention capacities."
            }
          },
          {
            "id": "m3-r-16",
            "number": 16,
            "prompt": "Choose the most suitable heading for Paragraph C.",
            "answer": "v",
            "explanation": "Ý chính bao quát toàn bộ Đoạn C tương ứng với tiêu đề v. The chemical dependency of modern farming (xem câu trọng tâm: \"Over time, the soil microbiome collapses entirely, leaving the crops exclusively dependent on continuous artificial inputs—a dangerous ecological spiral that lead...\").",
            "keywords": [
              "suitable",
              "heading"
            ],
            "evidence": {
              "ref": "C",
              "quote": "Over time, the soil microbiome collapses entirely, leaving the crops exclusively dependent on continuous artificial inputs—a dangerous ecological spiral that leading agronomists refer to as chemical dependency."
            }
          },
          {
            "id": "m3-r-17",
            "number": 17,
            "prompt": "Choose the most suitable heading for Paragraph D.",
            "answer": "vi",
            "explanation": "Ý chính bao quát toàn bộ Đoạn D tương ứng với tiêu đề vi. Enhancing drought and disease resistance (xem câu trọng tâm: \"During periods of severe drought, intact, vast fungal networks can physically transport retained water from deep subterranean reserves directly to the plant roots...\").",
            "keywords": [
              "suitable",
              "heading"
            ],
            "evidence": {
              "ref": "D",
              "quote": "During periods of severe drought, intact, vast fungal networks can physically transport retained water from deep subterranean reserves directly to the plant roots, significantly enhancing drought tolerance and ensuring crop survival even when adjacent, conventionally managed fields succumb to the heat."
            }
          },
          {
            "id": "m3-r-18",
            "number": 18,
            "prompt": "Choose the most suitable heading for Paragraph E.",
            "answer": "iii",
            "explanation": "Ý chính bao quát toàn bộ Đoạn E tương ứng với tiêu đề iii. Navigating the regenerative transition (xem câu trọng tâm: \"However, transitioning to these regenerative methods requires considerable patience and financial fortitude; as the soil biology painstakingly regenerates, farmer...\").",
            "keywords": [
              "suitable",
              "heading"
            ],
            "evidence": {
              "ref": "E",
              "quote": "However, transitioning to these regenerative methods requires considerable patience and financial fortitude; as the soil biology painstakingly regenerates, farmers almost universally experience a temporary, albeit sharp, decline in crop yields before the new ecological balance stabilises and natural fertility is fully restored."
            }
          },
          {
            "id": "m3-r-19",
            "number": 19,
            "prompt": "Choose the most suitable heading for Paragraph F.",
            "answer": "iv",
            "explanation": "Ý chính bao quát toàn bộ Đoạn F tương ứng với tiêu đề iv. Technological frontiers in soil mapping (xem câu trọng tâm: \"Precision agriculture is increasingly incorporating advanced microbial mapping, allowing farmers to understand and target the specific biological deficits of thei...\").",
            "keywords": [
              "suitable",
              "heading"
            ],
            "evidence": {
              "ref": "F",
              "quote": "Precision agriculture is increasingly incorporating advanced microbial mapping, allowing farmers to understand and target the specific biological deficits of their land at a granular level."
            }
          }
        ]
      },
      {
        "id": "m3-r-p2-g2",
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
            "id": "m3-r-20",
            "number": 20,
            "prompt": "A description of a specific protein that maintains the structural integrity of the earth.",
            "answer": "B",
            "explanation": "Thông tin này được trình bày cụ thể trong Đoạn B: \"In return for these vital services, the host plant deliberately secretes a substantial portion of its photosynthesised carbon directly into the soil as root exuda...\".",
            "keywords": [
              "description",
              "specific",
              "protein",
              "maintains"
            ],
            "evidence": {
              "ref": "B",
              "quote": "In return for these vital services, the host plant deliberately secretes a substantial portion of its photosynthesised carbon directly into the soil as root exudates—a highly targeted, sugary chemical cocktail designed to feed and cultivate its specific microbial community."
            }
          },
          {
            "id": "m3-r-21",
            "number": 21,
            "prompt": "An explanation of why transitioning to sustainable farming methods initially reduces harvest output.",
            "answer": "E",
            "explanation": "Thông tin này được trình bày cụ thể trong Đoạn E: \"However, transitioning to these regenerative methods requires considerable patience and financial fortitude; as the soil biology painstakingly regenerates, farmer...\".",
            "keywords": [
              "explanation",
              "transitioning",
              "sustainable",
              "farming"
            ],
            "evidence": {
              "ref": "E",
              "quote": "However, transitioning to these regenerative methods requires considerable patience and financial fortitude; as the soil biology painstakingly regenerates, farmers almost universally experience a temporary, albeit sharp, decline in crop yields before the new ecological balance stabilises and natural fertility is fully restored."
            }
          },
          {
            "id": "m3-r-22",
            "number": 22,
            "prompt": "The estimated quantity of microscopic organisms found in a tiny, undisturbed soil sample.",
            "answer": "A",
            "explanation": "Thông tin này được trình bày cụ thể trong Đoạn A: \"To provide scale, a single teaspoon of healthy, undisturbed agricultural soil can contain over a billion bacteria, several miles of microscopic fungal filaments, ...\".",
            "keywords": [
              "estimated",
              "quantity",
              "microscopic",
              "organisms"
            ],
            "evidence": {
              "ref": "A",
              "quote": "To provide scale, a single teaspoon of healthy, undisturbed agricultural soil can contain over a billion bacteria, several miles of microscopic fungal filaments, and tens of thousands of species of protozoa and nematodes, all locked in a ceaseless biochemical dialogue."
            }
          },
          {
            "id": "m3-r-23",
            "number": 23,
            "prompt": "How an intact microbiome can help crops survive severe, prolonged water shortages.",
            "answer": "D",
            "explanation": "Thông tin này được trình bày cụ thể trong Đoạn D: \"During periods of severe drought, intact, vast fungal networks can physically transport retained water from deep subterranean reserves directly to the plant roots...\".",
            "keywords": [
              "intact",
              "microbiome",
              "help",
              "crops"
            ],
            "evidence": {
              "ref": "D",
              "quote": "During periods of severe drought, intact, vast fungal networks can physically transport retained water from deep subterranean reserves directly to the plant roots, significantly enhancing drought tolerance and ensuring crop survival even when adjacent, conventionally managed fields succumb to the heat."
            }
          },
          {
            "id": "m3-r-24",
            "number": 24,
            "prompt": "The practice of evaluating a specific farm's biological deficits using modern genomic technology.",
            "answer": "F",
            "explanation": "Thông tin này được trình bày cụ thể trong Đoạn F: \"Precision agriculture is increasingly incorporating advanced microbial mapping, allowing farmers to understand and target the specific biological deficits of thei...\".",
            "keywords": [
              "practice",
              "evaluating",
              "specific",
              "farm's"
            ],
            "evidence": {
              "ref": "F",
              "quote": "Precision agriculture is increasingly incorporating advanced microbial mapping, allowing farmers to understand and target the specific biological deficits of their land at a granular level."
            }
          }
        ]
      },
      {
        "id": "m3-r-p2-g3",
        "type": "radio",
        "title": "Questions 25–27: Multiple Choice",
        "instructions": "Choose the correct letter, A, B, C or D.",
        "tip": "Định vị đoạn liên quan trước, loại trừ các đáp án suy diễn quá mức (extreme words) hoặc đảo ngược quan hệ nhân quả so với văn bản.",
        "questions": [
          {
            "id": "m3-r-25",
            "number": 25,
            "prompt": "According to Paragraph C, the heavy application of synthetic fertilisers ultimately results in",
            "options": [
              {
                "value": "A",
                "label": "A. an uncontrollable overgrowth of fungal hyphae."
              },
              {
                "value": "B",
                "label": "B. plants actively ceasing to feed their microbial partners."
              },
              {
                "value": "C",
                "label": "C. an immediate and permanent collapse of all crop yields."
              },
              {
                "value": "D",
                "label": "D. the physical destruction of the soil's geometric structure."
              }
            ],
            "answer": "B",
            "explanation": "Đáp án đúng là B. plants actively ceasing to feed their microbial partners.. Căn cứ tại Đoạn C: \"Simultaneously, the heavy, continual application of synthetic nitrogen and phosphorus fertilisers creates a state of artificial nutrient abundance.\".",
            "keywords": [
              "heavy",
              "application",
              "synthetic",
              "fertilisers"
            ],
            "evidence": {
              "ref": "C",
              "quote": "Simultaneously, the heavy, continual application of synthetic nitrogen and phosphorus fertilisers creates a state of artificial nutrient abundance."
            }
          },
          {
            "id": "m3-r-26",
            "number": 26,
            "prompt": "What is a key benefit of the enzymatic compounds produced by certain soil bacteria, as mentioned in Paragraph D?",
            "options": [
              {
                "value": "A",
                "label": "A. They directly attack and kill agricultural pests."
              },
              {
                "value": "B",
                "label": "B. They act as a total substitute for water during droughts."
              },
              {
                "value": "C",
                "label": "C. They proactively stimulate the plant's natural immune defences."
              },
              {
                "value": "D",
                "label": "D. They prevent the need for any future chemical interventions."
              }
            ],
            "answer": "C",
            "explanation": "Đáp án đúng là C. They proactively stimulate the plant's natural immune defences.. Căn cứ tại Đoạn D: \"Certain strains of soil bacteria naturally produce specific enzymatic compounds that actively prime the host plant's innate immune system, enabling it to fend off...\".",
            "keywords": [
              "key",
              "benefit",
              "enzymatic",
              "compounds"
            ],
            "evidence": {
              "ref": "D",
              "quote": "Certain strains of soil bacteria naturally produce specific enzymatic compounds that actively prime the host plant's innate immune system, enabling it to fend off viral pathogens and voracious pests much more effectively than isolated plants."
            }
          },
          {
            "id": "m3-r-27",
            "number": 27,
            "prompt": "What is the primary purpose of the writer in this passage?",
            "options": [
              {
                "value": "A",
                "label": "A. To argue strictly against all forms of modern technological agriculture."
              },
              {
                "value": "B",
                "label": "B. To calculate the economic benefits of reducing synthetic fertiliser usage."
              },
              {
                "value": "C",
                "label": "C. To detail the exhaustive history of farming practices since the industrial revolution."
              },
              {
                "value": "D",
                "label": "D. To highlight the profound ecological importance of the soil microbiome and its restoration."
              }
            ],
            "answer": "D",
            "explanation": "Đáp án đúng là D. To highlight the profound ecological importance of the soil microbiome and its restoration.. Căn cứ tại Đoạn C: \"Over time, the soil microbiome collapses entirely, leaving the crops exclusively dependent on continuous artificial inputs—a dangerous ecological spiral that lead...\".",
            "keywords": [
              "primary",
              "purpose",
              "writer"
            ],
            "evidence": {
              "ref": "C",
              "quote": "Over time, the soil microbiome collapses entirely, leaving the crops exclusively dependent on continuous artificial inputs—a dangerous ecological spiral that leading agronomists refer to as chemical dependency."
            }
          }
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "microbiome",
        "definition": "hệ vi sinh vật (trong đất hoặc cơ thể)",
        "phonetic": "/ˌmaɪkrəʊˈbaɪəʊm/",
        "example": "A single teaspoon of healthy soil hosts an extraordinarily diverse microbiome."
      },
      {
        "term": "mycorrhizal fungi",
        "definition": "nấm rễ cộng sinh giúp cây hấp thụ dưỡng chất",
        "phonetic": "/ˌmaɪkəˈraɪzəl ˈfʌŋɡaɪ/",
        "example": "Mycorrhizal fungi extend underground networks that exchange minerals for plant sugars."
      },
      {
        "term": "glomalin",
        "definition": "protein keo do nấm rễ tiết ra giúp kết dính cấu trúc đất",
        "phonetic": "/ˈɡləʊməlɪn/",
        "example": "Glomalin binds soil particles into stable aggregates that resist erosion."
      },
      {
        "term": "synthetic fertiliser",
        "definition": "phân bón hóa học tổng hợp",
        "phonetic": "/sɪnˈθetɪk ˈfɜːtəlaɪzə/",
        "example": "Excessive synthetic fertiliser disrupts symbiotic signalling between roots and microbes."
      },
      {
        "term": "drought resilience",
        "definition": "khả năng chống chịu hạn hán",
        "phonetic": "/draʊt rɪˈzɪliəns/",
        "example": "Intact soil microbiomes markedly enhance crop drought resilience."
      }
    ]
  },
  {
    "passageNumber": 3,
    "title": "Passage 3: The Illusion of Conscious Will: Neurobiological Perspectives",
    "subtitle": "Neuroscientific experiments from Libet to Haynes and their philosophical implications for free will and justice",
    "paragraphs": [
      {
        "id": "A",
        "text": "The subjective, internal experience of conscious will—the profound feeling that \"I\" am the independent author of my own actions—is so fundamentally woven into human existence that it forms the undisputed bedrock of our personal identities, our complex social interactions, and our entire legal and judicial systems. However, a rapidly growing body of sophisticated neurobiological research suggests that this deeply intuitive sense of agency may, in fact, be an elaborate cognitive illusion generated by the brain after the fact. The origins of this fiercely controversial scientific perspective can be directly traced back to the groundbreaking experiments conducted by neurophysiologist Benjamin Libet in the early 1980s."
      },
      {
        "id": "B",
        "text": "Libet asked volunteer participants to perform a highly simple, spontaneous motor task, such as flicking their wrist or pressing a button, whenever they arbitrarily felt the urge to do so. Crucially, they were also asked to note the exact, precise moment they became consciously aware of their intention to move by watching a rapidly rotating dot on a specially designed clock face. Simultaneously, Libet meticulously monitored their cortical brain activity using continuous electroencephalography (EEG). The empirical results were startling and deeply unsettling to traditional philosophers. The EEG revealed a distinct buildup of neurological activity in the motor cortex—a measurable electrical phenomenon known as the readiness potential (Bereitschaftspotential)—which demonstrably began approximately 350 milliseconds before the participants reported any conscious awareness of their intention to act."
      },
      {
        "id": "C",
        "text": "The philosophical implication of Libet’s findings was profound: the physical brain had already subconsciously initiated the action before the conscious mind was even tangentially aware of it. Eminent Harvard psychologist Daniel Wegner later expanded significantly upon these findings in his seminal book, \"The Illusion of Conscious Will\". Wegner argued aggressively for an epiphenomenalist view of human consciousness, suggesting that conscious will is merely a secondary, passive byproduct of underlying brain activity rather than an active driving force. According to Wegner’s framework, the brain simultaneously generates both the physical action and the subsequent conscious thought about the action, creating a compelling but entirely false perception of causality. Interestingly, Libet himself was deeply uncomfortable with absolute determinism and subsequently proposed the concept of \"free won’t\"—the hypothesis that while the brain unconsciously initiates an impulse, the conscious mind retains a brief 100-millisecond window to actively veto or suppress the action before it physically occurs."
      },
      {
        "id": "D",
        "text": "More recent technological advancements have pushed this deterministic view even further into the mainstream. Renowned neuroscientist John-Dylan Haynes utilised advanced functional magnetic resonance imaging (fMRI) to study the hidden mechanics of decision-making. In his highly publicised experiments, participants were asked to freely choose between pressing a button with their left or right hand. By aggressively analysing the real-time fMRI data using advanced machine learning pattern-recognition algorithms, Haynes’s research team discovered they could accurately predict which hand the participant would ultimately choose up to ten full seconds before the participant was consciously aware of having made their own decision. This research provides exceptionally compelling empirical evidence that our choices are determined by completely unconscious neural processes long before they ever enter our conscious awareness."
      },
      {
        "id": "E",
        "text": "If the traditional, libertarian concept of free will is indeed a comforting neurobiological fiction, the societal implications are practically staggering. The philosophical stance of incompatibilism actively asserts that a strictly deterministic universe is fundamentally incompatible with the concept of moral responsibility. Our entire legal and justice system is firmly predicated on the core assumption that individuals possess the conscious, independent agency to rationally choose between right and wrong. If a violent criminal act is merely the inevitable, inescapable result of unconscious neural events strictly preceding the conscious intention, the philosophical justification for retributive justice—punishing individuals simply because they \"deserve\" it—begins to crumble, shifting the institutional focus entirely toward rehabilitative justice and proactive societal protection."
      },
      {
        "id": "F",
        "text": "Despite the immense weight of this neurobiological evidence, many prominent philosophers and cognitive scientists urge extreme caution regarding these conclusions. Critics frequently point out that the sterile laboratory tasks used in these deterministic experiments—spontaneously flicking a wrist or pressing a plastic button for absolutely no particular reason—are completely divorced from the complex, deliberate, and deeply meaningful decision-making processes that actually define human life. Deciding to marry a partner, pursue a specific, gruelling career path, or commit a premeditated crime involves prolonged conscious deliberation, the careful weighing of long-term consequences, and the active integration of abstract personal values—a macroscopic cognitive process vastly different from simply generating a random motor impulse in a scanner. Until neuroscience can accurately predict these complex, real-world, highly deliberative choices, the fierce debate over conscious will remains far from settled."
      }
    ],
    "groups": [
      {
        "id": "m3-r-p3-g1",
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
            "id": "m3-r-28",
            "number": 28,
            "prompt": "Benjamin Libet's experiments proved unequivocally that humans have absolutely no control over their actions.",
            "answer": "NO",
            "explanation": "Đoạn A nêu thông tin trái ngược trực tiếp với câu đề: \"The origins of this fiercely controversial scientific perspective can be directly traced back to the groundbreaking experiments conducted by neurophysiologist Ben...\".",
            "keywords": [
              "benjamin",
              "libet's",
              "experiments",
              "proved"
            ],
            "evidence": {
              "ref": "A",
              "quote": "The origins of this fiercely controversial scientific perspective can be directly traced back to the groundbreaking experiments conducted by neurophysiologist Benjamin Libet in the early 1980s."
            }
          },
          {
            "id": "m3-r-29",
            "number": 29,
            "prompt": "Daniel Wegner argued that the conscious will is merely an afterthought rather than a driving force of action.",
            "answer": "YES",
            "explanation": "Đoạn C xác nhận trực tiếp nội dung nhận định này: \"Wegner argued aggressively for an epiphenomenalist view of human consciousness, suggesting that conscious will is merely a secondary, passive byproduct of underly...\".",
            "keywords": [
              "daniel",
              "wegner",
              "argued",
              "conscious"
            ],
            "evidence": {
              "ref": "C",
              "quote": "Wegner argued aggressively for an epiphenomenalist view of human consciousness, suggesting that conscious will is merely a secondary, passive byproduct of underlying brain activity rather than an active driving force."
            }
          },
          {
            "id": "m3-r-30",
            "number": 30,
            "prompt": "John-Dylan Haynes's research contradicted the core findings of Libet's original EEG experiments.",
            "answer": "NO",
            "explanation": "Đoạn A nêu thông tin trái ngược trực tiếp với câu đề: \"The origins of this fiercely controversial scientific perspective can be directly traced back to the groundbreaking experiments conducted by neurophysiologist Ben...\".",
            "keywords": [
              "john-dylan",
              "haynes's",
              "research",
              "contradicted"
            ],
            "evidence": {
              "ref": "A",
              "quote": "The origins of this fiercely controversial scientific perspective can be directly traced back to the groundbreaking experiments conducted by neurophysiologist Benjamin Libet in the early 1980s."
            }
          },
          {
            "id": "m3-r-31",
            "number": 31,
            "prompt": "Modern legal systems generally operate on the assumption that individuals possess free will.",
            "answer": "YES",
            "explanation": "Đoạn E xác nhận trực tiếp nội dung nhận định này: \"Our entire legal and justice system is firmly predicated on the core assumption that individuals possess the conscious, independent agency to rationally choose be...\".",
            "keywords": [
              "modern",
              "legal",
              "systems",
              "generally"
            ],
            "evidence": {
              "ref": "E",
              "quote": "Our entire legal and justice system is firmly predicated on the core assumption that individuals possess the conscious, independent agency to rationally choose between right and wrong."
            }
          },
          {
            "id": "m3-r-32",
            "number": 32,
            "prompt": "Recent studies on complex life decisions have yielded the exact same neurological results as simple button-pressing tasks.",
            "answer": "NOT GIVEN",
            "explanation": "Đoạn F đề cập bối cảnh liên quan (\"Critics frequently point out that the sterile laboratory tasks used in these deterministic experiments—spontaneously flicking a wrist or pressing a plastic button...\") nhưng không hề xác nhận hay phủ nhận chi tiết so sánh/khẳng định trong câu hỏi, nên đáp án là NOT GIVEN.",
            "keywords": [
              "recent",
              "studies",
              "complex",
              "life"
            ],
            "evidence": {
              "ref": "F",
              "quote": "Critics frequently point out that the sterile laboratory tasks used in these deterministic experiments—spontaneously flicking a wrist or pressing a plastic button for absolutely no particular reason—are completely divorced from the complex, deliberate, and deeply meaningful decision-making processes that actually define human life."
            }
          }
        ]
      },
      {
        "id": "m3-r-p3-g2",
        "type": "select",
        "title": "Questions 33–36: Matching Sentence Endings",
        "instructions": "Complete each sentence with the correct ending, A–F, from the box below.",
        "tip": "Đọc kỹ vế đầu để dự đoán ngữ pháp và nội dung vế sau, kiểm tra lại trong bài đọc để chắc chắn vế nối khớp cả nghĩa lẫn lập luận của tác giả.",
        "options": [
          {
            "value": "A",
            "label": "A. consciously intercept and abort an action before it is executed."
          },
          {
            "value": "B",
            "label": "B. holding individuals morally responsible for their actions is unjustified."
          },
          {
            "value": "C",
            "label": "C. the brain initiates physical movement before the person is aware of the choice."
          },
          {
            "value": "D",
            "label": "D. laboratory experiments do not accurately replicate complex human decision-making."
          },
          {
            "value": "E",
            "label": "E. the sense of conscious agency is merely a byproduct of underlying neural events."
          },
          {
            "value": "F",
            "label": "F. individuals are entirely capable of overriding deterministic neurobiology."
          }
        ],
        "optionsTitle": "List of Sentence Endings",
        "questions": [
          {
            "id": "m3-r-33",
            "number": 33,
            "prompt": "The presence of the \"readiness potential\" in Libet's experiments indicates that",
            "answer": "C",
            "explanation": "Đáp án đúng là C. the brain initiates physical movement before the person is aware of the choice.. Căn cứ tại Đoạn C: \"The philosophical implication of Libet’s findings was profound: the physical brain had already subconsciously initiated the action before the conscious mind was e...\".",
            "keywords": [
              "presence",
              "readiness",
              "potential",
              "libet's"
            ],
            "evidence": {
              "ref": "C",
              "quote": "The philosophical implication of Libet’s findings was profound: the physical brain had already subconsciously initiated the action before the conscious mind was even tangentially aware of it."
            }
          },
          {
            "id": "m3-r-34",
            "number": 34,
            "prompt": "Daniel Wegner’s epiphenomenalist perspective proposes that",
            "answer": "E",
            "explanation": "Đáp án đúng là E. the sense of conscious agency is merely a byproduct of underlying neural events.. Căn cứ tại Đoạn C: \"Wegner argued aggressively for an epiphenomenalist view of human consciousness, suggesting that conscious will is merely a secondary, passive byproduct of underly...\".",
            "keywords": [
              "daniel",
              "wegner",
              "epiphenomenalist",
              "perspective"
            ],
            "evidence": {
              "ref": "C",
              "quote": "Wegner argued aggressively for an epiphenomenalist view of human consciousness, suggesting that conscious will is merely a secondary, passive byproduct of underlying brain activity rather than an active driving force."
            }
          },
          {
            "id": "m3-r-35",
            "number": 35,
            "prompt": "The philosophical stance of incompatibilism argues that if neurobiology is strictly deterministic, then",
            "answer": "B",
            "explanation": "Đáp án đúng là B. holding individuals morally responsible for their actions is unjustified.. Căn cứ tại Đoạn E: \"The philosophical stance of incompatibilism actively asserts that a strictly deterministic universe is fundamentally incompatible with the concept of moral respon...\".",
            "keywords": [
              "philosophical",
              "stance",
              "incompatibilism",
              "argues"
            ],
            "evidence": {
              "ref": "E",
              "quote": "The philosophical stance of incompatibilism actively asserts that a strictly deterministic universe is fundamentally incompatible with the concept of moral responsibility."
            }
          },
          {
            "id": "m3-r-36",
            "number": 36,
            "prompt": "Critics urge caution regarding the findings of Libet and Haynes, pointing out that",
            "answer": "D",
            "explanation": "Đáp án đúng là D. laboratory experiments do not accurately replicate complex human decision-making.. Căn cứ tại Đoạn F: \"Critics frequently point out that the sterile laboratory tasks used in these deterministic experiments—spontaneously flicking a wrist or pressing a plastic button...\".",
            "keywords": [
              "critics",
              "urge",
              "caution",
              "regarding"
            ],
            "evidence": {
              "ref": "F",
              "quote": "Critics frequently point out that the sterile laboratory tasks used in these deterministic experiments—spontaneously flicking a wrist or pressing a plastic button for absolutely no particular reason—are completely divorced from the complex, deliberate, and deeply meaningful decision-making processes that actually define human life."
            }
          }
        ]
      },
      {
        "id": "m3-r-p3-g3",
        "type": "select",
        "title": "Questions 37–40: Summary Completion",
        "instructions": "Complete the summary below. Choose ONE WORD ONLY from the box for each answer.",
        "tip": "Đọc toàn bộ đoạn tóm tắt để nắm mạch ý, xác định từ loại cần điền ở mỗi chỗ trống rồi đối chiếu với ngân hàng từ (word bank) và đoạn văn tương ứng.",
        "options": [
          {
            "value": "epiphenomenon",
            "label": "epiphenomenon"
          },
          {
            "value": "veto",
            "label": "veto"
          },
          {
            "value": "readiness potential",
            "label": "readiness potential"
          },
          {
            "value": "fMRI",
            "label": "fMRI"
          },
          {
            "value": "justice",
            "label": "justice"
          },
          {
            "value": "illusion",
            "label": "illusion"
          },
          {
            "value": "EEG",
            "label": "EEG"
          },
          {
            "value": "rehabilitative",
            "label": "rehabilitative"
          }
        ],
        "optionsTitle": "Word Bank",
        "questions": [
          {
            "id": "m3-r-37",
            "number": 37,
            "prompt": "Libet's studies revealed that brain activity, known as a ________, begins milliseconds prior to a person's conscious decision to move.",
            "answer": "readiness potential",
            "explanation": "Từ phù hợp nhất về cả ngữ nghĩa và ngữ pháp trong ngân hàng từ là \"readiness potential\", tương ứng với thông tin tại Đoạn B: \"The EEG revealed a distinct buildup of neurological activity in the motor cortex—a measurable electrical phenomenon known as the readiness potential (Bereitschaft...\".",
            "keywords": [
              "libet's",
              "studies",
              "revealed",
              "brain"
            ],
            "evidence": {
              "ref": "B",
              "quote": "The EEG revealed a distinct buildup of neurological activity in the motor cortex—a measurable electrical phenomenon known as the readiness potential (Bereitschaftspotential)—which demonstrably began approximately 350 milliseconds before the participants reported any conscious awareness of their intention to act."
            }
          },
          {
            "id": "m3-r-38",
            "number": 38,
            "prompt": "Wegner built upon this to describe consciousness as an ________, suggesting it does not cause actions but merely observes them.",
            "answer": "epiphenomenon",
            "explanation": "Từ phù hợp nhất về cả ngữ nghĩa và ngữ pháp trong ngân hàng từ là \"epiphenomenon\", tương ứng với thông tin tại Đoạn C: \"Wegner argued aggressively for an epiphenomenalist view of human consciousness, suggesting that conscious will is merely a secondary, passive byproduct of underly...\".",
            "keywords": [
              "wegner",
              "built",
              "upon",
              "describe"
            ],
            "evidence": {
              "ref": "C",
              "quote": "Wegner argued aggressively for an epiphenomenalist view of human consciousness, suggesting that conscious will is merely a secondary, passive byproduct of underlying brain activity rather than an active driving force."
            }
          },
          {
            "id": "m3-r-39",
            "number": 39,
            "prompt": "More recently, Haynes used sophisticated ________ technology to predict decisions seconds in advance.",
            "answer": "fMRI",
            "explanation": "Từ phù hợp nhất về cả ngữ nghĩa và ngữ pháp trong ngân hàng từ là \"fMRI\", tương ứng với thông tin tại Đoạn D: \"By aggressively analysing the real-time fMRI data using advanced machine learning pattern-recognition algorithms, Haynes’s research team discovered they could acc...\".",
            "keywords": [
              "recently",
              "haynes",
              "used",
              "sophisticated"
            ],
            "evidence": {
              "ref": "D",
              "quote": "By aggressively analysing the real-time fMRI data using advanced machine learning pattern-recognition algorithms, Haynes’s research team discovered they could accurately predict which hand the participant would ultimately choose up to ten full seconds before the participant was consciously aware of having made their own decision."
            }
          },
          {
            "id": "m3-r-40",
            "number": 40,
            "prompt": "These findings raise profound questions about moral responsibility and the foundations of our ________ system.",
            "answer": "justice",
            "explanation": "Từ phù hợp nhất về cả ngữ nghĩa và ngữ pháp trong ngân hàng từ là \"justice\", tương ứng với thông tin tại Đoạn E: \"Our entire legal and justice system is firmly predicated on the core assumption that individuals possess the conscious, independent agency to rationally choose be...\".",
            "keywords": [
              "findings",
              "raise",
              "profound",
              "questions"
            ],
            "evidence": {
              "ref": "E",
              "quote": "Our entire legal and justice system is firmly predicated on the core assumption that individuals possess the conscious, independent agency to rationally choose between right and wrong."
            }
          }
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "readiness potential",
        "definition": "điện thế sẵn sàng (tín hiệu não xuất hiện trước khi có ý định hành động)",
        "phonetic": "/ˈredinəs pəˈtenʃəl/",
        "example": "Libet observed a readiness potential several hundred milliseconds before conscious intent."
      },
      {
        "term": "epiphenomenon",
        "definition": "hiện tượng phụ (hệ quả đi kèm chứ không phải nguyên nhân)",
        "phonetic": "/ˌepɪfɪˈnɒmɪnən/",
        "example": "Wegner argued that conscious will may be an epiphenomenon of unconscious brain processes."
      },
      {
        "term": "determinism",
        "definition": "thuyết tất định (mọi sự kiện đều bị quyết định bởi chuỗi nhân quả trước đó)",
        "phonetic": "/dɪˈtɜːmɪnɪzəm/",
        "example": "Neurobiological determinism challenges traditional assumptions of moral culpability."
      },
      {
        "term": "incompatibilism",
        "definition": "quan điểm bất tương thích giữa thuyết tất định và ý chí tự do",
        "phonetic": "/ˌɪnkəmpætəˈbɪlɪzəm/",
        "example": "Incompatibilists argue that strict determinism undermines retributive punishment."
      },
      {
        "term": "conscious veto",
        "definition": "quyền phủ quyết có ý thức (ngừng hành động vào phút chót)",
        "phonetic": "/ˈkɒnʃəs ˈviːtəʊ/",
        "example": "Libet noted that participants retained a brief window to exercise a conscious veto."
      }
    ]
  }
];
