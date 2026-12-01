import { MOCK_TEST_1_LISTENING_PARTS } from './mock-test-1-listening';
import { MOCK_TEST_1_READING_PASSAGES } from './mock-test-1-reading';
import { MOCK_TEST_1_WRITING_TASKS } from './mock-test-1-writing';
import { MOCK_TEST_2_LISTENING_PARTS } from './mock-test-2-listening';
import { MOCK_TEST_2_READING_PASSAGES } from './mock-test-2-reading';
import { MOCK_TEST_2_WRITING_TASKS } from './mock-test-2-writing';
import { MOCK_TEST_3_LISTENING_PARTS } from './mock-test-3-listening';
import { MOCK_TEST_3_READING_PASSAGES } from './mock-test-3-reading';
import { MOCK_TEST_3_WRITING_TASKS } from './mock-test-3-writing';
import { MOCK_TEST_4_LISTENING_PARTS } from './mock-test-4-listening';
import { MOCK_TEST_4_READING_PASSAGES } from './mock-test-4-reading';
import { MOCK_TEST_4_WRITING_TASKS } from './mock-test-4-writing';
import type { MockTest } from './types';

export const MOCK_TEST_1: MockTest = {
  id: 'mock-academic-test-01',
  slug: 'ielts-academic-mock-test-1',
  title: 'IELTS Academic Full Mock Test 01',
  shortTitle: 'Mock Test 01',
  level: 'Band 6.5–7.5',
  topics: ['Community & Nature', 'Dry-Stone Craft', 'Urban Heat', 'Bilingualism'],
  description:
    'Đề thi thử IELTS Academic đầy đủ chuẩn cấu trúc thi thật: Listening (4 Parts • 40 câu • 30 phút), Reading (3 Passages • 40 câu • 60 phút) và Writing (Task 1 biểu đồ/bảng + Task 2 nghị luận • 60 phút), kèm trang Giải đề chi tiết với bảng paraphrase, bẫy thường gặp, highlight căn cứ và lưu từ vựng sang mục Từ vựng.',
  listening: {
    minutes: 30,
    parts: MOCK_TEST_1_LISTENING_PARTS,
  },
  reading: {
    minutes: 60,
    passages: MOCK_TEST_1_READING_PASSAGES,
  },
  writing: {
    minutes: 60,
    tasks: MOCK_TEST_1_WRITING_TASKS,
  },
};

export const MOCK_TEST_2: MockTest = {
  id: 'mock-academic-test-02',
  slug: 'ielts-academic-mock-test-2',
  title: 'IELTS Academic Full Mock Test 02 — Technology, Urban Design & Quantum',
  shortTitle: 'Mock Test 02',
  level: 'Band 6.5–7.5',
  topics: ['Vertical Farming', 'Urban Psychology', 'Quantum Cryptography', 'Sleep Science'],
  source: {
    name: 'LuchoBazz/ielts-ai-dataset (Synthetic Official Mock)',
    license: 'CC-BY-4.0',
    url: 'https://github.com/LuchoBazz/ielts-ai-dataset',
  },
  description:
    'Bộ đề thi thử chuẩn mô phỏng thi thật kéo từ bộ dữ liệu mở LuchoBazz IELTS AI Dataset (CC-BY-4.0): Listening 40 câu (chuyển nhà, trung tâm cộng đồng, kiến trúc xanh, khoa học giấc ngủ), Reading 40 câu (nông nghiệp thẳng đứng, tâm lý thiết kế đô thị, mật mã lượng tử) và Writing 2 Tasks (năng lượng tái tạo Bắc Âu & giao thông đô thị).',
  listening: {
    minutes: 30,
    parts: MOCK_TEST_2_LISTENING_PARTS,
  },
  reading: {
    minutes: 60,
    passages: MOCK_TEST_2_READING_PASSAGES,
  },
  writing: {
    minutes: 60,
    tasks: MOCK_TEST_2_WRITING_TASKS,
  },
};

export const MOCK_TEST_3: MockTest = {
  id: 'mock-academic-test-03',
  slug: 'ielts-academic-mock-test-3',
  title: 'IELTS Academic Full Mock Test 03 — Advanced Sciences & Logistics (Band 8)',
  shortTitle: 'Mock Test 03',
  level: 'Band 7.5–8.5',
  topics: ['Global Supply Chains', 'Antikythera Mechanism', 'Soil Microbiomes', 'Neuroscience'],
  source: {
    name: 'LuchoBazz/ielts-ai-dataset (Band 8.0 Practice Drill)',
    license: 'CC-BY-4.0',
    url: 'https://github.com/LuchoBazz/ielts-ai-dataset',
  },
  description:
    'Đề thi thử nâng cao mục tiêu Band 7.5–8.5 kéo từ LuchoBazz IELTS AI Dataset (CC-BY-4.0): Listening 40 câu (vận tải biển quốc tế, mở rộng sân bay Greenwich, khảo sát rạn san hô, chuỗi cung ứng toàn cầu), Reading 40 câu (cơ chế Antikythera, hệ vi sinh đất, thần kinh học ý chí tự do) và Writing 2 Tasks (biểu đồ đường điện tái tạo 4 châu lục & xã hội không tiền mặt).',
  listening: {
    minutes: 30,
    parts: MOCK_TEST_3_LISTENING_PARTS,
  },
  reading: {
    minutes: 60,
    passages: MOCK_TEST_3_READING_PASSAGES,
  },
  writing: {
    minutes: 60,
    tasks: MOCK_TEST_3_WRITING_TASKS,
  },
};

export const MOCK_TEST_4: MockTest = {
  id: 'mock-academic-test-04',
  slug: 'ielts-academic-mock-test-4',
  title: 'IELTS Academic Full Mock Test 04 — Engineering, Acoustics & Ecology',
  shortTitle: 'Mock Test 04',
  level: 'Band 7.0–7.5',
  topics: ['London Underground', 'Concert Hall Acoustics', 'Animal Play', 'Coral Reefs'],
  source: {
    name: 'open-lingua/ielts-mastery-hub & LuchoBazz/ielts-ai-dataset',
    license: 'MIT & CC-BY-4.0',
    url: 'https://github.com/open-lingua/ielts-mastery-hub',
  },
  description:
    'Bộ đề tổng hợp từ hai nguồn mở uy tín (open-lingua/ielts-mastery-hub MIT & LuchoBazz Band 7 CC-BY-4.0): Listening 40 câu (đặt phòng khách sạn, tham quan bảo tàng, nghiên cứu năng lượng tái tạo, hệ sinh thái san hô), Reading 40 câu (tàu điện ngầm London, âm học nhà hát, hành vi vui đùa ở động vật) và Writing 2 Tasks (sở hữu/thuê nhà Anh & xứ Wales 1918–2011 & giải pháp giảm tội phạm).',
  listening: {
    minutes: 30,
    parts: MOCK_TEST_4_LISTENING_PARTS,
  },
  reading: {
    minutes: 60,
    passages: MOCK_TEST_4_READING_PASSAGES,
  },
  writing: {
    minutes: 60,
    tasks: MOCK_TEST_4_WRITING_TASKS,
  },
};

export const MOCK_TESTS: MockTest[] = [
  MOCK_TEST_1,
  MOCK_TEST_2,
  MOCK_TEST_3,
  MOCK_TEST_4,
];

export function getMockTestBySlug(slug: string): MockTest | null {
  return MOCK_TESTS.find((t) => t.slug === slug || t.id === slug) ?? null;
}
