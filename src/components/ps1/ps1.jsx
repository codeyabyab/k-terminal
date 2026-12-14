import { useEffect, useState } from "react";

import { useTheme } from "../../utils/themeProvider";

function ps1() {
  const [hostname, setHostname] = useState("");
  const { theme } = useTheme();

  useEffect(() => {
    setHostname(window.location.hostname);
  }, []);

  return (
    <>
      <div>
        <span style={{ color: theme.yellow }}>guest</span>
        <span style={{ color: theme.white }}>@</span>
        <span style={{ color: theme.green }}>{hostname}</span>
        <span style={{ color: theme.white }}>:$ ~</span>
      </div>
    </>
  );
}

export default ps1;
