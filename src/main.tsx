import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import {
  ArrowUpRight,
  Backpack,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Feather,
  Heart,
  Link2,
  Menu,
  Minus,
  Plane,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  WashingMachine,
  X,
  ZoomIn,
} from "lucide-react";
import {
  products,
  photos,
  faqs,
  wingletColors,
  type WingletColor,
  type Product,
} from "./data";
import "./style.css";
import { ProductWorkflow } from "./ProductWorkflow";
const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });
const productUrl = (product: Product) => "/products/" + product.id + "/";
const route = window.location.pathname.replace(/\/+$/, "") || "/";
const selectedProduct = products.find(
  (product) => route === "/products/" + product.id,
);
const isHome = route === "/";
const isShop = route === "/shop";
const isBundles = route === "/bundles";
const isHow = route === "/how-it-works";
const isStory = route === "/our-story";
const isFaq = route === "/faqs";
const isCart = route === "/cart";
const isCheckout = route === "/checkout";
const knownRoute =
  isHome ||
  isShop ||
  isBundles ||
  isHow ||
  isStory ||
  isFaq ||
  isCart ||
  isCheckout ||
  Boolean(selectedProduct);
const cartKey = "unrattled-cart";
function readCart(): Record<string, number> {
  try {
    const stored = JSON.parse(sessionStorage.getItem(cartKey) || "{}");
    return Object.fromEntries(
      products.flatMap((p) => {
        const qty = stored?.[p.id];
        return Number.isInteger(qty) && qty > 0 && qty <= 99
          ? [[p.id, qty]]
          : [];
      }),
    );
  } catch {
    return {};
  }
}
const nav = [
  ["Shop", "/shop/"],
  ["The Winglet", "/products/winglet/"],
  ["How it works", "/how-it-works/"],
  ["Bundles", "/bundles/"],
  ["Our story", "/our-story/"],
  ["FAQs", "/faqs/"],
];
function Flight() {
  return (
    <svg
      className="flight"
      viewBox="0 0 230 110"
      fill="none"
      aria-hidden="true"
    >
      <motion.path
        d="M4 103 C65 88 130 119 137 67 C145 14 66 10 76 51 C86 88 171 32 211 15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="4 6"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.4 }}
      />
      <path d="m204 6 22 4-18 14 1-10-5-8Z" fill="currentColor" />
    </svg>
  );
}
function Picture({
  src,
  alt,
  className = "",
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.48 }}
    >
      {children}
    </motion.div>
  );
}
const wingletBenefits = [
  {
    icon: Feather,
    title: "Light to carry",
    description:
      "Approximately one pound, so it is easy to pack for family travel.",
  },
  {
    icon: SlidersHorizontal,
    title: "Adjustable fit",
    description:
      "A customizable pillow height and waistband accommodating up to 52 inches.",
  },
  {
    icon: Heart,
    title: "More ways to use",
    description:
      "Designed for feeding, assisted positioning and age-appropriate seated play.",
  },
  {
    icon: Backpack,
    title: "Travel bag included",
    description:
      "A compact backpack has space for your Winglet and baby essentials.",
  },
  {
    icon: Link2,
    title: "Toys close at hand",
    description:
      "Three attachment tags help keep suitable toys within reach during supervised play.",
  },
  {
    icon: WashingMachine,
    title: "Easy everyday care",
    description:
      "Wipe up small spills or machine wash on a cold, gentle cycle.",
  },
];

function WingletBenefits() {
  return (
    <section className="benefits" aria-labelledby="benefits-heading">
      <Reveal className="benefits-heading">
        <p className="eyebrow">Thoughtful by design</p>
        <h2 id="benefits-heading">
          Designed for easier <em>adventures.</em>
        </h2>
      </Reveal>
      <div className="benefits-grid">
        {wingletBenefits.map(({ icon: Icon, title, description }, index) => (
          <motion.div
            className="benefit-item"
            key={title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.35, delay: (index % 3) * 0.05 }}
          >
            <span className="benefit-icon">
              <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
function Gallery({ product }: { product: Product }) {
  const [index, setIndex] = useState(0),
    [zoom, setZoom] = useState(false);
  const touch = useRef(0);
  const change = (step: number) => {
    setZoom(false);
    setIndex((i) => (i + step + product.images.length) % product.images.length);
  };
  return (
    <div className="gallery">
      <div
        className={"gallery-main " + (zoom ? "zoom" : "")}
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 40) change(dx < 0 ? 1 : -1);
        }}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={product.images[index]}
            src={product.images[index]}
            alt={product.name + " view " + (index + 1)}
            initial={{ opacity: 0.3 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.3 }}
            transition={{ duration: 0.2 }}
          />
        </AnimatePresence>
        <button
          className="icon zoom-btn"
          onClick={() => setZoom(!zoom)}
          aria-label={zoom ? "Zoom out" : "Magnify image"}
        >
          <ZoomIn size={22} />
        </button>
        {product.images.length > 1 && (
          <>
            <button
              className="icon gallery-prev"
              onClick={() => change(-1)}
              aria-label="Previous image"
            >
              <ChevronLeft />
            </button>
            <button
              className="icon gallery-next"
              onClick={() => change(1)}
              aria-label="Next image"
            >
              <ChevronRight />
            </button>
          </>
        )}
      </div>
      <div className="thumbnails">
        {product.images.map((src, i) => (
          <button
            className={index === i ? "active" : ""}
            key={src}
            onClick={() => {
              setIndex(i);
              setZoom(false);
            }}
            aria-label={"View image " + (i + 1)}
            aria-pressed={index === i}
          >
            <Picture src={src} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}
function Quantity({
  value,
  onChange,
}: {
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="quantity">
      <button
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={value === 1}
      >
        <Minus size={16} />
      </button>
      <span aria-live="polite">{value}</span>
      <button
        aria-label="Increase quantity"
        onClick={() => onChange(Math.min(99, value + 1))}
        disabled={value === 99}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
function Purchase({
  product,
  add,
  color,
  onColorChange,
}: {
  product: Product;
  add: (p: Product, n: number) => void;
  color?: WingletColor;
  onColorChange: (color: WingletColor) => void;
}) {
  const [qty, setQty] = useState(1);
  const isConcept = Boolean(color?.images);
  return (
    <div className="purchase-info">
      <p className="eyebrow">Made for the journey</p>
      <h2>{product.name}</h2>
      <p className="price">
        {product.original && <del>{money(product.original)}</del>}{" "}
        {money(product.price)}
      </p>
      <p>{product.description}</p>
      {color && (
        <>
          <fieldset className="color-picker">
            <legend>
              Color <span className="selected-color">{color.name}</span>
            </legend>
            <div className="color-options">
              {wingletColors.map((option) => (
                <button
                  key={option.name}
                  type="button"
                  className="color-option"
                  aria-pressed={option.name === color.name}
                  aria-label={
                    option.name + (option.images ? " color concept" : "")
                  }
                  onClick={() => onColorChange(option)}
                >
                  <span
                    className="swatch"
                    style={{ backgroundColor: option.hex }}
                  />
                  <span>{option.name}</span>
                </button>
              ))}
            </div>
            {isConcept ? (
              <p className="concept-note" role="status">
                Design concept · Not available for purchase
              </p>
            ) : (
              <p className="fine">Explore three proposed color concepts.</p>
            )}
          </fieldset>
          <p className="fine">Travel bag included · For seated use</p>
        </>
      )}
      <div className="buy-row">
        {!isConcept && <Quantity value={qty} onChange={setQty} />}
        <button
          className="btn primary flex-1"
          disabled={product.soldOut || isConcept}
          onClick={() => add(product, qty)}
        >
          {isConcept
            ? "Color preview only"
            : product.soldOut
              ? "Sold out"
              : "Add to bag"}{" "}
          {!product.soldOut && !isConcept && <ShoppingBag size={19} />}
        </button>
      </div>
      {product.id === "winglet" && (
        <div className="accordions">
          {[
            ["What’s included", "The Winglet pillow and travel backpack."],
            [
              "Details & care",
              "Adjustable waistband up to 52 inches. Cold gentle machine wash, lay flat to dry.",
            ],
            [
              "How to use",
              "Use only while seated. Follow the manufacturer’s instructions for age-appropriate positioning.",
            ],
            [
              "Shipping & returns",
              "See the original store for shipping rates and the 30-day return policy.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus size={18} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}
function ProductPresentation({
  product,
  add,
  showDetails = false,
}: {
  product: Product;
  add: (p: Product, n: number) => void;
  showDetails?: boolean;
}) {
  const [color, setColor] = useState(wingletColors[0]);
  const selected = product.id === "winglet" ? color : undefined;
  const galleryProduct = selected?.images
    ? {
        ...product,
        name: product.name + " in " + selected.name + " (concept)",
        images: selected.images,
      }
    : product;
  return (
    <>
      <Gallery key={product.id} product={galleryProduct} />
      <div>
        <Purchase
          product={product}
          add={add}
          color={selected}
          onColorChange={setColor}
        />
        {showDetails && (
          <a className="text-link product-how" href={productUrl(product)}>
            View full product details
          </a>
        )}
      </div>
    </>
  );
}
function CartItems({
  cart,
  update,
}: {
  cart: Record<string, number>;
  update: (id: string, n: number) => void;
}) {
  return (
    <div className="cart-items">
      {products
        .filter((p) => cart[p.id])
        .map((p) => (
          <div className="cart-item" key={p.id}>
            <a href={productUrl(p)}>
              <Picture src={p.images[0]} alt={p.name} />
            </a>
            <div>
              <a href={productUrl(p)}>
                <strong>{p.name}</strong>
              </a>
              <p>{money(p.price)}</p>
              <Quantity value={cart[p.id]} onChange={(n) => update(p.id, n)} />
              <button className="remove" onClick={() => update(p.id, 0)}>
                Remove
              </button>
            </div>
            <span>{money(p.price * cart[p.id])}</span>
          </div>
        ))}
    </div>
  );
}
function App() {
  const [announcement, setAnnouncement] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(
      () => setAnnouncement((i) => (i + 1) % 2),
      6500,
    );
    return () => window.clearInterval(timer);
  }, []);
  const [cart, setCart] = useState<Record<string, number>>(readCart),
    [panel, setPanel] = useState<"cart" | "menu" | "search" | null>(null),
    [quick, setQuick] = useState<Product | null>(null),
    [query, setQuery] = useState(""),
    [newsletter, setNewsletter] = useState(false),
    [note, setNote] = useState("");
  useEffect(() => {
    const sync = () => setCart(readCart());
    window.addEventListener("pageshow", sync);
    return () => window.removeEventListener("pageshow", sync);
  }, []);
  useEffect(() => {
    sessionStorage.setItem(cartKey, JSON.stringify(cart));
  }, [cart]);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const subtotal = products.reduce(
    (sum, p) => sum + (cart[p.id] || 0) * p.price,
    0,
  );
  const add = (p: Product, n: number) => {
    if (p.soldOut) return;
    setCart((c) => ({ ...c, [p.id]: Math.min(99, (c[p.id] || 0) + n) }));
    setQuick(null);
    setPanel("cart");
    setNote("");
  };
  const update = (id: string, n: number) =>
    setCart((c) => {
      const next = { ...c };
      if (n < 1) delete next[id];
      else next[id] = n;
      return next;
    });
  const close = () => {
    setPanel(null);
    setQuick(null);
  };
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!panel && !quick) return;
    const focus = document.activeElement as HTMLElement;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPanel(null);
        setQuick(null);
      }
      if (event.key === "Tab") {
        const modal = document.querySelector("[role=dialog]");
        const els = modal?.querySelectorAll<HTMLElement>(
          'button:not(:disabled),a[href],input,[tabindex="0"]',
        );
        if (!els?.length) return;
        const first = els[0],
          last = els[els.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handler);
      focus?.focus();
    };
  }, [panel, quick]);
  return (
    <MotionConfig reducedMotion="user">
      <header>
        <div className="announcement">
          <Plane size={15} />{" "}
          {announcement === 0
            ? "Made for little travelers and the parents who love them."
            : "Every Winglet includes a travel backpack."}
        </div>
        <nav className="nav">
          <button
            className="icon mobile-only"
            aria-label="Open menu"
            onClick={() => setPanel("menu")}
          >
            <Menu />
          </button>
          <a className="logo" href="/">
            <img src="/assets/logo.png" alt="UNRATTLED Company" />
          </a>
          <div className="navlinks">
            {nav.map(([label, href]) => (
              <a
                href={href}
                key={href}
                aria-current={
                  route === href.replace(/\/$/, "") ? "page" : undefined
                }
              >
                {label}
              </a>
            ))}
          </div>
          <div className="nav-actions">
            <button
              className="icon search-btn"
              aria-label="Search"
              onClick={() => setPanel("search")}
            >
              <Search />
            </button>
            <button
              className="icon bag"
              aria-label={"Shopping bag, " + count + " items"}
              onClick={() => setPanel("cart")}
            >
              <ShoppingBag />
              <AnimatePresence mode="wait">
                <motion.span
                  key={count}
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                >
                  {count}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </header>
      <main id="home">
        {isHome && (
          <>
            <section className="hero">
              <div className="hero-copy">
                <p className="eyebrow">For the journey together</p>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65 }}
                >
                  Little travelers.
                  <br />
                  <em>Big adventures.</em>
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18 }}
                >
                  Meet The Winglet®, the compact, adjustable travel pillow that
                  makes feeding, sitting and playing on your lap more
                  comfortable, wherever life takes you.
                </motion.p>
                <motion.div
                  className="hero-actions"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.34 }}
                >
                  <a className="btn primary" href="/products/winglet/">
                    Shop The Winglet®
                  </a>
                  <a className="text-link" href="/how-it-works/">
                    See how it works <ChevronRight size={17} />
                  </a>
                </motion.div>
                <Flight />
              </div>
              <motion.div
                className="hero-photo"
                initial={{ opacity: 0, scale: 1.035 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.85 }}
              >
                <Picture
                  src="/assets/workflow-plane.png"
                  alt="Mother and child looking out of an airplane window together, with the Winglet visible on her lap"
                  eager
                />
              </motion.div>
            </section>
            <WingletBenefits />
          </>
        )}
        {isHow && (
          <section className="section demo" id="how">
            <Reveal className="section-intro">
              <p className="eyebrow">Meet your little co-pilot</p>
              <h2>
                One Winglet.
                <br />
                <em>So many little moments.</em>
              </h2>
              <p>
                From feeding time to playtime, one thoughtfully designed travel
                essential adapts to your family’s day.
              </p>
            </Reveal>
            <p className="workflow-hint">
              Scroll through the illustrated steps, or select a photo to explore
              more details.
            </p>
            <ProductWorkflow />
            <aside className="workflow-safety">
              <p>
                Always remain seated and supervise your child while using The
                Winglet. The nursing position is for feeding only. Refer to the
                manufacturer's guide for age limits, use and care.
              </p>
              <a
                className="text-link"
                href="https://cdn.shopify.com/s/files/1/0624/9696/4746/files/The_Winglet_User_Manual_8.29.25.pdf?v=1756490705"
                target="_blank"
                rel="noreferrer"
              >
                Read the official user manual <ArrowUpRight size={16} />
              </a>
            </aside>
          </section>
        )}
        {selectedProduct && (
          <section className="section purchase product-page">
            <div className="breadcrumbs">
              <a href="/shop/">Shop</a>
              <ChevronRight size={16} />
              <span>{selectedProduct.name}</span>
            </div>
            <Reveal className="purchase-grid">
              <ProductPresentation
                key={selectedProduct.id}
                product={selectedProduct}
                add={add}
              />
            </Reveal>
            {selectedProduct.id === "winglet" && (
              <a className="btn outline product-how" href="/how-it-works/">
                Explore how it works
              </a>
            )}
          </section>
        )}
        {selectedProduct?.id === "winglet" && <WingletBenefits />}
        {isHome && (
          <section className="lifestyle">
            <picture>
              <Picture
                src="/assets/hero.jpg"
                alt="Affectionate family travel moment"
              />
            </picture>
            <div>
              <p className="eyebrow">More memories, less juggling</p>
              <h2>
                Made for wherever
                <br />
                <em>life takes you.</em>
              </h2>
              <p>
                From a weekend away to the little moments in between, make room
                for more connection.
              </p>
              <a className="btn light" href="/shop/">
                Explore travel essentials
              </a>
            </div>
          </section>
        )}
        {isHow && (
          <section className="section details-feature">
            <Reveal>
              <p className="eyebrow">Thoughtfully designed</p>
              <h2>
                Small to pack.
                <br />
                <em>Big on comfort.</em>
              </h2>
              <p>
                Made to grow with little travelers, with a customizable fit for
                caregivers. See the product instructions for each seated
                position.
              </p>
              <a
                className="btn secondary-action"
                href="https://unrattledco.com/pages/instructional-videos"
                target="_blank"
                rel="noreferrer"
              >
                Explore product instructions <ArrowUpRight size={16} />
              </a>
            </Reveal>
            <div className="specs">
              <div>
                <strong>~1 lb</strong>
                <span>Winglet weight</span>
              </div>
              <div>
                <strong>52 in</strong>
                <span>Adjustable adult waistband</span>
              </div>
              <div>
                <strong>0–36 mo</strong>
                <span>Recommended age range</span>
              </div>
            </div>
          </section>
        )}
        {(isHome || isShop || isBundles) && (
          <section className="section collection" id="shop">
            {!isBundles && (
              <>
                <Reveal className="section-intro">
                  <p className="eyebrow">Small things, big difference</p>
                  <h2>
                    Pack a little <em>smarter.</em>
                  </h2>
                  <p>
                    Thoughtful essentials for adventures with your little ones.
                  </p>
                </Reveal>
                <div className="product-grid">
                  {products.slice(0, 4).map((p) => (
                    <article className="product-card" key={p.id}>
                      <button
                        className="product-pic"
                        onClick={() => setQuick(p)}
                        aria-label={"Quick view " + p.name}
                      >
                        <Picture src={p.images[0]} alt={p.name} />
                        {p.images[1] && (
                          <Picture
                            className="second"
                            src={p.images[1]}
                            alt=""
                          />
                        )}
                        <span>Quick view</span>
                      </button>
                      <div className="product-details">
                        <a className="product-title" href={productUrl(p)}>
                          {p.name}
                        </a>
                        <span>{money(p.price)}</span>
                      </div>
                      <button className="quick-add" onClick={() => add(p, 1)}>
                        Add to bag <Plus size={17} />
                      </button>
                    </article>
                  ))}
                </div>
                {isHome && (
                  <a className="btn outline collection-link" href="/shop/">
                    Explore all travel essentials
                  </a>
                )}
              </>
            )}
            {isBundles && (
              <>
                <div className="section-intro">
                  <p className="eyebrow">Thoughtfully paired</p>
                  <h2>
                    Better <em>together.</em>
                  </h2>
                  <p>Travel bundles for your next adventure.</p>
                </div>
                <div className="bundle-grid">
                  {products.slice(4).map((p) => (
                    <article className="bundle" key={p.id}>
                      <a href={productUrl(p)} className="bundle-img">
                        <Picture src={p.images[0]} alt={p.name} />
                      </a>
                      <div>
                        <h3>{p.name}</h3>
                        <p>
                          <del>{money(p.original!)}</del> {money(p.price)}
                        </p>
                        <a className="text-link" href={productUrl(p)}>
                          View details
                        </a>
                        <p className="fine">Sold out</p>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}
          </section>
        )}
        {(isHome || isStory) && (
          <section className="story" id="story">
            <Reveal className="story-photo">
              <Picture
                src={photos.founders}
                alt="UNRATTLED founders Megan and Ashley"
              />
            </Reveal>
            <Reveal className="story-copy">
              <p className="eyebrow">From our family to yours</p>
              <h2>
                Two moms.
                <br />
                Two babies.
                <br />
                <em>
                  One better way
                  <br />
                  to travel.
                </em>
              </h2>
              <p>
                Our babies arrived four days apart. After years of cross-country
                travel, we imagined an easier journey for parents and their
                little ones. The Winglet grew from that idea.
              </p>
              <p className="signature">Megan & Ashley</p>
              <a
                className="btn secondary-action story-action"
                href={
                  isStory
                    ? "https://unrattledco.com/pages/our-story"
                    : "/our-story/"
                }
              >
                Read our story <ArrowUpRight size={16} />
              </a>
            </Reveal>
          </section>
        )}
        {isFaq && (
          <section className="section faq" id="faq">
            <Reveal>
              <p className="eyebrow">A little peace of mind</p>
              <h2>
                Before your
                <br />
                <em>next adventure...</em>
              </h2>
              <p>Questions? Start here.</p>
              <a
                href="https://unrattledco.com/pages/faqs"
                target="_blank"
                rel="noreferrer"
                className="btn secondary-action"
              >
                More FAQs <ArrowUpRight size={16} />
              </a>
            </Reveal>
            <div className="accordions">
              {faqs.map(([q, a]) => (
                <details key={q}>
                  <summary>
                    {q}
                    <Plus size={18} />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </section>
        )}
        {(isHome || isStory) && (
          <section className="section community">
            <div className="section-intro">
              <h2>
                Out and about <em>with UNRATTLED.</em>
              </h2>
              <p>Little moments, wherever you go.</p>
            </div>
            <div className="photo-grid">
              <Picture
                src={photos.feeding}
                alt="Family moment using the Winglet"
              />
              <Picture
                src={photos.packing}
                alt="Travel backpack at an airport"
              />
              <Picture src={photos.sitting} alt="Seated Winglet use" />
            </div>
          </section>
        )}
        {isHome && (
          <section className="newsletter">
            <div>
              <p className="eyebrow">Come along for the ride</p>
              <h2>
                Adventure looks
                <br />
                <em>good on you.</em>
              </h2>
            </div>
            <div>
              <p>
                Join the UNRATTLED family for travel inspiration and news about
                new arrivals.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setNewsletter(true);
                }}
              >
                <label className="sr-only" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="Your email address"
                  required
                />
                <button className="btn primary">Join the family</button>
              </form>
              {newsletter && (
                <p role="status">
                  Thanks for exploring! This is a demo signup.
                </p>
              )}
            </div>
            <Flight />
          </section>
        )}
        {isCart && (
          <section className="section shopping-page">
            <div className="section-intro">
              <h2>
                Your <em>bag.</em>
              </h2>
              <p>
                {count} {count === 1 ? "item" : "items"}
              </p>
            </div>
            {count ? (
              <div className="shopping-layout">
                <CartItems cart={cart} update={update} />
                <div className="order-summary">
                  <h3>Order summary</h3>
                  <div className="summary-line">
                    <span>Subtotal</span>
                    <strong>{money(subtotal)}</strong>
                  </div>
                  <a className="btn primary" href="/checkout/">
                    Checkout
                  </a>
                  <a className="text-link" href="/shop/">
                    Continue shopping
                  </a>
                </div>
              </div>
            ) : (
              <div className="empty">
                <ShoppingBag size={45} />
                <p>Your bag is ready for adventure.</p>
                <a className="btn primary" href="/shop/">
                  Explore essentials
                </a>
              </div>
            )}
          </section>
        )}
        {isCheckout && (
          <section className="section shopping-page">
            <div className="section-intro">
              <h2>
                Ready for <em>adventure.</em>
              </h2>
              <p>Demo checkout</p>
            </div>
            {count ? (
              <div className="shopping-layout">
                <CartItems cart={cart} update={update} />
                <div className="order-summary">
                  <h3>Order summary</h3>
                  <div className="summary-line">
                    <span>Subtotal</span>
                    <strong>{money(subtotal)}</strong>
                  </div>
                  <p>
                    This sample checkout demonstrates the shopping flow. No
                    payment or customer information is collected.
                  </p>
                  <button
                    className="btn primary"
                    onClick={() =>
                      setNote(
                        "Thank you for exploring. No order has been placed.",
                      )
                    }
                  >
                    Complete demo checkout
                  </button>
                  {note && <p role="status">{note}</p>}
                  <a className="text-link" href="/cart/">
                    Back to bag
                  </a>
                </div>
              </div>
            ) : (
              <div className="empty">
                <p>Your bag is empty.</p>
                <a className="btn primary" href="/shop/">
                  Continue shopping
                </a>
              </div>
            )}
          </section>
        )}
        {!knownRoute && (
          <section className="section empty">
            <h2>Page unavailable</h2>
            <a className="btn primary" href="/">
              Return home
            </a>
          </section>
        )}
      </main>
      <footer>
        <div className="footer-main">
          <div>
            <a className="logo" href="/">
              <img src="/assets/logo.png" alt="UNRATTLED Company" />
            </a>
            <p>
              Thoughtful essentials for little travelers
              <br />
              and the parents who love them.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            {nav.slice(0, 4).map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <h4>Here to help</h4>
            <a href="/faqs/">FAQs</a>
            <a
              href="https://unrattledco.com/pages/instructional-videos"
              target="_blank"
              rel="noreferrer"
            >
              Product instructions
            </a>
            <a
              href="https://unrattledco.com/policies/shipping-policy"
              target="_blank"
              rel="noreferrer"
            >
              Shipping
            </a>
            <a
              href="https://unrattledco.com/policies/refund-policy"
              target="_blank"
              rel="noreferrer"
            >
              Returns
            </a>
          </div>
          <div>
            <h4>Our company</h4>
            <a href="/our-story/">Our story</a>
            <a
              href="https://www.instagram.com/unrattledco/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a
              href="https://unrattledco.com/policies/privacy-policy"
              target="_blank"
              rel="noreferrer"
            >
              Privacy
            </a>
            <a
              href="https://unrattledco.com/policies/terms-of-service"
              target="_blank"
              rel="noreferrer"
            >
              Terms
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          © 2026 UNRATTLED® Company{" "}
          <span>Storefront concept · demo checkout</span>
        </div>
      </footer>
      <AnimatePresence>
        {(panel || quick) && (
          <motion.div
            className="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={
                quick
                  ? quick.name
                  : panel === "cart"
                    ? "Shopping bag"
                    : panel === "menu"
                      ? "Navigation"
                      : "Search products"
              }
              className={quick ? "modal" : "drawer"}
              initial={quick ? { opacity: 0, y: 15 } : { x: "100%" }}
              animate={quick ? { opacity: 1, y: 0 } : { x: 0 }}
              exit={quick ? { opacity: 0, y: 15 } : { x: "100%" }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={closeRef}
                className="icon close"
                aria-label="Close"
                onClick={close}
              >
                <X />
              </button>
              {quick ? (
                <div className="quick-grid">
                  <ProductPresentation
                    key={quick.id}
                    product={quick}
                    add={add}
                    showDetails
                  />
                </div>
              ) : panel === "cart" ? (
                <>
                  <h2>
                    Your bag <small>({count})</small>
                  </h2>
                  {count === 0 ? (
                    <div className="empty">
                      <ShoppingBag size={45} strokeWidth={1} />
                      <p>Your bag is ready for adventure.</p>
                      <button className="btn primary" onClick={close}>
                        Continue shopping
                      </button>
                    </div>
                  ) : (
                    <CartItems cart={cart} update={update} />
                  )}
                  <div className="cart-suggestions">
                    <h3>A little extra for the journey</h3>
                    {products
                      .slice(1, 4)
                      .filter((p) => !cart[p.id])
                      .slice(0, 2)
                      .map((p) => (
                        <div className="suggestion" key={p.id}>
                          <Picture src={p.images[0]} alt={p.name} />
                          <div>
                            <strong>{p.name}</strong>
                            <p>{money(p.price)}</p>
                          </div>
                          <button
                            className="icon"
                            onClick={() => add(p, 1)}
                            aria-label={"Add " + p.name}
                          >
                            <Plus />
                          </button>
                        </div>
                      ))}
                  </div>
                  <div className="cart-bottom">
                    <div>
                      <strong>Subtotal</strong>
                      <strong>{money(subtotal)}</strong>
                    </div>
                    <a className="btn outline" href="/cart/">
                      View bag
                    </a>
                    {count > 0 && (
                      <a className="btn primary" href="/checkout/">
                        Checkout
                      </a>
                    )}
                  </div>
                </>
              ) : panel === "menu" ? (
                <>
                  <h2>Explore</h2>
                  <button
                    className="btn outline"
                    onClick={() => setPanel("search")}
                  >
                    Search products <Search size={18} />
                  </button>
                  <div className="mobile-links">
                    {nav.map(([label, href]) => (
                      <a href={href} onClick={close} key={href}>
                        {label}
                        <ChevronRight />
                      </a>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <h2>Find your essentials</h2>
                  <label className="sr-only" htmlFor="search">
                    Search products
                  </label>
                  <input
                    id="search"
                    className="search-input"
                    value={query}
                    placeholder="Search products"
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  {products
                    .filter((p) =>
                      p.name.toLowerCase().includes(query.toLowerCase()),
                    )
                    .map((p) => (
                      <button
                        className="search-result"
                        key={p.id}
                        onClick={() => window.location.assign(productUrl(p))}
                      >
                        <Picture src={p.images[0]} alt="" />
                        <span>
                          {p.name} · {money(p.price)}
                        </span>
                        <ChevronRight />
                      </button>
                    ))}
                  {!products.some((p) =>
                    p.name.toLowerCase().includes(query.toLowerCase()),
                  ) && <p>No matching products.</p>}
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
