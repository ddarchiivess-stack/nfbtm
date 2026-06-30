import { useState, useEffect, useRef, createContext, useContext, useReducer } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, X, Plus, Minus, Trash2, Check, ArrowDownRight, MoveRight, SlidersHorizontal } from "lucide-react";

// ── DESIGN TOKENS ──────────────────────────────────────────────────────────────
const colors = {
  cream: "#F2EDE4", creamDark: "#E8E0D3", parchment: "#DDD5C5",
  navy: "#1A1F2E", navyLight: "#252B3B", olive: "#3D4A35", oliveLight: "#4E5E44",
  rouge: "#7A2424", rougeLight: "#9B3030", ink: "#0E1017", mist: "#9A9488", stone: "#6B6459",
};

// ── DATA ───────────────────────────────────────────────────────────────────────
const collections = [
  { id: "nfbtm", title: "No Friends But The Mountains", subtitle: "The Founding Collection", description: "Mountains don't offer comfort — they demand presence. This collection is for those who find solace not in crowds but in altitude, in silence, in the uncompromising vastness of the range.", accent: colors.navy },
  { id: "romantics", title: "For The Romantics", subtitle: "Kurdish Love Stories", description: "Mem û Zîn. Layla û Mijnûn. Kurdish literature carries centuries of longing woven into its mountains and rivers. This collection honors that ache — beautiful, ancient, unresolved.", accent: colors.rouge },
  { id: "culture", title: "For The Culture", subtitle: "Heritage in Print", description: "Kurdish poster art of the 20th century was an act of resistance — bold color, flat geometry, defiant image. We carry those visual traditions forward.", accent: colors.olive },
];

const products = [
  { id: "p1", col: "nfbtm", name: "Summit Hoodie", price: 148, tag: "HOODIE", fl: "[ NFBTM™ Graphic Here ]", bl: "[ Mountain Silhouette ]", fg: `${colors.navy},${colors.navyLight}`, bg2: `${colors.stone},${colors.navy}`, ft: "#F2EDE4", bt: "#F2EDE4", desc: "Heavy 400gsm fleece. Mountain graphic spans shoulder to shoulder." },
  { id: "p2", col: "nfbtm", name: "Ridge Tee", price: 72, tag: "TEE", fl: "[ Kurdish Poster Art Here ]", bl: "[ NFBTM™ Back Print ]", fg: `${colors.creamDark},${colors.parchment}`, bg2: `${colors.parchment},${colors.cream}`, ft: colors.navy, bt: colors.navy, desc: "Heavyweight 220gsm cotton, stonewashed. A propaganda poster reimagined." },
  { id: "p3", col: "nfbtm", name: "Altitude Cargo", price: 198, tag: "PANTS", fl: "[ NFBTM™ Embroidery ]", bl: "[ Cargo Pocket Detail ]", fg: `${colors.olive},${colors.oliveLight}`, bg2: `${colors.oliveLight},${colors.stone}`, ft: "#F2EDE4", bt: "#F2EDE4", desc: "Waxed ripstop canvas. Peak coordinates at the left thigh: 36.8°N, 43.9°E." },
  { id: "p4", col: "nfbtm", name: "Silhouette Coach", price: 224, tag: "JACKET", fl: "[ Mountain Art ]", bl: "[ NFBTM™ Back Patch ]", fg: `${colors.ink},${colors.navy}`, bg2: `${colors.navy},${colors.navyLight}`, ft: "#F2EDE4", bt: "#DDD5C5", desc: "Nylon shell, mesh-lined. The Zagros range screen-printed across the back." },
  { id: "p5", col: "romantics", name: "Mem û Zîn Tee", price: 78, tag: "TEE", fl: "[ Kurdish Love Story Art ]", bl: "[ Poem Extract Print ]", fg: `${colors.rouge},${colors.rougeLight}`, bg2: `${colors.rougeLight},${colors.stone}`, ft: "#F2EDE4", bt: "#F2EDE4", desc: "Ahmad Khani's epic, rendered in single-color risograph. Love as political act." },
  { id: "p6", col: "romantics", name: "Layla Hoodie", price: 154, tag: "HOODIE", fl: "[ Kurdish Poster Art Here ]", bl: "[ Verse Typography ]", fg: `${colors.stone},${colors.ink}`, bg2: `${colors.ink},${colors.navy}`, ft: "#F2EDE4", bt: "#DDD5C5", desc: "The longing that outlives the lover. Brushed inner fleece." },
  { id: "p7", col: "romantics", name: "Dilber Long Sleeve", price: 95, tag: "LONGSLEEVE", fl: "[ Floral Pattern Detail ]", bl: "[ NFBTM™ Romantics ]", fg: `${colors.rouge},${colors.stone}`, bg2: `${colors.parchment},${colors.cream}`, ft: "#F2EDE4", bt: colors.rouge, desc: "Dilber — the one who steals hearts. Botanical embroidery traces a lost garden." },
  { id: "p8", col: "romantics", name: "Armanc Quarter Zip", price: 168, tag: "QUARTER ZIP", fl: "[ Longing Motif ]", bl: "[ Verse Typography ]", fg: `${colors.creamDark},${colors.mist}`, bg2: `${colors.mist},${colors.stone}`, ft: colors.rouge, bt: "#F2EDE4", desc: "Armanc — yearning, aspiration. The garment itself is an unfinished letter." },
  { id: "p9", col: "culture", name: "Newroz Tee", price: 72, tag: "TEE", fl: "[ Kurdish Poster Art Here ]", bl: "[ Fire & Sun Motif ]", fg: `${colors.olive},${colors.stone}`, bg2: `${colors.stone},${colors.olive}`, ft: "#F2EDE4", bt: "#F2EDE4", desc: "New Year. New fire. The Zoroastrian flame that survived every empire." },
  { id: "p10", col: "culture", name: "Resistance Hoodie", price: 158, tag: "HOODIE", fl: "[ Kurdish Poster Art Here ]", bl: "[ Peshmerga Silhouette ]", fg: `${colors.olive},${colors.navy}`, bg2: `${colors.navy},${colors.ink}`, ft: "#F2EDE4", bt: colors.oliveLight, desc: "Bold flat-color poster art adapted from 1980s resistance graphics. 400gsm." },
  { id: "p11", col: "culture", name: "Dersim Jacket", price: 238, tag: "JACKET", fl: "[ Heritage Print ]", bl: "[ Dersim 1937 Map Art ]", fg: `${colors.ink},${colors.stone}`, bg2: `${colors.stone},${colors.olive}`, ft: "#DDD5C5", bt: "#F2EDE4", desc: "In memory of Dersim, 1937. A cartographic intervention — the map they tried to erase." },
  { id: "p12", col: "culture", name: "Archive Tee", price: 78, tag: "TEE", fl: "[ Archive Photograph ]", bl: "[ NFBTM™ For The Culture ]", fg: `${colors.parchment},${colors.creamDark}`, bg2: `${colors.creamDark},${colors.parchment}`, ft: colors.olive, bt: colors.navy, desc: "A photographic archive print of a Kurdish village in the 1950s." },
];

// ── CART ───────────────────────────────────────────────────────────────────────
type Product = typeof products[0];
type CartItem = Product & { qty: number };
type CartState = { items: CartItem[] };
type CartAction =
  | { type: "ADD"; p: Product }
  | { type: "REMOVE"; id: string }
  | { type: "INC"; id: string }
  | { type: "DEC"; id: string };

const CartCtx = createContext<{
  items: CartItem[];
  dispatch: React.Dispatch<CartAction>;
  add: (p: Product) => void;
  open: boolean;
  setOpen: (v: boolean) => void;
  total: number;
  sub: number;
  lastAdded: string | null;
} | null>(null);

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD": {
      const ex = state.items.find(i => i.id === action.p.id);
      if (ex) return { ...state, items: state.items.map(i => i.id === action.p.id ? { ...i, qty: i.qty + 1 } : i) };
      return { ...state, items: [...state.items, { ...action.p, qty: 1 }] };
    }
    case "REMOVE": return { ...state, items: state.items.filter(i => i.id !== action.id) };
    case "INC": return { ...state, items: state.items.map(i => i.id === action.id ? { ...i, qty: i.qty + 1 } : i) };
    case "DEC": return { ...state, items: state.items.map(i => i.id === action.id ? { ...i, qty: i.qty - 1 } : i).filter(i => i.qty > 0) };
    default: return state;
  }
}

function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  const [open, setOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<string | null>(null);
  const add = (p: Product) => { dispatch({ type: "ADD", p }); setLastAdded(p.id); setTimeout(() => setLastAdded(null), 1200); };
  const total = state.items.reduce((s, i) => s + i.qty, 0);
  const sub = state.items.reduce((s, i) => s + i.price * i.qty, 0);
  return <CartCtx.Provider value={{ items: state.items, dispatch, add, open, setOpen, total, sub, lastAdded }}>{children}</CartCtx.Provider>;
}

const useCart = () => {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};

// ── SHARED STYLES ──────────────────────────────────────────────────────────────
const S = {
  eyebrow: { fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.3em", textTransform: "uppercase" as const, color: colors.mist },
  logo: { fontFamily: "'Cormorant Garamond', serif", fontSize: "1.35rem", fontWeight: 600, letterSpacing: "0.2em", color: colors.navy },
  display: { fontFamily: "'Cormorant Garamond', serif" },
  mono: { fontFamily: "'JetBrains Mono', monospace" },
  sans: { fontFamily: "'Inter', system-ui, sans-serif" },
};

// ── PLACEHOLDER PANEL ─────────────────────────────────────────────────────────
function Panel({ label, from, to, textCol, side }: { label: string; from: string; to: string; textCol: string; side: string }) {
  const isDark = textCol === "#F2EDE4" || textCol === "#DDD5C5";
  const border = isDark ? "rgba(255,255,255,0.15)" : "rgba(26,31,46,0.12)";
  const lineC = isDark ? "rgba(255,255,255,0.07)" : "rgba(26,31,46,0.06)";
  return (
    <div style={{ width: "100%", height: "100%", background: `linear-gradient(to bottom, ${from}, ${to})`, position: "relative", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(to right, ${lineC} 1px, transparent 1px), linear-gradient(to bottom, ${lineC} 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />
      {([["0 0", true, false, false, false], ["auto 0", false, true, false, false], ["0 auto", true, false, false, true], ["auto auto", false, true, false, true]] as const).map(([pos, isLeft, isRight, _bt, isBottom], ci) => (
        <div key={ci} style={{ position: "absolute", [isBottom ? "bottom" : "top"]: 8, [isLeft ? "left" : "right"]: 8, width: 14, height: 14, borderTop: isBottom ? "none" : `1px solid ${border}`, borderRight: isRight ? `1px solid ${border}` : "none", borderLeft: isLeft ? `1px solid ${border}` : "none", borderBottom: isBottom ? `1px solid ${border}` : "none" }} />
      ))}
      <div style={{ textAlign: "center", padding: "0 20px", position: "relative", zIndex: 1 }}>
        <div style={{ ...S.mono, fontSize: "0.55rem", letterSpacing: "0.3em", textTransform: "uppercase", color: textCol, opacity: 0.35, marginBottom: 12 }}>— {side} —</div>
        <div style={{ border: `1px solid ${border}`, padding: "10px 18px", marginBottom: 12 }}>
          <span style={{ ...S.display, fontSize: "0.75rem", fontStyle: "italic", color: textCol, opacity: 0.6 }}>{label}</span>
        </div>
        <div style={{ ...S.display, fontSize: "1.4rem", fontWeight: 600, color: textCol, opacity: 0.85, letterSpacing: "0.15em" }}>NFBTM™</div>
        <div style={{ ...S.mono, fontSize: "0.5rem", letterSpacing: "0.2em", color: textCol, opacity: 0.25, marginTop: 4, textTransform: "uppercase" }}>Est. MMXXIV</div>
      </div>
      <div style={{ position: "absolute", bottom: 14, left: 0, right: 0, display: "flex", alignItems: "center", gap: 10, padding: "0 16px" }}>
        <div style={{ flex: 1, height: 1, background: border }} />
        <span style={{ ...S.mono, fontSize: "0.45rem", letterSpacing: "0.2em", color: textCol, opacity: 0.2, textTransform: "uppercase" }}>No Friends But The Mountains</span>
        <div style={{ flex: 1, height: 1, background: border }} />
      </div>
    </div>
  );
}

// ── PRODUCT CARD ──────────────────────────────────────────────────────────────
function ProductCard({ p, idx }: { p: Product; idx: number }) {
  const { add, lastAdded } = useCart();
  const [hov, setHov] = useState(false);
  const added = lastAdded === p.id;
  const [fg1, fg2] = p.fg.split(","); const [bg1, bg2] = p.bg2.split(",");
  return (
    <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }} style={{ display: "flex", flexDirection: "column" }}>
      <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{ position: "relative", aspectRatio: "3/4", perspective: 1000, cursor: "pointer" }}>
        <motion.div animate={{ rotateY: hov ? 180 : 0 }} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }} style={{ position: "relative", width: "100%", height: "100%", transformStyle: "preserve-3d" }}>
          <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", borderRadius: 2, overflow: "hidden" }}>
            <Panel label={p.fl} from={fg1} to={fg2} textCol={p.ft} side="Front" />
          </div>
          <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", transform: "rotateY(180deg)", borderRadius: 2, overflow: "hidden" }}>
            <Panel label={p.bl} from={bg1} to={bg2} textCol={p.bt} side="Back" />
          </div>
        </motion.div>
        <div style={{ position: "absolute", top: 10, left: 10, zIndex: 10, background: "rgba(242,237,228,0.92)", backdropFilter: "blur(4px)", padding: "4px 10px" }}>
          <span style={{ ...S.mono, fontSize: "0.5rem", letterSpacing: "0.25em", textTransform: "uppercase", color: colors.navy }}>{p.tag}</span>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: hov ? 1 : 0, scale: hov ? 1 : 0.8 }} transition={{ duration: 0.18 }} style={{ position: "absolute", bottom: 10, right: 10, zIndex: 10 }}>
          <motion.button onClick={e => { e.stopPropagation(); add(p); }} whileTap={{ scale: 0.88 }} style={{ width: 38, height: 38, borderRadius: "50%", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", background: added ? colors.olive : colors.cream, color: added ? colors.cream : colors.navy, boxShadow: "0 4px 20px rgba(0,0,0,0.15)", transition: "background 0.25s, color 0.25s" }}>
            <AnimatePresence mode="wait">{added ? <motion.span key="c" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Check size={13} strokeWidth={2.5} /></motion.span> : <motion.span key="p" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Plus size={13} strokeWidth={2} /></motion.span>}</AnimatePresence>
          </motion.button>
        </motion.div>
      </div>
      <div style={{ marginTop: 14, padding: "0 2px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 6 }}>
          <h3 style={{ ...S.display, fontSize: "1.1rem", fontWeight: 500, color: colors.navy, lineHeight: 1.2, margin: 0 }}>{p.name}</h3>
          <span style={{ ...S.display, fontSize: "1.05rem", color: colors.navy, fontWeight: 300, flexShrink: 0, marginTop: 1 }}>${p.price}</span>
        </div>
        <p style={{ ...S.sans, fontSize: "0.7rem", color: colors.stone, lineHeight: 1.6, margin: "0 0 10px", WebkitLineClamp: 2, display: "-webkit-box", WebkitBoxOrient: "vertical", overflow: "hidden" }}>{p.desc}</p>
        <button
          onClick={() => add(p)}
          style={{ background: "none", border: "none", cursor: "pointer", ...S.mono, fontSize: "0.55rem", letterSpacing: "0.25em", textTransform: "uppercase", color: colors.mist, display: "flex", alignItems: "center", gap: 8, padding: 0, transition: "color 0.2s" }}
          onMouseEnter={e => (e.currentTarget.style.color = colors.navy)}
          onMouseLeave={e => (e.currentTarget.style.color = colors.mist)}
        >
          <span style={{ display: "block", width: 16, height: 1, background: "currentColor" }} />Add to Cart
        </button>
      </div>
    </motion.div>
  );
}

// ── CART DRAWER ───────────────────────────────────────────────────────────────
function CartDrawer() {
  const { items, dispatch, open, setOpen, total, sub } = useCart();
  return (
    <AnimatePresence>
      {open && <>
        <motion.div key="bd" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.28 }} onClick={() => setOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(26,31,46,0.35)", backdropFilter: "blur(6px)" }} />
        <motion.aside key="dr" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 380, damping: 36 }} style={{ position: "fixed", right: 0, top: 0, bottom: 0, zIndex: 101, width: "min(420px, 92vw)", background: colors.cream, display: "flex", flexDirection: "column", boxShadow: "-20px 0 80px rgba(0,0,0,0.12)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "24px 32px", borderBottom: `1px solid rgba(26,31,46,0.08)` }}>
            <div>
              <h2 style={{ ...S.display, fontSize: "1.25rem", fontWeight: 500, color: colors.navy, margin: 0 }}>Your Selection</h2>
              <p style={{ ...S.mono, fontSize: "0.55rem", color: colors.mist, letterSpacing: "0.2em", textTransform: "uppercase", margin: "4px 0 0" }}>{total} {total === 1 ? "piece" : "pieces"}</p>
            </div>
            <motion.button whileHover={{ scale: 1.1, rotate: 90 }} whileTap={{ scale: 0.9 }} onClick={() => setOpen(false)} style={{ width: 36, height: 36, borderRadius: "50%", border: `1px solid rgba(26,31,46,0.18)`, background: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: colors.navy }}>
              <X size={15} strokeWidth={1.5} />
            </motion.button>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: "20px 32px" }}>
            <AnimatePresence initial={false}>
              {items.length === 0 ? (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", textAlign: "center", gap: 16, paddingTop: 80 }}>
                  <div style={{ width: 56, height: 56, borderRadius: "50%", border: `1px solid rgba(26,31,46,0.12)`, display: "flex", alignItems: "center", justifyContent: "center" }}><ShoppingBag size={22} strokeWidth={1} style={{ color: colors.mist }} /></div>
                  <div><p style={{ ...S.display, fontSize: "1.1rem", color: `${colors.navy}99`, margin: 0 }}>Your cart is empty</p><p style={{ ...S.mono, fontSize: "0.55rem", color: colors.mist, letterSpacing: "0.2em", textTransform: "uppercase", marginTop: 6 }}>The mountains await</p></div>
                </motion.div>
              ) : items.map(item => {
                const [f1, f2] = item.fg.split(",");
                return (
                  <motion.div key={item.id} layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} style={{ display: "flex", alignItems: "flex-start", gap: 14, padding: "18px 0", borderBottom: `1px solid rgba(26,31,46,0.06)` }}>
                    <div style={{ width: 52, height: 62, flexShrink: 0, borderRadius: 2, background: `linear-gradient(to bottom, ${f1}, ${f2})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ ...S.mono, fontSize: "0.45rem", color: item.ft, opacity: 0.5 }}>NFBTM™</span>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                        <div><p style={{ ...S.sans, fontSize: "0.8rem", fontWeight: 500, color: colors.navy, margin: 0, lineHeight: 1.3 }}>{item.name}</p><p style={{ ...S.mono, fontSize: "0.5rem", color: colors.mist, letterSpacing: "0.2em", textTransform: "uppercase", margin: "4px 0 0" }}>{item.tag}</p></div>
                        <button onClick={() => dispatch({ type: "REMOVE", id: item.id })} style={{ background: "none", border: "none", cursor: "pointer", color: colors.mist, padding: 0, flexShrink: 0 }}><Trash2 size={13} strokeWidth={1.5} /></button>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, border: `1px solid rgba(26,31,46,0.14)`, borderRadius: 20, padding: "4px 8px" }}>
                          <button onClick={() => dispatch({ type: "DEC", id: item.id })} style={{ background: "none", border: "none", cursor: "pointer", width: 18, height: 18, display: "flex", alignItems: "center", justifyContent: "center", color: colors.stone }}><Minus size={9} strokeWidth={2} /></button>
                          <motion.span key={item.qty} initial={{ scale: 0.8 }} animate={{ scale: 1 }} style={{ ...S.mono, fontSize: "0.7rem", color: colors.navy, width: 16, textAlign: "center" }}>{item.qty}</motion.span>
                          <button onClick={() => dispatch({ type: "INC", id: item.id })} style={{ background: "none", border: "none", cursor: "pointer", width: 18, height: 18, display: "flex", alignItems: "center", justifyContent: "center", color: colors.stone }}><Plus size={9} strokeWidth={2} /></button>
                        </div>
                        <span style={{ ...S.display, fontSize: "1.05rem", color: colors.navy, fontWeight: 500 }}>${(item.price * item.qty).toFixed(2)}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
          {items.length > 0 && (
            <div style={{ padding: "20px 32px", borderTop: `1px solid rgba(26,31,46,0.08)`, background: colors.creamDark }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                <span style={{ ...S.mono, fontSize: "0.55rem", letterSpacing: "0.25em", textTransform: "uppercase", color: colors.mist }}>Subtotal</span>
                <motion.span key={sub} initial={{ opacity: 0.5 }} animate={{ opacity: 1 }} style={{ ...S.display, fontSize: "1.6rem", color: colors.navy, fontWeight: 500 }}>${sub.toFixed(2)}</motion.span>
              </div>
              <p style={{ ...S.mono, fontSize: "0.5rem", color: `${colors.mist}aa`, letterSpacing: "0.12em", marginBottom: 18 }}>Shipping calculated at checkout</p>
              <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} style={{ width: "100%", background: colors.navy, color: colors.cream, border: "none", padding: "16px 0", cursor: "pointer", ...S.sans, fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>Proceed to Checkout</motion.button>
              <button onClick={() => setOpen(false)} style={{ width: "100%", marginTop: 10, background: "none", border: "none", cursor: "pointer", ...S.mono, fontSize: "0.55rem", color: colors.mist, letterSpacing: "0.2em", textTransform: "uppercase" }}>Continue Browsing</button>
            </div>
          )}
        </motion.aside>
      </>}
    </AnimatePresence>
  );
}

// ── HEADER ────────────────────────────────────────────────────────────────────
function Header({ page, setPage }: { page: string; setPage: (p: string) => void }) {
  const { total, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const navBg = scrolled ? "rgba(242,237,228,0.96)" : "transparent";
  const navBorder = scrolled ? `1px solid rgba(26,31,46,0.08)` : "1px solid transparent";
  return (
    <motion.header initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, background: navBg, borderBottom: navBorder, backdropFilter: scrolled ? "blur(12px)" : "none", transition: "background 0.4s, border-color 0.4s" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 40px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <button onClick={() => setPage("home")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", gap: 2 }}>
          <span style={S.logo}>NFBTM™</span>
          <span style={{ ...S.mono, fontSize: "0.5rem", letterSpacing: "0.3em", textTransform: "uppercase", color: colors.mist }}>No Friends But The Mountains</span>
        </button>
        <nav style={{ display: "flex", gap: 40 }}>
          {([["Home", "home"], ["Shop", "shop"], ["About", "about"]] as const).map(([l, p]) => (
            <button key={p} onClick={() => setPage(p)} style={{ background: "none", border: "none", cursor: "pointer", position: "relative", ...S.sans, fontSize: "0.65rem", letterSpacing: "0.22em", textTransform: "uppercase", color: page === p ? colors.navy : colors.stone, transition: "color 0.2s" }}>
              {l}
              <span style={{ position: "absolute", bottom: -2, left: 0, right: 0, height: 1, background: colors.navy, transform: page === p ? "scaleX(1)" : "scaleX(0)", transformOrigin: "left", transition: "transform 0.3s ease" }} />
            </button>
          ))}
        </nav>
        <motion.button onClick={() => setOpen(true)} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }} style={{ background: "none", border: "none", cursor: "pointer", position: "relative", color: colors.navy }}>
          <ShoppingBag size={20} strokeWidth={1.5} />
          <AnimatePresence>
            {total > 0 && <motion.span key="b" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} style={{ position: "absolute", top: -6, right: -6, width: 16, height: 16, borderRadius: "50%", background: colors.navy, color: colors.cream, ...S.mono, fontSize: "0.45rem", display: "flex", alignItems: "center", justifyContent: "center" }}>{total}</motion.span>}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.header>
  );
}

// ── HOME ──────────────────────────────────────────────────────────────────────
const marqueeItems = ["No Friends But The Mountains", "—", "Kurdish Heritage", "—", "Modern Streetwear", "—", "NFBTM™", "—", "Est. MMXXIV", "—"];

function Home({ setPage }: { setPage: (p: string) => void }) {
  return (
    <main style={{ overflowX: "hidden" }}>
      {/* Hero */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column", background: colors.navy }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(to right, rgba(242,237,228,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(242,237,228,0.05) 1px, transparent 1px)`, backgroundSize: "60px 60px" }} />
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.04 }}>
          <line x1="0" y1="100%" x2="100%" y2="0" stroke="#F2EDE4" strokeWidth="1" />
          <line x1="0" y1="70%" x2="70%" y2="0" stroke="#F2EDE4" strokeWidth="0.5" />
          <line x1="30%" y1="100%" x2="100%" y2="30%" stroke="#F2EDE4" strokeWidth="0.5" />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ textAlign: "center", border: "1px solid rgba(242,237,228,0.08)", padding: "32px 48px" }}>
            <p style={{ ...S.display, fontStyle: "italic", color: "rgba(242,237,228,0.25)", fontSize: "1rem" }}>[ Kurdish Poster Art Here ]</p>
            <p style={{ ...S.mono, fontSize: "0.5rem", letterSpacing: "0.25em", color: "rgba(242,237,228,0.12)", marginTop: 10, textTransform: "uppercase" }}>Full bleed lookbook photography</p>
          </div>
        </div>
        <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", justifyContent: "flex-end", minHeight: "100vh", padding: "0 60px 80px", maxWidth: 1440, margin: "0 auto", width: "100%" }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
            <span style={{ display: "block", width: 32, height: 1, background: "rgba(242,237,228,0.35)" }} />
            <span style={{ ...S.mono, fontSize: "0.55rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(242,237,228,0.45)" }}>Spring Collection MMXXV</span>
          </motion.div>
          {([["No Friends", 500, 0.55, false], ["But The", 300, 0.7, true], ["Mountains", 500, 0.85, false]] as const).map(([t, w, d, italic]) => (
            <div key={t} style={{ overflow: "hidden", marginBottom: 8 }}>
              <motion.h1 initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: d, ease: [0.16, 1, 0.3, 1] }} style={{ ...S.display, fontSize: "clamp(3rem,9vw,8rem)", fontWeight: w, fontStyle: italic ? "italic" : "normal", lineHeight: 1.0, color: italic ? "rgba(242,237,228,0.65)" : colors.cream, margin: 0 }}>{t}</motion.h1>
            </div>
          ))}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1.0 }} style={{ display: "flex", gap: 32, alignItems: "center", marginTop: 40 }}>
            <motion.button onClick={() => setPage("shop")} whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.985 }} style={{ background: colors.cream, color: colors.navy, border: "none", padding: "16px 36px", cursor: "pointer", ...S.sans, fontSize: "0.65rem", letterSpacing: "0.22em", textTransform: "uppercase", display: "flex", alignItems: "center", gap: 10 }}>
              Explore Collections <MoveRight size={13} strokeWidth={2} />
            </motion.button>
            <button onClick={() => setPage("about")} style={{ background: "none", border: "none", cursor: "pointer", ...S.mono, fontSize: "0.55rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(242,237,228,0.4)", display: "flex", alignItems: "center", gap: 8 }}>Our Story <ArrowDownRight size={12} strokeWidth={1.5} /></button>
          </motion.div>
        </div>
      </section>
      {/* Marquee */}
      <div style={{ background: colors.navy, padding: "14px 0", overflow: "hidden", borderTop: `1px solid rgba(242,237,228,0.06)` }}>
        <div style={{ display: "flex", animation: "marquee 22s linear infinite", whiteSpace: "nowrap" }}>
          {[...marqueeItems, ...marqueeItems].map((t, i) => (
            <span key={i} style={{ flexShrink: 0, margin: "0 20px", ...S.mono, fontSize: "0.65rem", letterSpacing: "0.22em", textTransform: "uppercase", color: t === "—" ? colors.rouge : "rgba(242,237,228,0.35)" }}>{t}</span>
          ))}
        </div>
      </div>
      {/* Philosophy */}
      <section style={{ padding: "96px 60px", maxWidth: 1440, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 80, alignItems: "start" }}>
          <motion.div initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }}>
            <p style={{ ...S.eyebrow, marginBottom: 16 }}>Brand Philosophy</p>
            <div style={{ width: 40, height: 1, background: colors.rouge }} />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.75, delay: 0.1 }}>
            <h2 style={{ ...S.display, fontSize: "clamp(1.6rem,3.5vw,3rem)", fontWeight: 500, color: colors.navy, lineHeight: 1.2, marginBottom: 40 }}>
              Kurds have carried their culture through mountains for millennia — the peaks were never a barrier. They were home.
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
              {([["Heritage", "Each design draws from the visual language of Kurdish poster art — bold, flat, defiant — the aesthetics of a people who refuse erasure."], ["Craft", "Heavyweight fabrics. Considered cuts. Every piece is built to last longer than the seasons."], ["Identity", "NFBTM™ is not a brand statement. It's a recognition — that your most honest companions are silence, altitude, and your own people."], ["Resistance", "To wear the mountain is to wear a refusal. We don't romanticize struggle; we wear it with dignity."]] as const).map(([l, t]) => (
                <motion.div key={l} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}>
                  <p style={{ ...S.mono, fontSize: "0.55rem", letterSpacing: "0.25em", color: colors.rouge, textTransform: "uppercase", marginBottom: 10, display: "flex", alignItems: "center", gap: 8 }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: colors.rouge, flexShrink: 0 }} />{l}</p>
                  <p style={{ ...S.sans, fontSize: "0.75rem", color: colors.stone, lineHeight: 1.65 }}>{t}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
      {/* Collection Cards */}
      <section style={{ background: colors.creamDark, padding: "80px 60px" }}>
        <div style={{ maxWidth: 1440, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48 }}>
            <div>
              <p style={{ ...S.eyebrow, marginBottom: 8 }}>Collections</p>
              <h2 style={{ ...S.display, fontSize: "3rem", fontWeight: 500, color: colors.navy, margin: 0 }}>Three Worlds</h2>
            </div>
            <button onClick={() => setPage("shop")} style={{ background: "none", border: "none", cursor: "pointer", ...S.mono, fontSize: "0.6rem", letterSpacing: "0.25em", textTransform: "uppercase", color: colors.stone, display: "flex", alignItems: "center", gap: 10 }}>View All <span style={{ display: "block", width: 24, height: 1, background: "currentColor" }} /></button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            {([{ title: "No Friends But The Mountains", sub: "The Founding Collection", bg: colors.navy, tc: colors.cream, h: 380 }, { title: "For The Romantics", sub: "Kurdish Love Stories", bg: colors.rouge, tc: colors.cream, h: 460 }, { title: "For The Culture", sub: "Heritage in Print", bg: colors.olive, tc: colors.cream, h: 380 }]).map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65, delay: i * 0.1 }}>
                <button onClick={() => setPage("shop")} style={{ width: "100%", background: "none", border: "none", padding: 0, cursor: "pointer" }}>
                  <div style={{ background: c.bg, height: c.h, position: "relative", display: "flex", alignItems: "flex-end", padding: 28, overflow: "hidden" }}>
                    <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />
                    <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", textAlign: "center", border: "1px solid rgba(255,255,255,0.07)", padding: "14px 24px" }}>
                      <p style={{ ...S.display, fontStyle: "italic", color: "rgba(255,255,255,0.25)", fontSize: "0.75rem" }}>[ Kurdish Poster Art Here ]</p>
                    </div>
                    <div style={{ position: "absolute", top: 20, right: 20, width: 28, height: 28, border: "1px solid rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <ArrowDownRight size={13} style={{ color: "rgba(255,255,255,0.45)" }} />
                    </div>
                    <div style={{ position: "relative", zIndex: 1, textAlign: "left" }}>
                      <p style={{ ...S.mono, fontSize: "0.5rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: 6 }}>{c.sub}</p>
                      <h3 style={{ ...S.display, fontSize: "1.35rem", fontWeight: 500, color: c.tc, lineHeight: 1.2, margin: 0 }}>{c.title}</h3>
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Quote */}
      <section style={{ padding: "96px 60px", maxWidth: 1440, margin: "0 auto", textAlign: "center" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <span style={{ ...S.mono, fontSize: "0.55rem", letterSpacing: "0.25em", textTransform: "uppercase", color: colors.mist }}>Ahmad Khani — Mem û Zîn, 1695</span>
          <blockquote style={{ ...S.display, fontSize: "clamp(1.4rem,3.5vw,2.8rem)", fontWeight: 500, fontStyle: "italic", color: colors.navy, margin: "28px auto", lineHeight: 1.3, maxWidth: 820 }}>
            "If we had unity among ourselves, if we had obedience to a wise man, the Turks, the Arabs, and the Persians — all would be our servants."
          </blockquote>
          <div style={{ width: 40, height: 1, background: colors.rouge, margin: "0 auto" }} />
        </motion.div>
      </section>
    </main>
  );
}

// ── SHOP ──────────────────────────────────────────────────────────────────────
function Shop() {
  const [active, setActive] = useState("all");
  return (
    <main style={{ paddingTop: 88, paddingBottom: 120 }}>
      <section style={{ padding: "40px 60px 64px", maxWidth: 1440, margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p style={{ ...S.eyebrow, marginBottom: 16 }}>NFBTM™ — Shop</p>
          <h1 style={{ ...S.display, fontSize: "clamp(3rem,7vw,6rem)", fontWeight: 500, color: colors.navy, lineHeight: 1.0, margin: "0 0 20px" }}>Three Worlds</h1>
          <p style={{ ...S.sans, fontSize: "0.8rem", color: colors.stone, maxWidth: 380, lineHeight: 1.65 }}>Each collection is a chapter. The mountain. The romance. The resistance. Wear what you are.</p>
        </motion.div>
      </section>
      <div style={{ position: "sticky", top: 72, zIndex: 30, background: "rgba(242,237,228,0.96)", backdropFilter: "blur(12px)", borderBottom: `1px solid rgba(26,31,46,0.07)` }}>
        <div style={{ padding: "10px 60px", maxWidth: 1440, margin: "0 auto", display: "flex", gap: 8, alignItems: "center", overflowX: "auto" }}>
          {([["All Pieces", "all"], ...collections.map(c => [c.title, c.id])] as [string, string][]).map(([l, id]) => (
            <button key={id} onClick={() => setActive(id)} style={{ flexShrink: 0, ...S.mono, fontSize: "0.55rem", letterSpacing: "0.2em", textTransform: "uppercase", padding: "6px 16px", borderRadius: 20, border: `1px solid ${active === id ? colors.navy : "rgba(26,31,46,0.14)"}`, background: active === id ? colors.navy : "transparent", color: active === id ? colors.cream : colors.mist, cursor: "pointer", whiteSpace: "nowrap", transition: "all 0.2s" }}>{l}</button>
          ))}
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6, ...S.mono, fontSize: "0.55rem", letterSpacing: "0.2em", textTransform: "uppercase", color: colors.mist, flexShrink: 0 }}><SlidersHorizontal size={12} strokeWidth={1.5} />Filter</div>
        </div>
      </div>
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 60px" }}>
        {collections
          .filter(col => active === "all" || col.id === active)
          .map((col) => {
            const ps = products.filter(p => p.col === col.id);
            return (
              <section key={col.id} style={{ marginTop: 80 }}>
                <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }} style={{ marginBottom: 48 }}>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 60, flexWrap: "wrap" }}>
                    <div>
                      <p style={{ ...S.mono, fontSize: "0.55rem", letterSpacing: "0.25em", textTransform: "uppercase", color: colors.mist, marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}><span style={{ width: 8, height: 8, borderRadius: "50%", background: col.accent }} />{col.subtitle}</p>
                      <h2 style={{ ...S.display, fontSize: "clamp(2rem,4vw,3.5rem)", fontWeight: 500, color: colors.navy, lineHeight: 1.15, margin: 0 }}>{col.title}</h2>
                    </div>
                    <p style={{ ...S.sans, fontSize: "0.75rem", color: colors.stone, maxWidth: 340, lineHeight: 1.65, marginBottom: 4 }}>{col.description}</p>
                  </div>
                  <div style={{ marginTop: 24, height: 1, background: `linear-gradient(to right, rgba(26,31,46,0.18), rgba(26,31,46,0.04), transparent)` }} />
                </motion.div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px 20px" }}>
                  {ps.map((p, i) => <ProductCard key={p.id} p={p} idx={i} />)}
                </div>
              </section>
            );
          })}
      </div>
    </main>
  );
}

// ── ABOUT ─────────────────────────────────────────────────────────────────────
const timeline = [
  { era: "Ancient Roots", years: "3000 BCE — 600 CE", title: "The Medes and the Zagros", body: "The ancestors of the Kurdish people established the Median Empire, forging one of the ancient world's first mountain civilizations in the Zagros range. This is where the relationship between Kurd and mountain was first written — not in words, but in stone and altitude.", art: "[ Ancient Median Art Motif ]" },
  { era: "Cultural Flowering", years: "900 — 1700 CE", title: "Poets, Princes & Song", body: "The medieval period produced Kurdish literature's finest voices: Ahmad Khani, whose epic Mem û Zîn encoded national longing into love story, and the nameless dengbêj who carried oral tradition across passes no army could follow.", art: "[ Kurdish Poster Art Here ]" },
  { era: "Modern Resistance", years: "1920 — 1990 CE", title: "The Poster as Weapon", body: "Bold, flat lithographs. Silk-screened portraits of martyrs. Mountain silhouettes as symbol rather than landscape. These were not decorations — they were declarations of existence against borders drawn without consent.", art: "[ 20th Century Poster Art ]" },
  { era: "Now", years: "MMXXIV", title: "NFBTM™ — The Continuation", body: "NFBTM™ is the continuation of a visual tradition that has always used whatever medium was available — cave wall, broadsheet, silk screen — to say: we are still here, we still remember, and the mountains are still ours.", art: "[ NFBTM™ Brand Art ]" },
];

function About() {
  return (
    <main style={{ overflowX: "hidden", paddingTop: 72 }}>
      <section style={{ position: "relative", minHeight: "65vh", display: "flex", alignItems: "flex-end", background: colors.navy, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(to right, rgba(242,237,228,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(242,237,228,0.04) 1px, transparent 1px)`, backgroundSize: "60px 60px" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ textAlign: "center", border: "1px solid rgba(242,237,228,0.07)", padding: "28px 44px" }}>
            <p style={{ ...S.display, fontStyle: "italic", color: "rgba(242,237,228,0.22)", fontSize: "0.9rem" }}>[ Kurdish Poster Art Here ]</p>
          </div>
        </div>
        <div style={{ position: "relative", zIndex: 10, padding: "0 60px 72px", maxWidth: 1440, margin: "0 auto", width: "100%" }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <p style={{ ...S.mono, fontSize: "0.55rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(242,237,228,0.28)", marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}><span style={{ display: "block", width: 32, height: 1, background: colors.rouge }} />Our Story</p>
            <h1 style={{ ...S.display, fontSize: "clamp(2.5rem,7vw,6rem)", fontWeight: 500, color: colors.cream, lineHeight: 1.05, margin: 0 }}>The Culture<br /><span style={{ fontWeight: 300, fontStyle: "italic", opacity: 0.6 }}>Wears Its</span><br />History</h1>
          </motion.div>
        </div>
      </section>
      <section style={{ padding: "96px 60px", maxWidth: 1440, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 80, alignItems: "start" }}>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <div style={{ aspectRatio: "3/4", background: `linear-gradient(to bottom, ${colors.olive}, ${colors.navy})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ textAlign: "center", padding: "0 28px" }}>
                <div style={{ border: "1px solid rgba(255,255,255,0.1)", padding: "14px 24px", marginBottom: 16 }}><p style={{ ...S.display, fontStyle: "italic", color: "rgba(242,237,228,0.35)", fontSize: "0.8rem" }}>[ Kurdish Poster Art Here ]</p></div>
                <p style={{ ...S.display, fontSize: "1.8rem", fontWeight: 600, color: "rgba(242,237,228,0.85)", letterSpacing: "0.15em" }}>NFBTM™</p>
                <p style={{ ...S.mono, fontSize: "0.5rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(242,237,228,0.25)", marginTop: 6 }}>Est. MMXXIV</p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }} style={{ paddingTop: 40 }}>
            <p style={{ ...S.display, fontSize: "clamp(1.4rem,2.5vw,2.2rem)", fontWeight: 500, color: colors.navy, lineHeight: 1.3, marginBottom: 28 }}>NFBTM™ was born from a question: what does it mean to dress in your culture when your culture has always been under threat?</p>
            {["The Kurdish people are the largest ethnic group in the world without a recognized nation-state. Across Turkey, Iraq, Syria, and Iran — and in diasporas across Europe and North America — Kurds have maintained a cultural identity against enormous pressure to assimilate, disappear, or be erased.", "NFBTM™ is not a brand that appropriates this story. It is the story, expressed through the medium that has always carried culture forward: clothing.", "We work with Kurdish artists, archivists, and designers to translate this visual heritage into pieces built to outlast trends. The mountain doesn't trend. Neither do we."].map((t, i) => (
              <p key={i} style={{ ...S.sans, fontSize: "0.8rem", color: colors.stone, lineHeight: 1.7, marginBottom: 18 }}>{t}</p>
            ))}
          </motion.div>
        </div>
      </section>
      <section style={{ background: colors.navy, padding: "96px 60px" }}>
        <div style={{ maxWidth: 1440, margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: 56 }}>
            <p style={{ ...S.mono, fontSize: "0.55rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(242,237,228,0.25)", marginBottom: 10 }}>A continuous thread</p>
            <h2 style={{ ...S.display, fontSize: "3rem", fontWeight: 500, color: colors.cream, margin: 0 }}>The Long History</h2>
          </motion.div>
          {timeline.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.65 }} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, padding: "48px 0", borderTop: "1px solid rgba(242,237,228,0.07)" }}>
              <div style={{ order: i % 2 === 0 ? 1 : 2 }}>
                <p style={{ ...S.mono, fontSize: "0.55rem", letterSpacing: "0.25em", textTransform: "uppercase", color: colors.rouge, marginBottom: 6 }}>{item.era}</p>
                <p style={{ ...S.mono, fontSize: "0.5rem", letterSpacing: "0.18em", color: "rgba(242,237,228,0.25)", marginBottom: 18 }}>{item.years}</p>
                <h3 style={{ ...S.display, fontSize: "1.8rem", fontWeight: 500, color: colors.cream, lineHeight: 1.2, marginBottom: 16 }}>{item.title}</h3>
                <p style={{ ...S.sans, fontSize: "0.78rem", color: "rgba(242,237,228,0.45)", lineHeight: 1.7 }}>{item.body}</p>
              </div>
              <div style={{ order: i % 2 === 0 ? 2 : 1 }}>
                <div style={{ aspectRatio: "16/9", background: "rgba(242,237,228,0.04)", border: "1px solid rgba(242,237,228,0.07)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <p style={{ ...S.display, fontStyle: "italic", color: "rgba(242,237,228,0.2)", fontSize: "0.8rem" }}>{item.art}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      <section style={{ padding: "96px 60px", maxWidth: 1440, margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: 56 }}>
          <p style={{ ...S.eyebrow, marginBottom: 10 }}>How we operate</p>
          <h2 style={{ ...S.display, fontSize: "3rem", fontWeight: 500, color: colors.navy, margin: 0 }}>Our Commitments</h2>
        </motion.div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 48 }}>
          {([["Memory", "Every thread carries a history that predates any empire."], ["Precision", "We source heavy. We construct carefully. Quality is a political act."], ["Community", "A portion of each sale funds Kurdish cultural preservation efforts globally."], ["Truth", "We don't aestheticize suffering. We honor it by naming it, then dress with pride."]] as const).map(([l, t], i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.09 }}>
              <div style={{ width: 32, height: 1, background: colors.rouge, marginBottom: 20 }} />
              <h3 style={{ ...S.display, fontSize: "1.2rem", fontWeight: 500, color: colors.navy, marginBottom: 10 }}>{l}</h3>
              <p style={{ ...S.sans, fontSize: "0.75rem", color: colors.stone, lineHeight: 1.65 }}>{t}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}

// ── FOOTER ────────────────────────────────────────────────────────────────────
function Footer({ setPage }: { setPage: (p: string) => void }) {
  return (
    <footer style={{ background: colors.ink, padding: "72px 60px" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1.4fr", gap: 48, paddingBottom: 56, borderBottom: "1px solid rgba(242,237,228,0.07)", marginBottom: 32 }}>
          <div>
            <div style={{ ...S.display, fontSize: "2rem", fontWeight: 600, letterSpacing: "0.18em", color: colors.cream, marginBottom: 4 }}>NFBTM™</div>
            <div style={{ ...S.mono, fontSize: "0.5rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(242,237,228,0.22)", marginBottom: 20 }}>No Friends But The Mountains</div>
            <p style={{ ...S.sans, fontSize: "0.72rem", color: "rgba(242,237,228,0.32)", lineHeight: 1.65, maxWidth: 260 }}>Kurdish heritage meets modern streetwear. Every piece is a mountain. Every mountain is a statement.</p>
          </div>
          <div>
            <p style={{ ...S.mono, fontSize: "0.5rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "rgba(242,237,228,0.22)", marginBottom: 20 }}>Navigate</p>
            {([["Home", "home"], ["Shop", "shop"], ["About", "about"]] as const).map(([l, p]) => <button key={p} onClick={() => setPage(p)} style={{ display: "block", marginBottom: 12, background: "none", border: "none", cursor: "pointer", ...S.sans, fontSize: "0.8rem", color: "rgba(242,237,228,0.38)", transition: "color 0.2s" }}>{l}</button>)}
          </div>
          <div>
            <p style={{ ...S.mono, fontSize: "0.5rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "rgba(242,237,228,0.22)", marginBottom: 20 }}>Collections</p>
            {["No Friends But The Mountains", "For The Romantics", "For The Culture"].map(c => <button key={c} onClick={() => setPage("shop")} style={{ display: "block", marginBottom: 12, background: "none", border: "none", cursor: "pointer", ...S.sans, fontSize: "0.7rem", color: "rgba(242,237,228,0.32)", textAlign: "left", lineHeight: 1.4, transition: "color 0.2s" }}>{c}</button>)}
          </div>
          <div>
            <p style={{ ...S.mono, fontSize: "0.5rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "rgba(242,237,228,0.22)", marginBottom: 20 }}>Stay Close</p>
            <div style={{ display: "flex" }}>
              <input type="email" placeholder="your@email.com" style={{ flex: 1, background: "rgba(242,237,228,0.05)", border: "1px solid rgba(242,237,228,0.1)", padding: "12px 14px", ...S.sans, fontSize: "0.7rem", color: colors.cream, outline: "none" }} />
              <button style={{ background: colors.rouge, color: colors.cream, border: "none", padding: "12px 18px", cursor: "pointer", ...S.mono, fontSize: "0.5rem", letterSpacing: "0.2em", textTransform: "uppercase", flexShrink: 0 }}>Join</button>
            </div>
            <p style={{ ...S.mono, fontSize: "0.5rem", color: "rgba(242,237,228,0.18)", letterSpacing: "0.15em", marginTop: 10 }}>New drops. Archive. No noise.</p>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ ...S.mono, fontSize: "0.5rem", color: "rgba(242,237,228,0.18)", letterSpacing: "0.18em" }}>© MMXXV NFBTM™ — All Rights Reserved</p>
          <p style={{ ...S.display, fontSize: "0.9rem", fontStyle: "italic", color: `${colors.rouge}88` }}>for the culture</p>
        </div>
      </div>
    </footer>
  );
}

// ── ROOT APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const prevPage = useRef(page);
  useEffect(() => {
    if (page !== prevPage.current) { window.scrollTo({ top: 0, behavior: "smooth" }); prevPage.current = page; }
  }, [page]);

  const pageMap: Record<string, React.ReactNode> = {
    home: <Home setPage={setPage} />,
    shop: <Shop />,
    about: <About />,
  };

  return (
    <CartProvider>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #F2EDE4; -webkit-font-smoothing: antialiased; }
        ::selection { background: #1A1F2E; color: #F2EDE4; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #F2EDE4; }
        ::-webkit-scrollbar-thumb { background: #1A1F2E; border-radius: 2px; }
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      `}</style>
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#F2EDE4", fontFamily: "'Inter', system-ui, sans-serif" }}>
        <Header page={page} setPage={setPage} />
        <div style={{ flex: 1 }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={page} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}>
              {pageMap[page]}
            </motion.div>
          </AnimatePresence>
        </div>
        <Footer setPage={setPage} />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}
