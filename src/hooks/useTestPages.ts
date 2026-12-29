import { useState } from "react";
import type { TaskFields } from "../types";
import { api } from "../utils/api";

export const useTestPages = () => {
  const [testing, setTesting] = useState(false);

  const testPages = async ({ url, pageSelector, skipPage1 }: TaskFields) => {
    setTesting(true);
    try {
      const { pages } = await api.post<{ pages: string[] }>("/api/pages", {
        url: url.trim(),
        page_selector: pageSelector.trim() || undefined,
        skip_page_1: skipPage1 === "yes",
      });
      window.alert(`Pages found: ${pages.length}\n\n${pages.join("\n")}`);
    } catch (e) {
      window.alert(`Error: ${e instanceof Error ? e.message : String(e)}`);
    } finally {
      setTesting(false);
    }
  };

  return { testPages, testing };
};
