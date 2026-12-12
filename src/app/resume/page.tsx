import type { Metadata } from "next";
import CvPage from "@/components/CvPage";

// The old /resume address shows the same CV.
export const metadata: Metadata = { title: "CV", alternates: { canonical: "/cv" } };

export default CvPage;
