import Hero from "@/components/home/Hero";

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="section shell">
        <p className="kicker">Em construção</p>
        <h2 className="display" style={{ fontSize: "var(--step-4)", marginTop: "1rem" }}>
          Seções da home em breve
        </h2>
      </section>
    </>
  );
}
