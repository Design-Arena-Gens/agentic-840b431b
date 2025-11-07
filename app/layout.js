export const metadata = {
  title: 'Professional CV - Interactive Resume',
  description: 'Modern and interactive curriculum vitae',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
