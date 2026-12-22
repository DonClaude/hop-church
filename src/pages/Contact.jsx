import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { church, buildings } from "../data/church";
import { Container, PageHero, Photo } from "../components/ui";
import { sendForm } from "../lib/forms";

const topics = ["General question", "Prayer request", "Ministries", "Giving"];

function ContactForm() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [topic, setTopic] = useState(() => (typeof window !== "undefined" && window.location.hash === "#prayer" ? "Prayer request" : topics[0]));

  async function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setStatus("sending");
    setError("");
    try {
      const r = await sendForm(topic === "Prayer request" ? "Prayer request" : "Website message", {
        Name: f.get("name"), Email: f.get("email"), Phone: f.get("phone"), Topic: topic, Message: f.get("message"),
      });
      setStatus(r === "sent" ? "sent" : "email");
    } catch (err) {
      setError(err.message);
      setStatus("idle");
    }
  }

  if (status !== "idle" && status !== "sending") {
    return (
      <div className="py-10">
        <p className="h-sec text-[36px]">{status === "sent" ? <>Thank <span className="accent text-oxblood">you</span></> : <>One more <span className="accent text-oxblood">step</span></>}</p>
        <p className="mt-4 text-stone-600 max-w-sm">{status === "sent" ? "Your message is on its way to the church office." : "Your email app opened with your message filled in. Press send."}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-x-8 gap-y-8">
      <div className="sm:col-span-2">
        <p className="field-label mb-3">What's it about?</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2" role="radiogroup">
          {topics.map((t) => (
            <button type="button" key={t} role="radio" aria-checked={topic === t} onClick={() => setTopic(t)}
              className={`min-h-[52px] px-4 py-3 text-left text-[15px] font-semibold border-2 transition-colors ${topic === t ? "bg-ink text-white border-ink" : "border-ink/15 hover:border-ink"}`}>
              {t}
            </button>
          ))}
        </div>
      </div>
      <div><label htmlFor="c-name" className="field-label">Name</label><input id="c-name" name="name" required autoComplete="name" className="field" /></div>
      <div><label htmlFor="c-email" className="field-label">Email</label><input id="c-email" name="email" type="email" required autoComplete="email" className="field" /></div>
      <div className="sm:col-span-2"><label htmlFor="c-phone" className="field-label">Phone (optional)</label><input id="c-phone" name="phone" type="tel" autoComplete="tel" className="field" /></div>
      <div className="sm:col-span-2"><label htmlFor="c-message" className="field-label">Message</label><textarea id="c-message" name="message" rows="4" required className="field resize-none" /></div>
      {error && <p className="sm:col-span-2 text-oxblood" role="alert">{error}</p>}
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className="btn-red disabled:opacity-60">
          {status === "sending" ? "Sending…" : <>Send message <ArrowRight className="w-4 h-4" /></>}
        </button>
      </div>
    </form>
  );
}

export default function Contact() {
  return (
    <>
      <PageHero
        title={<>We'd love to hear from <span className="accent text-oxblood">you</span></>}
        intro={`Call ${church.phone} or email ${church.email}. The church office is open Tuesday to Thursday, 9:00 AM to 4:00 PM.`}
      />

      <section className="bg-cream pb-24 md:pb-32">
        <Container>
          <div className="grid lg:grid-cols-12 gap-y-10 lg:gap-x-10">
            <div className="lg:col-span-5 space-y-5">
              <dl className="bg-white p-7 sm:p-9">
                {[
                  { label: "Phone", value: church.phone, href: church.phoneHref },
                  { label: "Email", value: church.email, href: `mailto:${church.email}` },
                  { label: "Office hours", value: church.officeHours },
                  { label: "Sundays", value: "1245 Thomaston Avenue, Waterbury, CT 06704" },
                  { label: "Mail", value: "1263 Thomaston Avenue, Waterbury, CT 06704" },
                ].map(({ label, value, href }) => (
                  <div key={label} className="py-4 border-b border-ink/10 last:border-0">
                    <dt className="text-[14px] text-stone-500">{label}</dt>
                    <dd className="mt-0.5 text-[18px] font-semibold break-words">{href ? <a href={href} className="hover:text-oxblood">{value}</a> : value}</dd>
                  </div>
                ))}
              </dl>
              <Photo name="arms-open-crowd" alt="A woman worshiping with her arms open wide" className="aspect-[4/3] hidden lg:block" pos="40% 40%" />
            </div>
            <div id="prayer" className="lg:col-span-7 bg-white p-7 sm:p-10 scroll-mt-28">
              <h2 className="h-sec text-[30px] sm:text-[36px]">Send a message or prayer request</h2>
              <p className="mt-3 mb-8 text-[17px] text-stone-600">Prayer requests go to our prayer team and stay private.</p>
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-24 md:py-32">
        <Container>
          <div className="grid lg:grid-cols-12 gap-y-10 lg:gap-x-16">
            <div className="lg:col-span-5">
              <h2 className="h-sec text-[36px] sm:text-[48px]">Finding us on Thomaston Avenue</h2>
              <ul className="mt-8 border-t-2 border-ink">
                {buildings.map((b) => (
                  <li key={b.name} className="py-5 border-b border-ink/10">
                    <p className="font-semibold text-[18px]">{b.name}</p>
                    <p className="text-[16px] text-stone-600 mt-1">{b.address} · {b.use}</p>
                  </li>
                ))}
              </ul>
              <a href={church.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-ink mt-8">Get directions</a>
            </div>
            <div className="lg:col-span-7 bg-cream-deep min-h-[420px]">
              <iframe title="Map to House of Prayer Church" src={church.mapEmbed} className="w-full h-full min-h-[420px] border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
