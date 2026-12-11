import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import type { Metadata } from "next";
import { RevealArticle, RevealSection } from "../../components/animations";
import { AddToCartButton, CartButton } from "../../components/cart";
import { categories, products } from "../../data/catalog";
import { getSiteUrl } from "../../lib/site-url";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

const siteUrl = getSiteUrl();

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);

  if (!category) {
    notFound();
  }

  const title = category.name;
  const description = category.description;
  const canonicalUrl = siteUrl
    ? new URL(`/categories/${category.slug}`, siteUrl).toString()
    : undefined;

  return {
    title,
    description,
    openGraph: {
      type: "website",
      siteName: "KHARIJ",
      title: `${title} | KHARIJ`,
      description,
      locale: "en_MA",
      ...(canonicalUrl
        ? {
            url: canonicalUrl,
            images: [
              {
                url: category.image,
                alt: `${category.name} collection by KHARIJ`,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | KHARIJ`,
      description,
      ...(canonicalUrl ? { images: [category.image] } : {}),
    },
    ...(canonicalUrl
      ? { alternates: { canonical: canonicalUrl } }
      : {}),
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  return (
    <main className="category-route">
      <header className="header">
        <Link className="brand" href="/" aria-label="KHARIJ home">
          <Image
            src="/KHARIJ_Logo_Web_Dark.svg"
            alt="KHARIJ"
            width={420}
            height={236}
            preload
          />
        </Link>
        <Link className="category-home-link" href="/">
          ← BACK TO HOME
        </Link>
        <div className="header-actions">
          <CartButton />
        </div>
      </header>

      {/* Route params are URL data in Cache Components, so keep this content behind Suspense. */}
      <Suspense
        fallback={
          <section className="category-loading" role="status">
            LOADING COLLECTION...
          </section>
        }
      >
        <CategoryContent params={params} />
      </Suspense>

      <footer>
        <Link className="footer-brand" href="/">
          <span lang="ar">خارج</span>
          <span lang="en">KHARIJ</span>
        </Link>
        <p className="copyright">© 2026 KHARIJ. ALL RIGHTS RESERVED.</p>
      </footer>
    </main>
  );
}

async function CategoryContent({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = products.filter(
    (product) => product.category === category.slug,
  );

  return (
    <>
      <RevealSection className="category-route-heading">
        <p className="eyebrow">KHARIJ / COLLECTION</p>
        <h1>{category.name}</h1>
        <p>{category.description}</p>
        <span className="category-route-count">{category.count} PIECES</span>
      </RevealSection>

      <RevealSection className="products-section">
        <div className="section-heading">
          <div>
            <p>EXPLORE THE COLLECTION</p>
            <h2>{category.name}</h2>
          </div>
          <Link href="/">BACK TO SHOP →</Link>
        </div>

        {categoryProducts.length > 0 ? (
          <div className="product-grid" role="region" aria-roledescription="carousel" aria-label={`${category.name} products`} tabIndex={0}>
            {categoryProducts.map((product, index) => (
              <RevealArticle
                className="product-card"
                delay={index * 0.07}
                key={product.id}
              >
                <div className="product-image">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 760px) 50vw, 25vw"
                  />
                  <AddToCartButton product={product} />
                </div>
                <div className="product-meta">
                  <div>
                    <h3>{product.name}</h3>
                    <p>{category.name} / BLACK</p>
                  </div>
                  <strong>{product.price} MAD</strong>
                </div>
              </RevealArticle>
            ))}
          </div>
        ) : (
          <div className="category-empty">
            <p>NO PRODUCTS FROM THIS DROP YET.</p>
            <Link href="/">EXPLORE ALL COLLECTIONS →</Link>
          </div>
        )}
      </RevealSection>
    </>
  );
}
