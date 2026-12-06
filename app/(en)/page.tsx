import { Homepage } from "@/components/site";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("en", "home");

export default function Page() {
  return <Homepage language="en" />;
}
