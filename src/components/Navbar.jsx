function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <div className="logo">
         React Store
      </div>

      <div className="cart-icon">
        🛒 Cart ({cartCount})
      </div>
    </nav>
  );
}

export default Navbar;