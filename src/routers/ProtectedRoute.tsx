import AppLayout from "components/layout/AppLayout";
import LoginPage from "pages/Login/LoginPage";
import React, { Suspense } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "redux/auth/useAuth";
import { IProtectedRoute } from "./_interface";

const ProtectedRoute = ({ children }: IProtectedRoute) => {
  const { accessToken, auth } = useAuth();
  const navigate = useNavigate();
  React.useEffect(() => {
    if (!auth.user) {
      navigate("/login");
    }
    console.log("protected route renders ...");
  }, [auth.user]);
  return accessToken ? (
    <AppLayout>
      <Suspense fallback={<div>spinner</div>}>{children}</Suspense>
    </AppLayout>
  ) : (
    <LoginPage />
  );
};

export default ProtectedRoute;
