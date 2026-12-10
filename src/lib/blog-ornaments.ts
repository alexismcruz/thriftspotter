import type { BlogPost } from "./blog";

// Holiday 2026 city guides: where to hunt for thrifted Christmas ornaments.
// Every store named here is a live ThriftSpotter listing tagged Vintage,
// Furniture & Home, Consignment or Nonprofit Resale. We don't claim any store
// stocks ornaments — inventory is donation-driven — so copy says "hunt", not "find".

const EBAY_VINTAGE_ORNAMENTS =
  "https://ebay.com/sch/i.html?_nkw=vintage+christmas+ornaments&campid=7372111&mkevt=1&mkrid=711-53200-19255-0&mkcid=1";
const EBAY_SHINY_BRITE =
  "https://ebay.com/sch/i.html?_nkw=shiny+brite+vintage+ornaments&campid=7372111&mkevt=1&mkrid=711-53200-19255-0&mkcid=1";
const ABRACADABRA_COLLECTIBLES = "https://www.jdoqocy.com/click-101773002-17267159";
const ABRACADABRA_GIFTS = "https://www.tkqlhce.com/click-101773002-17267163";

const IMG_ORNAMENTS = "https://images.unsplash.com/photo-1543934638-bd2e138430c4?w=1200&h=500&fit=crop";
const IMG_TREE_LIGHTS = "https://images.unsplash.com/photo-1513297887119-d46091b24bfa?w=1200&h=500&fit=crop";
const IMG_GREENERY = "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=1200&h=500&fit=crop";

type Store = { name: string; address: string; note: string };

type CityGuide = {
  city: string;
  state: string;
  stateSlug: string;
  citySlug: string;
  shopCount: number;
  image: string;
  imageAlt: string;
  intro: string;
  stores: Store[];
  localTip: string;
  cityFaq: { q: string; a: string };
};

const HUNTING_TIPS = `
## How to Hunt Thrifted Ornaments Like a Pro

- **Go early in the season.** Most thrift stores put holiday donations out from November onward, and the best glass ornaments go fast.
- **Check housewares, not just the holiday aisle.** Ornaments get shelved with glassware, knickknacks and kitchen items more often than you'd think.
- **Look for boxed sets.** Original boxes from the '50s–'70s (Shiny Brite, Rauch, Poland-made glass) are a sign of a well-kept collection.
- **Inspect the caps and hooks.** Rusted caps are easy to swap; cracked glass isn't. Hold glass ornaments up to the light.
- **Call ahead.** Inventory changes daily. A quick call asking whether they've put out holiday stock saves a wasted trip.
- **Think beyond ornaments.** Vintage tins, brass bells, ceramic trees and old garland make great tree and mantel decor too.
`;

const ONLINE_SECTION = `
## Can't Make It to a Store? Shop Vintage Ornaments Online

If your local shelves come up empty, the online secondhand market is enormous:

- [Vintage Christmas ornaments on eBay](${EBAY_VINTAGE_ORNAMENTS}) — thousands of glass, tinsel and handmade pieces
- [Shiny Brite and mid-century glass ornaments](${EBAY_SHINY_BRITE}) — the most collected vintage ornament brand
- [Collectibles at Abracadabra NYC](${ABRACADABRA_COLLECTIBLES}) — rare finds and fan-favorite pieces
- [Unique gifts at Abracadabra NYC](${ABRACADABRA_GIFTS}) — quirky stocking stuffers for the person who has everything
`;

function buildPost(g: CityGuide): BlogPost {
  const storeList = g.stores
    .map((s) => `### ${s.name}\n\n📍 ${s.address}\n\n${s.note}`)
    .join("\n\n");

  return {
    slug: `thrifted-christmas-ornaments-${g.citySlug}-${g.state.toLowerCase()}`,
    title: `Where to Find Thrifted Christmas Ornaments in ${g.city}, ${g.state}`,
    seoTitle: `Thrifted & Vintage Christmas Ornaments in ${g.city} (2026)`,
    description: `Hunting for vintage and secondhand Christmas ornaments in ${g.city}? Here are the thrift, vintage and consignment stores worth checking this holiday season — plus tips for spotting the good glass.`,
    keywords: [
      `thrifted christmas ornaments ${g.city.toLowerCase()}`,
      `vintage christmas ornaments ${g.city.toLowerCase()}`,
      `thrift stores ${g.city.toLowerCase()} christmas decorations`,
      "secondhand christmas decor",
      "vintage glass ornaments",
    ],
    publishedAt: "2026-12-10",
    category: "Holiday Guide",
    city: g.city,
    state: g.state,
    stateSlug: g.stateSlug,
    citySlug: g.citySlug,
    imageUrl: g.image,
    imageAlt: g.imageAlt,
    faqs: [
      g.cityFaq,
      {
        q: "When do thrift stores put out Christmas decorations?",
        a: "Most thrift stores start stocking holiday donations in early-to-mid November and restock through December. Donation volume peaks right after Thanksgiving, so late November and early December are the best weeks to hunt.",
      },
      {
        q: "How can I tell if a vintage glass ornament is valuable?",
        a: "Look for original boxes, maker marks like Shiny Brite or 'Made in Poland', hand-painted details, and mercury-glass ornaments with a silvery interior. Unusual shapes (birds, fruit, figural pieces) and intact paint are generally worth more than plain balls.",
      },
      {
        q: "Are thrifted Christmas ornaments safe to use?",
        a: "Generally yes — just check for cracks, sharp edges and rusted caps before hanging. Keep very old or fragile glass on higher branches away from kids and pets, and avoid ornaments with flaking paint around small children.",
      },
    ],
    content: `
*affiliate-disclosure*

${g.intro}

ThriftSpotter lists **${g.shopCount} secondhand stores in ${g.city}**. Below are the ones tagged Vintage, Furniture & Home, Consignment or Nonprofit Resale — the categories where holiday decor tends to land. Inventory is donation-driven, so treat these as the best places to *hunt*, not a guarantee of stock.

## Thrift Stores Worth Checking for Ornaments in ${g.city}

${storeList}

[See all ${g.shopCount} thrift stores in ${g.city} →](https://www.thriftspotter.com/${g.stateSlug}/${g.citySlug})

## A Local Tip for ${g.city} Thrifters

${g.localTip}
${HUNTING_TIPS}
${ONLINE_SECTION}
## Find More Thrift Stores Near You

Whether you're decking a tiny apartment tree or a whole mantel, thrifted ornaments give your holidays character you can't buy new. Browse every ${g.city} listing — addresses, phone numbers and directions — free on ThriftSpotter.

[Browse ${g.city} thrift stores →](https://www.thriftspotter.com/${g.stateSlug}/${g.citySlug}) · [Find stores near me →](https://www.thriftspotter.com/near-me)

Happy hunting, and happy holidays! 🎄
    `.trim(),
  };
}

const GUIDES: CityGuide[] = [
  {
    city: "New York",
    state: "NY",
    stateSlug: "new-york",
    citySlug: "new-york",
    shopCount: 24,
    image: IMG_ORNAMENTS,
    imageAlt: "Vintage-style Christmas ornaments hanging on a decorated tree",
    intro:
      "New York at Christmas means Rockefeller Center, store windows and skating rinks. It also means some of the best secondhand holiday decor hunting in the country, because a city of eight million people donates a lot of grandma's ornaments every winter.",
    stores: [
      {
        name: "Crossroads Trading",
        address: "24 West 26th Street, New York, NY 10010",
        note: "Tagged Vintage Store and Furniture & Home. A curated resale shop, so its home section tends to be smaller but carefully picked. Worth a look for statement pieces.",
      },
      {
        name: "Downtown Funk & Junk",
        address: "333 East 9th Street, New York, NY 10003",
        note: "Tagged Vintage Store. An East Village vintage spot, and the kind of shop where retro holiday kitsch tends to turn up.",
      },
      {
        name: "The Salvation Army",
        address: "208 8th Avenue, New York, NY 10011",
        note: "Tagged Furniture & Home. Big donation-driven stores like this one usually set out holiday stock in November. Check the housewares shelves too.",
      },
      {
        name: "Goodwill (West 25th Street)",
        address: "103 West 25th Street, New York, NY 10001",
        note: "Tagged Furniture & Home. A good stop if you're in the Flatiron/Chelsea area. Seasonal bins rotate often, so it's worth repeat visits.",
      },
      {
        name: "Goodwill (West 8th Street)",
        address: "44 West 8th Street, New York, NY 10011",
        note: "Tagged Consignment Shop. Close to Washington Square, so it's easy to pair with a Village stroll.",
      },
    ],
    localTip:
      "Manhattan stores restock fast and sell fast. Go on a weekday morning, before the after-work crowd. Most of these shops are close together around Chelsea and the Village, so you can hit three or four in one afternoon on foot.",
    cityFaq: {
      q: "Where can I find vintage Christmas ornaments in NYC?",
      a: "Start with vintage and home-goods-tagged thrift stores like Crossroads Trading on West 26th Street, Downtown Funk & Junk in the East Village, and the Salvation Army and Goodwill locations in Chelsea and the Village. Stock changes daily, so call ahead and go early in the season.",
    },
  },
  {
    city: "Chicago",
    state: "IL",
    stateSlug: "illinois",
    citySlug: "chicago",
    shopCount: 34,
    image: IMG_TREE_LIGHTS,
    imageAlt: "Christmas tree branches glowing with warm string lights",
    intro:
      "Chicago knows how to do winter. Between the Christkindlmarket and the Magnificent Mile lights, the city is full of holiday spirit. Its big, sprawling thrift stores are some of the best in the Midwest for vintage holiday decor.",
    stores: [
      {
        name: "Unique Thrift Store",
        address: "3748 North Elston Avenue, Chicago, IL 60618",
        note: "Tagged Vintage Store and Furniture & Home. A large-format store, and large stores have big housewares sections where ornaments often end up.",
      },
      {
        name: "Village Discount Outlet",
        address: "4898 North Clark Street, Chicago, IL 60640",
        note: "Tagged Furniture & Home. A long-running Chicago chain known for bargain prices. It's worth digging through.",
      },
      {
        name: "Village Thrift Store",
        address: "3301 West Lawrence Avenue, Chicago, IL 60625",
        note: "Tagged Furniture & Home. Another big-floor store with lots of turnover, which means fresh holiday donations through December.",
      },
      {
        name: "Very Best Vintage",
        address: "1346 West 18th Street, Chicago, IL 60608",
        note: "Tagged Vintage Store. A Pilsen vintage shop. Go here when you want curated retro pieces instead of a bin dig.",
      },
      {
        name: "The Salvation Army",
        address: "2941 North Central Avenue, Chicago, IL 60634",
        note: "Tagged Furniture & Home. A good northwest-side option with a broad housewares mix.",
      },
    ],
    localTip:
      "Chicago's best thrift stores are spread out, so plan by neighborhood. Unique and Village Thrift on the northwest side pair well in one trip, and Very Best Vintage in Pilsen is a great stop for retro pieces. Bring a padded bag. Glass ornaments and a crowded CTA ride don't mix.",
    cityFaq: {
      q: "Where can I find thrifted Christmas ornaments in Chicago?",
      a: "Check large thrift stores with big housewares sections, like Unique Thrift on North Elston, Village Discount Outlet on North Clark, and Village Thrift on West Lawrence. For curated vintage pieces, try Very Best Vintage in Pilsen. Call ahead, because holiday stock moves quickly.",
    },
  },
  {
    city: "Los Angeles",
    state: "CA",
    stateSlug: "california",
    citySlug: "los-angeles",
    shopCount: 208,
    image: IMG_GREENERY,
    imageAlt: "Festive pine and eucalyptus greenery with red berries on a white background",
    intro:
      "Christmas in Los Angeles might mean palm trees wrapped in lights, but LA's thrift scene is the biggest in the country. ThriftSpotter lists more than 200 stores in the city alone, which makes it a great place to build a vintage ornament collection, sunshine and all.",
    stores: [
      {
        name: "M A N A los angeles",
        address: "5716 N Figueroa St, Los Angeles, CA 90042",
        note: "Tagged Vintage Store. A Highland Park vintage shop, and the neighborhood is a favorite for retro home finds.",
      },
      {
        name: "Vintage? Gracias",
        address: "1629 N Formosa Ave, Los Angeles, CA 90046",
        note: "Tagged Vintage Store. A curated stop near Hollywood, good for distinctive pieces over bulk.",
      },
      {
        name: "Council Thrift – Mar Vista",
        address: "Venice Blvd, Los Angeles, CA 90066",
        note: "Tagged Vintage Store. A Westside charity thrift. Check the knickknack shelves for holiday glass.",
      },
      {
        name: "Goodwill (San Fernando Road)",
        address: "310 San Fernando Road, Los Angeles, CA 90031",
        note: "Tagged Furniture & Home. A large Goodwill with a big housewares floor and frequent seasonal restocks.",
      },
      {
        name: "Goodwill (Western Avenue)",
        address: "1535 Western Avenue, Los Angeles, CA 90006",
        note: "Tagged Furniture & Home. Centrally located in Koreatown, and easy to add to a day of thrifting.",
      },
    ],
    localTip:
      "LA is huge, so pick a cluster instead of crisscrossing the city. Highland Park and Eagle Rock have dense vintage strips, while the big Goodwill locations are best for volume digging. With 200+ listings, it's worth filtering by Vintage Store on the LA city page.",
    cityFaq: {
      q: "Where can I find vintage Christmas ornaments in Los Angeles?",
      a: "LA has more than 200 thrift stores on ThriftSpotter. For curated vintage, try M A N A in Highland Park or Vintage? Gracias near Hollywood. For volume digging, the big Goodwill locations on San Fernando Road and Western Avenue have large housewares sections. Filter by Vintage Store on the LA city page to see more.",
    },
  },
  {
    city: "Austin",
    state: "TX",
    stateSlug: "texas",
    citySlug: "austin",
    shopCount: 54,
    image: IMG_ORNAMENTS,
    imageAlt: "Vintage-style Christmas ornaments hanging on a decorated tree",
    intro:
      "Austin does Christmas its own way, from the Trail of Lights to the 37th Street lights. Its thrift scene is just as quirky, with 54 stores listed on ThriftSpotter, so it's easy to give your tree some vintage Texas character.",
    stores: [
      {
        name: "Austin Pets Alive! Thrift",
        address: "5102 Clarkson Avenue, Austin, TX 78751",
        note: "Tagged Vintage Store and Furniture & Home. Your purchase supports animal rescue, which makes for a feel-good holiday haul.",
      },
      {
        name: "Treasure City Thrift",
        address: "2142 East 7th Street, Austin, TX 78702",
        note: "Tagged Furniture & Home. A community-run East Austin thrift that's beloved for its eclectic mix.",
      },
      {
        name: "Buffalo Exchange",
        address: "2904 Guadalupe Street, Austin, TX 78705",
        note: "Tagged Vintage Store. It's mostly clothing, but worth a stop for vintage accessories and gifts.",
      },
      {
        name: "Society of St. Vincent de Paul Boutique and Thrift Store",
        address: "901 West Braker Lane, Austin, TX 78753",
        note: "Tagged Furniture & Home. A charity thrift with a broad housewares mix in North Austin.",
      },
      {
        name: "The Salvation Army",
        address: "4216 South Congress Avenue, Austin, TX 78745",
        note: "Tagged Furniture & Home. A South Congress location, easy to pair with a walk down SoCo.",
      },
    ],
    localTip:
      "Austin's thrift stores are spread across town. Treasure City (East 7th) and Austin Pets Alive! (Clarkson) make a great two-stop morning, then finish on South Congress. Texas heat isn't a problem in December, so it's the best month of the year to thrift-crawl here.",
    cityFaq: {
      q: "Where can I find thrifted Christmas ornaments in Austin?",
      a: "Try Austin Pets Alive! Thrift on Clarkson Avenue and Treasure City Thrift on East 7th Street. Both are tagged for home goods and vintage. The Salvation Army on South Congress and St. Vincent de Paul on West Braker Lane are also good for housewares. Call ahead, because holiday stock turns over fast.",
    },
  },
  {
    city: "Portland",
    state: "OR",
    stateSlug: "oregon",
    citySlug: "portland",
    shopCount: 24,
    image: IMG_TREE_LIGHTS,
    imageAlt: "Christmas tree branches glowing with warm string lights",
    intro:
      "Portland's love of all things secondhand makes it a natural fit for a vintage Christmas. Rainy December days are made for thrift crawls, and the city's resale shops are full of mid-century treasures.",
    stores: [
      {
        name: "Memory Den",
        address: "125 Southeast Stark Street, Portland, OR 97214",
        note: "Tagged Vintage Store and Furniture & Home. A vintage-focused shop, and a strong bet for retro holiday decor.",
      },
      {
        name: "Community Warehouse",
        address: "3969 Northeast Martin Luther King Jr Blvd, Portland, OR 97212",
        note: "Tagged Furniture & Home. A nonprofit furniture bank with a home-goods focus.",
      },
      {
        name: "Zig Zag Wanderer",
        address: "1458 Northeast Alberta Street, Portland, OR 97211",
        note: "Tagged Furniture & Home. It's on the Alberta Arts District strip, so pair it with a coffee and a browse.",
      },
      {
        name: "Sugar Mountain",
        address: "315 Northeast Wygant Street, Portland, OR 97211",
        note: "Tagged Furniture & Home. A quick hop from Alberta Street.",
      },
      {
        name: "ReRun",
        address: "707 Northeast Fremont Street, Portland, OR 97212",
        note: "Tagged Furniture & Home. Worth adding to a northeast Portland loop. Its sister store, Rerun 2, is on NE Sandy Blvd.",
      },
    ],
    localTip:
      "Northeast Portland is the sweet spot. Zig Zag Wanderer, Sugar Mountain and ReRun are all within a few minutes of each other, so you can hit them in one rainy afternoon. Memory Den on SE Stark is worth the detour for true vintage.",
    cityFaq: {
      q: "Where can I find vintage Christmas ornaments in Portland, Oregon?",
      a: "Start with Memory Den on SE Stark Street for vintage, then loop through northeast Portland, where Zig Zag Wanderer (Alberta Street), Sugar Mountain (NE Wygant) and ReRun (NE Fremont) are close together. Community Warehouse on MLK Blvd is another home-goods option.",
    },
  },
  {
    city: "Seattle",
    state: "WA",
    stateSlug: "washington",
    citySlug: "seattle",
    shopCount: 12,
    image: IMG_GREENERY,
    imageAlt: "Festive pine and eucalyptus greenery with red berries on a white background",
    intro:
      "Seattle winters are long and cozy, which is the perfect excuse to make your home feel festive. Several of the city's best resale shops sit close together, so it's easy to fit a holiday thrift run into one afternoon.",
    stores: [
      {
        name: "Discovery Shop",
        address: "4535 California Avenue Southwest, Seattle, WA 98116",
        note: "Tagged Furniture & Home. A West Seattle charity resale shop with a home-goods section worth checking.",
      },
      {
        name: "Stop and Shop",
        address: "4504 California Avenue Southwest, Seattle, WA 98116",
        note: "Tagged Furniture & Home. It's right across the street from Discovery Shop, so you can do two stores in five minutes.",
      },
      {
        name: "Cherry Consignment",
        address: "4142 California Avenue Southwest, Seattle, WA 98116",
        note: "Tagged Consignment Shop. Also on California Ave SW, and a curated consignment stop for gifts and accessories.",
      },
      {
        name: "Goodwill (South Lane Street)",
        address: "1400 South Lane Street, Seattle, WA 98144",
        note: "Tagged Furniture & Home and Nonprofit Resale. A large Goodwill near the International District, good for volume digging.",
      },
      {
        name: "Two Big Blondes Consignment",
        address: "2501 South Jackson Street, Seattle, WA 98144",
        note: "Tagged Consignment Shop. A short hop from the South Lane Goodwill.",
      },
    ],
    localTip:
      "West Seattle's California Avenue SW is a mini thrift district. Discovery Shop, Stop and Shop and Cherry Consignment are all within a few blocks. Make a morning of it, then head to the South Lane Goodwill and Two Big Blondes, which sit close together near Jackson Street.",
    cityFaq: {
      q: "Where can I find thrifted Christmas ornaments in Seattle?",
      a: "West Seattle's California Avenue SW has three resale shops within a few blocks: Discovery Shop, Stop and Shop, and Cherry Consignment. For bigger housewares sections, try the Goodwill on South Lane Street. Holiday stock changes daily, so it's worth calling first.",
    },
  },
];

export const ORNAMENT_CITY_POSTS: BlogPost[] = GUIDES.map(buildPost);
