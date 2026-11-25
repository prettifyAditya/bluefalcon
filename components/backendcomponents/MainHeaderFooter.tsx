'use client';
import Header from "./Header";
import SideNav from "./SideNav";
import { usePathname } from 'next/navigation';
import { useSelector } from 'react-redux';

export default function MainHeaderFooter() {
  const pathname = usePathname();
  const hideLayout = ['/blue-falcon-admin/login'];
  const shouldHideLayout = hideLayout.some(path => pathname?.startsWith(path));
  const { isAuthenticated, token } = useSelector(
    (state: any) => state.backendAuth || { isAuthenticated: false, token: null }
  );

  if (shouldHideLayout || (!isAuthenticated && !token)) {
    return null;
  }

  return (
    <>
      <Header />
      <SideNav />
    </>
  );
}