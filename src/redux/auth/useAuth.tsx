import useCookies from "common/cookie/useCookies";
import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "redux/hooks";
import { isTokenExpired, parseToken } from "utils/token_functions";
import { loginUser, logoutUser, selectAuth } from "./authSlice";
import { ILoginData } from "./_interface";

const useAuth = () => {
  const auth = useAppSelector(selectAuth);
  const { setCookie, removeCookie } = useCookies();
  const dispatch = useAppDispatch();

  function login(loginData: ILoginData) {
    dispatch(loginUser(loginData));
  }

  async function logout() {
    dispatch(logoutUser());
    if (!auth.user) {
      removeCookie("access_token");
    }
  }

  useEffect(() => {
    const parsedToken = parseToken(auth.token);
    if (auth.token) {
      setCookie("access_token", auth.token, parsedToken.exp);
    }
  }, [auth.token]);

  return { auth, login, logout };
};

export default useAuth;
