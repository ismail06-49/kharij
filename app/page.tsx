import Image from "next/image";
import Link from "next/link";
import { RevealArticle, RevealSection } from "./components/animations";
import { AddToCartButton, CartButton } from "./components/cart";
import { Hero } from "./components/hero";
import { categories, products } from "./data/catalog";

export default function Home() {
  return (
    <main>
      <header className="header">
        <a className="brand" href="#" aria-label="KHARIJ home">
          <Image
            src="/KHARIJ_Logo_Web_Dark.svg"
            alt="KHARIJ"
            width={420}
            height={236}
            preload
          />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#shop">SHOP</a>
          <a href="#story">MANIFESTO</a>
          <a href="#category">COLLECTIONS</a>
        </nav>
        <div className="header-actions">
          <CartButton />
        </div>
      </header>

      <Hero />

      <div className="ticker" aria-label="Store benefits">
        <span>NEW DROP EVERY MONTH</span><i />
        <span>MEMORY UNISEX</span><i />
        <span>PROUDLY MADE IN MOROCCO</span><i />
        <span>WORLDWIDE SHIPPING</span><i />
      </div>

      <RevealSection className="products-section" id="products">
        <div className="section-heading">
          <div><p>NEW ARRIVALS</p><h2>DROP 001</h2></div>
          <a href="#category">VIEW ALL COLLECTIONS →</a>
        </div>
        <div className="product-grid" role="region" aria-roledescription="carousel" aria-label="Featured products" tabIndex={0}>
          {products.map((product, index) => (
            <RevealArticle
              className="product-card"
              delay={(index % 4) * 0.07}
              key={product.id}
            >
              <div className="product-image">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 760px) 85vw, 32vw"
                />
                <AddToCartButton product={product} />
              </div>
              <div className="product-meta">
                <div><h3>{product.name}</h3><p>UNISEX / BLACK</p></div>
                <strong>{product.price} MAD</strong>
              </div>
            </RevealArticle>
          ))}
        </div>
      </RevealSection>

      <RevealSection className="manifesto" id="story">
        <p className="manifesto-index">MANIFESTO / 001</p>
        <div>
          <h2><span lang="ar">لم نُخلق لنكون نسخًا</span><span lang="en">WE ARE NOT MADE TO FIT IN.</span></h2>
          <p>Independent design by youth, made with purpose. Cut clean, worn loud.<br />Each piece is a statement against sameness.</p>
        </div>
      </RevealSection>

      <RevealSection className="categories" id="category">
        <div className="categories-heading"><p>DISCOVER THE RANGE</p><h2>SHOP BY CATEGORY</h2></div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link
              href={`/categories/${category.slug}`}
              className="category-card"
              key={category.slug}
            >
              <Image
                src={category.image}
                alt=""
                fill
                sizes="(max-width: 760px) 45vw, 22vw"
              />
              <span>{category.name} <b>{category.count}</b></span>
            </Link>
          ))}
        </div>
      </RevealSection>

      <RevealSection className="newsletter">
        <div>
          <p>KEEP YOUR HEAD OUTSIDE THE ORDINARY.</p>
          <h2>OUTSIDE THE<br />ORDINARY.</h2>
          <a href="#shop">SHOP BY CATEGORY</a>
        </div>
        <form action="#">
          <label htmlFor="email">GET DROP NOTIFICATIONS</label>
          <div><input id="email" type="email" placeholder="EMAIL ADDRESS" /><button type="submit" aria-label="Subscribe">→</button></div>
        </form>
      </RevealSection>

      <footer>
        <a className="footer-brand" href="#"><span lang="ar">خارج</span><span lang="en">KHARIJ</span></a>
        <div className="footer-links">
          <div><p>SHOP</p><a href="#products">T-Shirts</a><a href="#products">Hoodies</a><a href="#products">Sweatshirts</a></div>
          <div><p>INFO</p><a href="#story">About us</a><a href="#">Shipping</a><a href="#">Contact</a></div>
          <div><p>SOCIAL</p><a href="#">Instagram</a><a href="#">TikTok</a></div>
        </div>
        <p className="copyright">© 2026 KHARIJ. ALL RIGHTS RESERVED.</p>
      </footer>
    </main>
  );
}
