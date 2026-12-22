import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { church, ministries } from "../data/church";
import { Container, PageHero, Photo, PhotoSlot } from "../components/ui";

// Card sizes vary so the page isn't a grid of identical boxes.
const layout = {
  Worship: "lg:col-span-8",
  Prayer: "lg:col-span-4",
  "Bread of Life": "lg:col-span-8",
  "Women's Ministry": "lg:col-span-4",
  "Men's Ministry": "lg:col-span-4",
  Family: "lg:col-span-4",
};

function Ministry({ m }) {
  const big = m.name === "Worship";
  const href = m.link || null;
  const contact = `mailto:${church.email}?subject=${encodeURIComponent(m.name)}`;
  return (
    <article className={`group flex flex-col bg-white ${layout[m.name] || "lg:col-span-4"}`}>
      {m.photo ? (
        <Photo name={m.photo} alt={`${m.name} at House of Prayer`} className={big ? "aspect-[16/10]" : m.name === "Prayer" ? "aspect-[4/3] lg:aspect-[4/5]" : "aspect-[4/3]"} imgClass="transition-transform duration-700 group-hover:scale-[1.03]" />
      ) : (
        <PhotoSlot label={`${m.name}: a photo of this ministry in action`} className={m.name === "Bread of Life" ? "aspect-[4/3] lg:aspect-[16/7]" : "aspect-[4/3]"} />
      )}
      <div className="p-6 sm:p-7 flex-1 flex flex-col">
        <h2 className={`h-sec ${big ? "text-[34px]" : "text-[26px]"}`}>{m.name}</h2>
        <p className="mt-3 text-[17px] leading-[1.65] text-stone-600 flex-1">{m.text}</p>
        <p className="mt-5 text-[15px]"><span className="font-semibold">When: </span><span className="text-stone-600">{m.when || "Call the church office for times"}</span></p>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">
          {href && <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-oxblood hover:underline underline-offset-4">Learn more <ArrowUpRight className="w-4 h-4" /></a>}
          <a href={contact} className="inline-flex items-center gap-1 hover:text-oxblood">Contact <ArrowRight className="w-4 h-4" /></a>
        </div>
      </div>
    </article>
  );
}

export default function Ministries() {
  return (
    <>
      <PageHero
        title={<>Ten ways to grow, serve and <span className="accent text-oxblood">belong</span></>}
        intro="From the prayer center to the food pantry, there's a ministry meeting most days of the week. Pick one and come once; the people there will take it from there."
        photo="singer-red-blazer"
        photoAlt="A worship leader in a red blazer singing with the team behind her"
        photoPos="50% 30%"
      />

      <section className="bg-cream pb-24 md:pb-32">
        <Container>
          <div className="grid lg:grid-cols-12 gap-5">
            {ministries.map((m) => <Ministry key={m.name} m={m} />)}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 md:py-28">
        <Container>
          <div className="grid lg:grid-cols-12 gap-y-8 lg:gap-x-16 items-center">
            <h2 className="lg:col-span-6 serif text-[34px] sm:text-[44px] leading-[1.12] tracking-[-0.02em]">
              Not sure where you fit? Ask a greeter on Sunday and they'll <span className="accent text-oxblood">introduce</span> you.
            </h2>
            <div className="lg:col-span-5 lg:col-start-8 flex flex-wrap gap-3">
              <Link to="/plan-your-visit" className="btn-red">Plan your visit</Link>
              <a href={church.phoneHref} className="btn-ghost">Call {church.phone}</a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
