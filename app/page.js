export default function Home() {
  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: "96px 24px" }}>
      <section
        style={{
          background: "var(--superficie)",
          border: "1px solid var(--borda)",
          borderRadius: "var(--raio)",
          padding: "48px",
        }}
      >
        <h1 style={{ fontSize: 44, lineHeight: 1.15, margin: "0 0 16px" }}>
          Meu CRM
        </h1>
        <p style={{ color: "var(--texto-apoio)", margin: 0 }}>
          Seus contatos e oportunidades em um só lugar.
        </p>
      </section>
    </main>
  );
}
