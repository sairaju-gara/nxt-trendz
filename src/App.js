import {Component} from 'react'
import {Route, Switch, Redirect} from 'react-router-dom'

import LoginForm from './components/LoginForm'
import Home from './components/Home'
import Products from './components/Products'
import ProductItemDetails from './components/ProductItemDetails'
import Cart from './components/Cart'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import CartContext from './context/CartContext'

import './App.css'

class App extends Component {
  state = {
    cartList: [],
  }

  //   TODO: Add your code for remove all cart items, increment cart item quantity, decrement cart item quantity, remove cart item

  removeAllCartItems = () => this.setState({cartList: []})

  incrementCartItemQuantity = product => {
    const {cartList} = this.state
    this.setState({
      cartList: cartList.map(each =>
        each.id === product.id ? {...each, quantity: each.quantity + 1} : each,
      ),
    })
  }

  decrementCartItemQuantity = product => {
    const {cartList} = this.state
    this.setState({
      cartList: cartList.map(each =>
        each.id === product.id && each.quantity >= 1
          ? {...each, quantity: each.quantity - 1}
          : each,
      ),
    })
  }

  removeCartItem = id => {
    const {cartList} = this.state
    const filteredProducts = cartList.filter(each => each.id !== id)
    this.setState({cartList: filteredProducts})
  }

  addCartItem = product => {
    const {cartList} = this.state

    //   TODO: Update the code here to implement addCartItem
    const hasProduct = cartList.find(each => each.id === product.id)
    return hasProduct !== undefined
      ? this.setState({
          cartList: cartList.map(each => ({
            ...each,
            quantity: each.quantity + 1,
          })),
        })
      : this.setState(prevState => ({
          cartList: [...prevState.cartList, product],
        }))
  }

  render() {
    const {cartList} = this.state
    return (
      <CartContext.Provider
        value={{
          cartList,
          addCartItem: this.addCartItem,
          removeCartItem: this.removeCartItem,
          incrementCartItemQuantity: this.incrementCartItemQuantity,
          decrementCartItemQuantity: this.decrementCartItemQuantity,
          removeAllCartItems: this.removeAllCartItems,
        }}
      >
        <Switch>
          <Route exact path="/login" component={LoginForm} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/products" component={Products} />
          <ProtectedRoute
            exact
            path="/products/:id"
            component={ProductItemDetails}
          />
          <ProtectedRoute exact path="/cart" component={Cart} />
          <Route path="/not-found" component={NotFound} />
          <Redirect to="not-found" />
        </Switch>
      </CartContext.Provider>
    )
  }
}

export default App

/*
const {cartList} = this.state
    const filtered = cartList.filter(each => each.id === product.id)
    if (!filtered) {
      this.setState(prevState => ({
        cartList: [...prevState.cartList, prevState.quantity + 1],
      }))
    } else {
      this.setState(prevState => ({cartList: [...prevState.cartList, product]}))
    }

    */
