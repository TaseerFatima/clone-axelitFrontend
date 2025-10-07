import React from "react";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import { HelpCircle } from "iconoir-react";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        position: "sticky",   
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 0,           
        bgcolor: "#F6F6F6",   
        py: 2,
        px: 3,
        borderTop: "1px solid #e0e0e0",
      }}
    >
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
      >
        {/* Left side */}
        <Typography
          variant="body2"
          sx={{
            fontFamily: "Montserrat, sans-serif",
            fontSize: "14px",
            fontWeight: 400,
            color: "#555",
          }}
        >
          Copyright © 2025 <strong>axelit</strong>. All rights reserved 💖
          {"  "}
          <Link
            href="#"
            underline="hover"
            sx={{
              fontSize: "12px",
              color: "#2E5EE7",
              fontWeight: 500,
              ml: 1,
            }}
          >
            V1.0.0
          </Link>
        </Typography>

        {/* Right side */}
        <Typography
          variant="body2"
          sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
        >
          Need Help <HelpCircle width={14} height={14} />
        </Typography>
      </Stack>
    </Box>
  );
};

export default Footer;
