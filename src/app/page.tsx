import { HomePage } from "@/components/Home";
import { preload } from "react-dom";

export default function Home() {
  preload("/assets/img/can-hero.webp", {
    as: "image",
    fetchPriority: "high",
  });

  return <HomePage />;
}
