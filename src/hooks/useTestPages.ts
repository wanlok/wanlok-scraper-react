import { useState } from "react";
import { parsePageSelector } from "../taskFields";
import type { TaskFields } from "../types";
import { errorMessage } from "../utils/errorMessage";

export const useTestPages = () => {
  const [testing, setTesting] = useState(false);

  const testPages = async ({ url, pageSelector, skipPage1 }: TaskFields) => {
    setTesting(true);
    try {
      const response = await fetch("/api/pages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: url.trim(),
          page_selector: parsePageSelector(pageSelector),
          skip_page_1: skipPage1 === "yes",
        }),
      });
      if (!response.ok) {
        throw new Error(await errorMessage(response));
      }
      const { pages } = (await response.json()) as { pages: string[] };
      window.alert(`Pages found: ${pages.length}\n\n${pages.join("\n")}`);
    } catch (e) {
      window.alert(`Error: ${e instanceof Error ? e.message : String(e)}`);
    } finally {
      setTesting(false);
    }
  };

  return { testPages, testing };
};
