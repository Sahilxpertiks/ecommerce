import { configureStore } from "@reduxjs/toolkit";
// import authReducer from '../features/auth/authSlice';
// import dashboardReducer from '../features/dashboard/builderSlice';
import authReducer from "../slices/authSlice";
import itemsReducer from "../slices/itemsSlice";
import categoryReducer from "../slices/categorySlice";
import brandReducer from "../slices/brandSlice";
import colorReducer from "../slices/colorSlice";
import warrantyReducer from "../slices/warrantySlice";
import userReducer from "../slices/userSlice";
import userProfileReducer from "../slices/userProfileSlice";
import attributeReducer from "../slices/attributeSlice";
import attributeValueReducer from "../slices/attributeValueSlice";
import productReducer from "../slices/productSlice";
import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";
import { combineReducers } from "redux";
import uiReducer from "../slices/uiSlice";
const rootReducer = combineReducers({
  auth: authReducer,
  items: itemsReducer,
  categories: categoryReducer,
  brands: brandReducer,
  colors: colorReducer,
  warranty: warrantyReducer,
  users: userReducer,
  profile: userProfileReducer,
  attributes: attributeReducer,
  attributeValues: attributeValueReducer,
  products: productReducer,
  ui: uiReducer,
});

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["attributes"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);
