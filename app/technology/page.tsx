"use client";

import { NavV3, useV3Lang } from "@/components/v3/v3-chrome";

export default function TechnologyPageV3() {
  const { lang } = useV3Lang();

  return (
    <>
      <NavV3 lang={lang} mode="subpage" />
      <main className="min-h-screen bg-[#FAF9F5]" />
    </>
  );
}
