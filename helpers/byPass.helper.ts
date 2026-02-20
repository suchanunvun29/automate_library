import { Page } from "@playwright/test";

export function getSchoolId() {
  return process.env.SCHOOL_ID;
}

export function getMode() {
  return process.env.MODE;
}

export function getDomain() {
  switch (process.env.MODE) {
    case "dev":
      return "https://library.schoolbright.co";

    default:
      return "https://library.schoolbright.co";
  }
}

export async function byPass(page: Page) {
  const schoolID = process.env.SCHOOL_ID;

  const token = process.env[`BYPASS_TOKEN_${schoolID}`];

  //   console.log(schoolID, token);

  let domain = getDomain();

  //   console.log(domain, token);

  const url = domain + token;

  await page.goto(url);
}
