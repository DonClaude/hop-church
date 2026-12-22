import { Link } from "react-router-dom";
import { events, weekly } from "../data/church";
import { Container, PageHero, Photo } from "../components/ui";
import { formatDate } from "../lib/dates";

export default function Events() {
  const upcoming = events
    .filter((e) => new Date(e.date + "T23:59:59") >= new Date())
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <>
      <PageHero
        title={<>What's <span className="accent text-oxblood">happening</span> at House of Prayer</>}
        intro="Holiday services, gatherings and special Sundays. Everyone is welcome at every event."
        photo="choir-christmas-wide"
        photoAlt="The choir and congregation celebrating at a Christmas service"
        photoPos="50% 50%"
      />

      <section className="bg-white py-24 md:py-32">
        <Container>
          <div className="grid lg:grid-cols-12 gap-y-10 lg:gap-x-16">
            <h2 className="lg:col-span-4 h-sec text-[36px] sm:text-[48px]">Coming up</h2>
            <div className="lg:col-span-8 border-t-2 border-ink">
              {upcoming.length === 0 && (
                <p className="py-8 text-[18px] leading-[1.7] text-stone-600">
                  New events are posted here as soon as they're planned. In the meantime, we meet every Sunday at 9:00 and 11:15 AM.
                </p>
              )}
              {upcoming.map((e) => {
                const d = formatDate(e.date);
                return (
                  <article key={e.title + e.date} className="py-8 border-b border-ink/10 grid grid-cols-[5rem_1fr] sm:grid-cols-[7rem_1fr] gap-6">
                    <p className="leading-none">
                      <span className="block text-[13px] font-bold tracking-[0.12em] text-oxblood">{d.month}</span>
                      <span className="h-sec text-[52px]">{d.day}</span>
                    </p>
                    <div>
                      <h3 className="h-sec text-[28px]">{e.title}</h3>
                      <p className="mt-1 text-[16px] font-semibold">{d.weekday} · {e.time}</p>
                      <p className="mt-3 text-[18px] leading-[1.65] text-stone-600">{e.text}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <Container>
          <div className="grid lg:grid-cols-12 gap-y-10 lg:gap-x-16 items-center">
            <Photo name="tambourine-joy" alt="A woman dancing with a tambourine during worship" className="lg:col-span-5 aspect-[4/5]" pos="50% 30%" />
            <div className="lg:col-span-6 lg:col-start-7">
              <h2 className="h-sec text-[36px] sm:text-[48px]">Every week</h2>
              <dl className="mt-8 border-t-2 border-ink">
                {weekly.map((row) => (
                  <div key={row.day + row.time} className="grid grid-cols-[6rem_6rem_1fr] gap-4 py-5 border-b border-ink/10 text-[18px]">
                    <dt className="font-semibold">{row.day}</dt>
                    <dd className="text-oxblood font-semibold tabular-nums whitespace-nowrap">{row.time}</dd>
                    <dd>{row.title}</dd>
                  </div>
                ))}
              </dl>
              <Link to="/plan-your-visit" className="btn-red mt-10">Plan your visit</Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
