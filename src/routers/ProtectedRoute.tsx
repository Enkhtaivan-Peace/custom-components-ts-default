import AppLayout from "components/layout/AppLayout";
import LoginPage from "pages/Login/LoginPage";
import React, { Suspense } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "redux/auth/useAuth";
import { IProtectedRoute } from "./_interface";

const ProtectedRoute = ({ children }: IProtectedRoute) => {
  const { localUser, auth } = useAuth();
  const navigate = useNavigate();
  React.useEffect(() => {
    if (!localUser) {
      navigate("/login");
    }
  }, [auth.user]);
  // return auth.user ? (
  //   <AppLayout>
  //     <Suspense fallback={<div>spinner</div>}>{children}</Suspense>
  //   </AppLayout>
  // ) : (
  //   <LoginPage />
  // );
  return (
    <AppLayout>
        <Suspense fallback={<div>spinner</div>}>{children}</Suspense>
    </AppLayout>
  )
};

export default ProtectedRoute;
