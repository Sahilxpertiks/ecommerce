import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import AuthProvider from "react-auth-kit";
import createStore from "react-auth-kit/createStore";
import { GoogleOAuthProvider } from "@react-oauth/google";
import CartProvider from "./Component/Context/CartContext.jsx";
import WishlistProvider from "./Component/Context/WishlistContext.jsx";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "./Redux/store/index.js";

const authKitStore = createStore({
  authName: "_auth",
  authType: "localstorage", // or "cookie"
  cookieDomain: window.location.hostname,
  cookieSecure: false,
});

const clientId =
  "204842853680-dc2ejjv4lhpcvllc8jf8kbjsrb8nkomr.apps.googleusercontent.com";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <CartProvider>
        <WishlistProvider>
          {/* both Redux and react-auth-kit providers are needed if you use both */}
          <Provider store={store}>
            <PersistGate loading={null} persistor={persistor}>
              <AuthProvider store={authKitStore}>
                <GoogleOAuthProvider clientId={clientId}>
                  <App />
                </GoogleOAuthProvider>
              </AuthProvider>
            </PersistGate>
          </Provider>
        </WishlistProvider>
      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>
);
