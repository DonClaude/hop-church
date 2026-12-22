import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Container } from "../components/ui";

export default function NotFound() {
  return (
    <section className="min-h-[80svh] flex items-end bg-cream">
      <Container className="w-full pt-[160px] pb-20">
        <h1 className="h-sec text-[48px] sm:text-[72px]">We couldn't find that <span className="accent text-oxblood">page</span></h1>
        <Link to="/" className="btn-red mt-10">Back to home <ArrowRight className="w-4 h-4" /></Link>
      </Container>
    </section>
  );
}
