import type { Metadata } from "next";
import Arts from "../arts/page";

// The old /photography address shows the Arts page.
export const metadata: Metadata = { title: "Arts", alternates: { canonical: "/arts" } };

export default Arts;
