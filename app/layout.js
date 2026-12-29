import '@fontsource-variable/bricolage-grotesque'
import './shop.css'

export const metadata = { title: 'Corner Shop', description: 'Bread, milk, eggs and tomatoes, close to home.' }

export default function Layout({ children }) {
  return <html lang="en"><body>{children}</body></html>
}
