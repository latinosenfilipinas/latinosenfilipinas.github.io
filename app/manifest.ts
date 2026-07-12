import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tango Rides PH",
    short_name: "Tango Rides PH",
    description: "Premium small-group bicycle experiences in the Philippines.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f3ec",
    theme_color: "#052b48",
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  };
}
