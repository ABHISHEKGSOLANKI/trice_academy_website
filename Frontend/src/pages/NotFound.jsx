import Button from "../components/common/Button";
import Container from "../components/common/Container";

export default function NotFound() {
  return (
    <Container>
      <section className="section-shell px-6 py-16 text-center sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-teal-700">404</p>
        <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-950">This page does not exist.</h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-8 text-slate-600">
          The link may be outdated or the route has not been created yet. Use the homepage or course listing to
          continue browsing.
        </p>
        <div className="mt-8 flex justify-center">
          <Button to="/">Go to homepage</Button>
        </div>
      </section>
    </Container>
  );
}
