import ProductCard from "./ProductCard";

function ProductsSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Título */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            NUESTRA COLECCIÓN
          </h2>
          <p className="text-xl text-gray-600">
            Estilo urbano para cada ocasión
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

          <ProductCard
            title="Camiseta Básica Urban"
            description="Algodón 100% orgánico"
            price="€29"
            icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>}
          />

          <ProductCard
            title="Jeans Slim Fit"
            description="Denim premium stretch"
            price="€89"
            icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4 4 4 0 004-4V5z"/>}
          />

          <ProductCard
            title="Sudadera Oversize"
            description="Algodón French Terry"
            price="€65"
            icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4"/>}
          />

          <ProductCard
            title="Chaqueta Bomber"
            description="Nylon resistente al agua"
            price="€120"
            icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>}
          />

          <ProductCard
            title="Gorra Snapback"
            description="Bordado premium"
            price="€35"
            icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9"/>}
          />

          <ProductCard
            title="Zapatillas Urban"
            description="Suela de goma antideslizante"
            price="€95"
            icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>}
          />

        </div>

      </div>
    </section>
  );
}

export default ProductsSection; 