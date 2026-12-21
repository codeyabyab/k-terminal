import Head from "next/head";
import { useEffect, useRef } from "react";

import "../styles/tailwind.css";

import Layout from "../components/layout/layout"
import ShellProvider from "../utils/shellProvider";
import ThemeProvider from "../utils/themeProvider";

function MyApp({ Component, pageProps }) {
  const inputRef = useRef(null);

  const onClickAnywhere = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  useEffect(() => {
    localStorage.setItem("visitedAt", new Date().toString());
  }, []);

  return (
    <ThemeProvider>
      <ShellProvider>
        <Head>
          <meta
            name="viewport"
            content="initial-scale=1.0, width=device-width"
            key="viewport"
          />
        </Head>
        <Layout onClick={onClickAnywhere}>
          <Component {...pageProps} inputRef={inputRef} />
        </Layout>
      </ShellProvider>
    </ThemeProvider>
  );
}

export default MyApp;
