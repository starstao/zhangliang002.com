import type { ReactNode } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { siteMetadata } from "@/data/site-copy";

export const metadata = siteMetadata("zh-CN");

export default function ChineseLayout({ children }: { children: ReactNode }) {
  return <SiteLayout locale="zh-CN">{children}</SiteLayout>;
}
