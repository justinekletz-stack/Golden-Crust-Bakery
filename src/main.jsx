import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Search, UserRound, ShoppingCart, ArrowRight, Wheat, Heart, Star,
  Menu as MenuIcon, X, Plus, Minus, Trash2, MessageCircle, LogOut
} from "lucide-react";
import "./styles.css";

/* ------------------------------------------------------------------
   SETTINGS: change these two lines to your real details
------------------------------------------------------------------- */
const WHATSAPP_NUMBER = "254700000000"; // country code + number, no + or spaces
const CURRENCY = "KSh";

/* ------------------------------------------------------------------
   PRODUCTS: 10 per category
   Each item is [name, description, price, optionalImageUrl]
   To use your own photo, add it as the 4th value, e.g. "/images/loaf.jpg"
------------------------------------------------------------------- */
const img = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=90`;

const imagePools = {
  "Artisan Breads": [img("1509440159596-0249088772ff")],
  "Cakes": [img("1578985545062-69928b1d9587")],
  "Pastries": [img("1555507036-ab1f4038808a"), img("1623334044303-241021148842"), img("1620146344904-097a0002d797")],
  "Treats": [img("1509365465985-25d11c17e812")],
  "Organic": [img("1509440159596-0249088772ff")]
};

const catalog = {
  "Artisan Breads": [
    ["Classic Sourdough Loaf", "Crisp crust, soft tangy inside. Our signature loaf.", 450],
    ["Whole Wheat Loaf", "Hearty, wholesome and slow fermented.", 320],
    ["French Baguette", "Long, golden and crackly outside.", 250],
    ["Rye Bread", "Dense, earthy and full of flavour.", 480],
    ["Multigrain Seed Loaf", "Packed with sunflower, flax and sesame.", 420],
    ["Ciabatta", "Airy, chewy and great for sandwiches.", 300],
    ["Rosemary Focaccia", "Olive oil, sea salt and fresh rosemary.", 550],
    ["Brioche Loaf", "Rich, buttery and lightly sweet.", 520],
    ["Garlic Herb Bread", "Warm garlic butter with fresh herbs.", 350],
    ["Olive & Tomato Loaf", "Olives and sun-dried tomato in every slice.", 600]
  ],
  "Cakes": [
    ["Berry Celebration Cake", "Vanilla sponge, cream and fresh berries. 1kg.", 3500],
    ["Chocolate Fudge Cake", "Rich, moist and layered with fudge. 1kg.", 3200],
    ["Vanilla Bean Sponge", "Light, fluffy and simply delicious. 1kg.", 2800],
    ["Red Velvet Cake", "Cream cheese frosting on velvety sponge. 1kg.", 3400],
    ["Carrot Cake", "Spiced, moist and topped with frosting. 1kg.", 3000],
    ["Lemon Drizzle Cake", "Zesty, fresh and soaked in lemon syrup. 1kg.", 2600],
    ["Black Forest Cake", "Chocolate, cherries and whipped cream. 1kg.", 3600],
    ["Coffee Walnut Cake", "Coffee sponge with crunchy walnuts. 1kg.", 3100],
    ["Marble Cake", "Vanilla and chocolate swirl. 1kg.", 2500],
    ["Classic Cheesecake", "Creamy, smooth on a biscuit base. 1kg.", 3800]
  ],
  "Pastries": [
    ["Butter Croissant", "Flaky, buttery and golden brown.", 180],
    ["Almond Cream Croissant", "Almond cream filling, toasted almonds on top.", 250],
    ["Pain au Chocolat", "Buttery pastry wrapped around dark chocolate.", 230],
    ["Cheese Danish", "Sweet cream cheese in crisp pastry.", 220],
    ["Apple Turnover", "Cinnamon apples in puff pastry.", 200],
    ["Cinnamon Roll", "Soft, gooey and glazed.", 220],
    ["Savory Meat Pie", "Seasoned beef in golden pastry.", 250],
    ["Chicken Pie", "Creamy chicken and vegetables.", 280],
    ["Spinach & Feta Puff", "Savory, flaky and full of flavour.", 240],
    ["Cream Horn", "Crisp pastry filled with sweet cream.", 190]
  ],
  "Treats": [
    ["Morning Bun", "Soft, fluffy and topped with cinnamon sugar.", 150],
    ["Chocolate Chip Cookie", "Crisp edges, chewy middle.", 100],
    ["Glazed Doughnut", "Light, fluffy and sugar glazed.", 120],
    ["Blueberry Muffin", "Bursting with juicy blueberries.", 150],
    ["Fudgy Brownie", "Dense, rich and chocolatey.", 180],
    ["Coconut Mandazi (6 pcs)", "Soft, lightly sweet and coconutty.", 120],
    ["Vanilla Cupcake", "Buttercream swirl on soft sponge.", 200],
    ["Banana Bread Slice", "Moist, sweet and full of banana.", 150],
    ["Macarons Box (6)", "Assorted flavours in a gift box.", 600],
    ["Oat Raisin Cookie", "Chewy, spiced and wholesome.", 100]
  ],
  "Organic": [
    ["Organic Spelt Loaf", "Nutty, light and easy to digest.", 520],
    ["Seed Bread (Gluten Free)", "Hearty seeds, no wheat.", 650],
    ["Organic Oat Bread", "Soft, filling and naturally sweet.", 480],
    ["Honey Wheat Rolls (6)", "Whole wheat rolls with a touch of honey.", 350],
    ["Sweet Potato Bread", "Moist, golden and naturally sweet.", 400],
    ["Organic Banana Muffin", "Ripe bananas, no artificial additives.", 170],
    ["Vegan Oat Cookie", "Plant based and delicious.", 130],
    ["Millet & Sorghum Loaf", "Ancient grains, rich in fibre.", 450],
    ["Granola Bar", "Oats, honey, nuts and dried fruit.", 150],
    ["Date & Nut Bites (6)", "Natural energy in small bites.", 400]
  ]
};

const products = Object.entries(catalog).flatMap(([category, items]) =>
  items.map(([name, description, price, image], i) => ({
    id: `${category.toLowerCase().replace(/[^a-z]+/g, "-")}-${i}`,
    name,
    description,
    price,
    category,
    featured: i < 2, // first 2 of each category show under "Best Sellers"
    image: image || imagePools[category][i % imagePools[category].length],
    alt: name
  }))
);

const categories = [
  { title: "Artisan Breads", subtitle: "Freshly baked daily", photo: imagePools["Artisan Breads"][0] },
  { title: "Cakes", subtitle: "For every celebration", photo: imagePools["Cakes"][0] },
  { title: "Pastries", subtitle: "Sweet & Savory", photo: imagePools["Pastries"][0] },
  { title: "Treats", subtitle: "Small delights", photo: imagePools["Treats"][0] },
  { title: "Organic", subtitle: "Natural ingredients", photo: imagePools["Organic"][0] }
];

const money = (n) => `${CURRENCY} ${n.toLocaleString()}`;

/* ------------------------------------------------------------------ */

function Logo() {
  return (
    <a className="brand" href="#home" aria-label="Golden Crust Bakery home">
      <span className="brand-mark"><Wheat size={43} strokeWidth={1.35} /></span>
      <span className="brand-name">Golden Crust<span>Bakery</span></span>
    </a>
  );
}

function SearchBox({ onPick }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const wrapRef = useRef(null);
  const inputRef = useRef(null);

  const close = () => {
    setOpen(false);
    setQuery("");
  };

  useEffect(() => {
    if (!open) return;

    inputRef.current?.focus();

    const onDown = (e) => {
      if (
        wrapRef.current &&
        !wrapRef.current.contains(e.target)
      ) {
        close();
      }
    };

    const onKey = (e) => {
      if (e.key === "Escape") close();
    };

    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const q = query.trim().toLowerCase();

  const results = q
    ? products
        .filter((p) =>
          `${p.name} ${p.description} ${p.category}`
            .toLowerCase()
            .includes(q)
        )
        .slice(0, 6)
    : [];

  const pick = (product) => {
    onPick(product);
    close();
  };

  return (
    <div
      className={open ? "search-wrap open" : "search-wrap"}
      ref={wrapRef}
    >
      <div className="search-panel">
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && results[0]) {
              pick(results[0]);
            }
          }}
          placeholder="Search bread, cakes, pastries..."
          aria-label="Search products"
          tabIndex={open ? 0 : -1}
        />

        {open && q && (
          results.length > 0 ? (
            <ul className="search-results">
              {results.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => pick(p)}
                  >
                    <img src={p.image} alt="" />

                    <span className="sr-info">
                      <b>{p.name}</b>
                      <small>{p.category}</small>
                    </span>

                    <span className="sr-price">
                      {money(p.price)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="search-results search-empty">
              No results for "{query.trim()}"
            </div>
          )
        )}
      </div>

      <button
        className="icon-btn search-toggle"
        aria-label="Search"
        aria-expanded={open}
        onClick={() => (open ? close() : setOpen(true))}
      >
        <Search />
      </button>
    </div>
  );
}
function AccountMenu() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("login");
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const wrapRef = useRef(null);

  // Click anywhere else (or press Escape) to close the dropdown
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const switchTab = (next) => { setTab(next); setError(""); };

  const submit = (e) => {
    e.preventDefault();
    const email = form.email.trim();
    if (tab === "register" && !form.name.trim()) return setError("Please enter your name.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Enter a valid email address.");
    if (form.password.length < 6) return setError("Password must be at least 6 characters.");

    const name = tab === "register" ? form.name.trim() : email.split("@")[0];
    setUser({ name });
    setForm({ name: "", email: "", password: "" });
    setError("");
    setOpen(false);
  };

  return (
    <div className="account-wrap" ref={wrapRef}>
      <button
        className="icon-btn account-toggle"
        aria-label={user ? "Account menu" : "Login or register"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {user ? <span className="avatar">{user.name.charAt(0).toUpperCase()}</span> : <UserRound />}
      </button>

      {open && (
        <div className="account-panel">
          {user ? (
            <>
              <p className="account-hello">Hi, {user.name}</p>
              <p className="account-sub">You are signed in.</p>
              <button
                className="show-all logout-btn"
                onClick={() => { setUser(null); setOpen(false); }}
              >
                <LogOut size={13} /> Log out
              </button>
            </>
          ) : (
            <>
              <div className="auth-tabs" role="tablist">
                <button type="button" role="tab" aria-selected={tab === "login"} className={tab === "login" ? "on" : ""} onClick={() => switchTab("login")}>Login</button>
                <button type="button" role="tab" aria-selected={tab === "register"} className={tab === "register" ? "on" : ""} onClick={() => switchTab("register")}>Register</button>
              </div>
              <form className="auth-form" onSubmit={submit} noValidate>
                {tab === "register" && (
                  <label>
                    Full name
                    <input value={form.name} onChange={update("name")} placeholder="e.g. Amina Hassan" autoComplete="name" />
                  </label>
                )}
                <label>
                  Email
                  <input type="email" value={form.email} onChange={update("email")} placeholder="you@example.com" autoComplete="email" autoFocus />
                </label>
                <label>
                  Password
                  <input type="password" value={form.password} onChange={update("password")} placeholder="At least 6 characters" autoComplete={tab === "login" ? "current-password" : "new-password"} />
                </label>
                {error && <p className="auth-error">{error}</p>}
                <button type="submit" className="gold-button">{tab === "login" ? "Login" : "Create account"}</button>
                <p className="auth-note">
                  {tab === "login" ? "New here? " : "Already have an account? "}
                  <button type="button" className="link-btn" onClick={() => switchTab(tab === "login" ? "register" : "login")}>
                    {tab === "login" ? "Create an account" : "Login"}
                  </button>
                </p>
              </form>
            </>
          )}
        </div>
      )}
    </div>
  );
}

// Keep this order the same as the order of the sections on the page
const navLinks = [
  { label: "Home", id: "home" },
  { label: "Menu", id: "menu" },
  { label: "Order Online", id: "order" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" }
];

function Header({ cartCount, onSearchPick }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  // Highlight the nav link of the section currently on screen
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);

      const marker = 200; // px below the top of the screen
      let current = navLinks[0].id;
      let bestTop = -Infinity;
      for (const { id } of navLinks) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= marker && top > bestTop) {
          bestTop = top;
          current = id;
        }
      }

      // The footer is short, so highlight Contact when the page reaches the bottom
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) current = "contact";

      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Close the mobile menu with Escape or by tapping outside the header
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => { if (e.key === "Escape") setMobileOpen(false); };
    const onPointerDown = (e) => { if (!e.target.closest(".site-header")) setMobileOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (id) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header className={scrolled ? "site-header scrolled" : "site-header"}>
      <div className="nav-wrap">
        <Logo />
        <button
          className="mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X /> : <MenuIcon />}
        </button>
        <nav className={mobileOpen ? "main-nav open" : "main-nav"}>
          {navLinks.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeId === id ? "active" : ""}
              aria-current={activeId === id ? "page" : undefined}
              onClick={() => handleNavClick(id)}
            >
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#order" onClick={() => handleNavClick("order")}>
            Order Now
          </a>
        </nav>
        <div className="nav-actions">
          <SearchBox onPick={onSearchPick} />
          <AccountMenu />
          <a className="cart-link" href="#order" aria-label={`Your order, ${cartCount} items`}>
            <ShoppingCart />
            <span className="cart-count" key={cartCount}>{cartCount}</span>
          </a>
        </div>
      </div>
    </header>
  );
}

const heroSlides = [
  {
    image: imagePools["Artisan Breads"][0],
    kicker: "Freshly Baked, Always Delicious",
    title: <>Artisan Bread,<br />Baked Fresh Daily</>,
    description:
      "From our oven to your table — discover the finest handcrafted breads made with love and premium ingredients.",
    button: "Explore Our Menu"
  },
  {
    image: imagePools["Cakes"][0],
    kicker: "Made for Your Special Moments",
    title: <>Every Occasion<br />Deserves a Cake</>,
    description:
      "Celebrate life's sweetest moments with beautiful cakes, carefully crafted to make every occasion unforgettable.",
    button: "Discover Our Cakes"
  },
  {
    image: imagePools["Pastries"][0],
    kicker: "A Little Freshness Every Day",
    title: <>Taste the Joy<br />of Fresh Pastries</>,
    description:
      "Enjoy golden croissants, delicious pastries and delightful treats, freshly prepared just for you.",
    button: "Browse Pastries"
  }
];

function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[current];

  return (
    <section
      className="hero"
      id="home"
      style={{
        backgroundImage: `url("${slide.image}")`
      }}
    >
      <div className="hero-shade" />

      <div className="hero-content" key={current}>
        <p className="script-kicker">
          <Wheat size={18} />
          {slide.kicker}
        </p>

        <h1>{slide.title}</h1>

        <p className="hero-copy">
          {slide.description}
        </p>

        <a className="gold-button" href="#menu">
          {slide.button}
          <ArrowRight size={17} />
        </a>
      </div>

      <div className="quality-seal">
        <Wheat size={18} />
        <strong>PREMIUM<br />QUALITY</strong>
        <small>MADE GOOD</small>
      </div>

      <div className="hero-dots">
        {heroSlides.map((item, index) => (
          <button
            key={index}
            type="button"
            className={current === index ? "selected" : ""}
            onClick={() => setCurrent(index)}
            aria-label={`Show slide ${index + 1}`}
            aria-pressed={current === index}
          />
        ))}
      </div>
    </section>
  );
}

function CategoryStrip({ active, onSelect }) {
  return (
    <section className="category-strip" aria-label="Bakery categories">
      <p className="category-hint">Tap a category to browse our menu</p>
      <div className="category-inner">
        {categories.map(({ title, subtitle, photo }) => (
          <button
            type="button"
            className={active === title ? "category selected" : "category"}
            key={title}
            onClick={() => onSelect(active === title ? "All" : title)}
          >
            <span className="category-photo"><img src={photo} alt="" loading="lazy" /></span>
            <strong>{title}</strong>
            <small>{subtitle}</small>
            <span className="category-cta">
              {active === title ? "Showing" : "View items"} <ArrowRight size={12} />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

function ProductCard({ product, qty, highlight, onAdd, onRemove }) {
  return (
    <article className={highlight ? "product-card highlight" : "product-card"} id={product.id}>
      <img
        src={product.image}
        alt={product.alt}
        loading="lazy"
        onError={(e) => {
          // If a photo fails to load, show a working one (only once, so it can never loop)
          if (e.currentTarget.dataset.fallback) return;
          e.currentTarget.dataset.fallback = "1";
          e.currentTarget.src = imagePools["Artisan Breads"][0];
        }}
      />
      <div className="product-info">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <strong className="price">{money(product.price)}</strong>
        {qty > 0 ? (
          <div className="qty-control">
            <button onClick={onRemove} aria-label={`Remove one ${product.name}`}><Minus size={14} /></button>
            <span>{qty} in order</span>
            <button onClick={onAdd} aria-label={`Add one more ${product.name}`}><Plus size={14} /></button>
          </div>
        ) : (
          <button className="small-gold-button" onClick={onAdd}>
            <ShoppingCart size={14} /> Add to Order <ArrowRight size={14} />
          </button>
        )}
      </div>
    </article>
  );
}

// A glowing golden wheat sprig (the glow comes from the CSS class "wheat")
function WheatSprig({ position }) {
  const pairs = [0, 1, 2, 3, 4, 5];
  return (
    <svg className={`wheat ${position}`} viewBox="0 0 48 140" aria-hidden="true">
      <path d="M24 138 C23 105 25 65 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path className="leaf" d="M24 122 C14 114 8 102 6 90 C16 94 22 104 24 122Z" />
      <path className="leaf" d="M24 128 C34 120 40 108 42 96 C32 100 26 110 24 128Z" />
      <ellipse cx="24" cy="13" rx="5" ry="11" />
      {pairs.map(i => (
        <g key={i}>
          <ellipse cx="14.5" cy={34 + i * 13} rx="5" ry="10" transform={`rotate(-32 14.5 ${34 + i * 13})`} />
          <ellipse cx="33.5" cy={34 + i * 13} rx="5" ry="10" transform={`rotate(32 33.5 ${34 + i * 13})`} />
        </g>
      ))}
    </svg>
  );
}

function FeaturedProducts({ order, onAdd, onRemove, activeCategory, onReset, highlightId }) {
  const visible = activeCategory === "All"
    ? products.filter(p => p.featured)
    : products.filter(p => p.category === activeCategory);

  return (
    <section className="featured menu-frame" id="menu">
      {["w-tl-h", "w-tl-v", "w-tr-h", "w-tr-v", "w-bl-h", "w-bl-v", "w-br-h", "w-br-v"].map(pos => (
        <WheatSprig key={pos} position={pos} />
      ))}
      <div className="section-heading">
        <span>{activeCategory === "All" ? "OUR BEST SELLERS" : "BROWSING"}</span>
        <div>
          <i />
          <h2>{activeCategory === "All" ? "Featured Products" : activeCategory}</h2>
          <i />
        </div>
        <p className="result-count">
          {activeCategory === "All"
            ? "Pick a category above to see everything we bake"
            : `${visible.length} items`}
        </p>
        {activeCategory !== "All" && (
          <button className="show-all" onClick={onReset}>Back to best sellers</button>
        )}
      </div>

      <div className="product-grid" key={activeCategory}>
        {visible.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            qty={order[product.id] || 0}
            highlight={highlightId === product.id}
            onAdd={() => onAdd(product.id)}
            onRemove={() => onRemove(product.id)}
          />
        ))}
      </div>
    </section>
  );
}

function OrderSection({ order, onAdd, onRemove, onDelete, onClear }) {
  const [form, setForm] = useState({ name: "", phone: "", notes: "" });
  const items = products.filter(p => order[p.id]);
  const total = items.reduce((sum, p) => sum + p.price * order[p.id], 0);
  const canSend = items.length > 0 && form.name.trim() && form.phone.trim();

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const sendOrder = () => {
    const lines = items.map(p => `- ${order[p.id]} x ${p.name} (${money(p.price * order[p.id])})`);
    const message = [
      "Hello Golden Crust Bakery, I would like to place an order:",
      "",
      ...lines,
      "",
      `Total: ${money(total)}`,
      "",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.notes.trim() ? `Delivery / notes: ${form.notes.trim()}` : ""
    ].filter((line, i, arr) => !(line === "" && arr[i - 1] === "")).join("\n");

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <section className="order-band" id="order">
      <div className="order-section section-wrap">
        <div className="section-heading">
          <span>READY TO ORDER?</span>
          <div><i /><h2>Your Order</h2><i /></div>
        </div>

        <div className="order-layout">
          <div className="order-items">
            {items.length === 0 ? (
              <p className="empty-state">Your order is empty. Add something tasty from the menu above.</p>
            ) : (
              <>
                {items.map(p => (
                  <div className="order-row" key={p.id}>
                    <img src={p.image} alt="" />
                    <div className="order-row-info">
                      <b>{p.name}</b>
                      <small>{money(p.price)} each</small>
                    </div>
                    <div className="qty-control compact">
                      <button onClick={() => onRemove(p.id)} aria-label={`Remove one ${p.name}`}><Minus size={13} /></button>
                      <span>{order[p.id]}</span>
                      <button onClick={() => onAdd(p.id)} aria-label={`Add one more ${p.name}`}><Plus size={13} /></button>
                    </div>
                    <strong className="order-row-total">{money(p.price * order[p.id])}</strong>
                    <button className="icon-button" onClick={() => onDelete(p.id)} aria-label={`Delete ${p.name}`}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
                <div className="order-total">
                  <button className="show-all" onClick={onClear}>Clear order</button>
                  <span>Total <strong>{money(total)}</strong></span>
                </div>
              </>
            )}
          </div>

          <div className="order-form">
            <h3>Your details</h3>
            <label>
              Full name
              <input value={form.name} onChange={update("name")} placeholder="e.g. Amina Hassan" />
            </label>
            <label>
              Phone number
              <input value={form.phone} onChange={update("phone")} placeholder="e.g. 0712 345 678" inputMode="tel" />
            </label>
            <label>
              Delivery location / notes
              <textarea value={form.notes} onChange={update("notes")} rows={3} placeholder="e.g. Nyali, deliver by 4pm. Write 'Happy Birthday' on the cake" />
            </label>
            <button className="gold-button whatsapp-button" onClick={sendOrder} disabled={!canSend}>
              <MessageCircle size={17} /> Send Order on WhatsApp
            </button>
            <small className="form-hint">
              {items.length === 0
                ? "Add at least one item to order."
                : !canSend
                  ? "Enter your name and phone number to continue."
                  : "This opens WhatsApp with your order ready to send."}
            </small>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about section-wrap" id="about">
      <div className="about-gallery">
        <img className="about-main-image" src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=90" alt="Baker preparing fresh artisan bread" loading="lazy" />
        <div className="about-inset">
          <img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=90" alt="Celebration cake topped with berries" loading="lazy" />
        </div>
        <div className="quote-note">Good Food<br />Brings People<br />Together <span>♡</span></div>
      </div>
      <div className="about-copy">
        <p className="about-script">Welcome to</p>
        <h2>Golden Crust Bakery</h2>
        <p className="about-description">We are a family-owned bakery, passionate about creating delicious bread, cakes and pastries using traditional methods and the finest ingredients. Every bite tells a story of quality, care and craftsmanship.</p>
        <div className="values">
          <div><span><Wheat /></span><p><b>100%</b><small>Natural Ingredients</small></p></div>
          <div><span><Heart /></span><p><b>Handcrafted</b><small>with Love</small></p></div>
          <div><span><Star /></span><p><b>Freshly Baked</b><small>Every Day</small></p></div>
        </div>
        <a className="gold-button learn-button" href="#contact">Learn More <ArrowRight size={16} /></a>
      </div>
    </section>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const subscribe = (e) => {
    e.preventDefault();

    const address = email.trim().toLowerCase();

    if (!address || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    const subscribers = JSON.parse(
      localStorage.getItem("goldenCrustSubscribers") || "[]"
    );

    if (subscribers.includes(address)) {
      setMessage("This email is already subscribed!");
      return;
    }

    subscribers.push(address);

    localStorage.setItem(
      "goldenCrustSubscribers",
      JSON.stringify(subscribers)
    );

    setMessage("Thank you! You are now subscribed.");
    setEmail("");
  };

  const unsubscribe = () => {
    const address = email.trim().toLowerCase();

    if (!address) {
      setMessage("Enter your email address to unsubscribe.");
      return;
    }

    const subscribers = JSON.parse(
      localStorage.getItem("goldenCrustSubscribers") || "[]"
    );

    if (!subscribers.includes(address)) {
      setMessage("This email is not on our subscription list.");
      return;
    }

    const updated = subscribers.filter(
      item => item !== address
    );

    localStorage.setItem(
      "goldenCrustSubscribers",
      JSON.stringify(updated)
    );

    setMessage("You have successfully unsubscribed.");
    setEmail("");
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-box">

        <div className="newsletter-icon">
          <Wheat size={34} />
        </div>

        <p className="newsletter-kicker">
          FRESH NEWS FROM OUR OVEN
        </p>

        <h2>Stay Connected with Golden Crust!</h2>

        <p className="newsletter-description">
          Subscribe to receive delicious bakery updates,
          special offers, new products and exclusive promotions
          directly in your inbox.
        </p>

        <form onSubmit={subscribe} className="newsletter-form">
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setMessage("");
            }}
            placeholder="Enter your email address"
            aria-label="Your email address"
            required
          />

          <button type="submit" className="subscribe-button">
            Subscribe
          </button>

          <button
            type="button"
            className="unsubscribe-button"
            onClick={unsubscribe}
          >
            Unsubscribe
          </button>
        </form>

        <p className="newsletter-message" aria-live="polite">
          {message}
        </p>

        <small className="newsletter-privacy">
          We respect your privacy. You can unsubscribe at any time.
        </small>

      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-inner">
        <Logo />
        <nav className="footer-nav">
          <a href="#home">Home</a><a href="#menu">Menu</a><a href="#about">About</a><a href="#order">Order Online</a><a href="#contact">Contact</a>
        </nav>
        <div className="socials"><a href="#contact" aria-label="Facebook">f</a><a href="#contact" aria-label="Instagram">◎</a><a href="#contact" aria-label="Pinterest">p</a><a href="#contact" aria-label="YouTube">▶</a></div>
        <p className="footer-tagline">Better Bread,<br />Happier Days <span>♥</span></p>
      </div>
      <p className="copyright">© 2025 Golden Crust Bakery. All rights reserved.</p>
    </footer>
  );
}

function App() {
  const [order, setOrder] = useState({});
  const [activeCategory, setActiveCategory] = useState("All");
  const [highlightId, setHighlightId] = useState(null);

  const cartCount = Object.values(order).reduce((sum, qty) => sum + qty, 0);

  const addItem = (id) => setOrder(o => ({ ...o, [id]: (o[id] || 0) + 1 }));
  const removeItem = (id) => setOrder(o => {
    const next = { ...o, [id]: (o[id] || 0) - 1 };
    if (next[id] <= 0) delete next[id];
    return next;
  });
  const deleteItem = (id) => setOrder(o => {
    const next = { ...o };
    delete next[id];
    return next;
  });
  const clearOrder = () => setOrder({});

  const selectCategory = (category) => {
    setActiveCategory(category);
    setTimeout(() => {
      document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  // Search result clicked: show that product's category, scroll to it and flash it
  const pickProduct = (product) => {
    setActiveCategory(product.category);
    setHighlightId(product.id);
    setTimeout(() => {
      document.getElementById(product.id)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 120);
    setTimeout(() => setHighlightId(null), 3000);
  };

  return (
    <>
      <Header cartCount={cartCount} onSearchPick={pickProduct} />
      <main>
        <Hero />
        <CategoryStrip active={activeCategory} onSelect={selectCategory} />
        <FeaturedProducts
          order={order}
          onAdd={addItem}
          onRemove={removeItem}
          activeCategory={activeCategory}
          highlightId={highlightId}
          onReset={() => setActiveCategory("All")}
        />
        <OrderSection
          order={order}
          onAdd={addItem}
          onRemove={removeItem}
          onDelete={deleteItem}
          onClear={clearOrder}
        />
        <About />
      </main>
      <Newsletter />
      <Footer />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);