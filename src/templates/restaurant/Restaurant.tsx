import { ReactNode } from "react";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import { CheckIcon, StarIcon } from "@heroicons/react/20/solid";
import { ClockIcon, EnvelopeIcon, MapPinIcon, PhoneIcon } from "@heroicons/react/24/outline";
import ColorSwitcher from "@/template-kit/ColorSwitcher";
import CategorySwitcher from "@/template-kit/CategorySwitcher";
import SiteHeader from "@/template-kit/SiteHeader";
import Photo from "@/template-kit/Photo";
import MapEmbed from "@/template-kit/MapEmbed";
import Reveal from "@/template-kit/Reveal";
import SocialLinks from "@/template-kit/SocialIcons";
import BackToTop from "@/template-kit/BackToTop";
import CookiesCont from "@/template-kit/CooliesContainer";
import PriceTabs from "@/template-kit/PriceTabs";
import InquiryForm from "@/template-kit/InquiryForm";
import { restaurantPalettes } from "@/template-kit/palettes";
import TemplateCredit from "@/template-kit/TemplateCredit";

// Font is self-hosted via @fontsource (see globals.css .font-display-cormorant)
const display = { variable: "font-display-cormorant" };

export type RestaurantContent = typeof import("@/content/template.json");

type Props = {
  content: RestaurantContent;
  locale: string;
};

const infoIcons: { [key: string]: typeof ClockIcon } = {
  clock: ClockIcon,
  map: MapPinIcon,
  phone: PhoneIcon,
};

// Gallery bento for 6 images: large tile, two small, then three wide tiles
const gallerySpans = ["col-span-2 row-span-2", "", "", "col-span-2", "col-span-2", "col-span-2"];

const tel = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

function Logo({ c }: { c: RestaurantContent }) {
  return (
    <a href="#" className="flex flex-col items-start leading-none">
      <span className="font-display text-3xl font-semibold italic">{c.general.companyName}</span>
      <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.4em] text-brand">{c.general.companyTagline}</span>
    </a>
  );
}

// Small decorative divider: line · diamond · line
function Ornament({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`flex items-center gap-3 text-brand ${className}`}>
      <span className="h-px w-10 bg-current opacity-60" />
      <span className="h-2 w-2 rotate-45 border border-current" />
      <span className="h-px w-10 bg-current opacity-60" />
    </span>
  );
}

function SectionTitle({ eyebrow, title, center = false }: { eyebrow: string; title: ReactNode; center?: boolean }) {
  return (
    <div className={center ? "flex flex-col items-center text-center" : ""}>
      <p className="font-display text-xl italic text-brand sm:text-2xl">{eyebrow}</p>
      <h2 className="mt-3 text-balance font-display text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">{title}</h2>
      <Ornament className="mt-6" />
    </div>
  );
}

export default function Restaurant({ content: c, locale }: Props) {
  return (
    <ColorSwitcher palettes={restaurantPalettes} label={c.general.colorPicker}>
      <div className={`${display.variable} bg-[#15110E] text-[#F3EBDD]`}>
        <CategorySwitcher locale={locale} />
        <SiteHeader
          variant="overlayDark"
          logo={<Logo c={c} />}
          nav={c.nav}
          cta={c.cta}
          locale={locale}
          openLabel={c.general.open}
          closeLabel={c.general.close}
          fontClassName={display.variable}
          ctaClassName="rounded-none uppercase tracking-[0.2em] text-xs"
        />
        <main>
          <Hero c={c} />
          <About c={c} />
          <Dishes c={c} />
          <Menu c={c} />
          <Events c={c} />
          <Gallery c={c} />
          <Testimonials c={c} />
          <Reservation c={c} />
        </main>
        <Footer c={c} />
        <BackToTop label={c.general.backToTop} />
        <CookiesCont locale={locale} />
      </div>
    </ColorSwitcher>
  );
}

function Hero({ c }: { c: RestaurantContent }) {
  const hero = c.hero;
  return (
    <section className="relative -mt-20 flex min-h-[min(100svh,60rem)] flex-col overflow-hidden bg-black">
      <Photo src={hero.image} label={hero.imageLabel} tone="dark" priority className="absolute inset-0" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#15110E]" />
      <div className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 pb-12 pt-36 text-center">
        <div className="flex flex-col items-center motion-safe:animate-fade-up">
          <Ornament />
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.4em] text-white/80">{hero.eyebrow}</p>
          <h1 className="mt-6 font-display text-7xl font-semibold leading-[0.95] sm:text-8xl lg:text-9xl">
            {hero.titleStart} <em className="font-medium text-brand">{hero.titleHighlight}</em>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-white/75">{hero.description}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href={hero.primaryCta.url}
              className="bg-brand px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-on-brand transition hover:brightness-110"
            >
              {hero.primaryCta.title}
            </a>
            <a
              href={hero.secondaryCta.url}
              className="px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] ring-1 ring-inset ring-white/40 transition hover:bg-white hover:text-black"
            >
              {hero.secondaryCta.title}
            </a>
          </div>
        </div>
      </div>
      <dl className="relative mx-auto mb-10 grid w-full max-w-5xl gap-px border-y border-white/15 px-6 sm:grid-cols-3">
        {hero.info.map((item) => {
          const Icon = infoIcons[item.icon] ?? ClockIcon;
          return (
            <div key={item.label} className="flex items-center justify-center gap-3 py-5 text-sm">
              <Icon className="h-5 w-5 text-brand" aria-hidden="true" />
              <dt className="text-white/50">{item.label}</dt>
              <dd className="font-semibold">{item.value}</dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}

function About({ c }: { c: RestaurantContent }) {
  const about = c.about;
  return (
    <section id={about.id} className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1920px] items-center gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-8">
        <Reveal className="relative grid grid-cols-5 gap-4">
          <Photo
            src={about.image1}
            label={about.image1Label}
            tone="dark"
            className="col-span-3 aspect-[4/5]"
            sizes="(min-width: 1024px) 28vw, 60vw"
          />
          <div className="col-span-2 flex flex-col justify-end gap-4 pb-12">
            <Photo
              src={about.image2}
              label={about.image2Label}
              tone="dark"
              className="aspect-[4/5]"
              sizes="(min-width: 1024px) 18vw, 40vw"
            />
            <div className="border border-brand/40 p-5 text-center">
              <p className="font-display text-4xl font-semibold text-brand">{about.stats[0].value}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/60">{about.stats[0].label}</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <SectionTitle eyebrow={about.eyebrow} title={about.title} />
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-6 text-lg leading-8 text-white/70">
              {paragraph}
            </p>
          ))}
          <div className="mt-10 flex flex-wrap items-end gap-x-12 gap-y-6">
            <div>
              <p className="font-display text-4xl italic text-brand">{about.signature}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.25em] text-white/50">{about.signatureRole}</p>
            </div>
            <dl className="flex gap-10">
              {about.stats.slice(1).map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <dt className="order-last text-xs uppercase tracking-[0.2em] text-white/50">{stat.label}</dt>
                  <dd className="font-display text-4xl font-semibold">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Dishes({ c }: { c: RestaurantContent }) {
  const dishes = c.dishes;
  return (
    <section className="bg-[#1D1814] py-24 sm:py-32">
      <div className="mx-auto max-w-[1920px] px-6 lg:px-8">
        <Reveal>
          <SectionTitle eyebrow={dishes.eyebrow} title={dishes.title} center />
        </Reveal>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {dishes.items.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.1}>
              <article className="group text-center">
                <div className="overflow-hidden">
                  <Photo
                    src={item.image}
                    label={item.imageLabel}
                    tone="dark"
                    className="aspect-[4/5]"
                    imageClassName="transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                </div>
                <p className="mt-8 font-display text-2xl italic text-brand">{item.price}</p>
                <h3 className="mt-1 font-display text-3xl font-semibold sm:text-4xl">{item.name}</h3>
                <p className="mx-auto mt-3 max-w-xs leading-7 text-white/60">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Menu({ c }: { c: RestaurantContent }) {
  const menu = c.menu;
  return (
    <section id={menu.id} className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-[1920px] px-6 lg:px-8">
        <Reveal>
          <SectionTitle eyebrow={menu.eyebrow} title={menu.title} center />
        </Reveal>
        <Reveal delay={0.1} className="mt-14">
          <PriceTabs categories={menu.categories} label={menu.label} theme="dark" />
        </Reveal>
        <p className="mx-auto mt-14 max-w-xl text-center text-sm italic text-white/50">{menu.note}</p>
      </div>
    </section>
  );
}

function Events({ c }: { c: RestaurantContent }) {
  const events = c.events;
  return (
    <section id={events.id} className="scroll-mt-20 px-3 sm:px-6 lg:px-8">
      <div className="relative isolate mx-auto grid max-w-[1920px] overflow-hidden bg-[#1D1814] lg:grid-cols-2">
        <Photo src={events.image} label={events.imageLabel} tone="dark" className="min-h-[22rem] lg:min-h-full" sizes="(min-width: 1024px) 50vw, 100vw" />
        <Reveal className="px-6 py-16 sm:px-12 lg:py-24">
          <SectionTitle eyebrow={events.eyebrow} title={events.title} />
          <p className="mt-6 text-lg leading-8 text-white/70">{events.description}</p>
          <ul className="mt-8 space-y-3">
            {events.features.map((feature) => (
              <li key={feature} className="flex items-center gap-3">
                <CheckIcon className="h-5 w-5 flex-none text-brand" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
          <a
            href={events.cta.url}
            className="mt-10 inline-block bg-brand px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-on-brand transition hover:brightness-110"
          >
            {events.cta.title}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Gallery({ c }: { c: RestaurantContent }) {
  const gallery = c.gallery;
  return (
    <section id={gallery.id} className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-[1920px] px-6 lg:px-8">
        <Reveal>
          <SectionTitle eyebrow={gallery.eyebrow} title={gallery.title} center />
        </Reveal>
        <div className="mt-16 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-4 xl:auto-rows-[280px]">
          {gallery.images.map((item, index) => (
            <Reveal key={index} delay={(index % 4) * 0.06} className={gallerySpans[index % gallerySpans.length]}>
              <div className="group h-full overflow-hidden">
                <Photo
                  src={item.image}
                  label={item.imageLabel}
                  tone="dark"
                  className="h-full"
                  imageClassName="transition duration-700 group-hover:scale-105"
                  sizes={index === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials({ c }: { c: RestaurantContent }) {
  const testimonials = c.testimonials;
  return (
    <section className="bg-[#1D1814] py-24 sm:py-32">
      <div className="mx-auto max-w-[1920px] px-6 lg:px-8">
        <Reveal>
          <SectionTitle eyebrow={testimonials.eyebrow} title={testimonials.title} center />
        </Reveal>
        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          {testimonials.items.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.1}>
              <figure className="flex h-full flex-col items-center text-center">
                <div className="flex gap-1 text-brand" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <StarIcon key={star} className="h-4 w-4" />
                  ))}
                </div>
                <blockquote className="mt-6 flex-1 font-display text-2xl italic leading-snug sm:text-3xl">“{item.quote}”</blockquote>
                <figcaption className="mt-8">
                  <p className="text-sm font-semibold uppercase tracking-[0.25em]">{item.name}</p>
                  <p className="mt-1 text-sm text-white/50">{item.detail}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reservation({ c }: { c: RestaurantContent }) {
  const reservation = c.reservation;
  const form = reservation.form;
  const footer = c.footer;
  return (
    <section id={reservation.id} className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1920px] gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-8">
        <Reveal>
          <SectionTitle eyebrow={reservation.eyebrow} title={reservation.title} />
          <p className="mt-6 max-w-lg text-lg leading-8 text-white/70">{reservation.description}</p>

          <h3 className="mt-12 font-display text-3xl font-semibold">{reservation.hoursTitle}</h3>
          <dl className="mt-4 max-w-md divide-y divide-white/10 border-y border-white/10">
            {reservation.hours.map((item) => (
              <div key={item.day} className="flex justify-between py-3">
                <dt className="text-white/60">{item.day}</dt>
                <dd className="font-semibold">{item.time}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <p className="flex gap-3">
              <MapPinIcon className="h-6 w-6 flex-none text-brand" aria-hidden="true" />
              <span>
                <span className="block text-xs uppercase tracking-[0.2em] text-white/50">{reservation.addressLabel}</span>
                {footer.address}
              </span>
            </p>
            <p className="flex gap-3">
              <PhoneIcon className="h-6 w-6 flex-none text-brand" aria-hidden="true" />
              <span>
                <span className="block text-xs uppercase tracking-[0.2em] text-white/50">{reservation.phoneLabel}</span>
                <a href={tel(footer.phone)} className="transition hover:text-brand">
                  {footer.phone}
                </a>
              </span>
            </p>
          </div>
          <MapEmbed query={footer.address} title={reservation.mapLabel} consent={reservation.mapConsent} className="mt-10 aspect-[16/9] rounded-2xl" />
        </Reveal>
        <Reveal delay={0.1}>
          <InquiryForm
            email={footer.email}
            subject={form.subject}
            submit={form.submit}
            title={form.title}
            theme="dark"
            className="border border-white/10 bg-[#1D1814] p-6 sm:p-10 [&_h3]:text-4xl"
            inputClassName="rounded-none"
            buttonClassName="rounded-none text-xs uppercase tracking-[0.25em]"
            fields={[
              { name: "name", label: form.name, required: true },
              { name: "phone", label: form.phone, type: "tel", required: true },
              { name: "date", label: form.date, type: "date", required: true },
              { name: "time", label: form.time, type: "select", options: form.times },
              { name: "guests", label: form.guests, type: "number", required: true, wide: true },
              { name: "note", label: form.note, type: "textarea" },
            ]}
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer({ c }: { c: RestaurantContent }) {
  const footer = c.footer;
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 bg-black/40 text-white/60">
      <div className="mx-auto flex max-w-[1920px] flex-col items-center px-6 py-20 text-center lg:px-8">
        <div className="text-[#F3EBDD]">
          <Logo c={c} />
        </div>
        <p className="mt-6 max-w-md text-sm leading-6">{footer.description}</p>
        <Ornament className="mt-8" />
        <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.2em]">
          {c.nav.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="transition hover:text-brand">
                {item.title}
              </a>
            </li>
          ))}
        </ul>
        <ul className="mt-10 flex flex-col gap-3 text-sm sm:flex-row sm:gap-8">
          <li className="flex items-center justify-center gap-2">
            <MapPinIcon className="h-4 w-4 text-brand" aria-hidden="true" />
            {footer.address}
          </li>
          <li className="flex items-center justify-center gap-2">
            <PhoneIcon className="h-4 w-4 text-brand" aria-hidden="true" />
            <a href={tel(footer.phone)} className="transition hover:text-white">
              {footer.phone}
            </a>
          </li>
          <li className="flex items-center justify-center gap-2">
            <EnvelopeIcon className="h-4 w-4 text-brand" aria-hidden="true" />
            <a href={`mailto:${footer.email}`} className="transition hover:text-white">
              {footer.email}
            </a>
          </li>
        </ul>
        <SocialLinks
          items={footer.social}
          className="mt-8 flex gap-3"
          linkClassName="grid h-10 w-10 place-items-center rounded-full ring-1 ring-white/15 transition hover:bg-brand hover:text-on-brand hover:ring-brand"
        />
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-[1920px] px-6 py-8 text-center text-xs lg:px-8">
          &copy; {year} {c.general.copyright}<TemplateCredit />
        </p>
      </div>
    </footer>
  );
}
