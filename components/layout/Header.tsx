"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/Logo";
import { AccountIcon, BagIcon, ChevronIcon, CloseIcon, MenuIcon, SearchIcon } from "@/components/Icons";
import { useCart } from "@/components/cart/CartProvider";
import { site, type Photo } from "@/lib/site";
import { CollectionStrip } from "./CollectionStrip";

export type NavCollection = {
  handle: string;
  title: string;
  photo: Photo;
  /** The collection's own Shopify image, used when there's no curated photo. */
  imageUrl?: string | null;
};

const ease = [0.22, 1, 0.36, 1] as const;

export function Header({ collections, strip = [] }: { collections: NavCollection[]; strip?: NavCollection[] }) {
  const pathname = usePathname();
  const router = useRouter();
  const reduce = useReducedMotion();
  const { cart, open: openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState<"none" | "collections" | "search" | "mobile">("none");
  const [preview, setPreview] = useState(0);
  const [offset, setOffset] = useState(36);
  const closeTimer = useRef<number | undefined>(undefined);

  // Pages that open on a full-bleed film or photograph and stay dark below it.
  const immersive = pathname === "/" || pathname === "/collections" || pathname.startsWith("/collections/");
  const solid = !immersive || menu !== "none";
  const dusk = immersive && scrolled && menu === "none";
  const count = cart?.totalQuantity ?? 0;

  useEffect(() => {
    const bar = document.getElementById("announcement")?.offsetHeight ?? 0;
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setOffset(Math.max(0, bar - window.scrollY));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close any open panel when the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenu("none");
  }

  useEffect(() => {
    if (menu === "none") return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu("none");
    document.addEventListener("keydown", onKey);
    if (menu === "mobile") document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menu]);

  const hoverOpen = () => {
    window.clearTimeout(closeTimer.current);
    setMenu("collections");
  };
  const hoverClose = () => {
    closeTimer.current = window.setTimeout(() => setMenu((m) => (m === "collections" ? "none" : m)), 180);
  };

  const tone = solid ? "text-espresso" : "text-ivory";
  const surface = solid
    ? "bg-ivory/95 shadow-[0_1px_0_rgba(48,32,22,0.08)] backdrop-blur-md"
    : dusk
      ? "bg-hearth/80 shadow-[0_1px_0_rgba(248,244,237,0.06)] backdrop-blur-md"
      : "bg-transparent";
  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href + "/"));

  return (
    <>
      <header
        className={`fixed inset-x-0 z-50 transition-[background-color,color,box-shadow] duration-500 ease-[var(--ease-hearth)] ${tone} ${surface}`}
        style={{ top: offset, ["--flame" as string]: "var(--color-caramel)" }}
        onMouseLeave={hoverClose}
      >
        <div className="wrap grid h-[var(--bar-h)] grid-cols-[1fr_auto_1fr] items-center">
          {/* Left */}
          <nav aria-label="Primary" className="flex items-center gap-1">
            <button
              type="button"
              className="-ml-2 p-2 lg:hidden"
              aria-label="Open menu"
              aria-expanded={menu === "mobile"}
              onClick={() => setMenu("mobile")}
            >
              <MenuIcon />
            </button>
            <ul className="hidden items-center gap-8 text-[0.8125rem] font-medium tracking-[0.08em] uppercase lg:flex">
              <li>
                <Link href="/collections/all" className="link-quiet" aria-current={isActive("/collections/all") ? "page" : undefined}>
                  Shop all
                </Link>
              </li>
              <li onMouseEnter={hoverOpen}>
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 uppercase"
                  aria-expanded={menu === "collections"}
                  aria-controls="collections-panel"
                  onClick={() => setMenu((m) => (m === "collections" ? "none" : "collections"))}
                >
                  <span className="link-quiet">Collections</span>
                  <ChevronIcon className={`size-3.5 transition-transform duration-300 ${menu === "collections" ? "rotate-180" : ""}`} />
                </button>
              </li>
              <li>
                <Link href="/collections/new-arrivals" className="link-quiet" aria-current={isActive("/collections/new-arrivals") ? "page" : undefined}>
                  New arrivals
                </Link>
              </li>
            </ul>
          </nav>

          {/* Center */}
          <Link href="/" aria-label="Warmstead, home" className="text-[1.15rem] sm:text-[1.35rem]" onClick={() => setMenu("none")}>
            <Logo />
          </Link>

          {/* Right */}
          <div className="flex items-center justify-end gap-1 sm:gap-2">
            <ul className="mr-5 hidden items-center gap-8 text-[0.8125rem] font-medium tracking-[0.08em] uppercase lg:flex">
              <li>
                <Link href="/about" className="link-quiet" aria-current={isActive("/about") ? "page" : undefined}>
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="link-quiet" aria-current={isActive("/contact") ? "page" : undefined}>
                  Contact
                </Link>
              </li>
            </ul>
            <button
              type="button"
              className="p-2"
              aria-label="Search"
              aria-expanded={menu === "search"}
              onClick={() => setMenu((m) => (m === "search" ? "none" : "search"))}
            >
              <SearchIcon />
            </button>
            <a href={site.accountUrl || "/account"} className="hidden p-2 sm:block" aria-label="Account">
              <AccountIcon />
            </a>
            <button type="button" className="relative -mr-2 p-2" aria-label={`Bag, ${count} ${count === 1 ? "item" : "items"}`} onClick={openCart}>
              <BagIcon />
              {count > 0 && (
                <span className="absolute top-0.5 right-0 grid min-w-[1.1rem] place-items-center rounded-full bg-caramel px-1 text-[0.625rem] leading-[1.1rem] font-semibold text-hearth tabular-nums">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>

        <CollectionStrip collections={strip} pathname={pathname} light={!solid} />

        {/* Collections panel */}
        <AnimatePresence>
          {menu === "collections" && (
            <motion.div
              id="collections-panel"
              onMouseEnter={hoverOpen}
              initial={{ opacity: 0, y: reduce ? 0 : -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -8 }}
              transition={{ duration: reduce ? 0 : 0.35, ease }}
              className="absolute inset-x-0 top-full hidden border-t border-espresso/10 bg-ivory text-espresso shadow-[0_30px_60px_-30px_rgba(30,20,13,0.35)] lg:block"
            >
              <div className="wrap grid grid-cols-[1fr_1.1fr] gap-16 py-12">
                <div>
                  <p className="marker mb-6 text-walnut">Collections</p>
                  <ul className="grid grid-cols-2 gap-x-10 gap-y-3">
                    {collections.map((c, i) => (
                      <li key={c.handle}>
                        <Link
                          href={`/collections/${c.handle}`}
                          onMouseEnter={() => setPreview(i)}
                          onFocus={() => setPreview(i)}
                          className="title group flex items-baseline gap-3 text-[1.65rem] transition-colors hover:text-caramel-deep"
                        >
                          {c.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href="/collections" className="link-draw mt-8 inline-block text-sm">
                    View all collections
                  </Link>
                </div>
                <div className="relative aspect-[16/10] overflow-hidden bg-oat">
                  {collections.map((c, i) => (
                    <Image
                      key={c.handle}
                      src={c.photo.src}
                      alt=""
                      fill
                      sizes="45vw"
                      className={`object-cover transition-opacity duration-700 ${i === preview ? "opacity-100" : "opacity-0"}`}
                      style={{ objectPosition: c.photo.position }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Search panel */}
        <AnimatePresence>
          {menu === "search" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.3 }}
              className="absolute inset-x-0 top-full border-t border-espresso/10 bg-ivory text-espresso shadow-[0_30px_60px_-30px_rgba(30,20,13,0.35)]"
            >
              <form
                role="search"
                className="wrap flex items-center gap-4 py-8"
                onSubmit={(e) => {
                  e.preventDefault();
                  const q = new FormData(e.currentTarget).get("q")?.toString().trim();
                  if (q) router.push(`/search?q=${encodeURIComponent(q)}`);
                }}
              >
                <SearchIcon className="size-6 shrink-0 text-walnut" />
                <label htmlFor="site-search" className="sr-only">
                  Search Warmstead
                </label>
                <input
                  id="site-search"
                  name="q"
                  type="search"
                  autoFocus
                  placeholder="Search throws, candles, gifts…"
                  className="title w-full bg-transparent text-2xl outline-none placeholder:text-espresso/35 sm:text-4xl"
                />
                <button type="submit" className="btn btn-solid hidden sm:inline-flex">
                  Search
                </button>
                <button type="button" className="p-2" aria-label="Close search" onClick={() => setMenu("none")}>
                  <CloseIcon />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile menu: its own full-height sheet, designed for thumbs. */}
      <AnimatePresence>
        {menu === "mobile" && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[60] flex flex-col bg-espresso text-ivory lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.35 }}
            style={{ ["--flame" as string]: "var(--color-caramel)" }}
          >
            <div className="wrap flex h-[var(--bar-h)] items-center justify-between">
              <button type="button" className="-ml-2 p-2" aria-label="Close menu" onClick={() => setMenu("none")} autoFocus>
                <CloseIcon />
              </button>
              <Link href="/" className="text-[1.15rem]" aria-label="Warmstead, home">
                <Logo />
              </Link>
              <span className="w-9" />
            </div>
            <nav aria-label="Mobile" className="wrap flex-1 overflow-y-auto pt-6 pb-10">
              <ul className="space-y-1">
                {[
                  { label: "Shop all", href: "/collections/all" },
                  { label: "New arrivals", href: "/collections/new-arrivals" },
                  { label: "All collections", href: "/collections" },
                ].map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, y: reduce ? 0 : 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: reduce ? 0 : 0.05 + i * 0.05, duration: 0.5, ease }}
                  >
                    <Link href={l.href} className="display block py-1.5 text-[2.6rem]">
                      {l.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <p className="marker mt-10 mb-4 text-oat/70">Collections</p>
              <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {collections.map((c) => (
                  <li key={c.handle}>
                    <Link href={`/collections/${c.handle}`} className="text-lg text-oat">
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-12 flex flex-col gap-4 border-t border-ivory/15 pt-8 text-oat">
                <Link href="/about">About Warmstead</Link>
                <Link href="/contact">Contact</Link>
                <a href={site.accountUrl || "/account"}>Account</a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
