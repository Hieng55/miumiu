import Image from "next/image";
import GroupExperienceSection from "./GroupExperienceSection";

type ServiceItem = {
  name: string;
  duration?: string;
  card: string;
  cash: string;
  details?: readonly string[];
  bestFor?: string;
};

type ServiceGroup = {
  title: string;
  items: readonly ServiceItem[];
  note?: string;
};

type ServiceCategory = {
  id: string;
  number: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  groups: readonly ServiceGroup[];
};

const sourceCategories: readonly ServiceCategory[] = [
  {
    id: "manicure",
    number: "01",
    title: "Manicure",
    intro: "Thoughtful hand and nail care with massage, hydration, and polish options for every schedule.",
    image: "/image/services/maincure.png",
    imageAlt: "Professional manicure treatment",
    groups: [{
      title: "Manicure treatments",
      note: "Regular polish included. Dazzle Dry +$10. Gel polish +$15.",
      items: [
        { name: "Rose Premium Manicure", duration: "60 mins", card: "$82", cash: "$80", details: ["Rose Himalayan pink sea salt soak with rose flowers and citrus fruits", "Nail shaping and cuticle care", "Sugar scrub", "15-minute massage with organic cream", "Vegan collagen-infused moisturizing gloves with argan oil", "Collagen hand mask"] },
        { name: "Cherry Blossom Deluxe Manicure", duration: "50 mins", card: "$61.50", cash: "$60", details: ["Himalayan pink sea salt with citrus fruits", "Nail shaping and cuticle care", "Sugar scrub", "10-minute massage with organic cream", "Vegan collagen-infused moisturizing gloves with argan oil"] },
        { name: "Lavender Deluxe Manicure", duration: "40 mins", card: "$46.10", cash: "$45", details: ["Lavender Himalayan pink salt bath", "Nail shaping and cuticle care", "8-minute massage with organic cream", "Paraffin hand wax"] },
        { name: "Sunshine Classic Manicure", duration: "30 mins", card: "$32.80", cash: "$32", details: ["Nail shaping and cuticle care", "5-minute massage with organic cream"] },
        { name: "Natural Finesse Manicure", duration: "20 mins", card: "$27.68", cash: "$27", details: ["Nail shaping and cuticle care", "3-minute massage with organic cream"] },
      ],
    }],
  },
  {
    id: "artificial-nails",
    number: "02",
    title: "Artificial Nails",
    intro: "Full sets and fill-ins with acrylic, builder gel, Gel-X, ombre, glitter, and custom design options.",
    image: "/image/services/artificial-nails.jpg",
    imageAlt: "Luxury artificial nail design",
    groups: [
      {
        title: "Full set",
        items: [
          { name: "Color Acrylic", card: "$71.75+", cash: "$70+" },
          { name: "Color Acrylic + Design", card: "$71.75+", cash: "$70+" },
          { name: "Ombre / Glitter / Pink & White", card: "$71.75+", cash: "$70+" },
          { name: "Ombre / Glitter / Pink & White + Design", card: "$71.75+", cash: "$70+" },
          { name: "Gel Builder", card: "$71.75+", cash: "$70+" },
          { name: "Gel Builder + Design", card: "$71.75+", cash: "$70+" },
          { name: "Gel-X", card: "$71.75+", cash: "$70+" },
          { name: "Gel-X + Design", card: "$71.75+", cash: "$70+" },
        ],
      },
      {
        title: "Fill in",
        note: "Design pricing varies by selected design and is quoted before service.",
        items: [
          { name: "Color Acrylic", card: "$61.50+", cash: "$60+" },
          { name: "Color Acrylic + Design", card: "$71.75+", cash: "$70+" },
          { name: "Gel Acrylic", card: "$56.38+", cash: "$55+" },
          { name: "Ombre / Glitter / Pink & White", card: "$71.75+", cash: "$70+" },
          { name: "Ombre / Glitter / Pink & White + Design", card: "$71.75+", cash: "$70+" },
          { name: "Gel Builder", card: "$66.60+", cash: "$65+" },
          { name: "Gel Builder + Design", card: "$61.50+", cash: "$60+" },
          { name: "Gel-X", card: "$66.60+", cash: "$65+" },
        ],
      },
    ],
  },
  {
    id: "dipping-additional-services",
    number: "03",
    title: "Dipping & Additional Services",
    intro: "Dipping options, polish changes, removals, and a simple menu created especially for younger guests.",
    image: "/image/services/dipping.png",
    imageAlt: "Detailed dipping powder nail design",
    groups: [
      {
        title: "Dipping",
        items: [
          { name: "Dipping on Fake Nail", card: "$66.63", cash: "$65" },
          { name: "Dipping on Fake Nail + Design", card: "$75.88", cash: "$75+" },
          { name: "Dipping on Natural Nail", card: "$61.50", cash: "$60" },
          { name: "Dipping on Natural Nail + Design", card: "$71.75+", cash: "$70+" },
        ],
      },
      {
        title: "Polish change & removal",
        note: "Complimentary cuticle care for artificial nail services $100+.",
        items: [
          { name: "Regular Polish Change - Hands", card: "$15.38", cash: "$15" },
          { name: "Regular Polish Change - Feet", card: "$25.63", cash: "$25" },
          { name: "Gel Color Change - Hands", card: "$30.75", cash: "$30" },
          { name: "Gel Color Change - Feet", card: "$41", cash: "$40" },
          { name: "Gel Removal Only", card: "$10.25", cash: "$10" },
          { name: "Artificial Nail Removal Only", card: "$15.38", cash: "$15" },
        ],
      },
      {
        title: "Kid menu",
        note: "For children under 10 years old.",
        items: [
          { name: "Kid Manicure", duration: "15 mins", card: "$15.38", cash: "$15" },
          { name: "Kid Pedicure", duration: "15 mins", card: "$20.50", cash: "$20" },
        ],
      },
    ],
  },
  {
    id: "facial-relaxing-services",
    number: "04",
    title: "Facial Relaxing Services",
    intro: "Cleansing, exfoliation, hydration, massage, and targeted finishing steps for a refreshed complexion.",
    image: "/image/services/facial.png",
    imageAlt: "Relaxing facial and beauty care",
    groups: [{
      title: "Facial treatments",
      items: [
        { name: "Deep Pore Cleansing", duration: "60 mins", card: "$112.75", cash: "$110", details: ["Skin analysis", "Double cleanse", "Deep pore exfoliation", "Facial steam", "Targeted extractions", "Purifying mask", "LED light therapy", "Cooling & soothing hydro jelly mask", "Moisturizer", "SPF"], bestFor: "Oily skin, blackheads, and congested pores." },
        { name: "Signature Facial", duration: "50 mins", card: "$82", cash: "$80", details: ["Skin analysis", "Double cleanse", "Exfoliation", "Facial steam", "Light extractions (as needed)", "Face, neck & shoulder massage", "Customized facial mask", "Moisturizer", "SPF"], bestFor: "Routine skincare, combination skin, and relaxation." },
        { name: "Glow & Hydrate", duration: "50 mins", card: "$61.50", cash: "$60", details: ["Gentle cleanse", "Gentle exfoliation", "Hydrating serum", "Relaxing facial massage", "Hydrating mask", "Moisturizer", "SPF"], bestFor: "Dry, dehydrated, and dull-looking skin." },
      ],
    }],
  },
  {
    id: "waxing-services",
    number: "05",
    title: "Waxing Services",
    intro: "Focused waxing services plus practical nail and massage add-ons to complete your appointment.",
    image: "/image/services/waxing.png",
    imageAlt: "Professional beauty and waxing care",
    groups: [
      {
        title: "Waxing",
        items: [
          { name: "Eyebrows", card: "$20.50+", cash: "$20+" },
          { name: "Lips", card: "$15.38+", cash: "$15+" },
          { name: "Under Arms", card: "$20.50+", cash: "$20+" },
          { name: "Chin", card: "$15.38+", cash: "$15+" },
          { name: "Back Waxing", card: "$35.87+", cash: "$35" },
          { name: "Legs", card: "$60.50+", cash: "$60+" },
          { name: "Upper Legs", card: "$35.88+", cash: "$35+" },
          { name: "Lower Legs", card: "$30.75+", cash: "$30+" },
        ],
      },
      {
        title: "Add-ons",
        items: [
          { name: "10 Min Massage Feet", card: "$15.38", cash: "$15" },
          { name: "20 Min Massage Feet", card: "$30.75", cash: "$30" },
          { name: "Acrylic / Dipping / Gel-X Take-Off", card: "$10.25+", cash: "$10+" },
          { name: "Cuticle Care", card: "$10.25", cash: "$10+" },
          { name: "Shape & Length", card: "++", cash: "++" },
          { name: "Acrylic / Dipping / Gel-X Take-Off", card: "$10.25+", cash: "$10+" },
          { name: "Cuticle Care", card: "$10.25+", cash: "$10+" },
          { name: "Dazzle Dry Polish", card: "$10.25+", cash: "$10+" },
        ],
      },
    ],
  },
  {
    id: "pedicure",
    number: "06",
    title: "Pedicure",
    intro: "Five levels of foot and nail care, from a polished refresh to an extended relaxation ritual.",
    image: "/image/services/pedicure.png?v=20261014",
    imageAlt: "Relaxing professional pedicure care",
    groups: [{
      title: "Pedicure treatments",
      note: "Regular polish included. Dazzle Dry +$10. Gel polish +$15 cash / +$15.38 card.",
      items: [
        { name: "Golden Luxury Pedicure", duration: "60 mins", card: "$101.50", cash: "$99", details: ["Sea salt soak with citrus fruits", "Nail shaping and cuticle care", "Callus treatment", "Golden sugar scrub and golden collagen mask with a hot towel wrap", "Vegan collagen-infused moisturizing socks with argan oil", "15-minute massage with golden serum oil", "Gift: Golden body butter"] },
        { name: "Herbal Detox Premium Healing Session", duration: "75 mins", card: "$122", cash: "$119", details: ["Herbal detox foot soak to help remove toxins", "Dry cracked feet care", "Dispel cold, remove dampness", "Warm neck pillow", "Nail shaping and cuticle care", "Herbal Himalayan pink salt soak", "Himalayan soothing scrub", "Clay mask with a hot towel wrap and soothing steam infusion", "Vegan collagen-infused moisturizing socks with argan oil", "25-minute massage with oil candle"] },
        { name: "Lavender Treatment Pedicure", duration: "40 mins", card: "$60.50", cash: "$59", details: ["Lavender Himalayan pink salt bath with lavender flowers", "Nail shaping and cuticle care", "Lavender sugar scrub and lavender mask with a hot towel wrap", "Paraffin wax", "8-minute massage"] },
        { name: "Cherry Blossom Treatment Pedicure", duration: "50 mins", card: "$81", cash: "$79", details: ["Cherry blossom bath bomb with soap flowers", "Nail shaping and cuticle care", "Callus treatment", "Sea salt scrub and collagen mask with a hot towel wrap", "Paraffin wax", "10-minute cherry-scented massage"] },
        { name: "Sunshine Treatment Pedicure", duration: "30 mins", card: "$40", cash: "$39", details: ["Tropical sea salt bath with citrus fruits", "Nail shaping and cuticle care", "5-minute massage"] },
        { name: "Natural Finesse Pedicure", duration: "25 mins", card: "$35.88", cash: "$35", details: ["Tropical sea salt bath with citrus fruits", "Nail shaping and cuticle care", "3-minute massage"] },
      ],
    }],
  },
] as const;

const [manicure, artificialNails, dippingAndAdditional, facial, waxing, pedicure] = sourceCategories;

const groupedCategories: readonly ServiceCategory[] = [
  { ...pedicure, number: "01" },
  { ...manicure, number: "02" },
  {
    ...artificialNails,
    number: "03",
    intro: "Full sets, fill-ins, and dipping options with acrylic, builder gel, Gel-X, ombre, glitter, and custom designs.",
    groups: [...artificialNails.groups, dippingAndAdditional.groups[0]],
  },
  {
    ...waxing,
    number: "04",
    intro: "Focused waxing services for a smooth, carefully finished result.",
    groups: [waxing.groups[0]],
  },
  { ...facial, number: "05" },
  {
    id: "additional-services",
    number: "06",
    title: "Additional Services",
    intro: "Polish changes, removals, appointment add-ons, and services created especially for younger guests.",
    image: "/image/services/dipping.png",
    imageAlt: "Additional nail and beauty services",
    groups: [
      dippingAndAdditional.groups[1],
      { ...waxing.groups[1], title: "Add-on services" },
      dippingAndAdditional.groups[2],
    ],
  },
];

const categories: readonly ServiceCategory[] = groupedCategories;

const complimentaryDrinks = [
  {
    name: "Hot Vietnamese Milk Coffee",
    description: "Rich Vietnamese coffee blended with creamy sweetened condensed milk, served hot.",
  },
  {
    name: "Hot Green / Ginger Tea",
    description: "A soothing hot tea infused with refreshing green tea and warming ginger.",
  },
  {
    name: "Sparkling Water",
    description: "Crisp, refreshing carbonated water with a clean, bubbly finish.",
  },
  {
    name: "Bottled Water",
    description: "Chilled purified water for simple, refreshing hydration.",
  },
  {
    name: "Champagne",
    description: "Light, elegant sparkling wine with delicate bubbles and a crisp finish.",
  },
  {
    name: "Mimosa",
    description: "A refreshing blend of champagne and orange juice, bright and lightly bubbly.",
  },
  {
    name: "Orange Juice",
    description: "Fresh, bright orange juice with a naturally sweet, citrus flavor and refreshing finish.",
  },
] as const;

export default function ServicesMenu() {
  return (
    <main className="services-menu" id="main-content">
      <section className="services-menu__hero" aria-labelledby="services-menu-title">
        <p>Our complete menu</p>
        <h1 id="services-menu-title">Services made for<em>your kind of beautiful.</em></h1>
        <span>Explore every treatment, compare timing and pricing, then call our team when you are ready to reserve your appointment.</span>
        <nav aria-label="Service categories">
          {categories.map((category) => <a href={`#${category.id}`} key={category.id}>{category.title}</a>)}
        </nav>
      </section>

      <GroupExperienceSection />

      <div className="services-menu__categories">
        {categories.map((category) => (
          <section className="services-menu__category" id={category.id} key={category.id}>
            <header className="services-menu__category-heading">
              <div className="services-menu__category-image">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(max-width: 900px) 92vw, 46vw"
                />
                <span>{category.number}</span>
              </div>
              <div className="services-menu__category-copy">
                <p>Service category</p>
                <h2>{category.title}</h2>
                <strong>{category.intro}</strong>
                <div className="services-menu__category-meta">
                  <span>
                    <b>{String(category.groups.reduce((total, group) => total + group.items.length, 0)).padStart(2, "0")}</b>
                    <small>Services</small>
                  </span>
                  <i />
                  <span>
                    <b>Card & Cash</b>
                    <small>Clear pricing below</small>
                  </span>
                </div>
                <a href="https://www.lldtek.org/salon/appt/UTBGZk1USTBOVFU9">
                  Book this category
                  <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M14 7l5 5-5 5" /></svg>
                </a>
              </div>
            </header>

            <div className="services-menu__groups">
              {category.groups.map((group) => (
                <article className="services-menu__group" key={group.title}>
                  <div className="services-menu__group-title">
                    <h3>{group.title}</h3>
                  </div>
                  <div className="services-menu__items">
                    {group.items.map((item, itemIndex) => (
                      <div className={`services-menu__item${item.details ? " has-details" : ""}`} key={`${group.title}-${item.name}-${itemIndex}`}>
                        <div className="services-menu__item-line">
                          <div><h4>{item.name}</h4>{item.duration && <small>{item.duration}</small>}</div>
                          <div className="services-menu__prices">
                            <span><small>Regular price</small><b>{item.card}</b></span>
                            <span className="is-cash"><small>Cash</small><b>{item.cash}</b></span>
                          </div>
                        </div>
                        {item.details && <ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>}
                        {item.bestFor && <p className="services-menu__best-for"><b>Best for:</b> {item.bestFor}</p>}
                      </div>
                    ))}
                  </div>
                  {group.note && <p className="services-menu__group-note">{group.note}</p>}
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="complimentary-drinks" id="complimentary-drinks" aria-labelledby="complimentary-drinks-title">
        <header className="complimentary-drinks__header">
          <div>
            <p>Included with your visit</p>
            <h2 id="complimentary-drinks-title">Complimentary <em>Drinks</em></h2>
          </div>
          <span>We also accept private group bookings for birthdays, bridal parties, corporate events, and other special occasions. Contact us for group reservations.</span>
        </header>

        <div className="complimentary-drinks__list">
          {complimentaryDrinks.map((drink, index) => (
            <article className="complimentary-drinks__item" key={drink.name}>
              <div className="complimentary-drinks__copy">
                <small>{String(index + 1).padStart(2, "0")}</small>
                <h3>{drink.name}</h3>
                <p>{drink.description}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="complimentary-drinks__note">Please ask our team about current availability. Alcoholic beverages are available to guests 21 and over.</p>
      </section>

      <section className="services-menu__cta">
        <div><p>Need help choosing?</p><h2>Let us plan your next visit.</h2><span>Call our team and we will help you select the service that best fits the result you want.</span></div>
        <a href="tel:+16507396575">Call (650) 739-6575</a>
      </section>

      <div className="services-menu__notice">
        <span>Pricing note</span>
        <p>Card prices include a 2.5% processing fee. Prices marked with “+” may vary by length, shape, design, and custom work.</p>
      </div>
    </main>
  );
}
