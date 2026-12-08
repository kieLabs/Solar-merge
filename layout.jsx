import './globals.css';

export const metadata = {
  title: 'Solar Merge — GAMERKie',
  description: 'Merge Pluto and the eight planets in a smooth, offline-friendly cosmic physics puzzle.',
  themeColor: '#08132d',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
