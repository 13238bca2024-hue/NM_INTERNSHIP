function CartItem({
  item,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
}) {
  return (
    <div className="cart-item">

      <img
        src={item.image}
        alt={item.name}
      />

      <div className="cart-details">

        <h3>{item.name}</h3>

        <p>₹{item.price}</p>

        <h4>Quantity : {item.quantity}</h4>

        <div className="buttons">

          <button
            onClick={() => decreaseQuantity(item.id)}
          >
            -
          </button>

          <button
            onClick={() => increaseQuantity(item.id)}
          >
            +
          </button>

          <button
            className="remove"
            onClick={() => removeItem(item.id)}
          >
            Remove
          </button>

        </div>

      </div>

    </div>
  );
}

export default CartItem;