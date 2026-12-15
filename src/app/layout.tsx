import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Himanshu Narwat — Personal Portfolio",
  description:
    "Personal portfolio of Himanshu Narwat — B.Tech CSE student at Manav Rachna University, Faridabad. Explore his Random Forest machine learning work, academic journey, and verified certificates.",
  keywords: [
    "Himanshu Narwat",
    "Portfolio",
    "Manav Rachna University",
    "Machine Learning",
    "Random Forest",
    "Computer Science",
    "Faridabad",
  ],
  openGraph: {
    title: "Himanshu Narwat — Personal Portfolio",
    description:
      "Student, aspiring developer, and technology enthusiast. Featuring verified ML project contributions, certifications, and academic timeline.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#F7F2E9] text-[#40352F] antialiased">
        {children}
      </body>
    </html>
  );
}
