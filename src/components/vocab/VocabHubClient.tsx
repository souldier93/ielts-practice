'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpDown,
  BookMarked,
  Brain,
  CheckCircle2,
  CheckSquare,
  Folder,
  FolderInput,
  FolderOpen,
  FolderPlus,
  Layers,
  Loader2,
  Pencil,
  Pin,
  Plus,
  Search,
  Sparkles,
  Star,
  Trash2,
  Upload,
  X,
  Zap,
} from 'lucide-react';
import {
  isAllowedQuizletOrigin,
  QUIZLET_BRIDGE_ACK_TYPE,
  QUIZLET_BRIDGE_PAYLOAD_TYPE,
  QUIZLET_BRIDGE_PROGRESS_TYPE,
  QUIZLET_BRIDGE_QUERY_KEY,
  QUIZLET_BRIDGE_READY_TYPE,
  sanitizeQuizletDeck,
  type QuizletBridgeProgress,
  type QuizletImportDeck,
} from '@/lib/quizlet-import';
import {
  combineUserAndGuestLocalStores,
  getVocabStorageUserKey,
  mergeDeckSummariesWithLocalProgress,
  readLocalDeckProgress,
  syncLocalVocabProgressToServer,
  type LocalDeckProgressStore,
} from '@/lib/vocab-session';
import {
  getDeckCompletionState,
  sortVocabDecks,
} from '@/lib/vocab-utils';
import { QuizletQuickImportModal } from './QuizletQuickImportModal';
import { VocabImportForm } from './VocabImportForm';
import type {
  VocabDeckSortOption,
  VocabDeckStatusFilter,
  VocabDeckSummary,
  VocabFolder,
} from '@/lib/vocab-types';

interface VocabHubClientProps {
  decks: VocabDeckSummary[];
  initialFolders?: VocabFolder[];
  isLoggedIn: boolean;
  userId?: string | null;
}

export function VocabHubClient({
  decks,
  initialFolders = [],
  isLoggedIn,
  userId = null,
}: VocabHubClientProps) {
  const router = useRouter();
  const [liveAuth, setLiveAuth] = useState<{
    isLoggedIn: boolean;
    userId: string | null;
  }>({ isLoggedIn, userId });
  const effectiveLoggedIn = isLoggedIn || liveAuth.isLoggedIn;
  const effectiveUserId = userId ?? liveAuth.userId;
  const userKey = getVocabStorageUserKey(effectiveUserId);
  const [deckList, setDeckList] = useState<VocabDeckSummary[]>(decks);
  const [folders, setFolders] = useState<VocabFolder[]>(initialFolders);
  const [activeFolderId, setActiveFolderId] = useState<string>('all');
  const [deckSearch, setDeckSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<VocabDeckStatusFilter>('all');
  const [sortBy, setSortBy] = useState<VocabDeckSortOption>('pinned_recent');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showQuizletModal, setShowQuizletModal] = useState(false);
  const [bridgeWaiting, setBridgeWaiting] = useState(false);
  const [bridgeProgress, setBridgeProgress] =
    useState<QuizletBridgeProgress | null>(null);
  const [incomingQuizletDecks, setIncomingQuizletDecks] = useState<
    QuizletImportDeck[] | null
  >(null);

  // Folder create/rename & deck assignment modal state
  const [folderModal, setFolderModal] = useState<
    { mode: 'create' } | { mode: 'edit'; folder: VocabFolder } | null
  >(null);
  const [folderNameInput, setFolderNameInput] = useState('');
  const [folderDescInput, setFolderDescInput] = useState('');
  const [folderSubmitting, setFolderSubmitting] = useState(false);
  const [folderError, setFolderError] = useState('');

  const [assignFolder, setAssignFolder] = useState<VocabFolder | null>(null);
  const [assignSelectedIds, setAssignSelectedIds] = useState<
    Record<string, boolean>
  >({});
  const [assignSubmitting, setAssignSubmitting] = useState(false);
  const [assignError, setAssignError] = useState('');

  const [busyDeckId, setBusyDeckId] = useState<string | null>(null);
  const [selectDeleteDecksMode, setSelectDeleteDecksMode] = useState(false);
  const [selectedDeckIds, setSelectedDeckIds] = useState<
    Record<string, boolean>
  >({});
  const [bulkDeletingDecks, setBulkDeletingDecks] = useState(false);
  const [addingDeckBanner, setAddingDeckBanner] = useState<{
    label: string;
    skeletonCount: number;
  } | null>(null);
  const [recentlyAddedDeckIds, setRecentlyAddedDeckIds] = useState<string[]>(
    []
  );
  const [hubError, setHubError] = useState('');

  const readStoresForDecks = useCallback(
    (targetDecks: VocabDeckSummary[], targetUserKey: string) => {
      const map: Record<string, LocalDeckProgressStore | null> = {};
      for (const d of targetDecks) {
        const primary = readLocalDeckProgress(targetUserKey, d.id);
        map[d.id] =
          targetUserKey !== 'guest'
            ? combineUserAndGuestLocalStores(
                primary,
                readLocalDeckProgress('guest', d.id)
              )
            : primary;
      }
      return map;
    },
    []
  );

  const refreshFromServer = useCallback(
    async (isCancelled?: () => boolean) => {
      try {
        const res = await fetch('/api/vocab/decks', { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json().catch(() => null);
        if (
          isCancelled?.() ||
          !Array.isArray(data?.decks) ||
          data.decks.length === 0
        ) {
          return;
        }

        const remoteAuth = Boolean(data.authenticated && data.userId);
        const resolvedUserId = remoteAuth
          ? String(data.userId)
          : effectiveUserId;
        const resolvedLoggedIn = remoteAuth || effectiveLoggedIn;
        const resolvedKey = getVocabStorageUserKey(resolvedUserId);

        if (remoteAuth && resolvedUserId) {
          setLiveAuth((prev) =>
            prev.isLoggedIn && prev.userId === resolvedUserId
              ? prev
              : { isLoggedIn: true, userId: resolvedUserId }
          );

          // Push any guest progress studied before login or any previously failed writes into DB
          const syncResult = await syncLocalVocabProgressToServer(resolvedUserId);
          if (isCancelled?.()) return;

          if (syncResult.syncedCount > 0) {
            const refreshedRes = await fetch('/api/vocab/decks', {
              cache: 'no-store',
            });
            const refreshedData = refreshedRes.ok
              ? await refreshedRes.json().catch(() => null)
              : null;
            if (
              !isCancelled?.() &&
              Array.isArray(refreshedData?.decks) &&
              refreshedData.decks.length > 0
            ) {
              if (Array.isArray(refreshedData?.folders)) {
                setFolders(refreshedData.folders as VocabFolder[]);
              }
              const updatedDecks = refreshedData.decks as VocabDeckSummary[];
              setDeckList(
                mergeDeckSummariesWithLocalProgress(
                  updatedDecks,
                  readStoresForDecks(updatedDecks, resolvedKey),
                  {
                    isLoggedIn: true,
                    fromFreshRemote: refreshedData.progressLoaded !== false,
                  }
                )
              );
              return;
            }
          }
        }

        if (Array.isArray(data.folders)) {
          setFolders(data.folders as VocabFolder[]);
        }

        const remoteDecks = data.decks as VocabDeckSummary[];
        setDeckList(
          mergeDeckSummariesWithLocalProgress(
            remoteDecks,
            readStoresForDecks(remoteDecks, resolvedKey),
            {
              isLoggedIn: resolvedLoggedIn,
              fromFreshRemote:
                resolvedLoggedIn && data.progressLoaded !== false,
            }
          )
        );
      } catch {
        // Keep optimistic localStorage view when offline/restarting
      }
    },
    [effectiveLoggedIn, effectiveUserId, readStoresForDecks]
  );

  // Sync deck `%` progress bars on mount from localStorage (including guest migration + pending retries) and fresh DB
  useEffect(() => {
    let cancelled = false;

    const frame = window.requestAnimationFrame(() => {
      if (cancelled) return;
      setDeckList(
        mergeDeckSummariesWithLocalProgress(
          decks,
          readStoresForDecks(decks, userKey),
          {
            isLoggedIn: effectiveLoggedIn,
            fromFreshRemote: false,
          }
        )
      );
      void refreshFromServer(() => cancelled);
    });

    const handleResumeSync = () => {
      if (document.visibilityState === 'hidden') return;
      void refreshFromServer(() => cancelled);
    };
    window.addEventListener('online', handleResumeSync);
    document.addEventListener('visibilitychange', handleResumeSync);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      window.removeEventListener('online', handleResumeSync);
      document.removeEventListener('visibilitychange', handleResumeSync);
    };
  }, [decks, effectiveLoggedIn, readStoresForDecks, refreshFromServer, userKey]);

  // Listen for 1-click Quizlet Bookmarklet bridge (`?quizlet_bridge=1` + postMessage from quizlet.com)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const isBridgeLaunch = params.get(QUIZLET_BRIDGE_QUERY_KEY) === '1';

    let readyInterval: number | null = null;
    const frame = isBridgeLaunch
      ? window.requestAnimationFrame(() => {
          setShowQuizletModal(true);
          setBridgeWaiting(true);
          setBridgeProgress(null);
        })
      : null;

    const notifyOpenerReady = () => {
      if (!window.opener) return;
      try {
        window.opener.postMessage({ type: QUIZLET_BRIDGE_READY_TYPE }, '*');
      } catch {
        // Opener may already be closed
      }
    };

    const handleBridgeMessage = (event: MessageEvent) => {
      if (!isAllowedQuizletOrigin(event.origin)) return;
      if (window.opener && event.source !== window.opener) return;
      const data = event.data as Record<string, unknown> | null;
      if (!data || typeof data !== 'object') return;

      if (data.type === QUIZLET_BRIDGE_PROGRESS_TYPE) {
        const current = Number(data.current ?? 0);
        const total = Number(data.total ?? 0);
        const currentTitle = String(data.currentTitle ?? '').trim();
        setShowQuizletModal(true);
        setBridgeWaiting(true);
        setBridgeProgress({
          current,
          total,
          ...(currentTitle ? { currentTitle } : {}),
        });
        return;
      }

      if (data.type === QUIZLET_BRIDGE_PAYLOAD_TYPE) {
        const rawList = Array.isArray(data.decks) ? data.decks : [];
        const validDecks = rawList
          .map((item) => sanitizeQuizletDeck(item))
          .filter((d): d is QuizletImportDeck => Boolean(d));

        if (validDecks.length === 0) return;

        setIncomingQuizletDecks(validDecks);
        setBridgeWaiting(false);
        setBridgeProgress(null);
        setShowQuizletModal(true);

        if (readyInterval !== null) {
          window.clearInterval(readyInterval);
          readyInterval = null;
        }

        try {
          (event.source as WindowProxy | null)?.postMessage(
            { type: QUIZLET_BRIDGE_ACK_TYPE, receivedCount: validDecks.length },
            event.origin
          );
        } catch {
          // Ignore ack errors if opener closed
        }

        // Clean `?quizlet_bridge=1` so page refreshes do not re-trigger waiting state
        if (window.location.search.includes(QUIZLET_BRIDGE_QUERY_KEY)) {
          const cleanUrl = new URL(window.location.href);
          cleanUrl.searchParams.delete(QUIZLET_BRIDGE_QUERY_KEY);
          window.history.replaceState({}, '', cleanUrl.pathname + cleanUrl.search);
        }
      }
    };

    window.addEventListener('message', handleBridgeMessage);

    if (isBridgeLaunch) {
      notifyOpenerReady();
      let pingCount = 0;
      readyInterval = window.setInterval(() => {
        if (++pingCount > 25) {
          if (readyInterval !== null) window.clearInterval(readyInterval);
          readyInterval = null;
          return;
        }
        notifyOpenerReady();
      }, 350);
    }

    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      if (readyInterval !== null) window.clearInterval(readyInterval);
      window.removeEventListener('message', handleBridgeMessage);
    };
  }, []);

  const handleCloseQuizletModal = useCallback(() => {
    setShowQuizletModal(false);
    setBridgeWaiting(false);
    setBridgeProgress(null);
    setIncomingQuizletDecks(null);
    if (window.location.search.includes(QUIZLET_BRIDGE_QUERY_KEY)) {
      const cleanUrl = new URL(window.location.href);
      cleanUrl.searchParams.delete(QUIZLET_BRIDGE_QUERY_KEY);
      window.history.replaceState({}, '', cleanUrl.pathname + cleanUrl.search);
    }
  }, []);

  // Hydrate persisted sort preference after mount
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem('ielts_vocab_sort_v1');
        if (
          saved === 'pinned_recent' ||
          saved === 'title_asc' ||
          saved === 'title_desc' ||
          saved === 'completed_bottom' ||
          saved === 'progress_desc' ||
          saved === 'progress_asc' ||
          saved === 'cards_desc'
        ) {
          setSortBy(saved);
        }
      } catch {
        // Ignore storage errors
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  // Close folder modals on Escape
  useEffect(() => {
    if (!folderModal && !assignFolder) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (folderModal && !folderSubmitting) {
        setFolderModal(null);
      } else if (assignFolder && !assignSubmitting) {
        setAssignFolder(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [assignFolder, assignSubmitting, folderModal, folderSubmitting]);

  const userDecks = deckList.filter((d) => !d.is_system);
  const systemDecks = deckList.filter((d) => d.is_system);
  const activeFolder =
    folders.find((f) => f.id === activeFolderId) ?? null;
  const effectiveFolderFilter =
    activeFolderId === 'all' ||
    activeFolderId === 'unassigned' ||
    activeFolder
      ? activeFolderId
      : 'all';

  const folderDeckCountMap = new Map<string, number>();
  let unassignedCount = 0;
  for (const d of userDecks) {
    if (d.folder_id && folders.some((f) => f.id === d.folder_id)) {
      folderDeckCountMap.set(
        d.folder_id,
        (folderDeckCountMap.get(d.folder_id) ?? 0) + 1
      );
    } else {
      unassignedCount++;
    }
  }

  const folderFilteredUserDecks = userDecks.filter((d) => {
    if (effectiveFolderFilter === 'all') return true;
    if (effectiveFolderFilter === 'unassigned') {
      return !d.folder_id || !folders.some((f) => f.id === d.folder_id);
    }
    return d.folder_id === effectiveFolderFilter;
  });

  const pinnedUserCount = folderFilteredUserDecks.filter((d) =>
    Boolean(d.isPinned)
  ).length;
  const completedUserCount = folderFilteredUserDecks.filter(
    (d) => getDeckCompletionState(d).isCompleted
  ).length;
  const inProgressUserCount = folderFilteredUserDecks.filter(
    (d) => getDeckCompletionState(d).status === 'in_progress'
  ).length;
  const notStartedUserCount = folderFilteredUserDecks.filter(
    (d) => getDeckCompletionState(d).status === 'not_started'
  ).length;

  const trimmedDeckQuery = deckSearch.trim().toLowerCase();
  const filteredUserDecks = sortVocabDecks(
    folderFilteredUserDecks.filter((d) => {
      const st = getDeckCompletionState(d);
      if (statusFilter === 'pinned' && !d.isPinned) return false;
      if (statusFilter === 'completed' && !st.isCompleted) return false;
      if (statusFilter === 'in_progress' && st.status !== 'in_progress') {
        return false;
      }
      if (statusFilter === 'not_started' && st.status !== 'not_started') {
        return false;
      }
      if (!trimmedDeckQuery) return true;
      return (
        d.title.toLowerCase().includes(trimmedDeckQuery) ||
        d.description.toLowerCase().includes(trimmedDeckQuery)
      );
    }),
    sortBy
  );

  const sortedSystemDecks = sortVocabDecks(
    systemDecks.filter((d) => {
      if (!trimmedDeckQuery) return true;
      return (
        d.title.toLowerCase().includes(trimmedDeckQuery) ||
        d.description.toLowerCase().includes(trimmedDeckQuery)
      );
    }),
    sortBy
  );

  const folderNameById = new Map(folders.map((f) => [f.id, f.name]));

  function openCreateFolderModal() {
    setFolderError('');
    setFolderNameInput('');
    setFolderDescInput('');
    setFolderModal({ mode: 'create' });
  }

  function openEditFolderModal(folder: VocabFolder) {
    setFolderError('');
    setFolderNameInput(folder.name);
    setFolderDescInput(folder.description ?? '');
    setFolderModal({ mode: 'edit', folder });
  }

  function openAssignDecksModal(folder: VocabFolder) {
    setAssignError('');
    const initial: Record<string, boolean> = {};
    for (const d of userDecks) {
      initial[d.id] = d.folder_id === folder.id;
    }
    setAssignSelectedIds(initial);
    setAssignFolder(folder);
  }

  async function handleSubmitFolderModal(e: React.FormEvent) {
    e.preventDefault();
    if (!folderModal || folderSubmitting) return;
    const trimmedName = folderNameInput.trim();
    if (!trimmedName) {
      setFolderError('Vui lòng nhập tên thư mục.');
      return;
    }

    setFolderSubmitting(true);
    setFolderError('');
    try {
      if (folderModal.mode === 'create') {
        const res = await fetch('/api/vocab/folders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: trimmedName,
            description: folderDescInput.trim(),
          }),
        });
        const payload = await res.json().catch(() => null);
        if (!res.ok || !payload?.folder) {
          setFolderError(payload?.error || 'Không thể tạo thư mục.');
          return;
        }
        const created = payload.folder as VocabFolder;
        setFolders((prev) => [created, ...prev]);
        setActiveFolderId(created.id);
        setFolderModal(null);
      } else {
        const res = await fetch(`/api/vocab/folders/${folderModal.folder.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: trimmedName,
            description: folderDescInput.trim(),
          }),
        });
        const payload = await res.json().catch(() => null);
        if (!res.ok || !payload?.folder) {
          setFolderError(payload?.error || 'Không thể cập nhật thư mục.');
          return;
        }
        const updated = payload.folder as VocabFolder;
        setFolders((prev) =>
          prev.map((f) => (f.id === updated.id ? updated : f))
        );
        setFolderModal(null);
      }
    } catch {
      setFolderError('Lỗi kết nối khi lưu thư mục.');
    } finally {
      setFolderSubmitting(false);
    }
  }

  async function handleSaveAssignDecks() {
    if (!assignFolder || assignSubmitting) return;
    setAssignSubmitting(true);
    setAssignError('');
    const deckIds = Object.entries(assignSelectedIds)
      .filter(([, checked]) => checked)
      .map(([id]) => id);

    try {
      const res = await fetch(`/api/vocab/folders/${assignFolder.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ deckIds }),
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok) {
        setAssignError(payload?.error || 'Không thể cập nhật học phần trong thư mục.');
        return;
      }
      const idSet = new Set(deckIds);
      setDeckList((prev) =>
        prev.map((d) => {
          if (d.is_system) return d;
          if (idSet.has(d.id)) return { ...d, folder_id: assignFolder.id };
          if (d.folder_id === assignFolder.id) return { ...d, folder_id: null };
          return d;
        })
      );
      setAssignFolder(null);
    } catch {
      setAssignError('Lỗi kết nối khi cập nhật thư mục.');
    } finally {
      setAssignSubmitting(false);
    }
  }

  async function handleDeleteFolder(folder: VocabFolder) {
    const count = folderDeckCountMap.get(folder.id) ?? 0;
    const msg =
      count > 0
        ? `Xóa thư mục "${folder.name}"?\n\n${count} học phần bên trong sẽ KHÔNG bị xóa mà được chuyển về mục "Chưa xếp thư mục".`
        : `Xóa thư mục "${folder.name}"?`;
    if (!window.confirm(msg)) return;

    setHubError('');
    try {
      const res = await fetch(`/api/vocab/folders/${folder.id}`, {
        method: 'DELETE',
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok) {
        setHubError(payload?.error || 'Không thể xóa thư mục.');
        return;
      }
      setFolders((prev) => prev.filter((f) => f.id !== folder.id));
      setDeckList((prev) =>
        prev.map((d) =>
          d.folder_id === folder.id ? { ...d, folder_id: null } : d
        )
      );
      if (activeFolderId === folder.id) {
        setActiveFolderId('all');
      }
    } catch {
      setHubError('Lỗi kết nối khi xóa thư mục.');
    }
  }

  async function handleTogglePinDeck(deck: VocabDeckSummary) {
    if (!effectiveLoggedIn || busyDeckId) return;
    const nextPinned = !Boolean(deck.isPinned);
    const prevPinned = Boolean(deck.isPinned);
    const prevPinnedAt = deck.pinnedAt ?? null;
    const nowIso = new Date().toISOString();

    setHubError('');
    setDeckList((prev) =>
      prev.map((d) =>
        d.id === deck.id
          ? { ...d, isPinned: nextPinned, pinnedAt: nextPinned ? nowIso : null }
          : d
      )
    );

    try {
      const res = await fetch(`/api/vocab/decks/${deck.id}/preferences`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isPinned: nextPinned }),
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok) {
        setDeckList((prev) =>
          prev.map((d) =>
            d.id === deck.id
              ? { ...d, isPinned: prevPinned, pinnedAt: prevPinnedAt }
              : d
          )
        );
        setHubError(payload?.error || 'Không thể cập nhật trạng thái ghim.');
      }
    } catch {
      setDeckList((prev) =>
        prev.map((d) =>
          d.id === deck.id
            ? { ...d, isPinned: prevPinned, pinnedAt: prevPinnedAt }
            : d
        )
      );
      setHubError('Lỗi kết nối khi lưu trạng thái ghim học phần.');
    }
  }

  async function handleToggleCompleteDeck(deck: VocabDeckSummary) {
    if (!effectiveLoggedIn || busyDeckId) return;
    const nextCompleted = !Boolean(deck.isCompletedManual);
    const prevCompleted = Boolean(deck.isCompletedManual);
    const prevCompletedAt = deck.completedAt ?? null;
    const nowIso = new Date().toISOString();

    setHubError('');
    setDeckList((prev) =>
      prev.map((d) =>
        d.id === deck.id
          ? {
              ...d,
              isCompletedManual: nextCompleted,
              completedAt: nextCompleted ? nowIso : null,
            }
          : d
      )
    );

    try {
      const res = await fetch(`/api/vocab/decks/${deck.id}/preferences`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isCompleted: nextCompleted }),
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok) {
        setDeckList((prev) =>
          prev.map((d) =>
            d.id === deck.id
              ? {
                  ...d,
                  isCompletedManual: prevCompleted,
                  completedAt: prevCompletedAt,
                }
              : d
          )
        );
        setHubError(
          payload?.error || 'Không thể cập nhật trạng thái hoàn thành.'
        );
      }
    } catch {
      setDeckList((prev) =>
        prev.map((d) =>
          d.id === deck.id
            ? {
                ...d,
                isCompletedManual: prevCompleted,
                completedAt: prevCompletedAt,
              }
            : d
        )
      );
      setHubError('Lỗi kết nối khi đánh dấu hoàn thành học phần.');
    }
  }

  async function handleMoveDeckFolder(deckId: string, nextFolderId: string | null) {
    setBusyDeckId(deckId);
    setHubError('');
    try {
      const res = await fetch(`/api/vocab/decks/${deckId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ folderId: nextFolderId }),
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok) {
        setHubError(payload?.error || 'Không thể di chuyển học phần sang thư mục này.');
        return;
      }
      setDeckList((prev) =>
        prev.map((d) =>
          d.id === deckId ? { ...d, folder_id: nextFolderId } : d
        )
      );
    } catch {
      setHubError('Lỗi kết nối khi di chuyển học phần.');
    } finally {
      setBusyDeckId(null);
    }
  }

  async function handleDeleteDeck(deck: VocabDeckSummary) {
    if (deck.is_system) return;
    if (
      !window.confirm(
        `Xóa vĩnh viễn học phần "${deck.title}" (${deck.cardCount} thẻ từ)? Thao tác này không thể hoàn tác.`
      )
    ) {
      return;
    }
    setBusyDeckId(deck.id);
    setHubError('');
    try {
      const res = await fetch(`/api/vocab/decks/${deck.id}`, {
        method: 'DELETE',
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok) {
        setHubError(payload?.error || 'Không thể xóa học phần.');
        return;
      }
      setDeckList((prev) => prev.filter((d) => d.id !== deck.id));
      setSelectedDeckIds((prev) => {
        if (!(deck.id in prev)) return prev;
        const next = { ...prev };
        delete next[deck.id];
        return next;
      });
    } catch {
      setHubError('Lỗi kết nối khi xóa học phần.');
    } finally {
      setBusyDeckId(null);
    }
  }

  const selectedDeckIdsList = Object.entries(selectedDeckIds)
    .filter(([, checked]) => checked)
    .map(([id]) => id);

  async function handleBulkDeleteDecks() {
    if (bulkDeletingDecks || selectedDeckIdsList.length === 0) return;
    if (
      !window.confirm(
        `Xóa vĩnh viễn ${selectedDeckIdsList.length} học phần đã chọn và toàn bộ thẻ từ bên trong? Thao tác không thể hoàn tác.`
      )
    ) {
      return;
    }

    setBulkDeletingDecks(true);
    setHubError('');
    const deletedIds = new Set<string>();
    let failedCount = 0;

    try {
      for (const id of selectedDeckIdsList) {
        try {
          const res = await fetch(`/api/vocab/decks/${id}`, {
            method: 'DELETE',
          });
          if (res.ok) {
            deletedIds.add(id);
          } else {
            failedCount++;
          }
        } catch {
          failedCount++;
        }
      }

      if (deletedIds.size > 0) {
        setDeckList((prev) => prev.filter((d) => !deletedIds.has(d.id)));
      }
      setSelectedDeckIds({});
      setSelectDeleteDecksMode(false);
      if (failedCount > 0) {
        setHubError(
          `Đã xóa ${deletedIds.size} học phần, nhưng có ${failedCount} học phần không thể xóa.`
        );
      }
    } finally {
      setBulkDeletingDecks(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800 ring-1 ring-teal-200">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Học từ vựng IELTS • Kiểu Quizlet
            </span>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Kho từ vựng & Thẻ ghi nhớ
            </h1>
            <p className="max-w-2xl text-sm text-slate-600">
              Ôn tập bằng <strong>Thẻ ghi nhớ</strong> (lật thẻ, gợi ý, theo dõi tiến độ), chế độ <strong>Học</strong> theo vòng (Trắc nghiệm, Tự luận, Thẻ), <strong>gắn sao</strong> từ khó, <strong>trộn thẻ</strong> và <strong>nhập siêu tốc từ Quizlet</strong> hoặc file CSV/TSV/TXT.
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
            {effectiveLoggedIn ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setIncomingQuizletDecks(null);
                    setBridgeWaiting(false);
                    setBridgeProgress(null);
                    setShowQuizletModal(true);
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-700 px-4 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-indigo-800 sm:w-auto"
                >
                  <Zap className="h-4 w-4" aria-hidden="true" />
                  <span>Nhập nhanh Quizlet</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(true)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-teal-800 sm:w-auto"
                >
                  <Upload className="h-4 w-4" aria-hidden="true" />
                  <span>Tạo bộ từ / Nhập file</span>
                </button>
              </>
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

      {/* Personal Custom Decks & Folders */}
      {effectiveLoggedIn && (
        <section aria-labelledby="my-decks-heading" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="my-decks-heading"
              className="text-lg font-bold text-slate-900 sm:text-xl"
            >
              Bộ từ vựng của bạn ({userDecks.length})
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={openCreateFolderModal}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800 sm:text-sm"
              >
                <FolderPlus className="h-4 w-4 text-teal-700" aria-hidden="true" />
                Tạo thư mục
              </button>
              {userDecks.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectDeleteDecksMode((prev) => {
                      if (prev) setSelectedDeckIds({});
                      return !prev;
                    });
                  }}
                  aria-pressed={selectDeleteDecksMode}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                    selectDeleteDecksMode
                      ? 'border-rose-300 bg-rose-50 text-rose-800'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-rose-200 hover:bg-rose-50/70 hover:text-rose-800'
                  }`}
                >
                  <CheckSquare className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {selectDeleteDecksMode ? 'Thoát chọn xóa' : 'Chọn xóa nhiều bộ'}
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setIncomingQuizletDecks(null);
                  setBridgeWaiting(false);
                  setBridgeProgress(null);
                  setShowQuizletModal(true);
                }}
                className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 hover:text-indigo-900"
              >
                <Zap className="h-4 w-4" aria-hidden="true" />
                Nhập từ Quizlet
              </button>
              <button
                type="button"
                onClick={() => setShowCreateModal(true)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-900"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Thêm bộ mới
              </button>
            </div>
          </div>

          {hubError && (
            <div
              role="alert"
              className="flex items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-900"
            >
              <span className="inline-flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
                {hubError}
              </span>
              <button
                type="button"
                onClick={() => setHubError('')}
                aria-label="Đóng thông báo lỗi"
                className="rounded p-1 hover:bg-rose-100"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Folder Filter Pills */}
          <div
            role="tablist"
            aria-label="Thư mục học phần"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={effectiveFolderFilter === 'all'}
              onClick={() => setActiveFolderId('all')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                effectiveFolderFilter === 'all'
                  ? 'bg-teal-700 text-white shadow-xs'
                  : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100'
              }`}
            >
              <span>Tất cả</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[11px] ${
                  effectiveFolderFilter === 'all'
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {userDecks.length}
              </span>
            </button>

            {folders.map((folder) => {
              const count = folderDeckCountMap.get(folder.id) ?? 0;
              const isSelected = effectiveFolderFilter === folder.id;
              return (
                <button
                  key={folder.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFolderId(folder.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    isSelected
                      ? 'bg-indigo-700 text-white shadow-xs'
                      : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:border-indigo-200 hover:bg-indigo-50/70'
                  }`}
                >
                  {isSelected ? (
                    <FolderOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <Folder className="h-3.5 w-3.5 shrink-0 text-indigo-600" aria-hidden="true" />
                  )}
                  <span className="max-w-[180px] truncate">{folder.name}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}

            {folders.length > 0 && (
              <button
                type="button"
                role="tab"
                aria-selected={effectiveFolderFilter === 'unassigned'}
                onClick={() => setActiveFolderId('unassigned')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  effectiveFolderFilter === 'unassigned'
                    ? 'bg-slate-800 text-white shadow-xs'
                    : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100'
                }`}
              >
                <span>Chưa xếp thư mục</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[11px] ${
                    effectiveFolderFilter === 'unassigned'
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {unassignedCount}
                </span>
              </button>
            )}
          </div>

          {/* Active Folder Header Bar */}
          {activeFolder && (
            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/70 px-4 py-3.5 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <FolderOpen
                    className="h-4 w-4 shrink-0 text-indigo-700"
                    aria-hidden="true"
                  />
                  <h3 className="truncate text-sm font-extrabold text-indigo-950 sm:text-base">
                    {activeFolder.name}
                  </h3>
                  <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-indigo-700 ring-1 ring-indigo-200">
                    {filteredUserDecks.length} học phần
                  </span>
                </div>
                {activeFolder.description && (
                  <p className="mt-1 text-xs text-indigo-900/80">
                    {activeFolder.description}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => openAssignDecksModal(activeFolder)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-700 px-3 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-indigo-800"
                >
                  <FolderInput className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Thêm / Bỏ học phần</span>
                </button>
                <button
                  type="button"
                  onClick={() => openEditFolderModal(activeFolder)}
                  className="inline-flex items-center gap-1 rounded-xl border border-indigo-200 bg-white px-3 py-1.5 text-xs font-semibold text-indigo-900 transition hover:bg-indigo-100/60"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Đổi tên</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleDeleteFolder(activeFolder)}
                  className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-white px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-50"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Xóa thư mục</span>
                </button>
              </div>
            </div>
          )}

          {/* Search, Status Filter & Sort Bar */}
          {userDecks.length > 0 && (
            <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    ['all', `Tất cả (${folderFilteredUserDecks.length})`],
                    ['pinned', `Đã ghim (${pinnedUserCount})`],
                    ['in_progress', `Đang học (${inProgressUserCount})`],
                    ['not_started', `Chưa học (${notStartedUserCount})`],
                    ['completed', `Đã xong (${completedUserCount})`],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setStatusFilter(key)}
                    className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                      statusFilter === key
                        ? key === 'completed'
                          ? 'bg-emerald-700 text-white'
                          : key === 'pinned'
                          ? 'bg-amber-600 text-white'
                          : 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="relative flex-1 sm:w-52">
                  <label htmlFor="vocab-hub-search" className="sr-only">
                    Tìm kiếm học phần
                  </label>
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="vocab-hub-search"
                    type="search"
                    value={deckSearch}
                    onChange={(e) => setDeckSearch(e.target.value)}
                    placeholder="Tìm học phần..."
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 py-1.5 pl-8 pr-3 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:bg-white"
                  />
                </div>

                <label className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700">
                  <ArrowUpDown
                    className="h-3.5 w-3.5 shrink-0 text-teal-700"
                    aria-hidden="true"
                  />
                  <span className="sr-only">Sắp xếp học phần</span>
                  <select
                    value={sortBy}
                    onChange={(e) => {
                      const next = e.target.value as VocabDeckSortOption;
                      setSortBy(next);
                      try {
                        window.localStorage.setItem('ielts_vocab_sort_v1', next);
                      } catch {}
                    }}
                    className="bg-transparent text-xs font-bold text-slate-800 focus:outline-none"
                  >
                    <option value="pinned_recent">Ghim lên đầu • Mới cập nhật</option>
                    <option value="title_asc">Tên A → Z (01 → 99)</option>
                    <option value="title_desc">Tên Z → A</option>
                    <option value="completed_bottom">Chưa xong trước → Đã xong cuối</option>
                    <option value="progress_desc">Tiến trình cao → thấp</option>
                    <option value="progress_asc">Tiến trình thấp → cao</option>
                    <option value="cards_desc">Nhiều thuật ngữ nhất</option>
                  </select>
                </label>
              </div>
            </div>
          )}

          {selectDeleteDecksMode && filteredUserDecks.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50/70 px-4 py-3">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-rose-950">
                <span>
                  Đã chọn{' '}
                  <strong className="text-rose-700">
                    {selectedDeckIdsList.length}
                  </strong>{' '}
                  học phần
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const next: Record<string, boolean> = { ...selectedDeckIds };
                    for (const d of filteredUserDecks) next[d.id] = true;
                    setSelectedDeckIds(next);
                  }}
                  className="font-bold text-teal-800 underline-offset-2 hover:underline"
                >
                  Chọn tất cả đang hiện ({filteredUserDecks.length})
                </button>
                {selectedDeckIdsList.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedDeckIds({})}
                    className="font-semibold text-slate-600 underline-offset-2 hover:underline"
                  >
                    Bỏ chọn
                  </button>
                )}
              </div>

              <button
                type="button"
                disabled={
                  selectedDeckIdsList.length === 0 || bulkDeletingDecks
                }
                onClick={() => void handleBulkDeleteDecks()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {bulkDeletingDecks ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>Xóa {selectedDeckIdsList.length} bộ đã chọn</span>
              </button>
            </div>
          )}

          {addingDeckBanner && (
            <div
              role="status"
              aria-live="polite"
              className="space-y-3 rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-50/90 via-white to-teal-50/80 p-4 shadow-xs animate-pop-in"
            >
              <div className="flex items-center gap-2.5 text-sm font-bold text-indigo-950">
                <Loader2
                  className="h-4 w-4 shrink-0 animate-spin text-indigo-700"
                  aria-hidden="true"
                />
                <span>{addingDeckBanner.label}</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-indigo-100">
                <div className="animate-shimmer-bar h-full w-1/3 rounded-full bg-gradient-to-r from-indigo-500 via-teal-500 to-indigo-600" />
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {Array.from({
                  length: Math.min(2, Math.max(1, addingDeckBanner.skeletonCount)),
                }).map((_, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-indigo-100 bg-white/90 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="skeleton-shimmer h-5 w-24 rounded-full" />
                      <div className="skeleton-shimmer h-5 w-16 rounded-full" />
                    </div>
                    <div className="skeleton-shimmer h-5 w-3/4 rounded-md" />
                    <div className="skeleton-shimmer h-2 w-full rounded-full" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {userDecks.length === 0 && !addingDeckBanner ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-7 text-center">
              <p className="text-sm text-slate-600">
                Bạn chưa tạo bộ từ vựng cá nhân nào. Nhấn nút{' '}
                <strong>“Nhập nhanh Quizlet”</strong> để chuyển cả bộ hoặc thư mục từ Quizlet trong 1 click, hoặc{' '}
                <strong>“Tạo bộ từ / Nhập file”</strong> để tải file `.csv`, `.tsv`, `.txt`.
              </p>
            </div>
          ) : filteredUserDecks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-7 text-center space-y-3">
              <p className="text-sm text-slate-600">
                {trimmedDeckQuery || statusFilter !== 'all'
                  ? 'Không tìm thấy học phần nào khớp với bộ lọc hoặc từ khóa tìm kiếm hiện tại.'
                  : activeFolder
                  ? `Thư mục "${activeFolder.name}" chưa có học phần nào.`
                  : 'Tất cả học phần cá nhân của bạn đều đã được xếp vào thư mục.'}
              </p>
              {(trimmedDeckQuery || statusFilter !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setDeckSearch('');
                    setStatusFilter('all');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
                >
                  Xóa bộ lọc tìm kiếm
                </button>
              )}
              {activeFolder && !trimmedDeckQuery && statusFilter === 'all' && (
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => openAssignDecksModal(activeFolder)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-700 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-800"
                  >
                    <FolderInput className="h-4 w-4" aria-hidden="true" />
                    Chọn học phần đưa vào thư mục
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIncomingQuizletDecks(null);
                      setBridgeWaiting(false);
                      setBridgeProgress(null);
                      setShowQuizletModal(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-800 hover:bg-indigo-100"
                  >
                    <Zap className="h-4 w-4" aria-hidden="true" />
                    Nhập từ Quizlet vào thư mục này
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredUserDecks.map((deck) => (
                <DeckSummaryCard
                  key={deck.id}
                  deck={deck}
                  folders={folders}
                  folderName={
                    deck.folder_id
                      ? folderNameById.get(deck.folder_id) ?? null
                      : null
                  }
                  busy={busyDeckId === deck.id || bulkDeletingDecks}
                  isJustAdded={recentlyAddedDeckIds.includes(deck.id)}
                  selectMode={selectDeleteDecksMode}
                  selected={Boolean(selectedDeckIds[deck.id])}
                  onToggleSelect={(checked) =>
                    setSelectedDeckIds((prev) => ({
                      ...prev,
                      [deck.id]: checked,
                    }))
                  }
                  onMoveFolder={(nextId) =>
                    void handleMoveDeckFolder(deck.id, nextId)
                  }
                  onTogglePin={() => void handleTogglePinDeck(deck)}
                  onToggleComplete={() => void handleToggleCompleteDeck(deck)}
                  onDeleteDeck={() => void handleDeleteDeck(deck)}
                />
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
          Bộ từ IELTS Academic có sẵn ({sortedSystemDecks.length})
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {sortedSystemDecks.map((deck) => (
            <DeckSummaryCard
              key={deck.id}
              deck={deck}
              onTogglePin={
                effectiveLoggedIn
                  ? () => void handleTogglePinDeck(deck)
                  : undefined
              }
              onToggleComplete={
                effectiveLoggedIn
                  ? () => void handleToggleCompleteDeck(deck)
                  : undefined
              }
            />
          ))}
        </div>
      </section>

      {showCreateModal && (
        <VocabImportForm
          mode="create_deck"
          folders={folders}
          defaultFolderId={activeFolder ? activeFolder.id : null}
          onCancel={() => setShowCreateModal(false)}
          onSuccess={({ deckSlug, addedCount }) => {
            setShowCreateModal(false);
            setAddingDeckBanner({
              label: deckSlug
                ? `Đã tạo học phần (${addedCount} từ) — đang mở trang học...`
                : `Đang cập nhật học phần mới (${addedCount} từ) vào kho...`,
              skeletonCount: 1,
            });
            if (deckSlug) {
              router.push(`/vocab/${deckSlug}`);
            } else {
              void refreshFromServer().finally(() => {
                setAddingDeckBanner(null);
              });
              router.refresh();
            }
          }}
        />
      )}

      {showQuizletModal && (
        <QuizletQuickImportModal
          existingTitles={userDecks.map((d) => d.title)}
          folders={folders}
          defaultFolderId={activeFolder ? activeFolder.id : null}
          incomingDecks={incomingQuizletDecks}
          bridgeWaiting={bridgeWaiting}
          bridgeProgress={bridgeProgress}
          onClose={handleCloseQuizletModal}
          onImported={(importRes) => {
            const createdCount = importRes.created.length;
            if (createdCount > 0) {
              const newIds = importRes.created.map((c) => c.id);
              setRecentlyAddedDeckIds(newIds);
              setAddingDeckBanner({
                label: `Đang đồng bộ ${createdCount} học phần mới (${importRes.summary.totalCardsCreated} từ) vào kho của bạn...`,
                skeletonCount: createdCount,
              });
              window.setTimeout(() => {
                setRecentlyAddedDeckIds((prev) =>
                  prev.filter((id) => !newIds.includes(id))
                );
              }, 8000);
            }
            void refreshFromServer().finally(() => {
              setAddingDeckBanner(null);
            });
            router.refresh();
          }}
        />
      )}

      {/* Create / Rename Folder Modal (click-outside + Escape closes) */}
      {folderModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="folder-modal-title"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !folderSubmitting) {
              setFolderModal(null);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl animate-modal-in">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div className="flex items-center gap-2">
                <FolderPlus className="h-5 w-5 text-indigo-700" aria-hidden="true" />
                <h2
                  id="folder-modal-title"
                  className="text-base font-bold text-slate-900"
                >
                  {folderModal.mode === 'create'
                    ? 'Tạo thư mục học phần mới'
                    : 'Đổi tên thư mục'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setFolderModal(null)}
                disabled={folderSubmitting}
                aria-label="Đóng hộp thoại thư mục"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmitFolderModal} className="space-y-4 p-5">
              {folderError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-semibold text-rose-900"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
                  <span>{folderError}</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="vocab-folder-name-input"
                  className="block text-xs font-bold text-slate-800"
                >
                  Tên thư mục <span className="text-rose-600">*</span>
                </label>
                <input
                  id="vocab-folder-name-input"
                  type="text"
                  autoFocus
                  maxLength={100}
                  value={folderNameInput}
                  onChange={(e) => setFolderNameInput(e.target.value)}
                  placeholder="Ví dụ: IELTS Intermediate, Speaking Band 7..."
                  className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900"
                />
              </div>

              <div>
                <label
                  htmlFor="vocab-folder-desc-input"
                  className="block text-xs font-bold text-slate-800"
                >
                  Mô tả ngắn (tùy chọn)
                </label>
                <input
                  id="vocab-folder-desc-input"
                  type="text"
                  maxLength={240}
                  value={folderDescInput}
                  onChange={(e) => setFolderDescInput(e.target.value)}
                  placeholder="Gom các học phần cùng chủ đề để ôn nhanh..."
                  className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setFolderModal(null)}
                  disabled={folderSubmitting}
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 sm:text-sm"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={folderSubmitting}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-700 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-indigo-800 disabled:opacity-60 sm:text-sm"
                >
                  {folderSubmitting && (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  )}
                  <span>
                    {folderModal.mode === 'create' ? 'Tạo thư mục' : 'Lưu thay đổi'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Assign Decks to Folder Modal (click-outside + Escape closes) */}
      {assignFolder && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="assign-folder-title"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !assignSubmitting) {
              setAssignFolder(null);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <div className="flex max-h-[85dvh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl animate-modal-in">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div className="min-w-0">
                <h2
                  id="assign-folder-title"
                  className="truncate text-base font-bold text-slate-900"
                >
                  Chọn học phần cho “{assignFolder.name}”
                </h2>
                <p className="mt-0.5 text-xs text-slate-600">
                  Tích chọn các học phần bạn muốn bỏ vào thư mục này.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAssignFolder(null)}
                disabled={assignSubmitting}
                aria-label="Đóng bảng chọn học phần"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              {assignError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-semibold text-rose-900"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
                  <span>{assignError}</span>
                </div>
              )}

              {userDecks.length === 0 ? (
                <p className="py-6 text-center text-sm text-slate-500">
                  Bạn chưa có học phần cá nhân nào để thêm vào thư mục.
                </p>
              ) : (
                <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
                  {userDecks.map((d) => {
                    const checked = Boolean(assignSelectedIds[d.id]);
                    const otherFolderName =
                      d.folder_id && d.folder_id !== assignFolder.id
                        ? folderNameById.get(d.folder_id)
                        : null;
                    return (
                      <label
                        key={d.id}
                        className="flex cursor-pointer items-start gap-3 px-4 py-3 hover:bg-slate-50"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) =>
                            setAssignSelectedIds((prev) => ({
                              ...prev,
                              [d.id]: e.target.checked,
                            }))
                          }
                          className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-indigo-700"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-bold text-slate-900">
                            {d.title}
                          </p>
                          <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <span>{d.cardCount} thuật ngữ</span>
                            {otherFolderName && (
                              <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200">
                                Đang ở: {otherFolderName}
                              </span>
                            )}
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3.5">
              <span className="text-xs font-semibold text-slate-600">
                Đã chọn{' '}
                <strong className="text-indigo-700">
                  {Object.values(assignSelectedIds).filter(Boolean).length}
                </strong>{' '}
                học phần
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAssignFolder(null)}
                  disabled={assignSubmitting}
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 sm:text-sm"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={() => void handleSaveAssignDecks()}
                  disabled={assignSubmitting}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-700 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-indigo-800 disabled:opacity-60 sm:text-sm"
                >
                  {assignSubmitting && (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  )}
                  <span>Lưu thư mục</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function DeckSummaryCard({
  deck,
  folders = [],
  folderName = null,
  busy = false,
  isJustAdded = false,
  selectMode = false,
  selected = false,
  onToggleSelect,
  onMoveFolder,
  onTogglePin,
  onToggleComplete,
  onDeleteDeck,
}: {
  deck: VocabDeckSummary;
  folders?: VocabFolder[];
  folderName?: string | null;
  busy?: boolean;
  isJustAdded?: boolean;
  selectMode?: boolean;
  selected?: boolean;
  onToggleSelect?: (checked: boolean) => void;
  onMoveFolder?: (nextFolderId: string | null) => void;
  onTogglePin?: () => void;
  onToggleComplete?: () => void;
  onDeleteDeck?: () => void;
}) {
  const completion = getDeckCompletionState(deck);
  const {
    learnedCount,
    learningCount,
    masteryPct,
    isAutoCompleted,
    isManualCompleted,
    isCompleted,
    status,
  } = completion;
  const learningPct =
    deck.cardCount > 0
      ? Math.min(
          100 - masteryPct,
          Math.round((learningCount / deck.cardCount) * 100)
        )
      : 0;

  return (
    <article
      className={`card-interactive animate-fade-up flex flex-col justify-between rounded-2xl border p-5 shadow-xs transition ${
        selected
          ? 'border-rose-400 bg-rose-50/30 ring-1 ring-rose-200'
          : isCompleted
          ? 'border-emerald-300 bg-gradient-to-br from-emerald-50/80 via-white to-teal-50/45 ring-1 ring-emerald-200/80'
          : isJustAdded
          ? 'border-emerald-400 bg-emerald-50/20 ring-2 ring-emerald-200/80'
          : deck.isPinned
          ? 'border-amber-300 bg-gradient-to-br from-amber-50/45 via-white to-white ring-1 ring-amber-200/70'
          : 'border-slate-200 bg-white hover:border-teal-300'
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {!deck.is_system && selectMode && onToggleSelect && (
              <input
                type="checkbox"
                checked={selected}
                onChange={(e) => onToggleSelect(e.target.checked)}
                aria-label={`Chọn xóa học phần ${deck.title}`}
                className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-rose-600"
              />
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-0.5 text-xs font-bold text-slate-700">
              <BookMarked className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
              {deck.cardCount} thuật ngữ
            </span>
            {deck.isPinned && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-900 ring-1 ring-amber-300">
                <Pin className="h-3 w-3 fill-amber-600 text-amber-700" aria-hidden="true" />
                Đã ghim
              </span>
            )}
            {isCompleted ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-800 ring-1 ring-emerald-300">
                <CheckCircle2 className="h-3 w-3 text-emerald-700" aria-hidden="true" />
                {isAutoCompleted ? 'Hoàn thành 100%' : 'Đã học xong'}
              </span>
            ) : status === 'in_progress' ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-800 ring-1 ring-indigo-200">
                Đang học
              </span>
            ) : null}
            {isJustAdded && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-800 ring-1 ring-emerald-300 animate-badge-bump">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Vừa thêm
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {folderName && (
              <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-800 ring-1 ring-indigo-200/80">
                <Folder className="h-3 w-3" aria-hidden="true" />
                <span className="max-w-[120px] truncate">{folderName}</span>
              </span>
            )}
            {deck.starredCount > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-800 ring-1 ring-amber-200">
                <Star className="h-3 w-3 fill-amber-500 text-amber-500" aria-hidden="true" />
                {deck.starredCount} sao
              </span>
            )}
            {onTogglePin && (
              <button
                type="button"
                onClick={onTogglePin}
                disabled={busy}
                aria-pressed={Boolean(deck.isPinned)}
                title={deck.isPinned ? 'Bỏ ghim học phần' : 'Ghim lên đầu danh sách'}
                aria-label={
                  deck.isPinned
                    ? `Bỏ ghim học phần ${deck.title}`
                    : `Ghim học phần ${deck.title}`
                }
                className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-xs font-bold transition disabled:opacity-50 ${
                  deck.isPinned
                    ? 'border-amber-300 bg-amber-100 text-amber-900 hover:bg-amber-200'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-800'
                }`}
              >
                <Pin
                  className={`h-3.5 w-3.5 ${
                    deck.isPinned ? 'fill-amber-600 text-amber-700' : ''
                  }`}
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">
                  {deck.isPinned ? 'Bỏ ghim' : 'Ghim'}
                </span>
              </button>
            )}
            {onToggleComplete && (
              <button
                type="button"
                onClick={onToggleComplete}
                disabled={busy || (isAutoCompleted && !isManualCompleted)}
                aria-pressed={isCompleted}
                title={
                  isAutoCompleted && !isManualCompleted
                    ? 'Học phần đã tự động hoàn thành khi đạt 100%'
                    : isManualCompleted
                    ? 'Bỏ đánh dấu đã học xong'
                    : 'Đánh dấu học phần này đã học xong'
                }
                aria-label={
                  isCompleted
                    ? `Học phần ${deck.title} đã hoàn thành`
                    : `Đánh dấu đã học xong ${deck.title}`
                }
                className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-xs font-bold transition disabled:opacity-75 ${
                  isCompleted
                    ? 'border-emerald-300 bg-emerald-100 text-emerald-900 hover:bg-emerald-200'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800'
                }`}
              >
                <CheckCircle2
                  className={`h-3.5 w-3.5 ${
                    isCompleted ? 'text-emerald-700' : ''
                  }`}
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">
                  {isCompleted ? 'Đã xong' : 'Xong'}
                </span>
              </button>
            )}
            {!deck.is_system && onDeleteDeck && (
              <button
                type="button"
                onClick={onDeleteDeck}
                disabled={busy}
                title="Xóa học phần này"
                aria-label={`Xóa học phần ${deck.title}`}
                className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-700 transition hover:bg-rose-100 disabled:opacity-50"
              >
                {busy ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>Xóa</span>
              </button>
            )}
          </div>
        </div>

        <Link href={`/vocab/${deck.slug}`} className="group mt-3 block">
          <h3
            className={`text-lg font-bold transition ${
              isCompleted
                ? 'text-emerald-950 group-hover:text-emerald-700'
                : 'text-slate-900 group-hover:text-teal-800'
            }`}
          >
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
              <strong
                className={
                  isCompleted ? 'text-emerald-700' : 'text-teal-700'
                }
              >
                {isCompleted && masteryPct < 100
                  ? `${masteryPct}% • Đã đánh dấu xong`
                  : `${masteryPct}%`}
              </strong>
            </span>
            <span>
              Đã biết {learnedCount}/{deck.cardCount}
              {learningCount > 0 ? ` • Đang học ${learningCount}` : ''}
            </span>
          </div>
          <div
            className={`mt-1.5 flex h-2 w-full overflow-hidden rounded-full ${
              isCompleted ? 'bg-emerald-100' : 'bg-slate-100'
            }`}
          >
            <div
              className={`h-full transition-all duration-300 ${
                isCompleted ? 'bg-emerald-500' : 'bg-emerald-600'
              }`}
              style={{ width: `${isCompleted ? Math.max(masteryPct, 100) : masteryPct}%` }}
            />
            {!isCompleted && learningPct > 0 && (
              <div
                className="h-full bg-amber-400 transition-all duration-300"
                style={{ width: `${learningPct}%` }}
              />
            )}
          </div>
        </div>
      </div>

      {/* Personal Deck Quick Folder Selector */}
      {!deck.is_system && folders.length > 0 && onMoveFolder && (
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
          <label className="inline-flex min-w-0 flex-1 items-center gap-1.5 text-xs text-slate-600">
            <Folder className="h-3.5 w-3.5 shrink-0 text-indigo-600" aria-hidden="true" />
            <span className="shrink-0 font-semibold">Thư mục:</span>
            <select
              value={deck.folder_id ?? ''}
              disabled={busy}
              onChange={(e) => onMoveFolder(e.target.value || null)}
              className="max-w-[220px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-semibold text-slate-700 hover:border-indigo-300 disabled:opacity-50"
            >
              <option value="">Chưa xếp thư mục</option>
              {folders.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}

      {/* Quick Study Actions */}
      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3.5">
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
