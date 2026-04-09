const ProductCatalog = ({ products, category }) => {
  return (
    <div className="card-wrapper">
      <h3>{category} Catalog</h3>
      {products
        .filter(product => product.category === category)
        .map(product => (
          <div key={product.id} className={product.isActive ? "active-item" : ""}>
            <p>
              {product.name} 
              <span className={product.inStock ? "in-stock" : "stock-out"}>
                ({product.inStock ? "In Stock" : "Sold Out"})
              </span>
              {product.count > 0 && <span className="badge">{product.count}</span>}
            </p>
          </div>
        ))}
    </div>
  );
};

export default ProductCatalog;