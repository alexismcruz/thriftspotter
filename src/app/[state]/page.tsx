import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { US_STATES, stateFromSlug, slugify } from "@/lib/utils";
import { STATE_CENTERS, getStateZoom } from "@/lib/state-centers";
import ShopMapWrapper from "@/components/ShopMapWrapper";
import FeaturedBanner from "@/components/FeaturedBanner";
import GuideLinks from "@/components/GuideLinks";
import { getPostsForState } from "@/lib/blog";
import BusinessRequestModal from "@/components/BusinessRequestModal";
import type { Metadata } from "next";

type Props = { params: { state: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const abbr = stateFromSlug(params.state)?.toUpperCase();
  const stateName = abbr ? US_STATES[abbr] : null;
  if (!stateName) return {};
  const [shopCount, cityCount] = await Promise.all([
    prisma.shop.count({ where: { state: abbr, active: true } }),
    prisma.shop.groupBy({ by: ["city"], where: { state: abbr, active: true } }).then((r) => r.length),
  ]);
  const canonical = `https://www.thriftspotter.com/${params.state}`;
  return {
    title: `Thrift Stores in ${stateName}`,
    description: `Find ${shopCount}+ thrift stores and consignment shops across ${cityCount} cities in ${stateName}. Browse secondhand stores near you — free, no sign-up needed.`,
    alternates: { canonical },
    openGraph: {
      title: `Thrift Stores in ${stateName} | ThriftSpotter`,
      description: `Find ${shopCount}+ thrift stores and consignment shops across ${cityCount} cities in ${stateName}.`,
      url: canonical,
    },
  };
}

export const revalidate = 3600;

export default async function StatePage({ params }: Props) {
  const abbr = stateFromSlug(params.state)?.toUpperCase();
  if (!abbr || !US_STATES[abbr]) notFound();

  const stateName = US_STATES[abbr];

  const [cities, shopsWithCoords, featuredShop] = await Promise.all([
    prisma.shop.groupBy({
      by: ["city"],
      where: { state: abbr, active: true },
      _count: { id: true },
      orderBy: { _count: { id: "desc" } },
    }),
    prisma.shop.findMany({
      where: { state: abbr, active: true, lat: { not: null }, lng: { not: null } },
      select: { id: true, name: true, slug: true, address: true, city: true, state: true, lat: true, lng: true },
    }),
    prisma.shop.findFirst({
      where: { state: abbr, active: true, featured: true },
      select: { id: true, name: true, slug: true, address: true, city: true, state: true, phone: true, website: true, description: true },
    }),
  ]);

  const center = STATE_CENTERS[abbr] ?? [39.5, -98.35];
  const zoom = getStateZoom(abbr);
  const pins = shopsWithCoords.filter((s) => s.lat !== null && s.lng !== null) as {
    id: number; name: string; slug: string; address: string; city: string; state: string; lat: number; lng: number;
  }[];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.thriftspotter.com" },
      { "@type": "ListItem", position: 2, name: stateName },
    ],
  };

  const totalShops = cities.reduce((a, c) => a + c._count.id, 0);
  const isEmpty = cities.length === 0;

  // Build unique intro from real data — top cities by shop count
  const topCityNames = cities.slice(0, 3).map((c) => c.city);
  const stateIntro = isEmpty
    ? null
    : topCityNames.length >= 2
    ? `${stateName} has ${totalShops.toLocaleString()} thrift stores and consignment shops listed across ${cities.length} cities on ThriftSpotter. Popular thrifting spots include ${topCityNames.slice(0, -1).join(", ")} and ${topCityNames.at(-1)}. Browse by city below to find secondhand stores, view addresses, hours, and get directions — all free.`
    : `${stateName} has ${totalShops.toLocaleString()} thrift stores and consignment shops across ${cities.length} ${cities.length === 1 ? "city" : "cities"} listed on ThriftSpotter. Browse below to find addresses, hours, and directions to secondhand stores near you — free, no sign-up needed.`;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    <div className="max-w-6xl mx-auto px-4 py-10">
      <nav className="text-sm text-stone-500 mb-6">
        <Link href="/" className="hover:text-brand-600">Home</Link>
        <span className="mx-2">›</span>
        <span className="text-stone-800 font-medium">{stateName}</span>
      </nav>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div>
          <h1 className="text-3xl font-bold">Thrift Stores in {stateName}</h1>
          <p className="text-stone-500 mt-1">
            {isEmpty ? "Listings coming soon" : `${totalShops.toLocaleString()} shops across ${cities.length} cities`}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <BusinessRequestModal stateName={stateName} stateAbbr={abbr} />
        </div>
      </div>

      {/* Intro paragraph — unique per state, keyword-rich for SEO */}
      {stateIntro && (
        <p className="text-stone-600 text-sm leading-relaxed mb-6 max-w-3xl">
          {stateIntro}
        </p>
      )}

      {/* Category Cards */}
      {!isEmpty && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {[
            { label: "Thrift Stores", emoji: "🛍️", slug: "thrift-store" },
            { label: "Clothing & Resale", emoji: "👗", slug: "clothing-resale" },
            { label: "Furniture & Home", emoji: "🪑", slug: "furniture-home" },
            { label: "Vintage Stores", emoji: "✨", slug: "vintage-store" },
            { label: "Books & Media", emoji: "📚", slug: "books-media" },
            { label: "Consignment Shops", emoji: "🏷️", slug: "consignment-shop" },
            { label: "Nonprofit Resale", emoji: "💚", slug: "nonprofit-resale" },
            { label: "Electronics", emoji: "💻", slug: "electronics" },
          ].map(({ label, emoji, slug }) => (
            <Link
              key={slug}
              href={`/${params.state}/category/${slug}`}
              className="flex items-center gap-3 bg-white rounded-xl border border-stone-200 px-4 py-3 hover:border-brand-400 hover:shadow-md transition-all group"
            >
              <span className="text-2xl">{emoji}</span>
              <span className="text-sm font-semibold text-stone-700 group-hover:text-brand-600 transition-colors leading-tight">{label}</span>
            </Link>
          ))}
        </div>
      )}

      {/* City guides from the blog for this state */}
      <GuideLinks
        posts={getPostsForState(params.state).slice(0, 6)}
        heading={`📖 ${stateName} thrifting guides`}
      />

      {/* Featured banner */}
      <div className="mb-8">
        <FeaturedBanner shop={featuredShop} locationLabel={stateName} />
      </div>

      {/* Interactive map */}
      <div className="mb-10 h-[300px] sm:h-[420px] lg:h-[500px] rounded-xl overflow-hidden border border-stone-200 shadow-sm">
        <ShopMapWrapper shops={pins} center={center} zoom={zoom} />
      </div>

      {isEmpty ? (
        <div className="text-center py-16 bg-white rounded-xl border border-stone-200">
          <p className="text-4xl mb-4">🛍️</p>
          <h2 className="text-xl font-semibold text-stone-700 mb-2">No listings yet for {stateName}</h2>
          <p className="text-stone-500 text-sm mb-6">We&apos;re working on adding shops in this state. Check back soon!</p>
          <Link href="/" className="inline-block bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors">
            Browse other states
          </Link>
        </div>
      ) : (
        <>
          <h2 className="text-xl font-semibold mb-4">Browse by City</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {cities.map(({ city, _count }) => {
              const maxCount = cities[0]?._count.id ?? 1;
              const pct = Math.max(8, Math.round((_count.id / maxCount) * 100));
              return (
              <Link
                key={city}
                href={`/${params.state}/${slugify(city)}`}
                className="card-lift bg-white rounded-xl border border-stone-200 px-4 py-3 hover:border-brand-400 hover:shadow-md transition-all group"
              >
                <span className="font-semibold block text-stone-900 group-hover:text-brand-600 transition-colors">{city}</span>
                <span className="text-xs text-stone-500 block mb-2">{_count.id} shop{_count.id !== 1 ? "s" : ""}</span>
                <div className="h-1 w-full bg-stone-100 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-400 rounded-full group-hover:bg-brand-500 transition-colors" style={{ width: `${pct}%` }} />
                </div>
              </Link>
            );})}
          </div>
        </>
      )}
    </div>
    </>
  );
}
