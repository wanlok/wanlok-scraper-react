import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// In dev, /api is proxied to the phone (IP_ADDRESS and PORT in .env.local).
// In production the build is served by the phone itself, so /api is same-origin.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");
  const ipAddress = env.IP_ADDRESS || "localhost";
  const port = env.PORT || "8080";

  return {
    plugins: [react()],
    // Relative asset paths, so the build works wherever the phone serves it from.
    base: "./",
    server: {
      // Listen on all network interfaces, so other computers on the same network can open the dev server.
      host: true,
      proxy: {
        "/api": {
          target: `http://${ipAddress}:${port}`,
          changeOrigin: true,
          // When the phone can't be reached, answer 503 so the page can tell that apart from an error of the server.
          configure: (proxy) => {
            proxy.on("error", (_error, _request, response) => {
              if ("writeHead" in response && !response.headersSent) {
                response.writeHead(503, { "Content-Type": "application/json" });
                response.end(JSON.stringify({ error: "Server offline" }));
              }
            });
          },
        },
      },
    },
  };
});
