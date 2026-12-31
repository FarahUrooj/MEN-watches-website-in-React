const g = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9Gc";

const products = [
  { name: "Nova | 34mm", type: "Men's Leather", image: "https://cdn.shopify.com/s/files/1/0795/6879/7935/files/oaor002t2ti-1.webp?v=1775733330", discount: "27% OFF", rating: "4.9", oldPrice: "Rs.10,999", newPrice: "Rs.7,999" },
  { name: "Orion | 40mm", type: "Men's Leather", image: g + "QA6i1CK4zOsnl-SQHXlFBc-Abag88MovWW6WJnKMEiuw&s", discount: "15% OFF", rating: "4.8", oldPrice: "Rs.10,699", newPrice: "Rs.8,999" },
  { name: "Atlas | 35mm", type: "Men's Leather", image: g + "SJlxWzexj750-aKzLwHULRXW8CweooyKaUpHQw49YGOw&s=10", discount: "55% OFF", rating: "4.9", oldPrice: "Rs.18,999", newPrice: "Rs.8,499", isNew: true },
  { name: "Zenith | 41mm", type: "Men's Leather", image: g + "QhWQuVUFh2U1M7Sa4cGjzvKw6G516sUmGiDFPNMOWxvw&s=10", discount: "31% OFF", rating: "4.9", oldPrice: "Rs.10,999", newPrice: "Rs.7,499" },
  { name: "Vega | 33mm", type: "Men's Leather", image: g + "Scwqxrj21E-oFaJC2tHDQwpoeeb2u494nX2dZjkxmYFg&s", discount: "40% OFF", rating: "4.9", oldPrice: "Rs.14,999", newPrice: "Rs.8,999" },
  { name: "Lyra | 42mm", type: "Men's Leather", image: g + "QNtk2oPuHca3qMA5OL1EjbTMNkcphffpfkg5L4UHLOCA&s=10", discount: "50% OFF", rating: "5.0", oldPrice: "Rs.17,999", newPrice: "Rs.8,999" },
  { name: "Titan | 40mm", type: "Men's Steel", image: g + "SfMBOQdFxFVPNB659pjr2Vy3PyleCoyxENvGDctkMarg&s=10", discount: "20% OFF", rating: "4.8", oldPrice: "Rs.13,499", newPrice: "Rs.10,799" },
  { name: "Astra | 38mm", type: "Men's Leather", image: g + "TwyuyE_02A9r29XhmiNDlxNfEOZuMmeK_EcZVNiuJaMQ&s", discount: "52% OFF", rating: "4.0", oldPrice: "Rs.19,999", newPrice: "Rs.9,499" },
];

function Cards() {
  return (
    <section className="products">
      {products.map((item) => (
        <div className="card" key={item.name}>
          <div className="img-box">
            <img src={item.image} alt={item.name} />
            <span className="badge">{item.discount}</span>
            <span className="rating">&#9733; {item.rating}</span>
          </div>
          <div className="info">
            <h3>
              {item.name} {item.isNew && <span className="new-tag">NEW</span>}
            </h3>
            <p>{item.type}</p>
          </div>
          <div className="price-row">
            <span className="old-price">{item.oldPrice}</span>
            <span className="new-price">{item.newPrice}</span>
          </div>
          <button className="buy-btn">QUICK BUY</button>
        </div>
      ))}
    </section>
  );
}

export default Cards;