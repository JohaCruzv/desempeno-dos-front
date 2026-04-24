import InfoCard from "./InfoCard";

function InfoSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          <InfoCard
            title="DISEÑO ÚNICO"
            text="Piezas exclusivas con estética urbana y minimalista"
            icon="design"
          />

          <InfoCard
            title="CALIDAD PREMIUM"
            text="Materiales de alta calidad para máxima durabilidad"
            icon="quality"
          />

          <InfoCard
            title="ENVÍO RÁPIDO"
            text="Entrega express en 24-48 horas"
            icon="shipping"
          />

        </div>

      </div>
    </section>
  );
}

export default InfoSection;