import "./globals.css";
import type {Metadata} from "next";
import {Toaster} from "sonner";
export const metadata:Metadata={title:"PixelMart — Create without limits",description:"Discover exceptional digital assets from independent creators."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}<Toaster richColors position="top-right"/></body></html>}
