const pad = (value: number) => String(value).padStart(2, "0");

export const formatDate = (value: string) => {
  const date = new Date(value);
  const day = `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
  const time = `${pad(date.getHours() % 12 || 12)}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
  return `${day} ${time} ${date.getHours() < 12 ? "AM" : "PM"}`;
};
