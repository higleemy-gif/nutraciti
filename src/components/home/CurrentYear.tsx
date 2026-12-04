"use client";

import { useEffect, useState } from "react";

// Static pages are rendered at build time, so the year is refreshed in the browser
// as well. The footer copyright never goes out of date (guide 5.4).
export default function CurrentYear({ initial }: { initial: number }) {
  const [year, setYear] = useState(initial);
  useEffect(() => { setYear(new Date().getFullYear()); }, []);
  return <>{year}</>;
}
