import React, { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "styled-components";
import GlobalStyle from "styles/global";
import { lightTheme } from "styles/theme";
import Layout from "components/layout/Layout";
import { AllRoutes } from "routers/_index";
import { AnimatePresence } from "framer-motion";
import { GlobalModalProvider } from "components/ui/modal/context";
function App() {
  const [theme] = useState(lightTheme);
  return (
    <ThemeProvider theme={theme}>
      <GlobalModalProvider>
        <GlobalStyle />
        <BrowserRouter>
          <AnimatePresence>
            <Layout>
              <AllRoutes />
            </Layout>
          </AnimatePresence>
        </BrowserRouter>
      </GlobalModalProvider>
    </ThemeProvider>
  );
}

export default App;
