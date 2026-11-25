"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { useCheckLoginQuery } from "@/store/slices/authAPISlice";
import { clearAuth } from "@/store/slices/authReducer";
import Loader from "@/app/loading";

const LOGIN_PATH = "/blue-falcon-admin/login";

export default function AdminAuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();
  const [mounted, setMounted] = useState(false);
  const isLoginPage = pathname?.startsWith(LOGIN_PATH);
  const { isAuthenticated, token } = useSelector(
    (state: any) => state.backendAuth || { isAuthenticated: false, token: null }
  );
  const { data: checkData, isLoading, isError, isSuccess } = useCheckLoginQuery(
    undefined,
    {
      skip: isLoginPage,
      refetchOnMountOrArgChange: true,
    }
  );
  useEffect(() => {
    setMounted(true);
  }, []);
  useEffect(() => {
    if (!mounted) return;
    if (isLoginPage) {
      if (isAuthenticated && token && checkData?.loggedIn) {
        router.replace("/blue-falcon-admin/dashboard");
      }
      return;
    }
    if (!token && !isAuthenticated) {
      router.replace(LOGIN_PATH);
      return;
    }
    if (isError || (isSuccess && !checkData?.loggedIn)) {
      dispatch(clearAuth());
      router.replace(LOGIN_PATH);
    }
  }, [mounted, isLoginPage, isAuthenticated, token, isError, isSuccess, checkData, router, dispatch]);

  if (!mounted) {
    return <Loader />;
  }
  if (isLoginPage) {
    return <>{children}</>;
  }
  if (!isAuthenticated && !token) {
    return <Loader />;
  }
  if (isError || (isSuccess && !checkData?.loggedIn)) {
    return <Loader />;
  }
  if (isLoading && !token) {
    return <Loader />;
  }
  return <>{children}</>;
}
