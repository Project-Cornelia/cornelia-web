import { LinkrunnerScript } from '@linkrunner/web/next'
import './globals.css'

// Linkrunner Web SDK token for the Cornelia project (Linkrunner dashboard > Settings >
// Project Details). It is a public, client-side token, not a secret.
const LINKRUNNER_WEB_TOKEN = 'lr_web_0779cd74aa1d442fbb9d6dfd'

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://projectcornelia.org'),
  title: 'Project Cornelia AINA Foundation',
  description: "Making every woman's voice central to all conversations that matter",
  openGraph: {
    title: 'Project Cornelia AINA Foundation',
    description: "Making every woman's voice central to all conversations that matter",
    type: 'website',
  },
  icons: {
    icon: '/images/p_cornelia_logo.svg',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&family=Crimson+Pro:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface text-on-surface">
        {children}
        <LinkrunnerScript token={LINKRUNNER_WEB_TOKEN} />
      </body>
    </html>
  )
}
