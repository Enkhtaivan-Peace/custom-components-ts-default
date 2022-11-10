import React from "react";
import { useRoutes } from "react-router-dom";
import {
  AccordionPage,
  TooltipPage,
  ListPage,
  HomePage,
  HamburgerPage,
  ModalPage,
  ButtonPage,
  HeaderPage,
  SliderPage,
  RouleteSliderPage,
  FormPage,
  FormElementsPage,
  TablePage,
  GridPage,
  MenuPage,
  TypographyPage,
  ImagesPage,
  SidebarPage,
  TabsPage,
  RichTextEditorPage,
  InfiniteScrollPage,
  FramerPage,
  GsapPage,
  MultiplePanelsPage,
  MegaMenuPage,
  ToasterPage,
  LoaderPage,
  NotFoundPage,
} from "pages/_index";
import Products from "components/_ProductScreen/Products";
const AllRoutes = () => {
  const routes = [
    {
      path: "/",
      element: <HomePage />,
    },
    {
      path: "/accordion",
      element: <AccordionPage />,
    },
    {
      path: "/tooltip",
      element: <TooltipPage />,
    },
    {
      path: "/hamburger",
      element: <HamburgerPage />,
    },
    {
      path: "/loader",
      element: <LoaderPage />,
    },
    {
      path: "/form",
      element: <FormPage />,
    },
    {
      path: "/formElements",
      element: <FormElementsPage />,
    },
    {
      path: "/table",
      element: <TablePage />,
    },
    {
      path: "/list",
      element: <ListPage />,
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
      path: "/rouleteSlider",
      element: <RouleteSliderPage />,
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
      path: "/megaMenu",
      element: <MegaMenuPage />,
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
      path: "/editor",
      element: <RichTextEditorPage />,
    },
    {
      path: "/infiniteScroll",
      element: <InfiniteScrollPage />,
    },
    {
      path: "/multiplePanels",
      element: <MultiplePanelsPage />,
    },
    {
      path: "/gsap",
      element: <GsapPage />,
    },
    {
      path: "/framer",
      element: <FramerPage />,
    },
    {
      path: "/toaster",
      element: <ToasterPage />,
    },
    {
      path: "/reduxExample",
      element: <Products />,
    },
    {
      path: "*",
      element: <NotFoundPage />,
    },
  ];
  const mainRouters = useRoutes(routes);
  return <>{mainRouters}</>;
};

export default AllRoutes;
