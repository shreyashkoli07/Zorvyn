import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box
      sx={{
        mt: 4,
        py: 2,
        textAlign: "center",
        borderTop: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper"
      }}
    >
      <Typography variant="body2" color="text.secondary">
        © {new Date().getFullYear()} Shreyash Koli. All rights reserved.
      </Typography>
    </Box>
  );
}