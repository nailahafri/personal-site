import type { ReactNode } from "react";
import { Document } from "@/components/Document";

export default function RootLayout({ children }: { children: ReactNode }) {
  return <Document locale="id">{children}</Document>;
}
