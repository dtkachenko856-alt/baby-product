import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  appType: "mpa",
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: [
        "index.html",
        "shop/index.html",
        "bundles/index.html",
        "how-it-works/index.html",
        "our-story/index.html",
        "faqs/index.html",
        "cart/index.html",
        "checkout/index.html",
        "products/winglet/index.html",
        "products/clip/index.html",
        "products/teether/index.html",
        "products/tether/index.html",
        "products/first/index.html",
        "products/twin/index.html",
      ],
    },
  },
});
