'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  BookMarked,
  Brain,
  Layers,
  Plus,
  Sparkles,
  Star,
  Upload,
} from 'lucide-react';
import {
  getVocabStorageUserKey,
  mergeDeckSummariesWithLocalProgress,
  readLocalDeckProgress,
  type LocalDeckProgressStore,
} from '@/lib/vocab-session';
import { VocabImportForm } from './VocabImportForm';
import type { VocabDeckSummary } from '@/lib/vocab-types';

interface VocabHubClientProps {
  decks: VocabDeckSummary[];
  isLoggedIn: boolean;
  userId?: string | null;
}

export function VocabHubClient({
  decks,
  isLoggedIn,
  userId = null,
}: VocabHubClientProps) {
  const router = useRouter();
  const userKey = getVocabStorageUserKey(userId);
  const [deckList, setDeckList] = useState<VocabDeckSummary[]>(decks);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Sync deck `%` progress bars on mount from localStorage (supports guests + fast navigation) and fresh DB
  useEffect(() => {
    let cancelled = false;

    const readStoresForDecks = (targetDecks: VocabDeckSummary[]) => {
      const map: Record<string, LocalDeckProgressStore | null> = {};
      for (const d of targetDecks) {
        map[d.id] = readLocalDeckProgress(userKey, d.id);
      }
      return map;
    };

    const frame = window.requestAnimationFrame(() => {
      if (cancelled) return;
      setDeckList(
        mergeDeckSummariesWithLocalProgress(decks, readStoresForDecks(decks), {
          isLoggedIn,
          fromFreshRemote: false,
        })
      );
    });

    if (isLoggedIn) {
      void fetch('/api/vocab/decks', { cache: 'no-store' })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (!cancelled && Array.isArray(data?.decks) && data.decks.length > 0) {
            const remoteDecks = data.decks as VocabDeckSummary[];
            setDeckList(
              mergeDeckSummariesWithLocalProgress(
                remoteDecks,
                readStoresForDecks(remoteDecks),
                { isLoggedIn: true, fromFreshRemote: true }
              )
            );
          }
        })
        .catch(() => {});
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
    };
  }, [decks, isLoggedIn, userKey]);

  const userDecks = deckList.filter((d) => !d.is_system);
  const systemDecks = deckList.filter((d) => d.is_system);

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800 ring-1 ring-teal-200">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Học từ vựng IELTS • Kiểu Quizlet
            </span>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Kho từ vựng & Thẻ ghi nhớ
            </h1>
            <p className="max-w-2xl text-sm text-slate-600">
              Ôn tập bằng <strong>Thẻ ghi nhớ</strong> (lật thẻ, gợi ý, theo dõi tiến độ), chế độ <strong>Học</strong> theo vòng (Trắc nghiệm, Tự luận, Thẻ), <strong>gắn sao</strong> từ khó, <strong>trộn thẻ</strong> và <strong>nhập danh sách từ file CSV/TSV/TXT</strong>.
            </p>
          </div>

          <div className="shrink-0">
            {isLoggedIn ? (
              <button
                type="button"
                onClick={() => setShowCreateModal(true)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-teal-800 sm:w-auto"
              >
                <Upload className="h-4 w-4" aria-hidden="true" />
                <span>Tạo bộ từ / Nhập file</span>
              </button>
            ) : (
              <Link
                href="/auth/login?next=/vocab"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-teal-800 sm:w-auto"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Đăng nhập để tạo bộ từ riêng</span>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Personal Custom Decks */}
      {isLoggedIn && (
        <section aria-labelledby="my-decks-heading" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2
              id="my-decks-heading"
              className="text-lg font-bold text-slate-900 sm:text-xl"
            >
              Bộ từ vựng của bạn ({userDecks.length})
            </h2>
            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-900"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Thêm bộ mới
            </button>
          </div>

          {userDecks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-7 text-center">
              <p className="text-sm text-slate-600">
                Bạn chưa tạo bộ từ vựng cá nhân nào. Nhấn nút{' '}
                <strong>“Tạo bộ từ / Nhập file”</strong> để tải lên file `.csv`, `.tsv`, `.txt` hoặc dán từ vựng từ Quizlet/Excel.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {userDecks.map((deck) => (
                <DeckSummaryCard key={deck.id} deck={deck} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* System IELTS Academic Sample Decks */}
      <section aria-labelledby="system-decks-heading" className="space-y-4">
        <h2
          id="system-decks-heading"
          className="text-lg font-bold text-slate-900 sm:text-xl"
        >
          Bộ từ IELTS Academic có sẵn ({systemDecks.length})
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {systemDecks.map((deck) => (
            <DeckSummaryCard key={deck.id} deck={deck} />
          ))}
        </div>
      </section>

      {showCreateModal && (
        <VocabImportForm
          mode="create_deck"
          onCancel={() => setShowCreateModal(false)}
          onSuccess={({ deckSlug }) => {
            setShowCreateModal(false);
            if (deckSlug) {
              router.push(`/vocab/${deckSlug}`);
            } else {
              router.refresh();
            }
          }}
        />
      )}
    </div>
  );
}

function DeckSummaryCard({ deck }: { deck: VocabDeckSummary }) {
  const learnedCount =
    deck.learnedCount ?? Math.max(deck.masteredCount, deck.knownCount);
  const learningCount = deck.learningCount ?? 0;
  const masteryPct =
    deck.cardCount > 0
      ? Math.round((learnedCount / deck.cardCount) * 100)
      : 0;
  const learningPct =
    deck.cardCount > 0
      ? Math.min(
          100 - masteryPct,
          Math.round((learningCount / deck.cardCount) * 100)
        )
      : 0;

  return (
    <article className="card-interactive animate-fade-up flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-teal-300">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-0.5 text-xs font-bold text-slate-700">
            <BookMarked className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
            {deck.cardCount} thuật ngữ
          </span>
          <div className="flex items-center gap-2">
            {deck.starredCount > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-800 ring-1 ring-amber-200">
                <Star className="h-3 w-3 fill-amber-500 text-amber-500" aria-hidden="true" />
                {deck.starredCount} sao
              </span>
            )}
            <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-800">
              {deck.is_system ? 'Bộ mẫu IELTS' : 'Của tôi'}
            </span>
          </div>
        </div>

        <Link href={`/vocab/${deck.slug}`} className="group block mt-3">
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-teal-800">
            {deck.title}
          </h3>
          {deck.description && (
            <p className="mt-1 line-clamp-2 text-sm text-slate-600">
              {deck.description}
            </p>
          )}
        </Link>

        {/* Progress Bar (Đã thuộc/biết + Đang học) */}
        <div className="mt-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-600">
            <span>
              Tiến trình Học:{' '}
              <strong className="text-emerald-700">{masteryPct}%</strong>
            </span>
            <span>
              Đã biết {learnedCount}/{deck.cardCount}
              {learningCount > 0 ? ` • Đang học ${learningCount}` : ''}
            </span>
          </div>
          <div className="mt-1.5 flex h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full bg-emerald-600 transition-all duration-300"
              style={{ width: `${masteryPct}%` }}
            />
            {learningPct > 0 && (
              <div
                className="h-full bg-amber-400 transition-all duration-300"
                style={{ width: `${learningPct}%` }}
              />
            )}
          </div>
        </div>
      </div>

      {/* Quick Study Actions */}
      <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4">
        <Link
          href={`/vocab/${deck.slug}/flashcards`}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-3 py-2 text-xs font-bold text-white transition hover:bg-teal-800"
        >
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Thẻ ghi nhớ</span>
        </Link>
        <Link
          href={`/vocab/${deck.slug}/learn`}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-700 px-3 py-2 text-xs font-bold text-white transition hover:bg-indigo-800"
        >
          <Brain className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Học</span>
        </Link>
        <Link
          href={`/vocab/${deck.slug}`}
          className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
        >
          Danh sách từ
        </Link>
      </div>
    </article>
  );
}
