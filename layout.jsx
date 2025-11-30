    import './globals.css'

export const metadata = {
  title: 'My Landing - Demo',
  description: 'Responsive landing page built with Next.js and Tailwind CSS'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
  
}
