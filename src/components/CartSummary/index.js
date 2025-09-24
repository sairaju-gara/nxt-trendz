// Write your code here
import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const total = cartList.reduce(
        (acc, each) => acc + each.quantity * each.price,
        0,
      )
      return (
        <div className="cart-summary-card">
          <h1 className="total-amount">
            Order Total: <span className="price">{`Rs ${total}/-`}</span>
          </h1>
          <p className="items-count">{`${cartList.length} items in cart`}</p>
          <button type="button" className="check-btn">
            CheckOut
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
