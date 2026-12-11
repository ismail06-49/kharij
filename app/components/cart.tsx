"use client";

import Image from "next/image";
import { createContext, useContext, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
} from "motion/react";
import type { Product } from "../data/catalog";

const cartEase = [0.22, 1, 0.36, 1] as const;

type CartLine = {
  product: Product;
  quantity: number;
};

type CartContextValue = {
  items: CartLine[];
  itemCount: number;
  subtotal: number;
  isOpen: boolean;
  addItem: (product: Product) => void;
  changeQuantity: (productId: string, change: number) => void;
  removeItem: (productId: string) => void;
  closeCart: () => void;
  openCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("Cart controls must be rendered inside CartProvider.");
  }
  return context;
}

function formatPrice(price: number) {
  return `${price.toLocaleString("fr-MA")} MAD`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  function addItem(product: Product) {
    setItems((currentItems) => {
      const existing = currentItems.find((item) => item.product.id === product.id);
      if (existing) {
        return currentItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...currentItems, { product, quantity: 1 }];
    });
    setIsOpen(true);
  }

  function changeQuantity(productId: string, change: number) {
    setItems((currentItems) =>
      currentItems
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + change }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function removeItem(productId: string) {
    setItems((currentItems) =>
      currentItems.filter((item) => item.product.id !== productId),
    );
  }

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  return (
    <MotionConfig reducedMotion="user">
      {/* Keep the client bundle to the animation features used by the storefront. */}
      <LazyMotion features={domAnimation}>
        <CartContext.Provider
          value={{
            items,
            itemCount,
            subtotal,
            isOpen,
            addItem,
            changeQuantity,
            removeItem,
            closeCart: () => setIsOpen(false),
            openCart: () => setIsOpen(true),
          }}
        >
          {children}
          <CartDrawer />
        </CartContext.Provider>
      </LazyMotion>
    </MotionConfig>
  );
}

export function CartButton() {
  const { itemCount, isOpen, openCart } = useCart();

  return (
    <m.button
      aria-label={`Open cart, ${itemCount} items`}
      aria-expanded={isOpen}
      className="cart-button"
      onClick={openCart}
      type="button"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 8h14l-1 12H6L5 8Zm4 0V6a3 3 0 0 1 6 0v2" />
      </svg>
      <span className="cart-count" key={itemCount}>
        {itemCount}
      </span>
    </m.button>
  );
}

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <m.button
      className="quick-add"
      onClick={() => addItem(product)}
      type="button"
      whileHover={{ scale: 1.025 }}
      whileTap={{ scale: 0.96 }}
    >
      ADD TO BAG
    </m.button>
  );
}

function CartDrawer() {
  const { items, subtotal, isOpen, changeQuantity, removeItem, closeCart } =
    useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <m.div
          animate={{ opacity: 1 }}
          className="cart-layer"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
        >
          <m.button
            aria-label="Close cart"
            className="cart-backdrop"
            onClick={closeCart}
            type="button"
          />
          <m.aside
            aria-labelledby="cart-title"
            aria-modal="true"
            className="cart-drawer"
            exit={{ x: "100%" }}
            initial={{ x: "100%" }}
            role="dialog"
            transition={{ duration: 0.32, ease: cartEase }}
            animate={{ x: 0 }}
          >
        <div className="cart-drawer-heading">
          <div>
            <p>YOUR SELECTION</p>
            <h2 id="cart-title">CART ({items.reduce((count, item) => count + item.quantity, 0)})</h2>
          </div>
          <button
            aria-label="Close cart"
            className="cart-close"
            onClick={closeCart}
            type="button"
          >
            ×
          </button>
        </div>

        {items.length ? (
          <>
            <div className="cart-items">
              {items.map(({ product, quantity }) => (
                <article className="cart-item" key={product.id}>
                  <Image
                    alt={product.name}
                    className="cart-item-image"
                    height={104}
                    src={product.image}
                    width={80}
                  />
                  <div className="cart-item-details">
                    <h3>{product.name}</h3>
                    <p>{formatPrice(product.price)}</p>
                    <div className="cart-item-controls">
                      <div
                        aria-label={`Quantity for ${product.name}`}
                        className="quantity-control"
                      >
                        <button
                          aria-label={`Decrease ${product.name} quantity`}
                          onClick={() => changeQuantity(product.id, -1)}
                          type="button"
                        >
                          −
                        </button>
                        <span
                          aria-live="polite"
                          className="quantity-value"
                          key={quantity}
                        >
                          {quantity}
                        </span>
                        <button
                          aria-label={`Increase ${product.name} quantity`}
                          onClick={() => changeQuantity(product.id, 1)}
                          type="button"
                        >
                          +
                        </button>
                      </div>
                      <button
                        className="remove-cart-item"
                        onClick={() => removeItem(product.id)}
                        type="button"
                      >
                        REMOVE
                      </button>
                    </div>
                  </div>
                  <strong className="cart-item-total">
                    {formatPrice(product.price * quantity)}
                  </strong>
                </article>
              ))}
            </div>
            <div className="cart-summary">
              <div>
                <span>SUBTOTAL</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <p>Shipping and any applicable fees are calculated at checkout.</p>
              <button className="checkout-button" disabled type="button">
                CHECKOUT COMING SOON
              </button>
            </div>
          </>
        ) : (
          <div className="cart-empty">
            <p>YOUR CART IS EMPTY.</p>
            <button onClick={closeCart} type="button">
              CONTINUE SHOPPING
            </button>
          </div>
        )}
          </m.aside>
        </m.div>
      )}
    </AnimatePresence>
  );
}
