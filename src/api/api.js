import config from "../../config.json";

const request = async (url) => {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }

  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
};

export const getProjects = async () => {
  return request(`https://api.github.com/users/${config.social.github}/repos`);
};

export const getBio = async () => {
  return request(config.bioUrl)
};

export const getQuote = async () => {
  const { data } = await request("https://api.quotable.io/random");
  return {
    quote: `"${data.content}" - ${data.author}`,
  };
};
