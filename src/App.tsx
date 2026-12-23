import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ShoppingCart,
  X,
  Plus,
  Minus,
  Trash2,
  Coffee,
  MapPin,
  Mountain,
  Droplets,
  Flame,
  ChevronRight,
  Sparkles,
  ShoppingBag,
  CreditCard,
  Check,
} from "lucide-react";
import { products, categories, type Product } from "./data/products";

/* ─────────── Types ─────────── */
interface CartItem {
  product: Product;
  quantity: number;
}

/* ─────────── App ─────────── */
export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("全部");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [detail, setDetail] = useState<Product | null>(null);
  const [checkout, setCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat = category === "全部" || p.category === category;
      const matchSearch =
        search === "" ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.origin.toLowerCase().includes(search.toLowerCase()) ||
        p.flavorNotes.some((n) =>
          n.toLowerCase().includes(search.toLowerCase())
        );
      return matchCat && matchSearch;
    });
  }, [search, category]);

  const totalItems = cart.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = cart.reduce(
    (s, i) => s + i.product.price * i.quantity,
    0
  );

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.product.id === id
            ? { ...i, quantity: Math.max(0, i.quantity + delta) }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const removeItem = (id: number) =>
    setCart((prev) => prev.filter((i) => i.product.id !== id));

  const handleCheckout = () => {
    setCheckout(true);
    setCartOpen(false);
  };

  const placeOrder = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      setCart([]);
      setCheckout(false);
      setOrderPlaced(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#FDF8F3] text-stone-800 font-sans">
      {/* ── Header ── */}
      <header className="sticky top-0 z-40 bg-[#FDF8F3]/90 backdrop-blur-md border-b border-amber-900/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-3 sm:gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-700 to-amber-900 flex items-center justify-center shadow-md">
              <Coffee className="w-5 h-5 text-amber-100" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold tracking-tight text-amber-950 leading-none">
                慢时光咖啡
              </h1>
              <p className="text-[10px] text-amber-700/70 tracking-widest">
                SLOW MOMENTS
              </p>
            </div>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-md relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-700/50" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="搜索咖啡名称、产地、风味…"
              className="w-full pl-9 pr-4 py-2 rounded-full bg-amber-50 border border-amber-200/60 text-sm placeholder:text-amber-700/40 focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400 transition-all"
            />
          </div>

          {/* Cart button */}
          <button
            onClick={() => setCartOpen(true)}
            className="relative p-2.5 rounded-full bg-amber-900 text-amber-50 hover:bg-amber-800 transition-colors shadow-md shrink-0"
          >
            <ShoppingCart className="w-5 h-5" />
            {totalItems > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-[11px] font-bold flex items-center justify-center"
              >
                {totalItems}
              </motion.span>
            )}
          </button>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-800 via-amber-900 to-stone-900" />
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%">
            <pattern id="dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="white" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50/10 text-amber-200 text-xs tracking-wide mb-4 backdrop-blur-sm border border-amber-400/20">
              <Sparkles className="w-3.5 h-3.5" />
              精品咖啡 · 产地直送
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-amber-50 leading-tight mb-3">
              每一杯，都是
              <br />
              <span className="text-amber-300">一场味觉旅行</span>
            </h2>
            <p className="text-amber-200/80 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
              从埃塞俄比亚的高原到巴拿马的山谷，
              <br className="hidden sm:block" />
              我们精选世界各产区的顶级咖啡豆，只为呈现最纯粹的风味。
            </p>
          </motion.div>

          {/* Floating coffee beans */}
          <div className="absolute top-6 left-8 text-3xl opacity-30 animate-bounce" style={{ animationDuration: "3s" }}>☕</div>
          <div className="absolute bottom-8 right-12 text-2xl opacity-20 animate-bounce" style={{ animationDuration: "4s", animationDelay: "1s" }}>🫘</div>
          <div className="absolute top-16 right-20 text-xl opacity-20 animate-bounce" style={{ animationDuration: "3.5s", animationDelay: "0.5s" }}>✨</div>
        </div>
      </section>

      {/* ── Categories ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-2">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                category === cat
                  ? "bg-amber-900 text-amber-50 shadow-lg shadow-amber-900/20"
                  : "bg-amber-100/60 text-amber-800 hover:bg-amber-200/60"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ── Products Grid ── */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 pb-20">
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-amber-700/60 text-lg">没有找到匹配的咖啡</p>
            <p className="text-amber-700/40 text-sm mt-1">
              试试其他关键词或分类
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <ProductCard
                  product={product}
                  onView={() => setDetail(product)}
                  onAdd={() => addToCart(product)}
                />
              </motion.div>
            ))}
          </div>
        )}
      </main>

      {/* ── Product Detail Modal ── */}
      <AnimatePresence>
        {detail && (
          <ProductDetail
            product={detail}
            onClose={() => setDetail(null)}
            onAdd={() => {
              addToCart(detail);
              setDetail(null);
            }}
          />
        )}
      </AnimatePresence>

      {/* ── Cart Drawer ── */}
      <AnimatePresence>
        {cartOpen && (
          <CartDrawer
            cart={cart}
            total={totalPrice}
            onClose={() => setCartOpen(false)}
            onUpdateQty={updateQty}
            onRemove={removeItem}
            onCheckout={handleCheckout}
          />
        )}
      </AnimatePresence>

      {/* ── Checkout Modal ── */}
      <AnimatePresence>
        {checkout && (
          <CheckoutModal
            cart={cart}
            total={totalPrice}
            onClose={() => setCheckout(false)}
            onPlaceOrder={placeOrder}
            orderPlaced={orderPlaced}
          />
        )}
      </AnimatePresence>

      {/* ── Footer ── */}
      <footer className="bg-amber-950 text-amber-200/60 text-center py-8 text-xs tracking-wide">
        <p>© 2026 慢时光咖啡 SLOW MOMENTS COFFEE</p>
        <p className="mt-1">用心甄选每一颗咖啡豆 ☕</p>
      </footer>
    </div>
  );
}

/* ═══════════════════════════════════════
   Product Card
   ═══════════════════════════════════════ */
function ProductCard({
  product,
  onView,
  onAdd,
}: {
  product: Product;
  onView: () => void;
  onAdd: () => void;
}) {
  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl border border-amber-100/80 overflow-hidden transition-all duration-300 flex flex-col">
      {/* Image area */}
      <div
        className={`relative h-48 bg-gradient-to-br ${product.color} flex items-center justify-center cursor-pointer overflow-hidden`}
        onClick={onView}
      >
        <motion.span
          className="text-6xl select-none"
          whileHover={{ scale: 1.15, rotate: 5 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          {product.emoji}
        </motion.span>
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-0.5 rounded-full bg-white/80 backdrop-blur-sm text-[11px] font-medium text-amber-900">
            {product.category}
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="flex items-center gap-1 text-xs text-white/90 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-full">
            查看详情 <ChevronRight className="w-3 h-3" />
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-bold text-base text-amber-950 mb-1">{product.name}</h3>
        <div className="flex items-center gap-1 text-xs text-amber-700/60 mb-2">
          <MapPin className="w-3 h-3" />
          {product.origin} · {product.roast}
        </div>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {product.flavorNotes.slice(0, 3).map((note) => (
            <span
              key={note}
              className="px-2 py-0.5 rounded-full bg-amber-50 text-[11px] text-amber-800 border border-amber-200/50"
            >
              {note}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-end justify-between">
          <div>
            <span className="text-xl font-bold text-amber-900">
              ¥{product.price}
            </span>
            <span className="text-xs text-amber-700/50 ml-1">
              / {product.weight}
            </span>
          </div>
          <button
            onClick={onAdd}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-amber-900 text-amber-50 text-xs font-medium hover:bg-amber-800 active:scale-95 transition-all shadow-md shadow-amber-900/20"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            加入购物车
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════
   Product Detail Modal
   ═══════════════════════════════════════ */
function ProductDetail({
  product,
  onClose,
  onAdd,
}: {
  product: Product;
  onClose: () => void;
  onAdd: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="relative bg-[#FDF8F3] rounded-t-3xl sm:rounded-2xl w-full sm:max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/10 backdrop-blur-sm flex items-center justify-center hover:bg-black/20 transition-colors"
        >
          <X className="w-4 h-4 text-stone-700" />
        </button>

        {/* Image */}
        <div
          className={`h-52 sm:h-56 bg-gradient-to-br ${product.color} flex items-center justify-center relative`}
        >
          <span className="text-7xl select-none">{product.emoji}</span>
          <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#FDF8F3] to-transparent" />
        </div>

        {/* Content */}
        <div className="px-6 pb-6 -mt-4 relative">
          <div className="flex items-start justify-between mb-1">
            <h2 className="text-2xl font-bold text-amber-950">{product.name}</h2>
            <span className="px-3 py-1 rounded-full bg-amber-100 text-xs font-medium text-amber-800 shrink-0 ml-2">
              {product.category}
            </span>
          </div>

          <p className="text-sm text-amber-700/60 mb-4 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" /> {product.origin}
          </p>

          <p className="text-sm text-stone-600 leading-relaxed mb-5">
            {product.description}
          </p>

          {/* Flavor Notes */}
          <div className="mb-5">
            <h4 className="text-xs font-semibold text-amber-900/70 uppercase tracking-wider mb-2">
              风味描述
            </h4>
            <div className="flex flex-wrap gap-2">
              {product.flavorNotes.map((note) => (
                <span
                  key={note}
                  className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200/60 text-sm text-amber-800"
                >
                  {note}
                </span>
              ))}
            </div>
          </div>

          {/* Details grid */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <InfoChip icon={<Mountain className="w-4 h-4" />} label="海拔" value={product.altitude} />
            <InfoChip icon={<Droplets className="w-4 h-4" />} label="处理法" value={product.process} />
            <InfoChip icon={<Flame className="w-4 h-4" />} label="烘焙度" value={product.roast} />
            <InfoChip icon={<Coffee className="w-4 h-4" />} label="规格" value={product.weight} />
          </div>

          {/* Price & Add */}
          <div className="flex items-center justify-between pt-4 border-t border-amber-200/50">
            <div>
              <span className="text-2xl font-bold text-amber-900">¥{product.price}</span>
              <span className="text-sm text-amber-700/50 ml-1">/ {product.weight}</span>
            </div>
            <button
              onClick={onAdd}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-amber-900 text-amber-50 font-medium hover:bg-amber-800 active:scale-95 transition-all shadow-lg shadow-amber-900/25"
            >
              <ShoppingBag className="w-4 h-4" />
              加入购物车
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function InfoChip({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2 p-3 rounded-xl bg-amber-50/80 border border-amber-100">
      <div className="text-amber-700/60">{icon}</div>
      <div>
        <p className="text-[10px] text-amber-700/50 uppercase tracking-wider">
          {label}
        </p>
        <p className="text-sm font-medium text-amber-900">{value}</p>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════
   Cart Drawer
   ═══════════════════════════════════════ */
function CartDrawer({
  cart,
  total,
  onClose,
  onUpdateQty,
  onRemove,
  onCheckout,
}: {
  cart: CartItem[];
  total: number;
  onClose: () => void;
  onUpdateQty: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
  onCheckout: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="relative w-full max-w-md bg-[#FDF8F3] h-full shadow-2xl flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-amber-200/50">
          <h2 className="text-lg font-bold text-amber-950 flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" />
            购物车
            {cart.length > 0 && (
              <span className="text-sm font-normal text-amber-700/50">
                ({cart.reduce((s, i) => s + i.quantity, 0)} 件)
              </span>
            )}
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center hover:bg-amber-200 transition-colors"
          >
            <X className="w-4 h-4 text-amber-800" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-20 h-20 rounded-full bg-amber-100 flex items-center justify-center mb-4">
                <ShoppingBag className="w-8 h-8 text-amber-400" />
              </div>
              <p className="text-amber-800/60 font-medium">购物车是空的</p>
              <p className="text-amber-700/40 text-sm mt-1">
                快去挑选心仪的咖啡吧
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <AnimatePresence>
                {cart.map((item) => (
                  <motion.div
                    key={item.product.id}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20, height: 0 }}
                    className="flex gap-3 p-3 rounded-xl bg-white border border-amber-100/80 shadow-sm"
                  >
                    <div
                      className={`w-16 h-16 rounded-lg bg-gradient-to-br ${item.product.color} flex items-center justify-center shrink-0`}
                    >
                      <span className="text-2xl">{item.product.emoji}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm text-amber-950 truncate">
                        {item.product.name}
                      </h4>
                      <p className="text-xs text-amber-700/50">
                        {item.product.weight}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm font-bold text-amber-900">
                          ¥{item.product.price * item.quantity}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => onUpdateQty(item.product.id, -1)}
                            className="w-7 h-7 rounded-full bg-amber-50 border border-amber-200/60 flex items-center justify-center hover:bg-amber-100 transition-colors"
                          >
                            <Minus className="w-3 h-3 text-amber-800" />
                          </button>
                          <span className="w-7 text-center text-sm font-medium text-amber-900">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQty(item.product.id, 1)}
                            className="w-7 h-7 rounded-full bg-amber-50 border border-amber-200/60 flex items-center justify-center hover:bg-amber-100 transition-colors"
                          >
                            <Plus className="w-3 h-3 text-amber-800" />
                          </button>
                          <button
                            onClick={() => onRemove(item.product.id)}
                            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-red-50 transition-colors ml-1"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-red-400" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="px-6 py-4 border-t border-amber-200/50 bg-white/50">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-amber-700/60">合计</span>
              <span className="text-2xl font-bold text-amber-900">
                ¥{total}
              </span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full py-3.5 rounded-full bg-amber-900 text-amber-50 font-medium hover:bg-amber-800 active:scale-[0.98] transition-all shadow-lg shadow-amber-900/20 flex items-center justify-center gap-2"
            >
              <CreditCard className="w-4 h-4" />
              去结算
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════
   Checkout Modal
   ═══════════════════════════════════════ */
function CheckoutModal({
  cart,
  total,
  onClose,
  onPlaceOrder,
  orderPlaced,
}: {
  cart: CartItem[];
  total: number;
  onClose: () => void;
  onPlaceOrder: () => void;
  orderPlaced: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", damping: 25 }}
        className="relative bg-[#FDF8F3] rounded-2xl w-full max-w-md max-h-[85vh] overflow-y-auto shadow-2xl"
      >
        {/* Order Success */}
        {orderPlaced ? (
          <div className="p-8 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.1 }}
              className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4"
            >
              <Check className="w-10 h-10 text-green-600" />
            </motion.div>
            <h3 className="text-xl font-bold text-amber-950 mb-2">
              下单成功！
            </h3>
            <p className="text-amber-700/60 text-sm">
              感谢您的购买，我们将尽快为您发货
            </p>
            <p className="text-amber-700/40 text-xs mt-2">
              （这是模拟订单，不会产生实际交易）
            </p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-amber-200/50">
              <h2 className="text-lg font-bold text-amber-950 flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                确认订单
              </h2>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center hover:bg-amber-200 transition-colors"
              >
                <X className="w-4 h-4 text-amber-800" />
              </button>
            </div>

            <div className="px-6 py-4 space-y-4">
              {/* Order Items */}
              <div>
                <h4 className="text-xs font-semibold text-amber-900/70 uppercase tracking-wider mb-3">
                  商品清单
                </h4>
                <div className="space-y-2">
                  {cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center justify-between py-2 px-3 rounded-lg bg-amber-50/60"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{item.product.emoji}</span>
                        <div>
                          <p className="text-sm font-medium text-amber-950">
                            {item.product.name}
                          </p>
                          <p className="text-xs text-amber-700/50">
                            × {item.quantity}
                          </p>
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-amber-900">
                        ¥{item.product.price * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping Info */}
              <div>
                <h4 className="text-xs font-semibold text-amber-900/70 uppercase tracking-wider mb-3">
                  收货信息
                </h4>
                <div className="space-y-2">
                  <input
                    type="text"
                    placeholder="收货人姓名"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-amber-200/60 text-sm placeholder:text-amber-700/40 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
                  />
                  <input
                    type="text"
                    placeholder="手机号码"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-amber-200/60 text-sm placeholder:text-amber-700/40 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
                  />
                  <input
                    type="text"
                    placeholder="收货地址"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-amber-200/60 text-sm placeholder:text-amber-700/40 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
                  />
                </div>
              </div>

              {/* Payment */}
              <div>
                <h4 className="text-xs font-semibold text-amber-900/70 uppercase tracking-wider mb-3">
                  支付方式
                </h4>
                <div className="flex gap-2">
                  <div className="flex-1 p-3 rounded-xl bg-amber-900 text-amber-50 border-2 border-amber-900 text-center cursor-pointer">
                    <p className="text-sm font-medium">微信支付</p>
                  </div>
                  <div className="flex-1 p-3 rounded-xl bg-white border-2 border-amber-200/60 text-center cursor-pointer hover:border-amber-400 transition-colors">
                    <p className="text-sm font-medium text-amber-800">支付宝</p>
                  </div>
                </div>
              </div>

              {/* Total */}
              <div className="flex items-center justify-between py-3 px-4 rounded-xl bg-amber-100/60 border border-amber-200/40">
                <span className="text-sm text-amber-800">订单总计</span>
                <span className="text-xl font-bold text-amber-900">
                  ¥{total}
                </span>
              </div>
            </div>

            {/* Submit */}
            <div className="px-6 pb-6">
              <button
                onClick={onPlaceOrder}
                className="w-full py-3.5 rounded-full bg-amber-900 text-amber-50 font-medium hover:bg-amber-800 active:scale-[0.98] transition-all shadow-lg shadow-amber-900/20 flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4" />
                确认下单
              </button>
              <p className="text-center text-xs text-amber-700/40 mt-3">
                模拟结算，不会产生实际扣款
              </p>
            </div>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
