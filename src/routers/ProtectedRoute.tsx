import useCookies from "common/cookie/useCookies";
import { getLocal } from "common/storage/storageHook";
import AppLayout from "components/layout/AppLayout";
import LoginPage from "pages/Login/LoginPage";
import React, { FC, Suspense, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "redux/auth/useAuth";
import { IProtectedRoute } from "./_interface";

const ProtectedRoute = ({ children }: IProtectedRoute) => {
  const { getCookie } = useCookies();
  const { auth } = useAuth();
  const [token, setToken] = useState<string | null>(null);
  useEffect(() => {
    getCookie("access_token").then((token) => setToken(token!));
  }, [token]);
  return auth.user ? (
    <AppLayout>
      <Suspense fallback={<div>spinner</div>}>{children}</Suspense>
    </AppLayout>
  ) : (
    <LoginPage />
  );
};

export default ProtectedRoute;
