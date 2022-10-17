import React from "react";
import { useRoutes } from "react-router-dom";
import {
  OrderedListPage,
  HomePage,
  HamburgerPage,
  ModalPage,
  ButtonPage,
  HeaderPage,
  SliderPage,
  FormPage,
  TablePage,
  GridPage,
  MenuPage,
  TypographyPage,
  ImagesPage,
  SidebarPage,
  TabsPage,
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
      element: <FormPage />,
    },
    {
      path: "/table",
      element: <TablePage />,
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
      path: "/header",
      element: <HeaderPage />,
    },
    {
      path: "/slider",
      element: <SliderPage />,
    },
    {
      path: "/grid",
      element: <GridPage />,
    },
    {
      path: "/menu",
      element: <MenuPage />,
    },
    {
      path: "/typography",
      element: <TypographyPage />,
    },
    {
      path: "/images",
      element: <ImagesPage />,
    },
    {
      path: "/sidebar",
      element: <SidebarPage />,
    },
    {
      path: "/tabs",
      element: <TabsPage />,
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
