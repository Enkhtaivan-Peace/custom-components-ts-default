import React from "react";
import { useRoutes } from "react-router-dom";
import {
  OrderedListPage,
  HomePage,
  HamburgerPage,
  ModalPage,
  ButtonPage,
} from "pages/_index";
import Products from "components/ProductScreen/Products";
const AllRoutes = () => {
  const routes = [
    {
      path: "/",
      element: <HomePage />,
    },
    {
      path: "/hamburger",
      element: <HamburgerPage />,
    },
    {
      path: "/form",
      element: <HamburgerPage />,
    },
    {
      path: "/table",
      element: <HamburgerPage />,
    },
    {
      path: "/list",
      element: <OrderedListPage />,
    },
    {
      path: "/modal",
      element: <ModalPage />,
    },
    {
      path: "/button",
      element: <ButtonPage />,
    },
    {
      path: "/reduxExample",
      element: <Products />,
    },
  ];
  const mainRouters = useRoutes(routes);
  return <>{mainRouters}</>;
};

export default AllRoutes;
