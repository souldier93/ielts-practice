'use client';

import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Loader2,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  parseVocabImportText,
  type TermDelimiterMode,
} from '@/lib/vocab-utils';
import type { ParsedVocabRow, VocabFolder } from '@/lib/vocab-types';

interface VocabImportFormProps {
  mode: 'create_deck' | 'add_to_deck';
  deckId?: string;
  deckTitle?: string;
  folders?: VocabFolder[];
  defaultFolderId?: string | null;
  onSuccess: (createdSlugOrCount: { deckSlug?: string; addedCount: number }) => void;
  onCancel: () => void;
}

const SAMPLE_FILE_CONTENT = [
  'term,definition,phonetic,example',
  'imperative,"cấp bách; bắt buộc",/ɪmˈper.ə.tɪv/,"It is imperative to act immediately."',
  'cease,"chấm dứt, ngừng",/siːs/,"The plant had to cease operations."',
  'mitigate,"giảm nhẹ; làm dịu bớt",/ˈmɪt.ɪ.ɡeɪt/,"Green roofs mitigate urban heat."',
  'pragmatic,"thực tế; thực dụng",/præɡˈmæt.ɪk/,"City planners adopted a pragmatic approach."',
].join('\r\n');

export function VocabImportForm({
  mode,
  deckId,
  deckTitle,
  folders = [],
  defaultFolderId = null,
  onSuccess,
  onCancel,
}: VocabImportFormProps) {
  const [tab, setTab] = useState<'import' | 'manual'>('import');
  const [title, setTitle] = useState(deckTitle ?? '');
  const [description, setDescription] = useState('');
  const [selectedFolderId, setSelectedFolderId] = useState(
    defaultFolderId ?? ''
  );

  // Import state
  const [rawText, setRawText] = useState('');
  const [fileName, setFileName] = useState('');
  const [delimiterMode, setDelimiterMode] = useState<TermDelimiterMode>('auto');
  const [customDelimiter, setCustomDelimiter] = useState('|');

  // Manual rows state
  const [manualRows, setManualRows] = useState<ParsedVocabRow[]>([
    { term: '', definition: '', phonetic: '', example: '' },
    { term: '', definition: '', phonetic: '', example: '' },
  ]);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const parsedImport = useMemo(
    () =>
      parseVocabImportText(rawText, {
        delimiterMode,
        customDelimiter,
        cardSeparator: 'newline',
      }),
    [rawText, delimiterMode, customDelimiter]
  );

  const activeCards = useMemo(() => {
    if (tab === 'import') return parsedImport.rows;
    return manualRows
      .map((r) => ({
        term: r.term.trim(),
        definition: r.definition.trim(),
        phonetic: r.phonetic?.trim() ?? '',
        example: r.example?.trim() ?? '',
      }))
      .filter((r) => r.term && r.definition);
  }, [tab, parsedImport.rows, manualRows]);

  async function handleFileSelect(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setFileName(file.name);

    try {
      const content = await file.text();
      setRawText(content);
      const lower = file.name.toLowerCase();
      if (lower.endsWith('.csv')) {
        setDelimiterMode('comma');
      } else if (lower.endsWith('.tsv')) {
        setDelimiterMode('tab');
      } else {
        setDelimiterMode('auto');
      }
    } catch {
      setError('Không thể đọc tệp đã chọn. Vui lòng thử lại với tệp .csv, .tsv hoặc .txt mã hóa UTF-8.');
    }
  }

  function downloadTemplateCsv() {
    const blob = new Blob(['\uFEFF' + SAMPLE_FILE_CONTENT], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mau-nhap-tu-vung-ielts.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  function updateManualRow(
    idx: number,
    field: keyof ParsedVocabRow,
    value: string
  ) {
    setManualRows((prev) =>
      prev.map((row, i) => (i === idx ? { ...row, [field]: value } : row))
    );
  }

  function addManualRow() {
    setManualRows((prev) => [
      ...prev,
      { term: '', definition: '', phonetic: '', example: '' },
    ]);
  }

  function removeManualRow(idx: number) {
    setManualRows((prev) =>
      prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev
    );
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setError('');

    if (mode === 'create_deck' && !title.trim()) {
      setError('Vui lòng nhập tên bộ từ vựng.');
      return;
    }

    if (activeCards.length === 0) {
      setError(
        tab === 'import'
          ? 'Chưa có cặp Thuật ngữ — Định nghĩa hợp lệ nào để nhập. Hãy tải tệp hoặc dán nội dung đúng định dạng.'
          : 'Vui lòng nhập ít nhất 1 cặp Thuật ngữ và Định nghĩa.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const endpoint =
        mode === 'create_deck'
          ? '/api/vocab/decks'
          : `/api/vocab/decks/${deckId}/cards`;

      const body =
        mode === 'create_deck'
          ? {
              title: title.trim(),
              description: description.trim(),
              folderId: selectedFolderId || null,
              cards: activeCards,
            }
          : { cards: activeCards };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(payload?.error || 'Không thể lưu từ vựng. Vui lòng thử lại.');
        return;
      }

      onSuccess({
        deckSlug: payload?.deck?.slug,
        addedCount: activeCards.length,
      });
    } catch {
      setError('Lỗi kết nối khi lưu từ vựng.');
    } finally {
      setSubmitting(false);
    }
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) {
        onCancel();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onCancel, submitting]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="vocab-import-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !submitting) {
          onCancel();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-xs sm:p-6"
    >
      <div className="relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl animate-modal-in">
        {/* In-modal Creating / Adding Cards Loading Overlay */}
        {submitting && (
          <div
            role="status"
            aria-live="polite"
            className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-white/92 px-6 text-center backdrop-blur-xs animate-pop-in"
          >
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-200 shadow-xs">
              <Loader2 className="h-7 w-7 animate-spin" aria-hidden="true" />
            </span>
            <div className="max-w-md space-y-1.5">
              <p className="text-base font-extrabold text-slate-900">
                {mode === 'create_deck'
                  ? `Đang tạo học phần (${activeCards.length} thuật ngữ)...`
                  : `Đang thêm ${activeCards.length} thẻ từ vựng...`}
              </p>
              <p className="text-xs leading-relaxed text-slate-600">
                Đang lưu vào kho từ vựng và tự động bổ sung loại từ, phiên âm IPA cùng câu ví dụ ngữ cảnh.
              </p>
            </div>
            <div className="h-2 w-full max-w-xs overflow-hidden rounded-full bg-teal-100">
              <div className="animate-shimmer-bar h-full w-2/5 rounded-full bg-gradient-to-r from-teal-500 via-indigo-500 to-teal-600" />
            </div>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h2
              id="vocab-import-title"
              className="text-lg font-bold text-slate-900 sm:text-xl"
            >
              {mode === 'create_deck'
                ? 'Tạo bộ từ vựng mới / Nhập từ file'
                : `Thêm từ mới vào "${deckTitle}"`}
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              Hỗ trợ nhập trực tiếp file .csv, .tsv, .txt (copy từ Quizlet / Excel) hoặc thêm thủ công từng thẻ.
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Đóng hộp thoại"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 space-y-5 overflow-y-auto p-5">
            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-900"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            {mode === 'create_deck' && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="deck-title-input"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Tên bộ từ vựng <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="deck-title-input"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ví dụ: IELTS Reading - Environment Unit 4"
                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="deck-desc-input"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Mô tả ngắn (tùy chọn)
                  </label>
                  <input
                    id="deck-desc-input"
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Từ vựng ôn thi IELTS tuần này..."
                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 sm:text-sm"
                  />
                </div>
                {folders.length > 0 && (
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="deck-folder-select"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Lưu vào thư mục (tùy chọn)
                    </label>
                    <select
                      id="deck-folder-select"
                      value={selectedFolderId}
                      onChange={(e) => setSelectedFolderId(e.target.value)}
                      className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900"
                    >
                      <option value="">Chưa xếp thư mục</option>
                      {folders.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            )}

            {/* Mode Switcher Tabs */}
            <div
              role="tablist"
              aria-label="Cách thêm từ vựng"
              className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'import'}
                onClick={() => setTab('import')}
                className={`inline-flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-bold transition sm:text-sm ${
                  tab === 'import'
                    ? 'bg-white text-teal-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
                <span>Nhập từ file / Dán hàng loạt</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'manual'}
                onClick={() => setTab('manual')}
                className={`inline-flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-bold transition sm:text-sm ${
                  tab === 'manual'
                    ? 'bg-white text-teal-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Nhập thủ công từng thẻ</span>
              </button>
            </div>

            {tab === 'import' ? (
              <div className="space-y-4">
                {/* File Upload Bar */}
                <div className="flex flex-col justify-between gap-3 rounded-xl border border-dashed border-teal-300 bg-teal-50/50 p-4 sm:flex-row sm:items-center">
                  <div className="space-y-1">
                    <label
                      htmlFor="vocab-file-upload"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-teal-800 sm:text-sm"
                    >
                      <Upload className="h-4 w-4" aria-hidden="true" />
                      <span>Chọn tệp .CSV / .TSV / .TXT</span>
                    </label>
                    <input
                      id="vocab-file-upload"
                      type="file"
                      accept=".txt,.csv,.tsv,text/plain,text/csv"
                      onChange={handleFileSelect}
                      className="sr-only"
                    />
                    <p className="text-xs text-slate-600">
                      {fileName
                        ? `Đã nạp tệp: ${fileName}`
                        : 'Cột 1: Thuật ngữ • Cột 2: Định nghĩa • Cột 3–4 (tùy chọn): Phiên âm, Ví dụ.'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={downloadTemplateCsv}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Tải file CSV mẫu
                  </button>
                </div>

                {/* Delimiter Selector */}
                <div className="flex flex-wrap items-center gap-3">
                  <label
                    htmlFor="vocab-delimiter-select"
                    className="text-xs font-semibold text-slate-700"
                  >
                    Ký tự ngăn cách thuật ngữ & định nghĩa:
                  </label>
                  <select
                    id="vocab-delimiter-select"
                    value={delimiterMode}
                    onChange={(e) =>
                      setDelimiterMode(e.target.value as TermDelimiterMode)
                    }
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800"
                  >
                    <option value="auto">Tự động nhận diện</option>
                    <option value="tab">Tab (copy từ Quizlet / Excel)</option>
                    <option value="comma">Dấu phẩy (CSV)</option>
                    <option value="semicolon">Dấu chấm phẩy (;)</option>
                    <option value="dash">Dấu gạch ngang ( - )</option>
                    <option value="custom">Tùy chỉnh...</option>
                  </select>

                  {delimiterMode === 'custom' && (
                    <div className="flex items-center gap-1.5">
                      <label htmlFor="custom-delim-input" className="sr-only">
                        Ký tự ngăn cách tùy chỉnh
                      </label>
                      <input
                        id="custom-delim-input"
                        type="text"
                        value={customDelimiter}
                        onChange={(e) => setCustomDelimiter(e.target.value)}
                        placeholder="Ví dụ: |"
                        className="w-20 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-mono text-slate-900"
                      />
                    </div>
                  )}
                </div>

                {/* Bulk Paste Area */}
                <div>
                  <label
                    htmlFor="vocab-bulk-textarea"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Dán danh sách từ vựng hoặc chỉnh sửa nội dung tệp vừa nạp
                  </label>
                  <textarea
                    id="vocab-bulk-textarea"
                    rows={6}
                    value={rawText}
                    onChange={(e) => setRawText(e.target.value)}
                    placeholder={`imperative\tcấp bách; bắt buộc\t/ɪmˈper.ə.tɪv/\ncease\tchấm dứt, ngừng\ndeliberately\tcố ý; có chủ đích`}
                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white p-3 font-mono text-sm text-slate-900 placeholder:text-slate-400"
                  />
                </div>

                {/* Live Parse Preview */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                    <span className="inline-flex items-center gap-1.5 text-emerald-800">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                      Xem trước: {parsedImport.rows.length} thẻ hợp lệ
                    </span>
                    {parsedImport.skippedLines > 0 && (
                      <span className="text-amber-800">
                        Bỏ qua {parsedImport.skippedLines} dòng thiếu dấu ngăn cách
                      </span>
                    )}
                  </div>

                  {parsedImport.rows.length > 0 && (
                    <div className="mt-2.5 max-h-40 overflow-y-auto rounded-lg border border-slate-200 bg-white">
                      <table className="min-w-full divide-y divide-slate-100 text-left text-xs">
                        <thead className="bg-slate-50 text-slate-600">
                          <tr>
                            <th className="px-3 py-1.5 font-semibold">#</th>
                            <th className="px-3 py-1.5 font-semibold">Thuật ngữ</th>
                            <th className="px-3 py-1.5 font-semibold">Định nghĩa</th>
                            <th className="px-3 py-1.5 font-semibold">Phiên âm</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {parsedImport.rows.slice(0, 12).map((row, idx) => (
                            <tr key={idx}>
                              <td className="px-3 py-1.5 text-slate-400">{idx + 1}</td>
                              <td className="px-3 py-1.5 font-bold text-slate-900">
                                {row.term}
                              </td>
                              <td className="px-3 py-1.5 text-slate-700">
                                {row.definition}
                              </td>
                              <td className="px-3 py-1.5 font-mono text-slate-500">
                                {row.phonetic || '—'}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      {parsedImport.rows.length > 12 && (
                        <p className="border-t border-slate-100 px-3 py-1.5 text-center text-[11px] text-slate-500">
                          ... và {parsedImport.rows.length - 12} thẻ nữa
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {manualRows.map((row, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-600">
                        Thẻ #{idx + 1}
                      </span>
                      {manualRows.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeManualRow(idx)}
                          aria-label={`Xóa dòng thẻ ${idx + 1}`}
                          className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-700"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor={`manual-term-${idx}`}
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Thuật ngữ (Tiếng Anh)
                        </label>
                        <input
                          id={`manual-term-${idx}`}
                          type="text"
                          value={row.term}
                          onChange={(e) =>
                            updateManualRow(idx, 'term', e.target.value)
                          }
                          placeholder="Ví dụ: cease"
                          className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`manual-def-${idx}`}
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Định nghĩa (Tiếng Việt)
                        </label>
                        <input
                          id={`manual-def-${idx}`}
                          type="text"
                          value={row.definition}
                          onChange={(e) =>
                            updateManualRow(idx, 'definition', e.target.value)
                          }
                          placeholder="Ví dụ: chấm dứt, ngừng"
                          className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`manual-phonetic-${idx}`}
                          className="block text-xs font-semibold text-slate-600"
                        >
                          Phiên âm (tùy chọn)
                        </label>
                        <input
                          id={`manual-phonetic-${idx}`}
                          type="text"
                          value={row.phonetic ?? ''}
                          onChange={(e) =>
                            updateManualRow(idx, 'phonetic', e.target.value)
                          }
                          placeholder="/siːs/"
                          className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs text-slate-800"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`manual-example-${idx}`}
                          className="block text-xs font-semibold text-slate-600"
                        >
                          Câu ví dụ (tùy chọn)
                        </label>
                        <input
                          id={`manual-example-${idx}`}
                          type="text"
                          value={row.example ?? ''}
                          onChange={(e) =>
                            updateManualRow(idx, 'example', e.target.value)
                          }
                          placeholder="The factory had to cease operations."
                          className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-800"
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={addManualRow}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 bg-white py-2.5 text-xs font-bold text-teal-800 hover:border-teal-400 hover:bg-teal-50/50"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Thêm dòng thẻ mới
                </button>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-5 py-3.5">
            <span className="text-xs font-semibold text-slate-600">
              Sẽ lưu <strong className="text-teal-800">{activeCards.length}</strong> thẻ từ vựng
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onCancel}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={submitting || activeCards.length === 0}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2 text-sm font-bold text-white shadow-xs transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                <span>
                  {mode === 'create_deck'
                    ? `Tạo bộ (${activeCards.length} từ)`
                    : `Nhập ${activeCards.length} từ`}
                </span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
