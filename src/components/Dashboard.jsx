import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import HomeSharpIcon from "@mui/icons-material/HomeSharp";
import { createTheme } from "@mui/material/styles";
import DescriptionIcon from "@mui/icons-material/Description";
import { AppProvider } from "@toolpad/core/AppProvider";
import { DashboardLayout } from "@toolpad/core/DashboardLayout";
import { useDemoRouter } from "@toolpad/core/internal";
import Home from "./Home";
const demoTheme = createTheme({
  cssVariables: {
    colorSchemeSelector: "data-toolpad-color-scheme",
  },
  colorSchemes: { light: true, dark: true },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 600,
      lg: 1200,
      xl: 1536,
    },
  },
});
function DemoPageContent({ pathname }) {
  return (
    <Box
      sx={{
        py: 4,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      {pathname === "/home" && <Home />}
    </Box>
  );
}
DemoPageContent.propTypes = {
  pathname: PropTypes.string.isRequired,
};

function Dashboard(props) {
  const { window } = props;
  const router = useDemoRouter("");
  const demoWindow = window !== undefined ? window() : undefined;
  return (
    <>
      <AppProvider
        navigation={[
          {
            segment: "home",
            title: "Home",
            icon: <HomeSharpIcon />,
          },
          {
            segment: "about",
            title: "About Us",
            icon: <DescriptionIcon />,
          },
        ]}
        router={router}
        theme={demoTheme}
        window={demoWindow}
      >
        <DashboardLayout>
          <DemoPageContent pathname={router.pathname} />
          
        </DashboardLayout>
      </AppProvider>
    </>
  );
}

export default Dashboard;
