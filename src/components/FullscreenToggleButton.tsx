'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Maximize2, Minimize2, PlusSquare, Share, Smartphone, X } from 'lucide-react';

interface FullscreenDocument extends Document {
  webkitFullscreenElement?: Element | null;
  webkitFullscreenEnabled?: boolean;
  webkitExitFullscreen?: () => Promise<void> | void;
}

interface FullscreenElement extends HTMLElement {
  webkitRequestFullscreen?: () => Promise<void> | void;
}

interface FullscreenNavigator extends Navigator {
  standalone?: boolean;
}

function getFullscreenElement(doc: FullscreenDocument): Element | null {
  return doc.fullscreenElement ?? doc.webkitFullscreenElement ?? null;
}

function canUseNativeFullscreen(doc: FullscreenDocument): boolean {
  const root = doc.documentElement as FullscreenElement;
  const hasRequest =
    typeof root.requestFullscreen === 'function' ||
    typeof root.webkitRequestFullscreen === 'function';
  const enabled =
    doc.fullscreenEnabled !== false && doc.webkitFullscreenEnabled !== false;
  return hasRequest && enabled;
}

function isStandaloneDisplayMode(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = window.navigator as FullscreenNavigator;
  return (
    nav.standalone === true ||
    window.matchMedia?.('(display-mode: standalone)').matches === true ||
    window.matchMedia?.('(display-mode: fullscreen)').matches === true
  );
}

interface FullscreenToggleButtonProps {
  className?: string;
  showLabel?: boolean;
}

export function FullscreenToggleButton({
  className = 'inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white p-2 text-slate-700 transition hover:bg-slate-100 hover:text-slate-950',
  showLabel = false,
}: FullscreenToggleButtonProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hideInStandalone, setHideInStandalone] = useState(false);
  const [showMobileGuide, setShowMobileGuide] = useState(false);

  useEffect(() => {
    const doc = document as FullscreenDocument;
    const sync = () => {
      setIsFullscreen(Boolean(getFullscreenElement(doc)));
      setHideInStandalone(
        isStandaloneDisplayMode() && !canUseNativeFullscreen(doc)
      );
    };

    const frame = window.requestAnimationFrame(sync);
    document.addEventListener('fullscreenchange', sync);
    document.addEventListener('webkitfullscreenchange', sync);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener('fullscreenchange', sync);
      document.removeEventListener('webkitfullscreenchange', sync);
    };
  }, []);

  useEffect(() => {
    if (!showMobileGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowMobileGuide(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showMobileGuide]);

  if (hideInStandalone) {
    return null;
  }

  async function handleToggle() {
    const doc = document as FullscreenDocument;
    const root = doc.documentElement as FullscreenElement;

    try {
      if (getFullscreenElement(doc)) {
        if (typeof doc.exitFullscreen === 'function') {
          await doc.exitFullscreen();
        } else if (typeof doc.webkitExitFullscreen === 'function') {
          await doc.webkitExitFullscreen();
        }
        return;
      }

      if (canUseNativeFullscreen(doc)) {
        if (typeof root.requestFullscreen === 'function') {
          try {
            await root.requestFullscreen({ navigationUI: 'hide' });
          } catch {
            await root.requestFullscreen();
          }
          return;
        }
        if (typeof root.webkitRequestFullscreen === 'function') {
          await root.webkitRequestFullscreen();
          return;
        }
      }

      // iPhone Safari & browsers without Web Fullscreen API -> show 2-step PWA guide
      setShowMobileGuide(true);
    } catch {
      setShowMobileGuide(true);
    }
  }

  const label = isFullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình (F11)';

  return (
    <>
      <button
        type="button"
        onClick={() => void handleToggle()}
        aria-pressed={isFullscreen}
        aria-label={label}
        title={label}
        className={className}
      >
        {isFullscreen ? (
          <Minimize2 className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          <Maximize2 className="h-4 w-4 shrink-0" aria-hidden="true" />
        )}
        {showLabel && (
          <span className="hidden sm:inline text-xs font-semibold">
            {isFullscreen ? 'Thu nhỏ' : 'Toàn màn hình'}
          </span>
        )}
      </button>

      {showMobileGuide &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-fullscreen-guide-title"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) {
                setShowMobileGuide(false);
              }
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
          >
            <div className="w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl animate-modal-in">
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-teal-200">
                    <Smartphone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h2
                    id="mobile-fullscreen-guide-title"
                    className="text-base font-extrabold text-slate-900"
                  >
                    Bật toàn màn hình trên điện thoại
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowMobileGuide(false)}
                  aria-label="Đóng hướng dẫn toàn màn hình"
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="space-y-3.5 p-5 text-sm text-slate-700">
                <p className="text-xs leading-relaxed text-slate-600">
                  Trình duyệt trên máy bạn (như iPhone Safari) không cho phép ẩn thanh địa chỉ trực tiếp bằng nút bấm. Làm đúng <strong>2 bước</strong> sau để mở <strong>full màn hình 100% như app</strong>:
                </p>

                <ol className="space-y-2.5 text-xs">
                  <li className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-700 text-[11px] font-bold text-white">
                      1
                    </span>
                    <span className="leading-relaxed">
                      Bấm nút <strong className="inline-flex items-center gap-1 text-slate-900"><Share className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" /> Chia sẻ</strong> ở thanh dưới trình duyệt Safari (hoặc dấu <strong>⋮</strong> trên Chrome Android).
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-700 text-[11px] font-bold text-white">
                      2
                    </span>
                    <span className="leading-relaxed">
                      Chọn <strong className="inline-flex items-center gap-1 text-slate-900"><PlusSquare className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" /> Thêm vào Màn hình chính</strong> → bấm <strong>Thêm</strong>, rồi mở ứng dụng từ biểu tượng <strong>IELTS Practice</strong> ngoài màn hình chính.
                    </span>
                  </li>
                </ol>
              </div>

              <div className="flex justify-end border-t border-slate-200 bg-slate-50 px-5 py-3">
                <button
                  type="button"
                  onClick={() => setShowMobileGuide(false)}
                  className="rounded-xl bg-teal-700 px-4 py-2 text-xs font-bold text-white hover:bg-teal-800"
                >
                  Đã hiểu
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
