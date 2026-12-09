import { getBio } from "../../api/api";

export const about = async () => {
  const bio = await getBio();
  return bio;
};
