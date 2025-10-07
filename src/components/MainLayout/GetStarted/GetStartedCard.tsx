import React from 'react'
import Box from "@mui/material/Box";
import { Button, Stack, Typography } from "@mui/material";

const GetStartedCard = () => {
  return (
    <Box
  sx={{
    width: 520,
    height: 450,
    flexShrink: 0,
    borderRadius: 6,
    bgcolor: "#e2bafe",
    isolation: "isolate", 
  }}
>
  <Box sx={{ position: "relative", width: "100%", height: "100%" }}>
    <Stack sx={{ display: "flex", textAlign: "center" }}>
      <Typography
        sx={{
          fontFamily: "Montserrat, sans-serif",
          fontSize: "22px",
          fontWeight: 600,
          color: "#2a2233",
          textalign: "center",
        }}
      >
        Get Started{" "}
        <Button
          disableRipple
          variant="text"
          sx={{
            color: "#8C76F0",
            fontFamily: "Montserrat, sans-serif",
            fontSize: "24px",
            fontWeight: 600,
            textTransform: "none",
            "&:hover": { backgroundColor: "transparent", color: "#bb8bd9" },
          }}
        >
          Effortlessly.
        </Button>{" "}
      </Typography>
    </Stack>

    <Button
      disableRipple
      variant="text"
      sx={{
        color: "#282632",
        fontFamily: "Montserrat, sans-serif",
        fontSize: "15px",
        fontWeight: 500,
        textTransform: "none",
        "&:hover": { backgroundColor: "transparent", color: "#646464" },
      }}
    >
      Connect your team's tools and unlock a unified view of every project's
      progress, deadlines, and team contributions.
    </Button>

    {/* Avatar image (top-right) */}
    <Box
      component="img"
      src="avatar.png"
      alt="avatar"
      sx={{
        width: 250,
        height: 250,
        objectFit: "contain",
        position: "absolute",
        bottom: "164px",
        right: 20,
        zIndex: 0,
      }}
    />

    {/* Dribbble */}
    <Box
      component="img"
      src="dribbble.png"
      alt="dribbble"
      sx={{
        width: 50,
        height: 50,
        position: "absolute",
        right: "175px",
        top: "107px",
        zIndex: 1,
        animation: "circle-rotate 10s linear infinite",
        "@keyframes circle-rotate": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      }}
    />

    {/* Chat image (bottom-center) */}
    <Box
      component="img"
      src="chat.png"
      alt="chat"
      sx={{
        width: 330,
        height: 330,
        objectFit: "contain",
        position: "absolute",
        bottom: "-36px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 1,
      }}
    />

    {/* Slack */}
    <Box
      component="img"
      src="slack.png"
      alt="slack"
      sx={{
        width: 120,
        height: 120,
        objectFit: "contain",
        position: "absolute",
        bottom: "12px",
        left: 17,
        zIndex: 1,
        animation: "customShakeY 5s infinite ease-in-out",
        "@keyframes customShakeY": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "10%, 30%, 50%, 70%, 90%": {
            transform: "translate3d(0, -2.4px, 0)",
          },
          "20%, 40%, 60%, 80%": {
            transform: "translate3d(0, 2.4px, 0)",
          },
        },
      }}
    />
  </Box>
</Box>
  )
}

export default GetStartedCard
