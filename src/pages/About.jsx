import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { church, coreValues, beliefs, leaders, history } from "../data/church";
import { Container, PageHero, Photo, PhotoSlot } from "../components/ui";

export default function About() {
  return (
    <>
      <PageHero
        title={<>A church for <span className="accent text-oxblood">all</span> nations, on Thomaston Avenue since 1987</>}
        intro="House of Prayer is an Assemblies of God church in Waterbury, Connecticut. It began in 1979 and has been led by Rev. James and Verna Lilley since 1998."
        photo="room-from-balcony"
        photoAlt="The congregation and choir worshiping, seen from the back of the sanctuary"
        photoPos="50% 40%"
      />

      {/* Story: timeline beside a tall photo */}
      <section className="bg-white py-24 md:py-32">
        <Container>
          <div className="grid lg:grid-cols-12 gap-y-12 lg:gap-x-16">
            <div className="lg:col-span-5">
              <h2 className="h-sec text-[36px] sm:text-[48px]">Our story</h2>
              <p className="lede mt-6">
                Our name comes from Mark 11:17. We take it literally: people from many countries worship here side by side every Sunday,
                and prayer is the first thing we do.
              </p>
              <Photo name="crowd-hands-raised" alt="Families worshiping together, a grandmother holding a baby with her hand raised" className="aspect-[4/5] mt-10 hidden lg:block" pos="40% 50%" />
            </div>
            <ol className="lg:col-span-7 border-t-2 border-ink">
              {history.map((h) => (
                <li key={h.year} className="grid grid-cols-[5.5rem_1fr] md:grid-cols-[8rem_1fr] gap-6 py-7 border-b border-ink/10">
                  <span className="h-sec text-[34px] md:text-[44px] text-oxblood leading-none">{h.year}</span>
                  <span className="text-[18px] leading-[1.65]">{h.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Lead pastors: portrait + letter */}
      <section className="bg-cream py-24 md:py-32">
        <Container>
          <div className="grid lg:grid-cols-12 gap-y-12 lg:gap-x-16 items-start">
            <div className="lg:col-span-6">
              <PhotoSlot label="A warm portrait of Pastor James and Pastor Verna Lilley together" className="aspect-[4/5]" />
            </div>
            <div className="lg:col-span-6">
              <h2 className="h-sec text-[36px] sm:text-[48px]">Our lead pastors</h2>
              <p className="mt-3 text-[17px] text-stone-600">{leaders.map((l) => l.name).join(" and ")}</p>
              <div className="mt-8 bg-white p-8 sm:p-10 relative">
                <span className="absolute -top-3 left-8 bg-oxblood text-white text-[11px] font-bold uppercase tracking-[0.14em] px-2.5 py-1">Draft for Pastor James to edit</span>
                <div className="serif text-[20px] leading-[1.65] text-ink-soft space-y-5">
                  <p>Welcome to House of Prayer.</p>
                  <p>
                    Verna and I came to Waterbury in 1998, and we've watched God bring people here from every corner of the world.
                    Whatever brought you to this page, we'd love to meet you, pray with you and help you take your next step with Jesus.
                  </p>
                  <p>There's a seat saved for you this Sunday.</p>
                </div>
                <p className="mt-8 serif italic text-[34px] text-ink leading-none">James Lilley</p>
                <p className="mt-2 text-[14px] text-stone-500">Senior Pastor</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Team */}
      <section className="bg-white py-24 md:py-32">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <h2 className="h-sec text-[36px] sm:text-[48px]">The people who serve with them</h2>
            <p className="text-[17px] text-stone-600 max-w-[26rem]">Pastors, ministry leaders and the church office team.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {["Pastoral team member", "Ministry leader", "Ministry leader", "Church office"].map((r, i) => (
              <div key={i}>
                <PhotoSlot label={`Headshot: ${r}`} className="aspect-[4/5]" />
                <p className="mt-4 font-semibold text-[17px]">Name to add</p>
                <p className="text-[15px] text-stone-500">{r}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Values: one dark band for rhythm */}
      <section className="bg-ink-night text-white py-24 md:py-32">
        <Container>
          <div className="grid lg:grid-cols-12 gap-y-12 lg:gap-x-16">
            <div className="lg:col-span-4">
              <h2 className="h-sec text-[36px] sm:text-[48px]">Seven things we hold to</h2>
              <p className="mt-6 text-[18px] leading-[1.7] text-white/70">Our core values shape how we worship, serve and live as one family. Prayer comes first.</p>
            </div>
            <ol className="lg:col-span-8 grid sm:grid-cols-2 gap-x-10">
              {coreValues.map((v, i) => (
                <li key={v.title} className="py-6 border-t border-white/15">
                  <p className="flex items-baseline gap-4">
                    <span className="serif italic text-[22px] text-[#E0405E]">{i + 1}</span>
                    <span className="h-sec text-[24px]">{v.title}</span>
                  </p>
                  <p className="mt-2 pl-9 text-[17px] leading-[1.6] text-white/70">{v.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Beliefs */}
      <section className="bg-white py-24 md:py-32">
        <Container>
          <div className="grid lg:grid-cols-12 gap-y-12 lg:gap-x-16">
            <div className="lg:col-span-5">
              <h2 className="h-sec text-[36px] sm:text-[48px]">What we believe</h2>
              <p className="lede mt-6">As an {church.denomination} church, we hold to its 16 Fundamental Truths. Here they are in short.</p>
              <a href="https://ag.org/Beliefs/Statement-of-Fundamental-Truths" target="_blank" rel="noopener noreferrer" className="link-cta mt-8">
                Read the full statement <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
            <dl className="lg:col-span-7 grid sm:grid-cols-2 gap-x-10 gap-y-8">
              {beliefs.map((b) => (
                <div key={b.title}>
                  <dt className="h-sec text-[22px]">{b.title}</dt>
                  <dd className="mt-2 text-[17px] leading-[1.65] text-stone-600">{b.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* Testimonials + In memory */}
      <section className="bg-cream py-24 md:py-32">
        <Container>
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 bg-white p-8 sm:p-10">
              <h2 className="h-sec text-[30px] sm:text-[36px]">Stories from our church family</h2>
              <div className="mt-6 border-2 border-dashed border-ink/20 p-6 text-[16px] text-stone-600">
                <p className="font-semibold text-ink">Testimonials to collect</p>
                <p className="mt-2">Two or three short stories from members, in their own words, with their first name and a photo. We'll place them here once they're gathered.</p>
              </div>
            </div>
            <div className="lg:col-span-5 bg-white p-8 sm:p-10">
              <h2 className="h-sec text-[30px] sm:text-[36px]">In loving memory</h2>
              <p className="mt-4 text-[17px] leading-[1.65] text-stone-600">
                We remember the members of our church family who have gone home to be with the Lord.
              </p>
              <div className="mt-6 border-2 border-dashed border-ink/20 p-6 text-[16px] text-stone-600">Names, years and photos to add from the church office.</div>
            </div>
          </div>
          <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4">
            <p className="serif text-[26px]">Come and see for yourself.</p>
            <Link to="/plan-your-visit" className="btn-red">Plan your visit <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </Container>
      </section>
    </>
  );
}
