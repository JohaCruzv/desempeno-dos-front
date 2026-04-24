function ProductCard({ title, description, price, icon }) {
  return (
    <div className="product-card bg-white shadow-lg overflow-hidden">
      
      <div className="h-80 bg-gray-200 flex items-center justify-center">
        
        <svg
          className="w-24 h-24 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {icon}
        </svg>

      </div>

      <div className="p-6">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>

        <p className="text-gray-600 mb-4">{description}</p>

        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold">{price}</span>

          <button className="bg-gray-900 text-white px-4 py-2 hover:bg-gray-800 transition-colors">
            AÑADIR
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard; 