import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { church, events } from "../data/church";
import { Container, EASE, Photo, PhotoSlot, reveal } from "../components/ui";
import { formatDate } from "../lib/dates";
import HeroVideo from "../components/HeroVideo";
import { HeroButtons, InfoStrip } from "../components/home/HeroParts";

const firstSunday = [
  { step: "Arrive", text: "Park in the lot and come in through the main entrance. A greeter will meet you at the door and help you find a seat." },
  { step: "Worship", text: "The service opens with worship led by the HOP Worship Team." },
  { step: "The Word", text: "A message from the Bible, taught by one of our pastors." },
  { step: "Prayer", text: "The prayer team is at the front after every service if you'd like someone to pray with you." },
];

export default function Home() {
  const upcoming = events.filter((e) => new Date(e.date + "T23:59:59") >= new Date()).slice(0, 3);

  return (
    <div className="bg-white text-ink">
      {/* ── Hero ── */}
      <section className="relative h-[100svh] min-h-[600px] flex flex-col overflow-hidden bg-ink-night text-white">
        <HeroVideo />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent" />
        <div className="relative flex-1 flex flex-col justify-center px-5 sm:px-8 lg:px-12 pt-[120px] pb-8">
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            className="headline text-[64px] sm:text-[110px] lg:text-[clamp(120px,10.5vw,180px)]">
            <span className="sr-only">House of Prayer Church, Waterbury, Connecticut: </span>
            <span aria-hidden="true">House of Prayer</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.4, ease: EASE }}
            className="serif mt-6 text-[30px] sm:text-[44px] lg:text-[54px] leading-[1.1] tracking-[-0.02em] max-w-[44rem]">
            A church for <span className="accent text-[#E0405E]">all</span> nations, going to <span className="accent text-[#E0405E]">all</span> the nations.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.6, ease: EASE }}
            className="mt-9"><HeroButtons /></motion.div>
        </div>
        <div className="relative bg-black/55 backdrop-blur-sm border-t border-white/10">
          <div className="px-5 sm:px-8 lg:px-12 py-5 pr-16 flex items-center"><InfoStrip /></div>
        </div>
      </section>

      {/* ── Who we are ── */}
      <section className="bg-cream py-24 md:py-32">
        <Container>
          <div className="grid lg:grid-cols-12 gap-y-12 lg:gap-x-16 items-center">
            <div className="lg:col-span-5">
              <h2 className="serif text-[34px] sm:text-[44px] lg:text-[52px] leading-[1.12] tracking-[-0.02em] text-ink">
                A family from many nations, gathered in Waterbury to <span className="accent text-oxblood">pray.</span>
              </h2>
              <p className="lede mt-8 max-w-[32rem]">
                House of Prayer has been part of this city since 1979. Today people from dozens of countries worship here side by side,
                and prayer is still where everything starts. Our goal is a prayer center that never goes quiet: 24 hours a day, every day of the year.
              </p>
              <div className="mt-9 flex flex-wrap gap-x-8 gap-y-4 items-center">
                <Link to="/about" className="link-cta">Our story <ArrowRight className="w-4 h-4" /></Link>
                <span className="text-[15px] text-stone-500">Assemblies of God</span>
              </div>
            </div>
            <div className="lg:col-span-7">
              <Photo name="praying-man-crowd" alt="A man prays with folded hands while the congregation around him worships" className="aspect-[4/3]" pos="45% 40%" />
            </div>
          </div>
        </Container>
      </section>

      {/* ── Service times and map ── */}
      <section className="bg-white py-24 md:py-32">
        <Container>
          <div className="grid lg:grid-cols-12 gap-y-12 lg:gap-x-16">
            <div className="lg:col-span-5">
              <h2 className="h-sec text-[40px] sm:text-[52px]">Join us on Sunday</h2>
              <dl className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
                {church.services.map((s) => (
                  <div key={s.time} className="py-6 flex items-baseline justify-between gap-6">
                    <dt className="h-sec text-[44px] sm:text-[56px] leading-none">{s.time.replace(" AM", "")}<span className="text-[0.4em] ml-1 font-semibold">AM</span></dt>
                    <dd className="text-right text-[17px]"><span className="font-semibold block">{s.name}</span>{s.note && <span className="text-stone-500">{s.note}</span>}</dd>
                  </div>
                ))}
              </dl>
              <address className="not-italic mt-8 text-[18px] leading-[1.6]">
                <span className="font-semibold">{church.mainAddress.line1}</span><br />{church.mainAddress.line2}
              </address>
              <p className="mt-3 text-[16px] text-stone-500">Park in the church lot and come in through the main entrance.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={church.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-ink">Get directions <ArrowUpRight className="w-4 h-4" /></a>
                <Link to="/plan-your-visit" className="btn-ghost">Plan your visit</Link>
              </div>
            </div>
            <div className="lg:col-span-7 min-h-[360px] bg-cream-deep">
              <iframe title="Map to House of Prayer Church, 1245 Thomaston Avenue, Waterbury" src={church.mapEmbed} loading="lazy"
                referrerPolicy="no-referrer-when-downgrade" className="w-full h-full min-h-[360px] border-0 grayscale-[35%]" />
            </div>
          </div>
        </Container>
      </section>

      {/* ── Your first Sunday ── */}
      <section className="bg-cream pb-24 md:pb-32">
        <Photo name="worship-standing" alt="People standing in worship during a Sunday service" className="h-[52vh] min-h-[340px] max-h-[620px]" pos="50% 35%" />
        <Container>
          <div className="relative -mt-20 md:-mt-28 bg-white p-8 sm:p-12 lg:p-16">
            <div className="grid lg:grid-cols-12 gap-y-10 lg:gap-x-12">
              <div className="lg:col-span-4">
                <h2 className="h-sec text-[40px] sm:text-[52px]">Your first <span className="accent text-oxblood">Sunday</span></h2>
                <p className="lede mt-6">Come as you are. Some people wear suits and others wear jeans, and everyone is welcome.</p>
                <Link to="/plan-your-visit" className="btn-red mt-8">Plan your visit <ArrowRight className="w-4 h-4" /></Link>
              </div>
              <ol className="lg:col-span-8 grid sm:grid-cols-2 gap-x-10 gap-y-10">
                {firstSunday.map((s, i) => (
                  <li key={s.step} className="border-t-2 border-ink pt-5">
                    <span className="serif text-[15px] text-oxblood">Step {i + 1}</span>
                    <h3 className="h-sec text-[26px] mt-1">{s.step}</h3>
                    <p className="mt-3 text-[17px] leading-[1.65] text-stone-600">{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Latest message (dark) ── */}
      <section className="bg-ink-night text-white py-24 md:py-32">
        <Container>
          <div className="grid lg:grid-cols-12 gap-y-10 lg:gap-x-14 items-center">
            <a href={church.social.youtube} target="_blank" rel="noopener noreferrer" className="group lg:col-span-7 block relative">
              <Photo name="pastor-speaking" alt="Pastor speaking to the congregation" className="aspect-[16/10]" imgClass="transition-transform duration-700 group-hover:scale-[1.03]" pos="60% 40%" />
              <span className="absolute left-6 bottom-6 w-[72px] h-[72px] bg-oxblood flex items-center justify-center transition-colors group-hover:bg-oxblood-deep">
                <Play className="w-7 h-7 fill-white text-white ml-1" aria-hidden="true" />
              </span>
            </a>
            <div className="lg:col-span-5">
              <p className="text-[14px] font-semibold text-white/60">Live every Sunday at 9:00 AM</p>
              <h2 className="h-sec text-[40px] sm:text-[52px] mt-3">Can't make it in? <span className="accent text-[#E0405E]">Watch</span> with us.</h2>
              <p className="mt-6 text-[18px] leading-[1.7] text-white/75">The first service streams on YouTube and Facebook. Past messages are on our YouTube channel whenever you need them.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/watch" className="btn-red">Watch live</Link>
                <a href={church.social.youtube} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">Past messages</a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Ministries ── */}
      <section className="bg-white py-24 md:py-32">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <h2 className="h-sec text-[40px] sm:text-[52px] max-w-[40rem]">There's a place for you to <span className="accent text-oxblood">belong</span></h2>
            <Link to="/ministries" className="link-cta">All ministries <ArrowRight className="w-4 h-4" /></Link>
          </div>
          <div className="grid lg:grid-cols-12 gap-5">
            <Link to="/ministries" className="group lg:col-span-7 lg:row-span-2 relative block text-white min-h-[420px]">
              <Photo name="choir-dancers-wide" alt="The worship team, choir and dancers leading a Christmas service" className="absolute inset-0" imgClass="transition-transform duration-700 group-hover:scale-[1.03]" pos="50% 45%" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <div className="absolute bottom-0 p-7 sm:p-9">
                <h3 className="h-sec text-[32px] sm:text-[40px]">Worship</h3>
                <p className="mt-2 text-[17px] text-white/85 max-w-[30rem]">Vocalists, musicians, dancers and a production team who lead us every Sunday.</p>
              </div>
            </Link>
            <Link to="/ministries" className="group lg:col-span-5 relative block text-white min-h-[300px]">
              <Photo name="prayer-circle" alt="Church members laying hands on people and praying for them at the altar" className="absolute inset-0" imgClass="transition-transform duration-700 group-hover:scale-[1.03]" pos="55% 50%" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
              <div className="absolute bottom-0 p-7">
                <h3 className="h-sec text-[30px]">Prayer</h3>
                <p className="mt-1 text-[16px] text-white/85">The prayer team is at the altar after every service.</p>
              </div>
            </Link>
            <div className="lg:col-span-5 bg-cream p-7 sm:p-9 flex flex-col justify-between gap-8">
              <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-[17px]">
                {["Men's Ministry", "Women's Ministry", "Family", "Singles", "Equipping", "Missions", "Alpha Ministries", "Bread of Life"].map((n) => (
                  <li key={n}><Link to="/ministries" className="hover:text-oxblood transition-colors">{n}</Link></li>
                ))}
              </ul>
              <p className="text-[15px] text-stone-500">Ten ministries meet through the week, from Bible study to the food pantry.</p>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Bread of Life ── */}
      <section className="bg-cream py-24 md:py-32">
        <Container>
          <div className="grid lg:grid-cols-12 gap-y-12 lg:gap-x-16 items-center">
            <PhotoSlot label="Bread of Life volunteers handing out groceries" className="lg:col-span-6 aspect-[4/3] order-2 lg:order-1" />
            <div className="lg:col-span-6 order-1 lg:order-2">
              <p className="h-sec text-[72px] sm:text-[104px] leading-[0.9] text-oxblood">10 million</p>
              <h2 className="h-sec text-[30px] sm:text-[36px] mt-3">pounds of food given to our neighbors</h2>
              <p className="lede mt-6 max-w-[34rem]">
                That's how much our compassion ministry has given out in Waterbury, much of it through the Bread of Life food pantry at 1333 Thomaston Avenue.
              </p>
              <Link to="/give" className="link-cta mt-8">Where your gift goes <ArrowRight className="w-4 h-4" /></Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Events ── */}
      <section className="bg-white py-24 md:py-32">
        <Container>
          <div className="grid lg:grid-cols-12 gap-y-10 lg:gap-x-16">
            <div className="lg:col-span-4">
              <h2 className="h-sec text-[40px] sm:text-[52px]">What's coming up</h2>
              <Link to="/events" className="link-cta mt-8">All events <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <div className="lg:col-span-8 border-t-2 border-ink">
              {upcoming.length ? upcoming.map((e) => {
                const d = formatDate(e.date);
                return (
                  <div key={e.title + e.date} className="py-6 border-b border-ink/10 grid grid-cols-[4.5rem_1fr] sm:grid-cols-[6rem_1fr_auto] gap-x-6 gap-y-1 items-baseline">
                    <p><span className="block text-[13px] font-bold tracking-[0.12em] text-oxblood">{d.month}</span><span className="h-sec text-[40px] leading-none">{d.day}</span></p>
                    <div><h3 className="h-sec text-[24px]">{e.title}</h3><p className="mt-1 text-[17px] text-stone-600">{e.text}</p></div>
                    <p className="col-start-2 sm:col-start-auto text-[15px] text-stone-500">{e.time}</p>
                  </div>
                );
              }) : (
                <p className="py-8 text-[18px] text-stone-600">New events are posted here as soon as they're planned. Sunday services are every week at 9:00 and 11:15 AM.</p>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* ── Prayer request ── */}
      <section className="bg-cream">
        <div className="grid lg:grid-cols-2">
          <Photo name="hands-lifted" alt="Two hands lifted in worship under the stage lights" className="aspect-[4/3] lg:aspect-auto lg:min-h-[560px]" pos="50% 30%" />
          <div className="px-5 sm:px-8 lg:px-16 py-16 lg:py-24 flex flex-col justify-center">
            <h2 className="h-sec text-[40px] sm:text-[52px]">How can we pray for <span className="accent text-oxblood">you?</span></h2>
            <p className="lede mt-6 max-w-[30rem]">Send us a request. Our prayer team will pray for you by name this week, and we keep every request private.</p>
            <div className="mt-8"><Link to="/contact#prayer" className="btn-red">Send a prayer request</Link></div>
          </div>
        </div>
      </section>

      {/* ── Mark 11:17 ── */}
      <section className="relative bg-ink-night text-white overflow-hidden">
        <motion.div initial={{ scale: 1.08 }} whileInView={{ scale: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1.8, ease: EASE }}>
          <Photo name="room-from-balcony" alt="The whole congregation worshiping, seen from the back of the sanctuary" className="h-[90vh] min-h-[560px] max-h-[900px]" pos="50% 60%" />
        </motion.div>
        <div className="absolute inset-0 bg-black/60" />
        <Container className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <motion.blockquote {...reveal(0.2)} className="max-w-[56rem]">
            <p className="serif italic text-[34px] sm:text-[52px] lg:text-[64px] leading-[1.1] tracking-[-0.02em]">
              “My house shall be called a house of prayer for <span className="text-[#E0405E]">all nations.</span>”
            </p>
            <footer className="mt-6 text-[15px] font-semibold tracking-[0.14em] uppercase text-white/70">Mark 11:17</footer>
          </motion.blockquote>
        </Container>
      </section>
    </div>
  );
}
