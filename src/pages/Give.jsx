import { ArrowUpRight } from "lucide-react";
import { church } from "../data/church";
import { Container, PageHero, Photo, PhotoSlot } from "../components/ui";

const impact = [
  { figure: "10 million", label: "pounds of food given to Waterbury families through our compassion ministry and the Bread of Life pantry" },
  { figure: "Alpha", label: "Ministries, a Christ-centered home helping men and women find freedom from addiction" },
  { figure: "Missions", label: "support for the work of the Gospel across the nations" },
];

export default function Give() {
  return (
    <>
      <PageHero
        title={<>Your gift keeps the doors open and the pantry <span className="accent text-oxblood">full</span></>}
        intro="Gifts pay for Sunday ministry, the Bread of Life food pantry, Alpha Ministries and missions around the world."
        photo="crowd-hands-raised"
        photoAlt="Families worshiping together with their hands raised"
        photoPos="45% 45%"
      />

      {/* Online giving */}
      <section className="bg-white py-24 md:py-32">
        <Container>
          <div className="grid lg:grid-cols-12 gap-y-12 lg:gap-x-16">
            <div className="lg:col-span-5">
              <h2 className="h-sec text-[36px] sm:text-[48px]">Give online</h2>
              <p className="lede mt-6">Give once or set up a recurring gift. Giving is handled securely by Pushpay.</p>
              {church.givingUrl && (
                <a href={church.givingUrl} target="_blank" rel="noopener noreferrer" className="btn-red mt-8">Open giving page <ArrowUpRight className="w-4 h-4" /></a>
              )}
            </div>
            <div className="lg:col-span-7">
              {/* CONFIRM: paste the Pushpay Embedded Giving code here once the church sends it. */}
              <div className="border-2 border-dashed border-ink/20 bg-cream min-h-[420px] flex flex-col items-center justify-center text-center p-8">
                <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-stone-500">Pushpay giving form goes here</p>
                <p className="mt-3 text-[16px] text-stone-600 max-w-[24rem]">Waiting on the Embedded Giving code from the church office.</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Other ways */}
      <section className="bg-cream py-24 md:py-32">
        <Container>
          <h2 className="h-sec text-[36px] sm:text-[48px]">Other ways to give</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-5">
            <div className="bg-white p-7"><h3 className="h-sec text-[24px]">On Sunday</h3><p className="mt-3 text-[17px] leading-[1.65] text-stone-600">During the 9:00 or 11:15 AM service at {church.mainAddress.line1}.</p></div>
            <div className="bg-white p-7"><h3 className="h-sec text-[24px]">By mail</h3><p className="mt-3 text-[17px] leading-[1.65] text-stone-600">Send a check to House of Prayer Church, 1263 Thomaston Avenue, Waterbury, CT 06704.</p></div>
            <div className="bg-white p-7"><h3 className="h-sec text-[24px]">Questions</h3><p className="mt-3 text-[17px] leading-[1.65] text-stone-600">Call the church office at <a href={church.phoneHref} className="font-semibold text-ink underline underline-offset-4">{church.phone}</a>, Tuesday to Thursday.</p></div>
          </div>
        </Container>
      </section>

      {/* Where it goes (dark band) */}
      <section className="bg-ink-night text-white">
        <div className="grid lg:grid-cols-2">
          <div className="px-5 sm:px-8 lg:px-16 py-20 lg:py-28">
            <h2 className="h-sec text-[36px] sm:text-[48px]">Where your gift goes</h2>
            <dl className="mt-10 space-y-8">
              {impact.map((i) => (
                <div key={i.figure} className="border-t border-white/15 pt-6">
                  <dt className="h-sec text-[44px] sm:text-[56px] text-[#E0405E] leading-none">{i.figure}</dt>
                  <dd className="mt-3 text-[18px] leading-[1.6] text-white/75 max-w-[30rem]">{i.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <PhotoSlot dark label="Bread of Life volunteers packing groceries" className="min-h-[420px]" />
        </div>
      </section>

      <section className="bg-white py-24 md:py-28">
        <Container>
          <blockquote className="max-w-[52rem]">
            <p className="serif italic text-[28px] sm:text-[40px] leading-[1.25] text-ink-soft">
              “Every man according as he purposeth in his heart, so let him give; not grudgingly, or of necessity: for God loveth a cheerful giver.”
            </p>
            <footer className="mt-5 text-[14px] font-semibold tracking-[0.14em] uppercase text-stone-500">2 Corinthians 9:7</footer>
          </blockquote>
        </Container>
      </section>
    </>
  );
}
