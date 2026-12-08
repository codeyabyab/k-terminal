import packageJson from "../../../package.json";
import * as bin from "./index";

export const help = async () => {
  const commands = Object.keys(bin).sort().join(", ");

  return `Available commands: \n${commands} \n\n[tab] \t trigger completion. \n[ctrl+1] clear terminal. \n[ctrl+c] cancel command`;
};

export const whoami = async () => {
  return "guest";
};

export const date = async () => {
  return new Date().toString();
};

export const repo = async () => {
  setTimeout(function () {
    window.open("https://github.com/codeyabyab/k-terminal");
  }, 1000);

  return "Opening source repository...";
};

export const banner = () => {
  return `
    ████████████████████████████████████████████████████████████████
    █▄─█─▄█▀▀▀▀▀██─▄─▄─█▄─▄▄─█▄─▄▄▀█▄─▀█▀─▄█▄─▄█▄─▀█▄─▄██▀▄─██▄─▄███
    ██─▄▀███████████─████─▄█▀██─▄─▄██─█▄█─███─███─█▄▀─███─▀─███─██▀█
    ▀▄▄▀▄▄▀▀▀▀▀▀▀▀▀▄▄▄▀▀▄▄▄▄▄▀▄▄▀▄▄▀▄▄▄▀▄▄▄▀▄▄▄▀▄▄▄▀▀▄▄▀▄▄▀▄▄▀▄▄▄▄▄▀ 
    
    ${packageJson.version}
    `;
};
