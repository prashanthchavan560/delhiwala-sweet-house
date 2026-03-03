import { Badge } from "@/components/ui/badge";
import {
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  ShoppingBag,
  Sparkles,
  Star,
} from "lucide-react";
import { motion } from "motion/react";

// ─────────────────────────────────────────────────────────────────────────────
// Business constants
// ─────────────────────────────────────────────────────────────────────────────
const SHOP_NAME = "Delhiwala Sweet House";
const TAGLINE = "A Sweet Tradition — Very Hygienic and Purity";
const HOURS = "7:00 AM – 11:00 PM";
const ADDRESS =
  "1-4-71/A, Captain Veera Raja Reddy Marg, Brindavan Colony, Habsiguda, Hyderabad, Telangana 500007";
const RATING = 4.2;
const ZOMATO_URL = "https://zomato.onelink.me/xqzv/fn6pk21d";
const PHONE = "+916378084680";

// ─────────────────────────────────────────────────────────────────────────────
// Star Rating Component
// ─────────────────────────────────────────────────────────────────────────────
function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const partial = rating - full;
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className="relative inline-block">
          <Star className="w-5 h-5 text-border fill-border" />
          {i <= full ? (
            <Star className="w-5 h-5 star-gold absolute inset-0" />
          ) : i === full + 1 && partial > 0 ? (
            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${partial * 100}%` }}
            >
              <Star className="w-5 h-5 star-gold" />
            </span>
          ) : null}
        </span>
      ))}
      <span className="ml-1 font-display font-bold text-lg text-foreground">
        {rating}
      </span>
      <span className="text-muted-foreground text-sm ml-0.5">/ 5</span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// App
// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-background">
      {/* ─── HERO SECTION ─── */}
      <section
        data-ocid="hero.section"
        className="relative min-h-[85vh] flex flex-col items-center justify-center overflow-hidden grain"
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/assets/generated/sweets-hero.dim_1200x600.jpg')`,
          }}
        />
        {/* Deep maroon gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-maroon/80 via-maroon/65 to-maroon/90" />

        {/* Gold top border */}
        <div
          className="absolute top-0 left-0 right-0 h-1"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.72 0.12 72), oklch(0.80 0.13 55), oklch(0.72 0.12 72), transparent)",
          }}
        />
        {/* Gold bottom border */}
        <div
          className="absolute bottom-0 left-0 right-0 h-1"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.72 0.12 72), oklch(0.80 0.13 55), oklch(0.72 0.12 72), transparent)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          {/* Top flourish */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <div
              className="h-px w-16"
              style={{
                background:
                  "linear-gradient(to right, transparent, oklch(0.72 0.12 72))",
              }}
            />
            <Sparkles
              className="w-5 h-5"
              style={{ color: "oklch(0.72 0.12 72)" }}
            />
            <span
              className="text-xs uppercase tracking-[0.3em] font-sans font-semibold"
              style={{ color: "oklch(0.85 0.1 72)" }}
            >
              Est. in Hyderabad
            </span>
            <Sparkles
              className="w-5 h-5"
              style={{ color: "oklch(0.72 0.12 72)" }}
            />
            <div
              className="h-px w-16"
              style={{
                background:
                  "linear-gradient(to left, transparent, oklch(0.72 0.12 72))",
              }}
            />
          </motion.div>

          {/* Shop name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-display font-bold hero-text-shadow leading-tight mb-4"
            style={{
              fontSize: "clamp(2.5rem, 7vw, 5rem)",
              color: "oklch(0.97 0.04 85)",
              letterSpacing: "-0.01em",
            }}
          >
            {SHOP_NAME}
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-sans text-lg md:text-xl mb-8 hero-text-shadow max-w-xl mx-auto"
            style={{ color: "oklch(0.88 0.06 72)" }}
          >
            {TAGLINE}
          </motion.p>

          {/* Rating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="inline-flex items-center gap-3 rounded-full px-6 py-3 mb-6"
            style={{
              background: "oklch(0.15 0.05 30 / 0.55)",
              backdropFilter: "blur(12px)",
              border: "1px solid oklch(0.72 0.12 72 / 0.4)",
            }}
          >
            <StarRating rating={RATING} />
            <span
              className="text-sm font-sans font-medium"
              style={{ color: "oklch(0.80 0.06 72)" }}
            >
              Google Reviews
            </span>
          </motion.div>

          {/* Zomato CTA */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <a
              href={ZOMATO_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="order.primary_button"
              className="btn-zomato inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-sans shadow-lg"
            >
              <ShoppingBag className="w-5 h-5" />
              Order on Zomato
              <ExternalLink className="w-4 h-4 opacity-75" />
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 1.8,
            ease: "easeInOut",
          }}
        >
          <div
            className="w-px h-10 mx-auto"
            style={{
              background:
                "linear-gradient(to bottom, oklch(0.72 0.12 72 / 0.8), transparent)",
            }}
          />
        </motion.div>
      </section>

      {/* ─── INFO BAR ─── */}
      <section
        className="relative py-6 px-4"
        style={{ background: "oklch(0.38 0.18 15)" }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, oklch(0.72 0.12 72 / 0.04) 0px, oklch(0.72 0.12 72 / 0.04) 1px, transparent 1px, transparent 12px)",
          }}
        />
        <div className="relative max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10">
          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3"
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: "oklch(0.72 0.12 72 / 0.2)" }}
            >
              <Clock
                className="w-5 h-5"
                style={{ color: "oklch(0.85 0.1 72)" }}
              />
            </div>
            <div>
              <p
                className="text-xs uppercase tracking-widest font-sans mb-0.5"
                style={{ color: "oklch(0.72 0.12 72)" }}
              >
                Shop Hours
              </p>
              <p
                className="font-display font-semibold text-lg"
                style={{ color: "oklch(0.97 0.04 85)" }}
              >
                {HOURS}
              </p>
            </div>
          </motion.div>

          {/* Divider */}
          <div
            className="hidden sm:block w-px h-12 self-center"
            style={{ background: "oklch(0.72 0.12 72 / 0.3)" }}
          />

          {/* Phone */}
          <motion.div
            initial={{ opacity: 0, x: 0 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="flex items-center gap-3"
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: "oklch(0.72 0.12 72 / 0.2)" }}
            >
              <Phone
                className="w-5 h-5"
                style={{ color: "oklch(0.85 0.1 72)" }}
              />
            </div>
            <div>
              <p
                className="text-xs uppercase tracking-widest font-sans mb-0.5"
                style={{ color: "oklch(0.72 0.12 72)" }}
              >
                Call Us
              </p>
              <a
                href={`tel:${PHONE}`}
                className="font-display font-semibold text-lg hover:opacity-80 transition-opacity"
                style={{ color: "oklch(0.97 0.04 85)" }}
                data-ocid="contact.phone_link"
              >
                {PHONE}
              </a>
            </div>
          </motion.div>

          {/* Divider */}
          <div
            className="hidden sm:block w-px h-12 self-center"
            style={{ background: "oklch(0.72 0.12 72 / 0.3)" }}
          />

          {/* Address */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-start gap-3 max-w-sm"
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
              style={{ background: "oklch(0.72 0.12 72 / 0.2)" }}
            >
              <MapPin
                className="w-5 h-5"
                style={{ color: "oklch(0.85 0.1 72)" }}
              />
            </div>
            <div>
              <p
                className="text-xs uppercase tracking-widest font-sans mb-0.5"
                style={{ color: "oklch(0.72 0.12 72)" }}
              >
                Find Us
              </p>
              <p
                className="font-sans text-sm leading-snug"
                style={{ color: "oklch(0.90 0.04 80)" }}
              >
                {ADDRESS}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── MENU SECTION ─── */}
      <section
        data-ocid="menu.section"
        className="py-16 md:py-24 px-4 pattern-paisley relative"
      >
        {/* Decorative background circles */}
        <div
          className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-5 -translate-y-1/2 translate-x-1/3"
          style={{
            background:
              "radial-gradient(circle, oklch(0.38 0.18 15), transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-5 translate-y-1/2 -translate-x-1/3"
          style={{
            background:
              "radial-gradient(circle, oklch(0.72 0.12 72), transparent 70%)",
          }}
        />

        <div className="max-w-5xl mx-auto">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p
              className="text-xs uppercase tracking-[0.3em] font-sans font-semibold mb-3"
              style={{ color: "oklch(0.55 0.11 65)" }}
            >
              Handcrafted with love
            </p>
            <h2
              className="font-display font-bold mb-4"
              style={{
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                color: "oklch(0.28 0.14 15)",
                lineHeight: 1.15,
              }}
            >
              Our Sweets
            </h2>
            <div className="ornament-line max-w-xs mx-auto">
              <Sparkles
                className="w-4 h-4 flex-shrink-0"
                style={{ color: "oklch(0.72 0.12 72)" }}
              />
            </div>
            <p className="mt-4 text-muted-foreground font-sans max-w-sm mx-auto text-sm leading-relaxed">
              Fresh daily · All prices per kilogram · Bulk orders welcome
            </p>
          </motion.div>

          {/* Menu grid — 4 cards, each with hardcoded image src */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1: Kaju Katali */}
            <motion.div
              data-ocid="menu.item.1"
              className="sweet-card rounded-2xl overflow-hidden border border-border bg-card transition-all duration-300 cursor-default group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.0 }}
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src="/assets/uploads/IMG-20260303-WA0003-1-1.jpg"
                  alt="Kaju Katali"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-4 pb-5">
                <h3 className="font-display font-bold text-lg text-foreground leading-tight mb-1">
                  Kaju Katali
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-xs uppercase tracking-wider font-sans">
                    Per kilogram
                  </span>
                  <Badge
                    variant="secondary"
                    className="font-bold text-sm bg-primary/10 text-primary border-primary/20 px-3 py-1"
                  >
                    ₹ 1,600
                  </Badge>
                </div>
              </div>
            </motion.div>

            {/* Card 2: Rasmalai */}
            <motion.div
              data-ocid="menu.item.2"
              className="sweet-card rounded-2xl overflow-hidden border border-border bg-card transition-all duration-300 cursor-default group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src="/assets/uploads/IMG-20260303-WA0004-1-1.jpg"
                  alt="Rasmalai"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-4 pb-5">
                <h3 className="font-display font-bold text-lg text-foreground leading-tight mb-1">
                  Rasmalai
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-xs uppercase tracking-wider font-sans">
                    Per kilogram
                  </span>
                  <Badge
                    variant="secondary"
                    className="font-bold text-sm bg-primary/10 text-primary border-primary/20 px-3 py-1"
                  >
                    ₹ 760
                  </Badge>
                </div>
              </div>
            </motion.div>

            {/* Card 3: Motichoor Ladoo */}
            <motion.div
              data-ocid="menu.item.3"
              className="sweet-card rounded-2xl overflow-hidden border border-border bg-card transition-all duration-300 cursor-default group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src="/assets/generated/motichoor-ladoo.dim_600x400.jpg"
                  alt="Motichoor Ladoo"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-4 pb-5">
                <h3 className="font-display font-bold text-lg text-foreground leading-tight mb-1">
                  Motichoor Ladoo
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-xs uppercase tracking-wider font-sans">
                    Per kilogram
                  </span>
                  <Badge
                    variant="secondary"
                    className="font-bold text-sm bg-primary/10 text-primary border-primary/20 px-3 py-1"
                  >
                    ₹ 800
                  </Badge>
                </div>
              </div>
            </motion.div>

            {/* Card 4: Gulab Jamun */}
            <motion.div
              data-ocid="menu.item.4"
              className="sweet-card rounded-2xl overflow-hidden border border-border bg-card transition-all duration-300 cursor-default group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src="/assets/generated/gulab-jamun.dim_600x400.jpg"
                  alt="Gulab Jamun"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-4 pb-5">
                <h3 className="font-display font-bold text-lg text-foreground leading-tight mb-1">
                  Gulab Jamun
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-xs uppercase tracking-wider font-sans">
                    Per kilogram
                  </span>
                  <Badge
                    variant="secondary"
                    className="font-bold text-sm bg-primary/10 text-primary border-primary/20 px-3 py-1"
                  >
                    ₹ 720
                  </Badge>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── ORDER CTA SECTION ─── */}
      <section
        className="relative py-20 px-4 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.28 0.14 15) 0%, oklch(0.38 0.18 15) 50%, oklch(0.32 0.16 25) 100%)",
        }}
      >
        {/* Decorative pattern */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 50%, oklch(0.72 0.12 72 / 0.08) 0%, transparent 50%), radial-gradient(circle at 75% 50%, oklch(0.80 0.13 55 / 0.06) 0%, transparent 50%)",
          }}
        />

        <div className="relative max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-2 mb-5">
              <Sparkles
                className="w-5 h-5"
                style={{ color: "oklch(0.72 0.12 72)" }}
              />
              <span
                className="text-xs uppercase tracking-[0.3em] font-sans font-semibold"
                style={{ color: "oklch(0.72 0.12 72)" }}
              >
                Delivery available
              </span>
              <Sparkles
                className="w-5 h-5"
                style={{ color: "oklch(0.72 0.12 72)" }}
              />
            </div>

            <h2
              className="font-display font-bold mb-4 leading-tight"
              style={{
                fontSize: "clamp(2rem, 5vw, 3rem)",
                color: "oklch(0.97 0.04 85)",
              }}
            >
              Craving something sweet?
            </h2>

            <p
              className="font-sans text-base mb-8 leading-relaxed"
              style={{ color: "oklch(0.80 0.06 72)" }}
            >
              Order our traditional sweets fresh to your doorstep via Zomato.
              Available every day, 7 AM to 11 PM.
            </p>

            <a
              href={ZOMATO_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="order.primary_button"
              className="btn-zomato inline-flex items-center gap-3 rounded-full px-10 py-5 text-lg font-sans shadow-2xl"
            >
              <ShoppingBag className="w-6 h-6" />
              Order on Zomato
              <ExternalLink className="w-5 h-5 opacity-75" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer
        className="px-4 py-12 relative"
        style={{ background: "oklch(0.14 0.04 20)" }}
      >
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.72 0.12 72 / 0.5), oklch(0.80 0.13 55 / 0.5), oklch(0.72 0.12 72 / 0.5), transparent)",
          }}
        />

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div className="md:col-span-1">
              <h3
                className="font-display font-bold text-xl mb-2"
                style={{ color: "oklch(0.97 0.04 85)" }}
              >
                {SHOP_NAME}
              </h3>
              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    className="w-4 h-4"
                    style={{
                      color: "oklch(0.72 0.12 72)",
                      fill: "oklch(0.72 0.12 72)",
                    }}
                  />
                ))}
                <Star
                  className="w-4 h-4"
                  style={{
                    color: "oklch(0.72 0.12 72)",
                    fill: "oklch(0.72 0.12 72 / 0.3)",
                  }}
                />
                <span
                  className="ml-1 text-sm font-sans"
                  style={{ color: "oklch(0.72 0.12 72)" }}
                >
                  4.2 on Google
                </span>
              </div>
              <p
                className="font-sans text-sm italic leading-relaxed"
                style={{ color: "oklch(0.60 0.04 60)" }}
              >
                "{TAGLINE}"
              </p>
            </div>

            {/* Hours & Phone */}
            <div>
              <h4
                className="text-xs uppercase tracking-widest font-sans font-semibold mb-3"
                style={{ color: "oklch(0.72 0.12 72)" }}
              >
                Shop Hours
              </h4>
              <div className="flex items-center gap-2 mb-3">
                <Clock
                  className="w-4 h-4 flex-shrink-0"
                  style={{ color: "oklch(0.55 0.08 65)" }}
                />
                <p
                  className="font-sans text-sm"
                  style={{ color: "oklch(0.75 0.03 70)" }}
                >
                  Open daily · {HOURS}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Phone
                  className="w-4 h-4 flex-shrink-0"
                  style={{ color: "oklch(0.55 0.08 65)" }}
                />
                <a
                  href={`tel:${PHONE}`}
                  className="font-sans text-sm hover:opacity-80 transition-opacity"
                  style={{ color: "oklch(0.75 0.03 70)" }}
                >
                  {PHONE}
                </a>
              </div>
            </div>

            {/* Address */}
            <div>
              <h4
                className="text-xs uppercase tracking-widest font-sans font-semibold mb-3"
                style={{ color: "oklch(0.72 0.12 72)" }}
              >
                Visit Us
              </h4>
              <div className="flex items-start gap-2">
                <MapPin
                  className="w-4 h-4 flex-shrink-0 mt-0.5"
                  style={{ color: "oklch(0.55 0.08 65)" }}
                />
                <p
                  className="font-sans text-sm leading-relaxed"
                  style={{ color: "oklch(0.75 0.03 70)" }}
                >
                  {ADDRESS}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div
            className="pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3"
            style={{ borderColor: "oklch(0.72 0.12 72 / 0.15)" }}
          >
            <p
              className="text-xs font-sans"
              style={{ color: "oklch(0.45 0.03 50)" }}
            >
              © {new Date().getFullYear()} {SHOP_NAME}. All rights reserved.
            </p>
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-sans transition-colors hover:opacity-80"
              style={{ color: "oklch(0.45 0.03 50)" }}
            >
              Built with ❤️ using caffeine.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
