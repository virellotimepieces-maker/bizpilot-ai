import type { MetadataRoute } from "next";
import { marketingRobots } from "@/lib/marketing/site";

export default function robots(): MetadataRoute.Robots {
  return marketingRobots();
}
