import InfoCard from "./InfoCard";

function InfoSection() {
  return (
    <section className="info-section">
      <InfoCard title="Rápido" text="Descripción..." />
      <InfoCard title="Seguro" text="Descripción..." />
      <InfoCard title="Moderno" text="Descripción..." />
    </section>
  );
}

export default InfoSection;