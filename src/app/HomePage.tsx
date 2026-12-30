"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ScrollAnimation from "@/components/ScrollAnimation";
import MedievalHero21st from "@/components/hero/MedievalHero21st";
import RoyalReliquaryBento from "@/components/bento/RoyalReliquaryBento";
import HeraldicMarquee from "@/components/marquee/HeraldicMarquee";
import AlchemicalCraftTimeline from "@/components/timeline/AlchemicalCraftTimeline";
import { FlaskConical, Leaf, Snowflake, Feather } from "lucide-react";
import { useCart } from "@/context/CartContext";

const goldenKnight = {
  id: "golden-knight",
  name: "Golden Knight",
  tag: "Signature Blend",
  tastingNotes: ["Wild Honey", "Toasted Almond", "Caramel", "Vanilla Silk"],
  priceNum: 22,
  img: "/images/latte-art.jpg",
};

const menuCategories = [
  {
    icon: FlaskConical,
    title: "Potions of Awakening",
    items: [
      { name: "Knight's Espresso", price: "5 GP", desc: "Double shot of pure concentrated energy. Served black as the void." },
      { name: "Merchant's Mocha", price: "6 GP", desc: "Rich espresso blended with cocoa dust from the Southern Isles and steamed milk." },
      { name: "Paladin's Pour-Over", price: "7 GP", desc: "Slow-dripped for clarity of mind. Notes of citrus and mountain jasmine." },
    ],
  },
  {
    icon: Leaf,
    title: "Elixirs of Vitality",
    items: [
      { name: "Elven Morning Mist", price: "6 GP", desc: "Earl Grey tea latte infused with lavender syrup and frothed milk." },
      { name: "Healer's Matcha", price: "7 GP", desc: "Ceremonial grade green tea whisked with honey and almond milk." },
    ],
  },
  {
    icon: Snowflake,
    title: "Ancient Cold Brews",
    items: [
      { name: "Dwarven Stout Brew", price: "7 GP", desc: "Nitro cold brew. Thick, creamy, and dark as the mines under the mountain." },
      { name: "Mystic's Essence", price: "6 GP", desc: "Slow-steeped for 24 hours. Smooth, potent, and surprisingly sweet." },
    ],
  },
];

export default function HomePage() {
  const { addItem } = useCart();
  const [email, setEmail] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [emailInvalid, setEmailInvalid] = useState(false);

  const handleAddGoldenKnight = () => {
    addItem({
      id: goldenKnight.id,
      name: goldenKnight.name,
      price: goldenKnight.priceNum,
      image: goldenKnight.img,
      tag: goldenKnight.tag,
    });
  };

  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const input = form.querySelector<HTMLInputElement>("input[type='email']");
    const isValid = input ? input.checkValidity() && email.trim().length > 0 : false;

    setEmailInvalid(!isValid);
    if (!isValid) {
      setFormMessage("That address looks incomplete. Write it as name@example.com.");
      input?.focus();
      return;
    }

    if (!form.dataset.endpoint) {
      setFormMessage("Nothing was sent: this form is not connected yet.");
    }
  };

  return (
    <main id="main" className="relative min-h-screen bg-bg-dark font-body text-text-dark">
      {/* 1. Hero */}
      <MedievalHero21st />

      {/* 2. Royal Reliquary (Dragon's Breath spotlight + Telemetry + Known Realms) */}
      <RoyalReliquaryBento />

      {/* 3. Golden Knight Editorial Split */}
      <section className="w-full border-b border-rule bg-bg-dark py-24 md:py-28">
        <div className="container mx-auto grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollAnimation direction="left" className="order-2 lg:order-1">
            <p className="text-sm font-bold text-primary">
              Guild signature offering
            </p>
            <h2 className="mt-3 font-display font-bold text-text-dark">
              Golden Knight
            </h2>

            <ul className="my-6 flex flex-wrap gap-2 border-y border-rule py-3 text-xs text-text-secondary">
              {goldenKnight.tastingNotes.map((note) => (
                <li
                  key={note}
                  className="rounded-card border border-rule bg-surface-dark px-2.5 py-1"
                >
                  {note}
                </li>
              ))}
            </ul>

            <p className="font-serif text-lg italic leading-relaxed text-text-secondary">
              Sir Aldric the Gilded swore by this medium roast before riding into the King&apos;s Valley. Silky and aromatic, it harmonizes raw clover honey with toasted almonds, yielding a refined cup smooth as knightly armor.
            </p>

            <p className="mt-5 text-sm text-text-muted">
              Origin: Eastern Honey Meadows, <span className="num font-bold text-primary">22 Gold Pieces</span>
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleAddGoldenKnight}
                className="arcadia-btn-primary"
              >
                Acquire roast for 22 GP
              </button>
              <Link href="/codex/golden-knight" className="arcadia-btn-outline">
                Read the legend
              </Link>
            </div>
          </ScrollAnimation>

          <ScrollAnimation direction="right" className="order-1 lg:order-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-card border border-rule bg-surface-dark md:aspect-square">
              <Image
                src="/images/latte-art.jpg"
                alt="Golden Knight Signature Coffee"
                fill
                className="object-cover"
              />
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* 4. The Alchemist's Table */}
      <section className="relative flex min-h-[500px] w-full items-center justify-center overflow-hidden border-b border-rule bg-surface-deep py-24 md:min-h-[560px]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/barista.jpg"
            alt="The Alchemist Craft"
            fill
            className="object-cover object-center brightness-50"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, var(--color-scrim-strong), var(--color-scrim-mid), var(--color-scrim-strong))",
            }}
          />
        </div>

        <div className="container relative z-10 mx-auto max-w-3xl text-center">
          <h2 className="mx-auto font-display font-bold text-text-dark">
            The Alchemist&apos;s Table
          </h2>
          <p className="mx-auto mt-5 max-w-xl font-serif text-lg italic leading-relaxed text-text-secondary">
            Formulate your bespoke brew: choose your extraction base, infuse rare essences of vanilla and dragon fire, and seal it within an enchanted vessel.
          </p>
          <div className="mt-8">
            <Link href="/alchemist" className="arcadia-btn-primary">
              Enter the Alchemist Table
            </Link>
          </div>
        </div>
      </section>

      {/* 5. The Oracle Prophecy */}
      <section className="w-full border-b border-rule bg-bg-dark py-24 md:py-28">
        <div className="container mx-auto">
          <div className="rounded-card border border-rule bg-surface-dark p-8 md:p-14">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-sm font-bold text-primary">
                  Gemini-powered fate engine
                </p>
                <h2 className="mt-3 font-display font-bold text-text-dark">
                  What Is Your Destined Brew?
                </h2>
                <p className="mt-4 max-w-2xl font-serif text-lg italic leading-relaxed text-text-secondary">
                  Let the Oracle divine your true coffee alignment. Answer five questions regarding your journey, temperament, and taste, and receive a prophecy crafted for your soul.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link href="/oracle" className="arcadia-btn-primary">
                    Consult the Oracle
                  </Link>
                  <span className="text-sm text-text-muted">
                    5 inquiries to destiny
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-center lg:col-span-4">
                <svg
                  viewBox="0 0 200 420"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="h-64 w-48 object-contain"
                >
                  <ellipse cx="100" cy="405" rx="70" ry="12" fill="var(--color-accent)" fillOpacity="0.18" />
                  <path
                    d="M60 190 C45 250 25 320 18 415 L182 415 C175 320 155 250 140 190 Z"
                    fill="var(--color-paper-3)"
                    stroke="var(--color-accent)"
                    strokeOpacity="0.55"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M75 190 C68 250 64 320 62 415 L138 415 C136 320 132 250 125 190 Z"
                    fill="var(--color-paper)"
                    stroke="var(--color-accent)"
                    strokeOpacity="0.3"
                    strokeWidth="1"
                  />
                  <path
                    d="M62 108 C60 142 58 168 60 190 L140 190 C142 168 140 142 138 108 Z"
                    fill="var(--color-paper-3)"
                    stroke="var(--color-accent)"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                  <path
                    d="M63 118 C50 140 34 165 26 200"
                    stroke="var(--color-accent)"
                    strokeOpacity="0.55"
                    strokeWidth="20"
                    strokeLinecap="round"
                  />
                  <path
                    d="M137 118 C150 140 166 165 174 200"
                    stroke="var(--color-accent)"
                    strokeOpacity="0.55"
                    strokeWidth="20"
                    strokeLinecap="round"
                  />
                  <path
                    d="M54 108 C50 68 62 40 100 32 C138 40 150 68 146 108 Z"
                    fill="var(--color-paper-2)"
                    stroke="var(--color-accent)"
                    strokeOpacity="0.7"
                    strokeWidth="2"
                  />
                  <ellipse cx="100" cy="80" rx="22" ry="26" fill="var(--color-surface-deep)" />
                  <circle cx="89" cy="74" r="3" fill="var(--color-accent)" />
                  <circle cx="111" cy="74" r="3" fill="var(--color-accent)" />
                  <line
                    x1="172"
                    y1="170"
                    x2="182"
                    y2="415"
                    stroke="var(--color-accent)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <circle cx="172" cy="162" r="9" fill="var(--color-accent)" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. The Guild's Selection (Menu Scroll) */}
      <section id="menu" className="w-full border-b border-rule bg-surface-deep py-24 md:py-28">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="mx-auto font-display font-bold text-text-dark">
              The Guild&apos;s Selection
            </h2>
            <p className="mt-3 font-serif text-base italic text-text-secondary">
              Official tavern and sanctuary menu scroll
            </p>
          </div>

          <div className="rounded-card border border-rule bg-surface-dark p-8 md:p-12">
            <div className="space-y-12">
              {menuCategories.map((cat, ci) => {
                const Icon = cat.icon;
                return (
                  <div key={cat.title} className={ci > 0 ? "border-t border-rule pt-10" : ""}>
                    <div className="mb-6 flex items-center gap-3">
                      <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                      <h3 className="font-display text-lg font-bold text-primary">
                        {cat.title}
                      </h3>
                    </div>

                    <div className="space-y-6">
                      {cat.items.map((item) => (
                        <div key={item.name}>
                          <div className="flex items-baseline justify-between gap-4">
                            <h4 className="font-display text-base font-bold text-text-dark">
                              {item.name}
                            </h4>
                            <span className="num shrink-0 font-display text-sm font-bold text-primary">
                              {item.price}
                            </span>
                          </div>
                          <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                            {item.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 border-t border-rule pt-8 text-center">
              <Link href="/codex" className="arcadia-btn-outline">
                View complete codex catalog
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. The Dragon-Fire Ritual */}
      <AlchemicalCraftTimeline />

      {/* 8. Voices of the Realm */}
      <HeraldicMarquee />

      {/* 9. The Raven's Call (Newsletter) */}
      <section id="newsletter" className="w-full bg-surface-deep py-24">
        <div className="container mx-auto max-w-2xl text-center">
          <div className="mx-auto mb-6 inline-flex h-12 w-12 items-center justify-center rounded-card border border-rule bg-surface-dark text-primary">
            <Feather className="h-5 w-5" aria-hidden="true" />
          </div>

          <h2 className="mx-auto font-display font-bold text-text-dark">
            The Raven&apos;s Call
          </h2>
          <p className="mx-auto mt-4 font-serif text-base italic leading-relaxed text-text-secondary sm:text-lg">
            Subscribe to dispatch ravens regarding seasonal micro-lots, harvest ceremonies, and rare elixir allocations.
          </p>

          <form
            data-endpoint=""
            noValidate
            onSubmit={handleNewsletterSubmit}
            className="mx-auto mt-8 max-w-md text-left"
          >
            <label htmlFor="raven-email" className="mb-2 block text-sm text-text-secondary">
              Email address
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="raven-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailInvalid) setEmailInvalid(false);
                }}
                aria-invalid={emailInvalid || undefined}
                aria-describedby="raven-email-help"
                placeholder="name@example.com"
                className="arcadia-input flex-1"
              />
              <button type="submit" className="arcadia-btn-primary">
                Join Guild
              </button>
            </div>
            <p
              id="raven-email-help"
              aria-live="polite"
              className="mt-2 min-h-[1.5rem] text-xs text-text-muted"
            >
              {formMessage}
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
