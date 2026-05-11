import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://blog.haarshklean.com"),
  title: {
    default: "HAARSH KLEAN Cleaning Blog | Saskatoon Home Care Tips",
    template: "%s | HAARSH KLEAN",
  },
  description:
    "Helpful residential cleaning guides from HAARSH KLEAN for homeowners in Saskatoon and surrounding areas.",
  openGraph: {
    type: "website",
    siteName: "HAARSH KLEAN Cleaning Blog",
    images: [
      {
        url: "https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=1600",
        width: 1600,
        height: 1067,
        alt: "Clean modern kitchen and living space",
      },
    ],
  },
};

export const viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
