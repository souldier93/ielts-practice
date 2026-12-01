import { parseVocabImportText } from './vocab-utils';
import type { ParsedVocabRow } from './vocab-types';

export const QUIZLET_BRIDGE_QUERY_KEY = 'quizlet_bridge';
export const QUIZLET_BRIDGE_READY_TYPE = 'IELTS_QUIZLET_BRIDGE_READY';
export const QUIZLET_BRIDGE_PROGRESS_TYPE = 'IELTS_QUIZLET_BRIDGE_PROGRESS';
export const QUIZLET_BRIDGE_PAYLOAD_TYPE = 'IELTS_QUIZLET_BRIDGE_PAYLOAD';
export const QUIZLET_BRIDGE_ACK_TYPE = 'IELTS_QUIZLET_BRIDGE_ACK';

export interface QuizletImportDeck {
  title: string;
  description?: string;
  sourceUrl?: string;
  cards: ParsedVocabRow[];
}

export interface QuizletBridgeProgress {
  current: number;
  total: number;
  currentTitle?: string;
}

export interface QuizletQuickParseResult {
  decks: QuizletImportDeck[];
  format: 'json' | 'delimited' | 'alternating' | 'empty';
  skippedLines: number;
}

const QUIZLET_NOISE_PATTERNS: RegExp[] = [
  /^thuật ngữ trong học phần này/i,
  /^terms in this set/i,
  /^thứ tự gốc$/i,
  /^original$/i,
  /^gắn sao$/i,
  /^star$/i,
  /^âm thanh$/i,
  /^audio$/i,
  /^sound$/i,
  /^hiển thị gợi ý$/i,
  /^ẩn định nghĩa$/i,
  /^hỏi quizlet$/i,
  /^ôn tập qua hoạt động$/i,
  /^sắp xếp thẻ ghi nhớ$/i,
  /^bạn cũng có thể nhấp vào các thuật ngữ/i,
  /^xem thêm$/i,
  /^chia sẻ$/i,
  /^đã lưu$/i,
];

/**
 * Checks whether a postMessage origin belongs to Quizlet over HTTPS.
 */
export function isAllowedQuizletOrigin(origin: string): boolean {
  try {
    const parsed = new URL(origin);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    return host === 'quizlet.com' || host.endsWith('.quizlet.com');
  } catch {
    return false;
  }
}

/**
 * Normalizes a deck title for case-insensitive duplicate matching.
 */
export function normalizeDeckTitleKey(title: string): string {
  return title.normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase();
}

/**
 * Sanitizes an unknown card array into valid non-empty ParsedVocabRow entries.
 */
export function sanitizeVocabCards(rawCards: unknown): ParsedVocabRow[] {
  if (!Array.isArray(rawCards)) return [];
  const valid: ParsedVocabRow[] = [];
  for (const raw of rawCards) {
    if (!raw || typeof raw !== 'object') continue;
    const rec = raw as Record<string, unknown>;
    const term = String(rec.term ?? rec.word ?? '').trim();
    const definition = String(rec.definition ?? rec.meaning ?? '').trim();
    if (!term || !definition) continue;
    const phonetic = String(rec.phonetic ?? '').trim();
    const example = String(rec.example ?? '').trim();
    valid.push({
      term,
      definition,
      ...(phonetic ? { phonetic } : {}),
      ...(example ? { example } : {}),
    });
  }
  return valid;
}

/**
 * Sanitizes an unknown deck payload into a valid QuizletImportDeck or null.
 */
export function sanitizeQuizletDeck(
  raw: unknown,
  fallbackTitle = ''
): QuizletImportDeck | null {
  if (!raw || typeof raw !== 'object') return null;
  const rec = raw as Record<string, unknown>;
  const title = String(rec.title ?? rec.name ?? fallbackTitle).trim();
  const description = String(rec.description ?? '').trim();
  const sourceUrl = String(rec.sourceUrl ?? rec.url ?? '').trim();
  const cards = sanitizeVocabCards(rec.cards ?? rec.terms ?? rec.items);
  if (!title || cards.length === 0) return null;

  return {
    title,
    ...(description ? { description } : {}),
    ...(sourceUrl ? { sourceUrl } : {}),
    cards,
  };
}

/**
 * Extracts study set title and full card list from Quizlet's `#__NEXT_DATA__` JSON payload.
 */
export function extractQuizletCardsFromNextData(
  nextData: unknown
): { title: string; cards: ParsedVocabRow[] } {
  if (!nextData || typeof nextData !== 'object') {
    return { title: '', cards: [] };
  }

  try {
    const root = nextData as Record<string, unknown>;
    const props = root.props as Record<string, unknown> | undefined;
    const pageProps = props?.pageProps as Record<string, unknown> | undefined;
    const dehydratedRaw = pageProps?.dehydratedReduxStateKey;
    if (!dehydratedRaw) {
      return { title: '', cards: [] };
    }

    const state = (
      typeof dehydratedRaw === 'string'
        ? JSON.parse(dehydratedRaw)
        : dehydratedRaw
    ) as Record<string, unknown>;

    const setPage = state.setPage as Record<string, unknown> | undefined;
    const setObj = setPage?.set as Record<string, unknown> | undefined;
    const title = String(setObj?.title ?? '').trim();

    const studyModesCommon = state.studyModesCommon as
      | Record<string, unknown>
      | undefined;
    const studiableData = studyModesCommon?.studiableData as
      | Record<string, unknown>
      | undefined;
    const rawItems = studiableData?.studiableItems;
    if (!Array.isArray(rawItems)) {
      return { title, cards: [] };
    }

    const sortedItems = [...rawItems].sort((a, b) => {
      const rankA = Number((a as Record<string, unknown>)?.rank ?? 0);
      const rankB = Number((b as Record<string, unknown>)?.rank ?? 0);
      return rankA - rankB;
    });

    const cards: ParsedVocabRow[] = [];
    for (const item of sortedItems) {
      if (!item || typeof item !== 'object') continue;
      const itemObj = item as Record<string, unknown>;
      if (itemObj.isDeleted) continue;
      const cardSides = itemObj.cardSides;
      if (!Array.isArray(cardSides) || cardSides.length < 2) continue;

      const extractSideText = (side: unknown): string => {
        if (!side || typeof side !== 'object') return '';
        const media = (side as Record<string, unknown>).media;
        if (!Array.isArray(media)) return '';
        return media
          .map((m) =>
            m && typeof m === 'object'
              ? String((m as Record<string, unknown>).plainText ?? '').trim()
              : ''
          )
          .filter(Boolean)
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim();
      };

      const wordSide =
        cardSides.find(
          (s) =>
            s &&
            typeof s === 'object' &&
            ((s as Record<string, unknown>).label === 'word' ||
              (s as Record<string, unknown>).sideId === 0)
        ) ?? cardSides[0];

      const defSide =
        cardSides.find(
          (s) =>
            s &&
            typeof s === 'object' &&
            ((s as Record<string, unknown>).label === 'definition' ||
              (s as Record<string, unknown>).sideId === 1)
        ) ?? cardSides[1];

      const term = extractSideText(wordSide);
      const definition = extractSideText(defSide);
      if (term && definition) {
        cards.push({ term, definition });
      }
    }

    return { title, cards };
  } catch {
    return { title: '', cards: [] };
  }
}

/**
 * Parses quick pasted input from Quizlet:
 * 1. JSON bundle from the 1-click Bookmarklet (`{ decks: [...] }`, `{ title, cards }`, or array)
 * 2. Standard delimited Quizlet/Excel export (Tab, CSV, Semicolon, Dash)
 * 3. Direct copy-paste from Quizlet page (alternating Term / Definition lines)
 */
export function parseQuizletQuickInput(
  rawText: string,
  fallbackTitle = 'Học phần Quizlet'
): QuizletQuickParseResult {
  const cleaned = rawText.replace(/^\uFEFF/, '').trim();
  if (!cleaned) {
    return { decks: [], format: 'empty', skippedLines: 0 };
  }

  const resolvedFallbackTitle = fallbackTitle.trim() || 'Học phần Quizlet';

  // 1. Try JSON payload (single deck, multi-deck bundle, or card list)
  if (cleaned.startsWith('{') || cleaned.startsWith('[')) {
    try {
      const parsed = JSON.parse(cleaned) as unknown;
      const decks: QuizletImportDeck[] = [];

      if (Array.isArray(parsed)) {
        const maybeCards = sanitizeVocabCards(parsed);
        if (maybeCards.length > 0 && !('cards' in (parsed[0] ?? {}))) {
          decks.push({
            title: resolvedFallbackTitle,
            cards: maybeCards,
          });
        } else {
          for (const item of parsed) {
            const deck = sanitizeQuizletDeck(item);
            if (deck) decks.push(deck);
          }
        }
      } else if (parsed && typeof parsed === 'object') {
        const obj = parsed as Record<string, unknown>;
        if (Array.isArray(obj.decks)) {
          for (const item of obj.decks) {
            const deck = sanitizeQuizletDeck(item);
            if (deck) decks.push(deck);
          }
        } else {
          const single = sanitizeQuizletDeck(obj, resolvedFallbackTitle);
          if (single) decks.push(single);
        }
      }

      if (decks.length > 0) {
        return { decks, format: 'json', skippedLines: 0 };
      }
    } catch {
      // Not valid JSON; continue to text parsers
    }
  }

  // 2. Try standard delimited parser (Tab / CSV / Semicolon / Dash)
  const delimited = parseVocabImportText(cleaned, { delimiterMode: 'auto' });
  const hasExplicitTab = cleaned.includes('\t');
  if (
    delimited.rows.length > 0 &&
    (hasExplicitTab || delimited.rows.length >= delimited.skippedLines)
  ) {
    return {
      decks: [
        {
          title: resolvedFallbackTitle,
          cards: delimited.rows,
        },
      ],
      format: 'delimited',
      skippedLines: delimited.skippedLines,
    };
  }

  // 3. Try alternating lines copied straight from a Quizlet study set page
  const lines = cleaned
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => {
      if (!line) return false;
      return !QUIZLET_NOISE_PATTERNS.some((pattern) => pattern.test(line));
    });

  const alternatingCards: ParsedVocabRow[] = [];
  for (let i = 0; i + 1 < lines.length; i += 2) {
    const term = lines[i];
    const definition = lines[i + 1];
    if (term && definition) {
      alternatingCards.push({ term, definition });
    }
  }

  if (alternatingCards.length > 0) {
    return {
      decks: [
        {
          title: resolvedFallbackTitle,
          cards: alternatingCards,
        },
      ],
      format: 'alternating',
      skippedLines: lines.length % 2,
    };
  }

  return {
    decks: [],
    format: 'delimited',
    skippedLines: delimited.skippedLines,
  };
}

/**
 * Generates a self-contained Microsoft Edge / Chromium Bookmarklet (`javascript:...`)
 * that extracts 100% of terms from a Quizlet study set OR lets the user pick multiple
 * sets from a Quizlet folder, then transfers them to IELTS Practice via postMessage
 * (with automatic clipboard JSON fallback if popups are blocked).
 *
 * NOTE: Keeps the generated code free of literal percent characters so Edge never
 * misinterprets `%` as URL escape sequences in `javascript:` bookmarklets.
 */
export function buildQuizletBookmarkletCode(appOrigin: string): string {
  const safeOrigin = appOrigin.replace(/\/+$/, '');
  const originLiteral = JSON.stringify(safeOrigin);
  const queryKeyLiteral = JSON.stringify(QUIZLET_BRIDGE_QUERY_KEY);
  const readyLiteral = JSON.stringify(QUIZLET_BRIDGE_READY_TYPE);
  const progressLiteral = JSON.stringify(QUIZLET_BRIDGE_PROGRESS_TYPE);
  const payloadLiteral = JSON.stringify(QUIZLET_BRIDGE_PAYLOAD_TYPE);
  const ackLiteral = JSON.stringify(QUIZLET_BRIDGE_ACK_TYPE);

  // Minified, self-contained IIFE with zero literal percent characters.
  const body = `(function(){
var O=${originLiteral},Q=${queryKeyLiteral},RDY=${readyLiteral},PRG=${progressLiteral},PAY=${payloadLiteral},ACK=${ackLiteral};
if(!/(^|\\.)quizlet\\.com$/i.test(location.hostname)){alert("Hãy mở một học phần hoặc thư mục trên Quizlet rồi bấm dấu trang này.");return;}
function txt(s){return String(s||"").replace(/\\s+/g," ").trim();}
function parseDoc(doc,url,fallbackTitle){
  var title="",cards=[];
  try{
    var nd=doc.querySelector("#__NEXT_DATA__");
    if(nd&&nd.textContent){
      var root=JSON.parse(nd.textContent);
      var dr=root&&root.props&&root.props.pageProps&&root.props.pageProps.dehydratedReduxStateKey;
      var st=typeof dr==="string"?JSON.parse(dr):dr;
      title=txt(st&&st.setPage&&st.setPage.set&&st.setPage.set.title);
      var items=st&&st.studyModesCommon&&st.studyModesCommon.studiableData&&st.studyModesCommon.studiableData.studiableItems;
      if(Array.isArray(items)){
        items=items.slice().sort(function(a,b){return Number(a&&a.rank||0)-Number(b&&b.rank||0);});
        for(var i=0;i<items.length;i++){
          var it=items[i];
          if(!it||it.isDeleted||!Array.isArray(it.cardSides)||it.cardSides.length<2)continue;
          var ws=it.cardSides.find(function(x){return x&&(x.label==="word"||x.sideId===0);})||it.cardSides[0];
          var ds=it.cardSides.find(function(x){return x&&(x.label==="definition"||x.sideId===1);})||it.cardSides[1];
          var getT=function(side){return Array.isArray(side&&side.media)?side.media.map(function(m){return txt(m&&m.plainText);}).filter(Boolean).join(" "):"";};
          var t=getT(ws),d=getT(ds);
          if(t&&d)cards.push({term:t,definition:d});
        }
      }
    }
  }catch(e){}
  if(!cards.length){
    var blocks=doc.querySelectorAll('[aria-label="Thuật ngữ"],.SetPageTermsList-term');
    for(var j=0;j<blocks.length;j++){
      var ts=Array.prototype.map.call(blocks[j].querySelectorAll(".TermText"),function(el){return txt(el.textContent);}).filter(Boolean);
      if(ts.length>=2)cards.push({term:ts[0],definition:ts[1]});
    }
  }
  if(!title){
    var h1=doc.querySelector("h1");
    title=txt((h1&&h1.textContent)||fallbackTitle||doc.title).replace(/^Thẻ ghi nhớ:\\s*/i,"").replace(/\\s*\\|\\s*Quizlet$/i,"");
  }
  return {title:title||fallbackTitle||"Học phần Quizlet",description:"Nhập nhanh từ Quizlet ("+cards.length+" thuật ngữ)",sourceUrl:url,cards:cards};
}
function toast(msg,ok){
  var id="__ielts_q_toast";var old=document.getElementById(id);if(old)old.remove();
  var el=document.createElement("div");el.id=id;
  el.style.cssText="position:fixed;bottom:20px;right:20px;z-index:2147483647;background:"+(ok?"#0f766e":"#b91c1c")+";color:#fff;padding:12px 16px;border-radius:12px;font:600 13px/1.4 system-ui,sans-serif;box-shadow:0 12px 30px rgba(0,0,0,.28);max-width:340px;";
  el.textContent=msg;document.body.appendChild(el);
  setTimeout(function(){if(el.parentNode)el.remove();},5000);
}
function fallbackCopy(decks){
  var json=JSON.stringify({decks:decks});
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(json).then(function(){
      alert("Trình duyệt đang chặn mở tab mới. Đã copy sẵn "+decks.length+" học phần vào clipboard — hãy quay lại IELTS Practice, bấm \\"Nhập nhanh từ Quizlet\\" và dán (Ctrl+V)!");
    }).catch(function(){prompt("Sao chép dữ liệu JSON này rồi dán vào IELTS Practice:",json);});
  }else{prompt("Sao chép dữ liệu JSON này rồi dán vào IELTS Practice:",json);}
}
function createBridge(win){
  var pending=null,acked=false,timer=null;
  function post(msg){try{if(win&&!win.closed)win.postMessage(msg,O);}catch(e){}}
  function onMsg(ev){
    if(ev.origin!==O)return;
    var t=ev.data&&ev.data.type;
    if(t===RDY&&pending){post(pending);}
    if(t===ACK){acked=true;clearInterval(timer);window.removeEventListener("message",onMsg);}
  }
  window.addEventListener("message",onMsg);
  return {
    progress:function(cur,tot,name){post({type:PRG,current:cur,total:tot,currentTitle:name});},
    send:function(decks){
      if(!win||win.closed){fallbackCopy(decks);window.removeEventListener("message",onMsg);return;}
      pending={type:PAY,decks:decks,exportedAt:new Date().toISOString()};
      post(pending);
      var tries=0;
      timer=setInterval(function(){
        if(acked||!win||win.closed||++tries>30){clearInterval(timer);window.removeEventListener("message",onMsg);return;}
        post(pending);
      },400);
      try{win.focus();}catch(e){}
      var totalCards=decks.reduce(function(s,d){return s+d.cards.length;},0);
      toast("Đã gửi "+decks.length+" học phần ("+totalCards+" từ) sang IELTS Practice!",true);
    }
  };
}
var isFolder=/\\/folders\\//i.test(location.pathname);
if(!isFolder){
  var one=parseDoc(document,location.href,"");
  if(!one.cards.length){alert("Không tìm thấy thuật ngữ nào trên trang Quizlet này. Hãy mở đúng trang học phần hoặc thư mục.");return;}
  var w=window.open(O+"/vocab?"+Q+"=1","ielts_quizlet_bridge");
  var b=createBridge(w);
  b.send([one]);
  return;
}
var links=document.querySelectorAll('a[href*="/flash-cards"],a[href*="-flash-cards"]');
var sets=[],seen={};
for(var k=0;k<links.length;k++){
  var a=links[k],href=a.href||"";
  var m=href.match(/\\/(\\d+)\\//);
  if(!m||seen[m[1]])continue;
  var label=txt(a.textContent);
  if(!label||/^more options$/i.test(label))continue;
  seen[m[1]]=1;
  var cleanLabel=label.replace(/\\s*Học phần\\s*•.*$/i,"").replace(/\\s*More options$/i,"").trim();
  sets.push({id:m[1],title:cleanLabel||label,href:href});
}
if(!sets.length){alert("Không tìm thấy học phần nào trong thư mục Quizlet này.");return;}
var pid="__ielts_q_folder_panel";var prev=document.getElementById(pid);if(prev)prev.remove();
var panel=document.createElement("div");panel.id=pid;
panel.style.cssText="position:fixed;top:16px;right:16px;z-index:2147483647;width:420px;max-width:calc(100vw - 32px);max-height:calc(100vh - 32px);display:flex;flex-direction:column;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:16px;box-shadow:0 24px 60px rgba(15,23,42,.28);font:400 13px/1.45 system-ui,-apple-system,sans-serif;overflow:hidden;";
var head=document.createElement("div");
head.style.cssText="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:#0f766e;color:#fff;";
head.innerHTML='<strong style="font-size:14px;">⚡ Gửi nhanh sang IELTS Practice ('+sets.length+' bộ)</strong>';
var closeBtn=document.createElement("button");closeBtn.type="button";closeBtn.textContent="✕";
closeBtn.style.cssText="background:transparent;border:none;color:#fff;font-size:16px;cursor:pointer;padding:2px 6px;";
var busy=false;
function closePanel(){
  document.removeEventListener("mousedown",onOutside,true);
  document.removeEventListener("keydown",onEsc,true);
  if(panel.parentNode)panel.remove();
}
function onOutside(ev){if(!busy&&!panel.contains(ev.target))closePanel();}
function onEsc(ev){if(!busy&&ev.key==="Escape")closePanel();}
closeBtn.onclick=closePanel;
head.appendChild(closeBtn);panel.appendChild(head);
var tools=document.createElement("div");
tools.style.cssText="padding:10px 12px;border-bottom:1px solid #e2e8f0;background:#f8fafc;display:flex;flex-direction:column;gap:8px;";
var search=document.createElement("input");search.type="search";search.placeholder="Lọc nhanh tên học phần...";
search.style.cssText="width:100\\x25;box-sizing:border-box;padding:7px 10px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;background:#fff;color:#0f172a;";
tools.appendChild(search);
var bar=document.createElement("div");bar.style.cssText="display:flex;gap:6px;flex-wrap:wrap;";
function mkBtn(text,fn){var b=document.createElement("button");b.type="button";b.textContent=text;b.style.cssText="padding:4px 9px;border:1px solid #cbd5e1;border-radius:7px;background:#fff;color:#334155;font-size:12px;font-weight:600;cursor:pointer;";b.onclick=fn;return b;}
var checks=[];
function updateCount(){var n=checks.filter(function(c){return c.cb.checked;}).length;goBtn.textContent=n?"Gửi "+n+" học phần sang IELTS Practice":"Chọn ít nhất 1 học phần";goBtn.disabled=!n;goBtn.style.opacity=n?"1":"0.55";}
bar.appendChild(mkBtn("Chọn 5 bộ đầu",function(){checks.forEach(function(c,idx){c.cb.checked=idx<5;});updateCount();}));
bar.appendChild(mkBtn("Chọn đang hiện",function(){checks.forEach(function(c){if(c.row.style.display!=="none")c.cb.checked=true;});updateCount();}));
bar.appendChild(mkBtn("Bỏ chọn hết",function(){checks.forEach(function(c){c.cb.checked=false;});updateCount();}));
tools.appendChild(bar);panel.appendChild(tools);
var list=document.createElement("div");list.style.cssText="flex:1;overflow-y:auto;padding:8px 12px;max-height:380px;";
sets.forEach(function(s,idx){
  var row=document.createElement("label");
  row.style.cssText="display:flex;align-items:flex-start;gap:8px;padding:6px 4px;border-bottom:1px solid #f1f5f9;cursor:pointer;";
  var cb=document.createElement("input");cb.type="checkbox";cb.checked=idx===0;cb.style.cssText="margin-top:3px;accent-color:#0f766e;";
  cb.onchange=updateCount;
  var sp=document.createElement("span");sp.textContent=s.title;sp.style.cssText="font-size:12.5px;color:#1e293b;";
  row.appendChild(cb);row.appendChild(sp);list.appendChild(row);
  checks.push({set:s,cb:cb,row:row});
});
panel.appendChild(list);
search.oninput=function(){
  var q=search.value.trim().toLowerCase();
  checks.forEach(function(c){c.row.style.display=!q||c.set.title.toLowerCase().indexOf(q)>=0?"flex":"none";});
};
var foot=document.createElement("div");foot.style.cssText="padding:10px 12px;border-top:1px solid #e2e8f0;background:#f8fafc;display:flex;flex-direction:column;gap:8px;";
var statusEl=document.createElement("div");statusEl.style.cssText="font-size:12px;color:#475569;min-height:16px;";
var goBtn=document.createElement("button");goBtn.type="button";
goBtn.style.cssText="width:100\\x25;padding:10px 12px;border:none;border-radius:10px;background:#0f766e;color:#fff;font-size:13px;font-weight:700;cursor:pointer;";
foot.appendChild(statusEl);foot.appendChild(goBtn);panel.appendChild(foot);
document.body.appendChild(panel);
setTimeout(function(){
  document.addEventListener("mousedown",onOutside,true);
  document.addEventListener("keydown",onEsc,true);
},0);
updateCount();
goBtn.onclick=async function(){
  var picked=checks.filter(function(c){return c.cb.checked;}).map(function(c){return c.set;});
  if(!picked.length)return;
  busy=true;
  goBtn.disabled=true;goBtn.style.opacity="0.6";
  var win=window.open(O+"/vocab?"+Q+"=1","ielts_quizlet_bridge");
  var bridge=createBridge(win);
  var out=[],failed=0;
  for(var i=0;i<picked.length;i++){
    var cur=picked[i];
    statusEl.textContent="Đang lấy "+(i+1)+"/"+picked.length+": "+cur.title;
    bridge.progress(i+1,picked.length,cur.title);
    try{
      var res=await fetch(cur.href,{credentials:"include"});
      if(!res.ok){failed++;continue;}
      var html=await res.text();
      var doc=new DOMParser().parseFromString(html,"text/html");
      var parsed=parseDoc(doc,cur.href,cur.title);
      if(parsed.cards.length){out.push(parsed);}else{failed++;}
    }catch(err){failed++;}
    if(i+1<picked.length){await new Promise(function(r){setTimeout(r,200);});}
  }
  if(!out.length){
    busy=false;
    statusEl.textContent="Không lấy được học phần nào (Quizlet có thể đang yêu cầu xác minh).";
    goBtn.disabled=false;goBtn.style.opacity="1";
    return;
  }
  statusEl.textContent="Hoàn tất "+out.length+"/"+picked.length+" học phần"+(failed?" (lỗi "+failed+")":"")+" — đang chuyển sang IELTS Practice...";
  bridge.send(out);
  setTimeout(closePanel,1200);
};
})();`;

  const compact = body
    .split('\n')
    .map((line) => line.trim())
    .join('');

  return `javascript:${compact}`;
}
