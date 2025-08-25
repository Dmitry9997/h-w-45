import {
  createSlice,
  createSelector,
  createAsyncThunk,
} from "@reduxjs/toolkit";

export const incrementAsync = createAsyncThunk(
  "counter/incrementAsync",
  async (amount = 1) => {
    await new Promise((r) => setTimeout(r, 400));
    return amount;
  }
);

const initialState = { value: 0, loading: false, error: null };

const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment(state) {
      state.value += 1;
    },
    decrement(state) {
      state.value -= 1;
    },
    reset(state) {
      state.value = 0;
    },
    addBy(state, action) {
      state.value += action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(incrementAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(incrementAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.value += action.payload;
      })
      .addCase(incrementAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { increment, decrement, reset, addBy } = counterSlice.actions;
export default counterSlice.reducer;

export const selectCounterState = (state) => state.counter;
export const selectCount = (state) => state.counter.value;

export const selectIsEven = createSelector([selectCount], (v) => v % 2 === 0);

export const selectCounterMeta = createSelector(
  [selectCounterState],
  (counter) => ({ loading: counter.loading, error: counter.error })
);
