import useCookies from "common/cookie/useCookies";
import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "redux/hooks";
import { isTokenExpired, parseToken } from "utils/token_functions";
import { loginUser, logoutUser, selectAuth } from "./authSlice";
import { ILoginData } from "./_interface";

const useAuth = () => {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const auth = useAppSelector(selectAuth);
  const { setCookie, getCookie, removeCookie } = useCookies();
  const dispatch = useAppDispatch();

  function login(loginData: ILoginData) {
    dispatch(loginUser(loginData));
  }

  function logout() {
    dispatch(logoutUser());
    removeCookie("access_token");
  }

  useEffect(() => {
    const parsedToken = parseToken(auth.token);
    if (auth.user && auth.token) {
      setCookie("access_token", auth.token, parsedToken.exp);
    }
    getCookie("access_token").then((cookieToken) =>
      setAccessToken(cookieToken ? cookieToken : null)
    );
  }, [auth.user]);

  return { accessToken, auth, login, logout };
};

export default useAuth;
