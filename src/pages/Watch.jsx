import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Play } from "lucide-react";
import { church } from "../data/church";
import { Container, PageHero, Photo } from "../components/ui";

// True on Sundays from 8:55 to 11:00 AM Eastern, when the first service is streaming.
function useLiveNow() {
  const [live, setLive] = useState(false);
  useEffect(() => {
    const check = () => {
      const et = new Date(new Date().toLocaleString("en-US", { timeZone: "America/New_York" }));
      const mins = et.getHours() * 60 + et.getMinutes();
      setLive(et.getDay() === 0 && mins >= 535 && mins <= 660);
    };
    check();
    const t = setInterval(check, 60000);
    return () => clearInterval(t);
  }, []);
  return live;
}

export default function Watch() {
  const live = useLiveNow();
  return (
    <>
      <PageHero
        title={<>Worship with us from <span className="accent text-oxblood">anywhere</span></>}
        intro="The 9:00 AM service streams live every Sunday on YouTube and Facebook. Past messages stay on our YouTube channel."
      >
        <a href={church.social.youtube} target="_blank" rel="noopener noreferrer" className="btn-red">Watch on YouTube <ArrowUpRight className="w-4 h-4" /></a>
        <a href={church.social.facebook} target="_blank" rel="noopener noreferrer" className="btn-ghost">Watch on Facebook</a>
      </PageHero>

      <section className="bg-cream pb-24 md:pb-32">
        <Container>
          {/* CONFIRM: swap for the YouTube live embed once we have the channel ID:
              https://www.youtube.com/embed/live_stream?channel=CHANNEL_ID */}
          <a href={church.social.youtube} target="_blank" rel="noopener noreferrer" className="group block relative text-white">
            <Photo name="pastor-worship-choir" alt="Pastor worshiping in front of the choir at a Christmas service" className="aspect-[16/9]" pos="50% 40%" imgClass="transition-transform duration-700 group-hover:scale-[1.02]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <span className={`absolute top-5 left-5 inline-flex items-center gap-2 px-3 py-1.5 text-[13px] font-bold uppercase tracking-[0.1em] ${live ? "bg-oxblood" : "bg-black/60"}`}>
              <span className={`w-2 h-2 rounded-full ${live ? "bg-white animate-pulse" : "bg-white/60"}`} aria-hidden="true" />
              {live ? "Live now" : "Live Sundays at 9:00 AM"}
            </span>
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="w-20 h-20 sm:w-24 sm:h-24 bg-oxblood flex items-center justify-center transition-colors group-hover:bg-oxblood-deep">
                <Play className="w-9 h-9 fill-white text-white ml-1" aria-hidden="true" />
              </span>
            </span>
            <p className="absolute left-6 bottom-6 sm:left-10 sm:bottom-9 h-sec text-[28px] sm:text-[40px]">{live ? "We're live. Join in." : "Watch on YouTube"}</p>
          </a>
        </Container>
      </section>

      <section className="bg-white py-24 md:py-32">
        <Container>
          <div className="grid lg:grid-cols-12 gap-y-10 lg:gap-x-16 items-center">
            <div className="lg:col-span-5">
              <h2 className="h-sec text-[36px] sm:text-[48px]">Past messages</h2>
              <p className="lede mt-6">Missed a Sunday, or want to hear one again? Every message is on our YouTube channel.</p>
              <a href={church.social.youtube} target="_blank" rel="noopener noreferrer" className="btn-ink mt-8">Browse messages <ArrowUpRight className="w-4 h-4" /></a>
            </div>
            <div className="lg:col-span-7 grid grid-cols-2 gap-5">
              <Photo name="pastor-speaking" alt="Pastor speaking to the congregation" className="aspect-[4/5]" pos="62% 40%" />
              <Photo name="guest-orange-cap" alt="A speaker preaching with a microphone" className="aspect-[4/5] mt-12" pos="50% 30%" />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-cream py-20 md:py-24">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-6">
            <p className="serif text-[30px] sm:text-[38px] leading-tight max-w-[36rem]">Even better in person. Services are at 9:00 and 11:15 AM.</p>
            <Link to="/plan-your-visit" className="btn-red">Plan your visit</Link>
          </div>
        </Container>
      </section>
    </>
  );
}
