import { MOCK_TEST_1_LISTENING_PARTS } from './mock-test-1-listening';
import { MOCK_TEST_1_READING_PASSAGES } from './mock-test-1-reading';
import { MOCK_TEST_1_WRITING_TASKS } from './mock-test-1-writing';
import type { MockTest } from './types';

export const MOCK_TEST_1: MockTest = {
  id: 'mock-academic-test-01',
  slug: 'ielts-academic-mock-test-1',
  title: 'IELTS Academic Full Mock Test 01',
  shortTitle: 'Mock Test 01',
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

export const MOCK_TESTS: MockTest[] = [MOCK_TEST_1];

export function getMockTestBySlug(slug: string): MockTest | null {
  return MOCK_TESTS.find((t) => t.slug === slug || t.id === slug) ?? null;
}
