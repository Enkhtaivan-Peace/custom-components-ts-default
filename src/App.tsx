import React, { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "styled-components";
import GlobalStyle from "styles/global";
import { lightTheme } from "styles/theme";
// import AppLayout from "components/layout/AppLayout";
import ProtectedRoute from "routers/ProtectedRoute";
import { AllRoutes } from "routers/_index";
import { AnimatePresence } from "framer-motion";
import { GlobalModalProvider } from "components/ui/modal/context";
import Sidebarmenu from "components/ui/sidebarmenu/Sidebarmenu";
import { useAppSelector } from "redux/hooks";
import { selectGlobalStore } from "redux/sidebar/sidebarSlice";
import { ToasterProvider } from "components/ui/toaster/_context";
import { config } from "common/config/config";
function App() {
  const [theme] = useState(lightTheme);
  const { isSidebarOpen } = useAppSelector(selectGlobalStore);
  return (
    <ThemeProvider theme={theme}>
      <GlobalModalProvider>
        <ToasterProvider>
          <GlobalStyle />
          <BrowserRouter>
            <AnimatePresence>
              <ProtectedRoute>
                <AllRoutes />
              </ProtectedRoute>
              <Sidebarmenu key={"sidebarmenu"} open={isSidebarOpen} />
            </AnimatePresence>
          </BrowserRouter>
        </ToasterProvider>
      </GlobalModalProvider>
    </ThemeProvider>
  );
}

export default App;
