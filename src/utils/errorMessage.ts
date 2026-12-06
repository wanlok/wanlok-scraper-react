export const errorMessage = async (response: Response): Promise<string> => {
  const body = await response.json().catch(() => null);
  return body?.error ?? `HTTP ${response.status}`;
};
