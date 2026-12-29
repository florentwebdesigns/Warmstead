"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { useCart } from "./CartProvider";
import { CloseIcon, MinusIcon, PlusIcon } from "@/components/Icons";
import { track } from "@/lib/analytics";
import { withAdClick } from "@/lib/ad-click";
import { formatMoney, splitTitle } from "@/lib/format";
import { site } from "@/lib/site";

export function CartDrawer() {
  const { cart, isOpen, close, setQuantity, remove, busyId, error } = useCart();
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  // Focus trap, Escape to close, and focus restore.
  useEffect(() => {
    if (!isOpen) return;
    returnFocus.current = document.activeElement as HTMLElement;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus(), 50);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])');
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      returnFocus.current?.focus?.();
    };
  }, [isOpen, close]);

  const lines = cart?.lines ?? [];
  const count = cart?.totalQuantity ?? 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70]" role="presentation">
          <motion.button
            type="button"
            aria-label="Close bag"
            tabIndex={-1}
            onClick={close}
            className="absolute inset-0 cursor-default bg-hearth/45 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.4 }}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            className="absolute inset-y-0 right-0 flex w-full max-w-[30rem] flex-col bg-ivory text-espresso shadow-[-30px_0_80px_-40px_rgba(30,20,13,0.5)]"
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="flex items-center justify-between border-b border-espresso/10 px-6 py-5 sm:px-8">
              <h2 id="cart-title" className="title text-2xl">
                Your bag {count > 0 && <span className="font-sans text-sm tabular-nums text-walnut">({count})</span>}
              </h2>
              <button type="button" onClick={close} data-autofocus className="-mr-2 p-2" aria-label="Close bag">
                <CloseIcon />
              </button>
            </header>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-start justify-center gap-6 px-6 sm:px-8">
                <p className="title max-w-xs text-3xl">Your bag is waiting for something warm.</p>
                <p className="text-walnut">Browse the collection and add the little things you love.</p>
                <Link href="/collections/all" onClick={close} className="btn btn-solid">
                  Explore the collection
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-espresso/10 overflow-y-auto px-6 sm:px-8" aria-live="polite">
                  {lines.map((line) => {
                    const m = line.merchandise;
                    const busy = busyId === line.id;
                    const options = m.selectedOptions.filter((o) => o.value !== "Default Title");
                    const max = m.quantityAvailable ?? 99;
                    return (
                      <li key={line.id} className={`flex gap-5 py-6 transition-opacity ${busy ? "opacity-50" : ""}`}>
                        <Link href={`/products/${m.product.handle}`} onClick={close} className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden bg-oat">
                          {m.image && (
                            <Image src={m.image.url} alt={m.image.altText ?? m.product.title} fill sizes="96px" className="object-cover" />
                          )}
                        </Link>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-4">
                            <Link href={`/products/${m.product.handle}`} onClick={close} className="title text-lg leading-snug">
                              {splitTitle(m.product.title).name}
                            </Link>
                            <p className="shrink-0 tabular-nums">{formatMoney(line.cost.totalAmount)}</p>
                          </div>
                          {options.length > 0 && (
                            <p className="mt-1 text-sm text-walnut">{options.map((o) => o.value).join(" / ")}</p>
                          )}
                          <div className="mt-auto flex items-center justify-between pt-4">
                            <div className="inline-flex items-center border border-espresso/20">
                              <button
                                type="button"
                                className="grid size-9 place-items-center disabled:opacity-40"
                                onClick={() => setQuantity(line.id, line.quantity - 1)}
                                disabled={busy}
                                aria-label={`Decrease quantity of ${m.product.title}`}
                              >
                                <MinusIcon />
                              </button>
                              <span className="w-8 text-center text-sm tabular-nums" aria-label="Quantity">
                                {line.quantity}
                              </span>
                              <button
                                type="button"
                                className="grid size-9 place-items-center disabled:opacity-40"
                                onClick={() => setQuantity(line.id, line.quantity + 1)}
                                disabled={busy || line.quantity >= max}
                                aria-label={`Increase quantity of ${m.product.title}`}
                              >
                                <PlusIcon />
                              </button>
                            </div>
                            <button type="button" onClick={() => remove(line.id)} disabled={busy} className="link-quiet text-sm text-walnut">
                              Remove
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <footer className="border-t border-espresso/10 bg-linen px-6 py-6 sm:px-8">
                  {error && (
                    <p role="alert" className="mb-4 text-sm text-caramel-deep">
                      {error}
                    </p>
                  )}
                  <div className="flex items-baseline justify-between">
                    <span>Subtotal</span>
                    <span className="title text-2xl tabular-nums">{formatMoney(cart!.cost.subtotalAmount)}</span>
                  </div>
                  <FreeShippingProgress subtotal={Number(cart!.cost.subtotalAmount.amount)} currency={cart!.cost.subtotalAmount.currencyCode} />
                  <a
                    href={withAdClick(cart!.checkoutUrl)}
                    className="btn btn-solid mt-5 w-full"
                    onClick={() =>
                      track("begin_checkout", {
                        currency: cart!.cost.subtotalAmount.currencyCode,
                        value: Number(cart!.cost.subtotalAmount.amount),
                        items: cart!.lines.map((l) => ({
                          item_id: l.merchandise.id,
                          item_name: l.merchandise.product.title,
                          price: Number(l.cost.amountPerQuantity.amount),
                          quantity: l.quantity,
                        })),
                      })
                    }
                  >
                    Check out securely
                  </a>
                  <button type="button" onClick={close} className="link-quiet mx-auto mt-4 block text-sm">
                    Keep browsing
                  </button>
                </footer>
              </>
            )}
            {lines.length === 0 && error && (
              <p role="alert" className="px-8 pb-6 text-sm text-caramel-deep">
                {error}
              </p>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/** How far the bag is from free US shipping, with a thin progress bar. */
function FreeShippingProgress({ subtotal, currency }: { subtotal: number; currency: string }) {
  const goal = site.freeShippingOver;
  const left = Math.max(0, goal - subtotal);
  const pct = Math.min(100, (subtotal / goal) * 100);
  return (
    <div className="mt-3">
      <p className="text-sm text-walnut" aria-live="polite">
        {left > 0 ? (
          <>
            Add <span className="font-medium text-espresso">{formatMoney({ amount: left.toFixed(2), currencyCode: currency })}</span> more for free US shipping. Taxes are calculated at checkout.
          </>
        ) : (
          <>Your order ships free in the US. Taxes are calculated at checkout.</>
        )}
      </p>
      <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-espresso/10" aria-hidden="true">
        <div className="h-full rounded-full bg-caramel transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
