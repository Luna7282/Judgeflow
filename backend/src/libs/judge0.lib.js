import axios from "axios";

export const getJudge0LanguageId = (language) => {
  const languageMap = {
    PYTHON: 71,
    JAVA: 62,
    JAVASCRIPT: 63,
  };

  return languageMap[language.toUpperCase()];
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// ---- Judge0 axios instance ----
const JUDGE0_API_URL =
  process.env.JUDGE0_API_URL || "https://judge0-ce.p.rapidapi.com";

const judge0Client = axios.create({
  baseURL: JUDGE0_API_URL,
  headers: {
    "x-rapidapi-key": "738120fbcbmshdde46ab80b7ad85p178cd3jsnaf5c214f7fd6",
    "x-rapidapi-host": "judge0-ce.p.rapidapi.com",
    "Content-Type": "application/json",
  },
});

// ---- Batch polling ----
export const pollBatchResults = async (tokens) => {
  while (true) {
    const { data } = await judge0Client.get("/submissions/batch", {
      params: {
        tokens: tokens.join(","),
        base64_encoded: false,
      },
    });

    const results = data.submissions;

    const isAllDone = results.every(
      (r) => r.status.id !== 1 && r.status.id !== 2
    );

    if (isAllDone) return results;
    await sleep(1000);
  }
};

// ---- Batch submit ----
export const submitBatch = async (submissions) => {
  const { data } = await judge0Client.post(
    "/submissions/batch",
    { submissions },
    {
      params: {
        base64_encoded: false,
      },
    }
  );

  console.log("Submission Results: ", data);

  return data; // { submissions: [{token}, ...] }
};

export function getLanguageName(languageId) {
  const LANGUAGE_NAMES = {
    74: "TypeScript",
    63: "JavaScript",
    71: "Python",
    62: "Java",
  };

  return LANGUAGE_NAMES[languageId] || "Unknown";
}