import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "./services/auth";
import { propKeyApi } from "@/services/propKey";

const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [propKeyApi.reducerPath]: propKeyApi.reducer,
  },

  middleware: (getDefaultMiddleware) => [
    ...getDefaultMiddleware({
      serializableCheck: false,
    }),
    authApi.middleware,
    propKeyApi.middleware,
  ],
});

export { store };
