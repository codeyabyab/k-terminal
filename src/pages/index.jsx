import Head from "next/head";

import History from "../components/history/history";
import Input from "../components/input/input"

import { useShell } from "../utils/shellProvider";
import { useTheme } from "../utils/themeProvider";
import { useEffect, useRef } from "react";

import config from "../../config.json"

function Index({ inputRef }) {
  const { history } = useShell();
  const { theme } = useTheme();

  const containerRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [history, inputRef]);

  return (
    <>
      <Head>
        <title>K Terminal | Home</title>
      </Head>

      <div
        className="overflow-hidden h-full rounded"
        style={{
          borderColor: theme.blue,
          borderWidth: config.border ? 2 : 0,
          padding: config.border ? 16 : 8,
        }}
      >
        <div ref={containerRef} className="overflow-y-auto h-full">
          <History terminalHistory={history} />

          <Input inputRef={inputRef} containerRef={containerRef} />
        </div>
      </div>

      {/* <div>Renovation in Progress</div> */}
    </>
  );
}

export default Index;
