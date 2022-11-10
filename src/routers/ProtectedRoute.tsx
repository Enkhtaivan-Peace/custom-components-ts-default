import AppLayout from "components/layout/AppLayout";
import LoginPage from "pages/Login/LoginPage";
import React, { Suspense } from "react";
import useAuth from "redux/auth/useAuth";
import { IProtectedRoute } from "./_interface";

const ProtectedRoute = ({ children }: IProtectedRoute) => {
  const { accessToken } = useAuth();

  return accessToken ? (
    <AppLayout>
      <Suspense fallback={<div>spinner</div>}>{children}</Suspense>
    </AppLayout>
  ) : (
    <LoginPage />
  );
};

export default React.memo(ProtectedRoute);
