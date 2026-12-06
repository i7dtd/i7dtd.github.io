import type { ReactNode } from "react";
import "../../globals.css";

export default function RussianLayout({ children }: { children: ReactNode }) {
  return <html lang="ru"><body>{children}</body></html>;
}
