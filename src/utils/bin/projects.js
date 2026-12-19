import { getProjects } from "../../api/api";

export const projects = async () => {
  const projects = await getProjects();

  return projects
    .filter((repo) => !repo.fork)
    .map(
      (repo) =>
        `${repo.name} - <a class="text-light-blue dark:text-dark-blue underline" href="${repo.html_url}" target="_blank"> ${repo.html_url}</a>`,
    )
    .join("\n");
};
