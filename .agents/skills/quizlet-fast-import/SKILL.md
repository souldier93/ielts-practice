---
name: quizlet-fast-import
description: >-
  Fast workflow to import 1 or many vocabulary study sets from an open Quizlet tab
  (study set or folder) in Microsoft Edge into the local IELTS Practice web app
  via `/api/vocab/decks/batch` in seconds without slow modal form typing.
---

# Nhập siêu tốc học phần từ Quizlet sang IELTS Practice

Dùng skill này bất cứ khi nào người dùng yêu cầu lấy/nhập 1 hoặc nhiều học phần (hoặc cả thư mục) từ Quizlet đang mở trên Microsoft Edge vào web `IELTS Practice` (`http://localhost:3000/vocab`).

## Nguyên tắc an toàn

- Luôn dùng MCP `edge-browser` (không chuyển sang Chrome nếu không báo rõ).
- Chỉ thao tác trên 2 tab liên quan (`quizlet.com` và `localhost:3000`). Không đụng tới tab khác.
- Không vượt CAPTCHA / Cloudflare challenge. Nếu Quizlet trả về trạng thái khác `200` hoặc thiếu dữ liệu, dừng ngay và báo người dùng.
- Luôn bật `skipDuplicates: true` khi gọi `POST /api/vocab/decks/batch` trừ khi người dùng yêu cầu ghi đè/nhân bản.

## Quy trình siêu tốc (2–3 bước, ~3–5 giây)

Không chụp snapshot DOM dài của trang Quizlet và không điền từng ô modal thủ công. Thực hiện thẳng qua `browser_evaluate` + API batch:

### Bước 1: Xác định 2 tab trên Edge

Gọi `browser_tabs` (`action: "list"`) để lấy `index` của tab Quizlet và tab `localhost:3000`.

### Bước 2: Trích xuất đủ 100% thuật ngữ từ tab Quizlet (1 lần gọi `browser_evaluate`)

Chuyển sang tab Quizlet (`browser_tabs` `select`) và chạy `browser_evaluate`.

> **Lưu ý quan trọng**: DOM của Quizlet chỉ render khoảng ~31 thẻ đầu cho bộ lớn (200–550 từ). Luôn đọc từ `#__NEXT_DATA__` (`props.pageProps.dehydratedReduxStateKey` → `studyModesCommon.studiableData.studiableItems`, sắp xếp theo `rank`) và chỉ fallback sang DOM (`.SetPageTermsList-term`) nếu thiếu `#__NEXT_DATA__`.

#### Mẫu trích xuất cho trang học phần đơn hoặc nhiều bộ từ trang thư mục:

```js
async () => {
  const txt = (s) => String(s || '').replace(/\s+/g, ' ').trim();
  const parseDoc = (doc, url, fallbackTitle = '') => {
    let title = '';
    const cards = [];
    try {
      const nd = doc.querySelector('#__NEXT_DATA__');
      if (nd?.textContent) {
        const root = JSON.parse(nd.textContent);
        const dr = root?.props?.pageProps?.dehydratedReduxStateKey;
        const st = typeof dr === 'string' ? JSON.parse(dr) : dr;
        title = txt(st?.setPage?.set?.title);
        const items = st?.studyModesCommon?.studiableData?.studiableItems;
        if (Array.isArray(items)) {
          const sorted = [...items].sort((a, b) => Number(a?.rank || 0) - Number(b?.rank || 0));
          for (const it of sorted) {
            if (!it || it.isDeleted || !Array.isArray(it.cardSides) || it.cardSides.length < 2) continue;
            const ws = it.cardSides.find((x) => x && (x.label === 'word' || x.sideId === 0)) || it.cardSides[0];
            const ds = it.cardSides.find((x) => x && (x.label === 'definition' || x.sideId === 1)) || it.cardSides[1];
            const getT = (side) =>
              Array.isArray(side?.media)
                ? side.media.map((m) => txt(m?.plainText)).filter(Boolean).join(' ')
                : '';
            const term = getT(ws);
            const definition = getT(ds);
            if (term && definition) cards.push({ term, definition });
          }
        }
      }
    } catch {}
    if (!cards.length) {
      for (const b of doc.querySelectorAll('[aria-label="Thuật ngữ"], .SetPageTermsList-term')) {
        const ts = Array.from(b.querySelectorAll('.TermText')).map((e) => txt(e.textContent)).filter(Boolean);
        if (ts.length >= 2) cards.push({ term: ts[0], definition: ts[1] });
      }
    }
    if (!title) {
      title = txt(doc.querySelector('h1')?.textContent || fallbackTitle || doc.title)
        .replace(/^Thẻ ghi nhớ:\s*/i, '')
        .replace(/\s*\|\s*Quizlet$/i, '');
    }
    return {
      title: title || fallbackTitle || 'Học phần Quizlet',
      description: `Nhập nhanh từ Quizlet (${cards.length} thuật ngữ)`,
      sourceUrl: url,
      cards,
    };
  };

  // Trường hợp 1: Đang ở trang học phần đơn
  if (!/\/folders\//i.test(location.pathname)) {
    return { mode: 'set', decks: [parseDoc(document, location.href)] };
  }

  // Trường hợp 2: Đang ở trang thư mục — lấy danh sách set (lọc theo yêu cầu người dùng)
  const seen = new Set();
  const folderSets = [];
  for (const a of document.querySelectorAll('a[href*="/flash-cards"], a[href*="-flash-cards"]')) {
    const m = a.href.match(/\/(\d+)\//);
    if (!m || seen.has(m[1])) continue;
    const raw = txt(a.textContent);
    if (!raw || /^more options$/i.test(raw)) continue;
    seen.add(m[1]);
    const title = raw.replace(/\s*Học phần\s*•.*$/i, '').replace(/\s*More options$/i, '').trim();
    folderSets.push({ id: m[1], title: title || raw, href: a.href });
  }

  // Thay slice/filter tùy yêu cầu (ví dụ: lấy bộ theo tên, số thứ tự, hoặc N bộ chưa nhập)
  const targets = folderSets.slice(0, 1);
  const decks = [];
  const errors = [];
  for (let i = 0; i < targets.length; i++) {
    const s = targets[i];
    const res = await fetch(s.href, { credentials: 'include' });
    if (!res.ok) {
      errors.push({ title: s.title, status: res.status });
      continue;
    }
    const html = await res.text();
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const deck = parseDoc(doc, s.href, s.title);
    if (deck.cards.length > 0) decks.push(deck);
    else errors.push({ title: s.title, status: 'empty' });
    if (i + 1 < targets.length) await new Promise((r) => setTimeout(r, 200));
  }
  return { mode: 'folder', totalInFolder: folderSets.length, decks, errors };
}
```

> **Mẹo siêu tốc khi nhập nhiều bộ (5–50 bộ) để không đưa hàng nghìn dòng JSON qua ngữ cảnh LLM**:
> - Nếu tổng số bộ lớn (ví dụ > 3 bộ hoặc > 300 từ), dùng chính luồng **Bridge `postMessage`** đã tích hợp sẵn: trên tab Quizlet, mở `const w = window.open('http://localhost:3000/vocab?quizlet_bridge=1', 'ielts_quizlet_bridge')` và bắn `IELTS_QUIZLET_BRIDGE_PAYLOAD`, sau đó sang tab `localhost:3000` bấm nút **Nhập ngay** — toàn bộ dữ liệu đi thẳng giữa 2 tab trong trình duyệt (0 token overhead, mất ~1 giây!).
> - Nếu chỉ 1–3 bộ nhỏ, có thể trả JSON về hoặc dùng `postMessage` trực tiếp đều siêu nhanh.

### Bước 3: Lưu hàng loạt vào web & kiểm chứng

Chuyển sang tab `http://localhost:3000` (`browser_tabs` `select`):
- Gọi `POST /api/vocab/decks/batch` với `{ decks, skipDuplicates: true }` (tự động kiểm tra trùng tên và chèn thẻ theo lô 500 dòng/lần).
- Hoặc nếu gửi qua `postMessage` bridge, bấm nút xác nhận trên modal **Nhập nhanh học phần từ Quizlet**.
- Chuyển về `/vocab` (hoặc reload) và xác nhận kết quả bằng `browser_snapshot` hoặc phản hồi API (`summary.createdCount`, `summary.skippedCount`, `summary.totalCardsCreated`).
