"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { ChapterProgressHud } from "@/components/environment/ChapterProgressHud";

const PersistentEnvironment = dynamic(
  () =>
    import("@/components/environment/PersistentEnvironment").then(
      (m) => m.PersistentEnvironment
    ),
  { ssr: false }
);

export function EnvironmentShell() {
  const [mountedAfterPaint, setMountedAfterPaint] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMountedAfterPaint(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <>
      {mountedAfterPaint && <PersistentEnvironment />}
      <ChapterProgressHud />
    </>
  );
}
