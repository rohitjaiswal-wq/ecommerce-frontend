import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { getCart } from "@/services/cart.service"

export const fetchCart = createAsyncThunk(
  "cart/fetchCart",

  async () => {

    try {

      const response = await getCart()

      const count =
        response.cart?.items?.reduce(

          (total, item) => total + item.quantity,

          0

        ) || 0

      return count

    }

    catch (error) {

      return 0

    }

  }
)

const cartSlice = createSlice({

  name: "cart",

  initialState: {

    cartCount: 0,

    loading: false

  },

  reducers: {

    setCartCount: (state, action) => {

      state.cartCount = action.payload

    }

  },

  extraReducers: (builder) => {

    builder

      .addCase(fetchCart.pending, (state) => {

        state.loading = true

      })

      .addCase(fetchCart.fulfilled, (state, action) => {

        state.loading = false

        state.cartCount = action.payload

      })

      .addCase(fetchCart.rejected, (state) => {

        state.loading = false

        state.cartCount = 0

      })

  }

})

export const {

  setCartCount

} = cartSlice.actions

export default cartSlice.reducer