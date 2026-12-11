import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Natashia Medley, PhD — Senior Software Engineer",
  description: "PhD Computer Science / AI, 【entity-Rutgers¦canonical_name=Rutgers】. Rust, Maths, Physics, AI Evaluation. PhysRust Lab, MathProof AI, DebugLab Rust.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}