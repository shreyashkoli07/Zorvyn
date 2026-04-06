import { Box, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "../common/Footer";

const drawerWidth = 240;

export default function DashboardLayout({ children }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [open, setOpen] = useState(false);

  return (
    <Box sx={{ display: "flex" }}>

      {/* Sidebar */}
      <Sidebar
        open={isMobile ? open : true}
        toggleSidebar={() => setOpen(false)}
        variant={isMobile ? "temporary" : "permanent"}
        width={drawerWidth}
      />

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: isMobile ? "100%" : `calc(100% - ${drawerWidth}px)`,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          bgcolor: "background.default"
        }}
      >
        <Navbar toggleSidebar={() => setOpen(true)} />

        <Box sx={{ flexGrow: 1, p: { xs: 2, md: 3 } }}>
          {children}
        </Box>

        <Footer />
      </Box>
    </Box>
  );
}