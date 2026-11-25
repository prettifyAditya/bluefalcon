import { Suspense } from "react";
import "../../../public/admin-assets/styles/style.css";
import MainHeaderFooter from "@/components/backendcomponents/MainHeaderFooter";
import NextTopLoader from "nextjs-toploader";
import "../../../public/admin-assets/fonts/font.css";
import { Toaster } from "react-hot-toast";
import { ReduxProvider } from "../../../store/ReduxProvider";
import Loader from "@/app/loading";
import AdminAuthGuard from "@/components/backendcomponents/AdminAuthGuard";

export const metadata = {
  title: "BlueFalcon - Admin Panel",
  description: "Admin Panel for BlueFalcon",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ReduxProvider>
          <NextTopLoader color="#243b56" showSpinner={false} />
          <MainHeaderFooter />
          <AdminAuthGuard>
            <Suspense fallback={<Loader />}>
              {children}
            </Suspense>
          </AdminAuthGuard>
          <Toaster
            position="top-center"
            reverseOrder={true}
            toastOptions={{
              duration: 2000,
            }}
          />
        </ReduxProvider>
      </body>
    </html>
  );
}