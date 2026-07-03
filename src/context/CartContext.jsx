"use client"

import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react"

import {
  getCart
} from "@/services/cart.service"

const CartContext =
  createContext()

export const CartProvider =
  ({ children }) => {

    const [cartCount,
      setCartCount] =
      useState(0)

   const refreshCart =
  async () => {

    try {

      const response =
        await getCart()

      const count =
        response.cart?.items?.reduce(
          (total, item) =>
            total + item.quantity,
          0
        ) || 0

      setCartCount(count)

    } catch (error) {

      setCartCount(0)

      console.log(error)
    }
}

    useEffect(() => {

      refreshCart()

    }, [])

    return (

   <CartContext.Provider
  value={{
    cartCount,
    refreshCart,
    setCartCount
  }}
>

        {children}

      </CartContext.Provider>
    )
}

export const useCart =
  () =>
    useContext(
      CartContext
    )