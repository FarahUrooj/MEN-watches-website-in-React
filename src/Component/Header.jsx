function Header() {
  return (
    <header>
      <a href="#" className="logo">
        <svg width="48" height="48" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="44" fill="none" stroke="#ff6a00" strokeWidth="6"/>
          <path d="M38 26 V76 M38 26 H68 M38 50 H62" stroke="#ffffff" strokeWidth="9" fill="none"/>
        </svg>
        <span className="logo-text">
          <b>FARAH</b>
          <small>WATCHES</small>
        </span>
      </a>

      <nav>
        <a href="#">SALE</a>
        <a href="#">BEST SELLERS</a>
        <a href="#">NEW ARRIVAL</a>
        <a href="#">MEN</a>
        <a href="#">WOMEN</a>
        <a href="#">SMART WATCHES</a>
        <a href="#">FOR COUPLES</a>
      </nav>

      <div className="header-icons">
        <a href="#">Account</a>
        <a href="#">Search</a>
        <a href="#">Cart (0)</a>
      </div>
    </header>
  );
}

export default Header;