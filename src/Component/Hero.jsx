function Hero() {
  return (
    <>
      <div className="page-title">
        <h1>MEN'S WATCHES</h1>
        <p>8 products</p>
      </div>

      <div className="toolbar">
        <button className="filter-btn">&#9776; FILTER</button>
        <select>
          <option>Featured</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Newest</option>
        </select>
      </div>
    </>
  );
}

export default Hero;