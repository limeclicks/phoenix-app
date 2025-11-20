import "../styles/globals.scss";
import type { AppProps } from "next/app";
import { Provider } from "react-redux";
import { ConfigProvider } from "antd";
import { store } from "../store";
import Layout from "../components/General/Layout";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

<<<<<<< HEAD
const stripePromise = loadStripe(`${process.env.NEXT_PUBLIC_STRIPE_PUBLICE_KEY}`);
=======
const stripePromise = loadStripe(`${process.env.NEXT_PUBLIC_STRIPE_KEY}`);
>>>>>>> main

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <Provider store={store}>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#C1D72E",
            fontFamily: "apertura, sans-serif",
          },
        }}
      >
        <Elements stripe={stripePromise}>
          <Layout>
            <Component {...pageProps} />
          </Layout>
        </Elements>
      </ConfigProvider>

      <ToastContainer />
    </Provider>
  );
}

export default MyApp;
