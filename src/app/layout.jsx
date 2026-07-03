import "./globals.css";
import { Toaster } from "react-hot-toast"
import Navbar from "@/components/store/Navbar"
import Footer from "@/components/store/Footer";
import ReduxProvider from "@/redux/provider"
export default function RootLayout({
  children
}) {
  return (
    <html lang="en">
      <body>
          <ReduxProvider>
          

          <Navbar />
        {children}
        </ReduxProvider>
          <Toaster
          position="top-right"
          toastOptions={{ duration: 4000 }}
        />
        <Footer />
      </body>
    </html>
  )
}

