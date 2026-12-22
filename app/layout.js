import './globals.css';
export const metadata = {
  title: 'MB Groupe | Organisation d’événements à Abidjan',
  description: 'MB Groupe organise concerts, festivals, événements d’entreprise et cérémonies en Côte d’Ivoire.',
};
export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
