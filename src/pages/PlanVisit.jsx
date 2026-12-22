import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Plus, Minus } from "lucide-react";
import { church } from "../data/church";
import { Container, PageHero, Photo, PhotoSlot } from "../components/ui";
import { sendForm } from "../lib/forms";

// CONFIRM with the church office: kids/youth details and accessibility answers.
const faqs = [
  { q: "Is there something for my kids?", a: "Kids are welcome in the service with you. Tell us about your children in the form below and a greeter will show you what's available for their age that Sunday." },
  { q: "Is the building accessible?", a: "If you need help getting in or would like a seat near the front, mention it in the form and a greeter will meet you at the door." },
  { q: "What should I wear?", a: "Whatever you're comfortable in. Some people wear suits and others wear jeans." },
  { q: "Can I watch online first?", a: "Yes. The 9:00 AM service streams live every Sunday on YouTube and Facebook." },
  { q: "Do I have to give or sign anything?", a: "No. Guests are welcome to worship with us without giving or filling anything in." },
  { q: "What if I need prayer?", a: "Members of the prayer team are available after every service, and you can send a prayer request from the contact page any time." },
];

function nextSundays(n = 6) {
  const out = [];
  const d = new Date();
  d.setDate(d.getDate() + ((7 - d.getDay()) % 7 || 7));
  for (let i = 0; i < n; i++) {
    out.push(d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }));
    d.setDate(d.getDate() + 7);
  }
  return out;
}

// Square choice tiles (no pills), like the worship site's role tiles
function Choice({ name, options, value, onChange }) {
  return (
    <div className="grid grid-cols-2 gap-2" role="radiogroup">
      {options.map((o) => (
        <button
          type="button"
          key={o}
          role="radio"
          aria-checked={value === o}
          onClick={() => onChange(o)}
          className={`min-h-[52px] px-4 py-3 text-left text-[15px] font-semibold border-2 transition-colors ${value === o ? "bg-ink text-white border-ink" : "border-ink/15 hover:border-ink"}`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

function VisitForm() {
  const navigate = useNavigate();
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [service, setService] = useState(church.services[0].time);
  // Worked out in the visitor's browser so the dates are always current (the page itself is built ahead of time).
  const [sundays, setSundays] = useState([]);
  useEffect(() => setSundays(nextSundays()), []);

  async function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setStatus("sending");
    setError("");
    try {
      const result = await sendForm("Plan a visit", {
        Name: f.get("name"), Email: f.get("email"), Phone: f.get("phone"),
        Sunday: f.get("sunday"), Service: service, Adults: f.get("adults"), Kids: f.get("kids"), Questions: f.get("questions"),
      });
      if (result === "sent") navigate("/thank-you");
      else setStatus("email");
    } catch (err) {
      setError(err.message);
      setStatus("idle");
    }
  }

  if (status === "email") {
    return (
      <div className="py-10">
        <p className="h-sec text-[36px]">One more <span className="accent text-oxblood">step</span></p>
        <p className="mt-4 text-stone-600 max-w-sm">Your email app opened with your details filled in. Press send, and a greeter will look out for you on Sunday.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-x-8 gap-y-8">
      <div className="sm:col-span-2"><label htmlFor="name" className="field-label">Your name</label><input id="name" name="name" required autoComplete="name" className="field" /></div>
      <div><label htmlFor="email" className="field-label">Email</label><input id="email" name="email" type="email" required autoComplete="email" className="field" /></div>
      <div><label htmlFor="phone" className="field-label">Phone (optional)</label><input id="phone" name="phone" type="tel" autoComplete="tel" className="field" /></div>
      <div>
        <label htmlFor="sunday" className="field-label">Sunday</label>
        <select id="sunday" name="sunday" className="field">{sundays.map((s) => <option key={s}>{s}</option>)}<option>Not sure yet</option></select>
      </div>
      <div>
        <p className="field-label mb-3">Service</p>
        <Choice name="service" options={church.services.map((s) => s.time)} value={service} onChange={setService} />
      </div>
      <div><label htmlFor="adults" className="field-label">Adults</label><input id="adults" name="adults" type="number" min="1" defaultValue="1" className="field" /></div>
      <div><label htmlFor="kids" className="field-label">Kids</label><input id="kids" name="kids" type="number" min="0" defaultValue="0" className="field" /></div>
      <div className="sm:col-span-2"><label htmlFor="questions" className="field-label">Anything we should know? (optional)</label><textarea id="questions" name="questions" rows="3" className="field resize-none" /></div>
      {error && <p className="sm:col-span-2 text-oxblood" role="alert">{error}</p>}
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className="btn-red w-full sm:w-auto disabled:opacity-60">
          {status === "sending" ? "Sending…" : <>Send my visit plan <ArrowRight className="w-4 h-4" /></>}
        </button>
      </div>
    </form>
  );
}

const sunday = [
  { title: "Worship", text: "We open with worship led by the HOP Worship Team. Sing along, raise your hands or just listen." },
  { title: "The message", text: "One of our pastors teaches from the Bible. You don't need to know the Bible to follow along." },
  { title: "Prayer", text: "The prayer team is at the front after every service if you'd like someone to pray with you." },
];

export default function PlanVisit() {
  const [openFaq, setOpenFaq] = useState(0);
  return (
    <>
      <PageHero
        title={<>Your first Sunday, <span className="accent text-oxblood">start</span> to finish</>}
        intro="Services are at 9:00 and 11:15 AM in the main church at 1245 Thomaston Avenue, Waterbury. Here's everything you'll want to know before you come."
        photo="crowd-worship-banner"
        photoAlt="A packed sanctuary worshiping while a dancer waves a gold banner"
        photoPos="50% 45%"
      >
        <a href="#visit-form" className="btn-red">Let us know you're coming <ArrowRight className="w-4 h-4" /></a>
      </PageHero>

      {/* What a Sunday looks like */}
      <section className="bg-white py-24 md:py-32">
        <Container>
          <div className="grid lg:grid-cols-12 gap-y-12 lg:gap-x-16">
            <div className="lg:col-span-5">
              <h2 className="h-sec text-[36px] sm:text-[48px]">What a Sunday looks like</h2>
              <p className="lede mt-6">Come a few minutes early to find a seat and meet a greeter. {/* CONFIRM: add how long a service lasts */}</p>
              <div className="mt-10 grid grid-cols-2 gap-4">
                <Photo name="singer-red-jacket" alt="A worship leader with her hand raised" className="aspect-[3/4]" pos="45% 40%" />
                <Photo name="pastor-bible-worship" alt="A pastor worshiping with an open Bible" className="aspect-[3/4] mt-10" pos="45% 40%" />
              </div>
            </div>
            <ol className="lg:col-span-7 lg:pt-2">
              {sunday.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-4 py-8 border-t border-ink/10 first:border-t-2 first:border-ink">
                  <span className="serif italic text-[28px] text-oxblood leading-none">{i + 1}</span>
                  <div>
                    <h3 className="h-sec text-[26px]">{s.title}</h3>
                    <p className="mt-2 text-[18px] leading-[1.7] text-stone-600">{s.text}</p>
                  </div>
                </li>
              ))}
              <li className="grid sm:grid-cols-2 gap-6 pt-10 border-t border-ink/10">
                <div className="bg-cream p-6">
                  <h3 className="h-sec text-[22px]">What to wear</h3>
                  <p className="mt-2 text-[17px] leading-[1.65] text-stone-600">Whatever you're comfortable in. Some people wear suits and others wear jeans.</p>
                </div>
                <div className="bg-cream p-6">
                  <h3 className="h-sec text-[22px]">Kids and youth</h3>
                  <p className="mt-2 text-[17px] leading-[1.65] text-stone-600">Children are welcome in the service. Ask a greeter what's on for their age that week.</p>
                </div>
              </li>
            </ol>
          </div>
        </Container>
      </section>

      {/* Parking and the door */}
      <section className="bg-cream py-24 md:py-32">
        <Container>
          <div className="grid lg:grid-cols-12 gap-y-12 lg:gap-x-16 items-center">
            <div className="lg:col-span-5">
              <h2 className="h-sec text-[36px] sm:text-[48px]">Parking and which door</h2>
              <p className="lede mt-6">
                Park in the church lot at 1245 Thomaston Avenue and come in through the main entrance. A greeter will meet you inside and help you find a seat.
              </p>
              <p className="mt-4 text-[17px] text-stone-600">Need a hand getting in? Tell us in the form below and someone will be waiting at the door.</p>
              <a href={church.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-ink mt-8">Get directions <ArrowUpRight className="w-4 h-4" /></a>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              <PhotoSlot label="The main entrance, seen from the parking lot" className="aspect-[4/5]" />
              <div className="bg-cream-deep min-h-[320px]">
                <iframe title="Map to House of Prayer Church" src={church.mapEmbed} className="w-full h-full min-h-[320px] border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Questions */}
      <section id="questions" className="bg-white py-24 md:py-32">
        <Container>
          <div className="grid lg:grid-cols-12 gap-y-12 lg:gap-x-16">
            <div className="lg:col-span-4">
              <h2 className="h-sec text-[36px] sm:text-[48px]">Common questions</h2>
              <p className="lede mt-6">Anything else? Call the office at <a href={church.phoneHref} className="font-semibold text-ink underline underline-offset-4">{church.phone}</a>.</p>
            </div>
            <div className="lg:col-span-8 border-t-2 border-ink">
              {faqs.map((f, i) => {
                const open = openFaq === i;
                return (
                  <div key={f.q} className="border-b border-ink/10">
                    <button onClick={() => setOpenFaq(open ? -1 : i)} aria-expanded={open} className="group w-full min-h-[64px] flex items-center justify-between gap-6 py-5 text-left">
                      <span className={`h-sec text-[22px] md:text-[24px] transition-colors ${open ? "text-oxblood" : "group-hover:text-oxblood"}`}>{f.q}</span>
                      {open ? <Minus className="w-6 h-6 shrink-0 text-oxblood" /> : <Plus className="w-6 h-6 shrink-0" />}
                    </button>
                    {open && <p className="pb-7 -mt-1 text-[18px] text-stone-600 leading-[1.7] max-w-2xl">{f.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* Form */}
      <section id="visit-form" className="bg-cream py-24 md:py-32">
        <Container>
          <div className="grid lg:grid-cols-12 gap-y-12 lg:gap-x-16">
            <div className="lg:col-span-5">
              <h2 className="h-sec text-[36px] sm:text-[48px]">Let us know you're <span className="accent text-oxblood">coming</span></h2>
              <p className="lede mt-6 max-w-[28rem]">A greeter will look out for you at the door and save you a seat. It takes about a minute.</p>
              <Photo name="worship-standing" alt="People worshiping during a Sunday service" className="aspect-[4/3] mt-10 hidden lg:block" pos="55% 40%" />
            </div>
            <div className="lg:col-span-7 bg-white p-7 sm:p-10"><VisitForm /></div>
          </div>
        </Container>
      </section>
    </>
  );
}
