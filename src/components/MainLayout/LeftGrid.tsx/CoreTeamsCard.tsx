import React from 'react'
import Box from "@mui/material/Box";
import { Button, Stack} from "@mui/material";
import AvatarGroup from "@mui/material/AvatarGroup";
import Avatar from "@mui/material/Avatar"

const CoreTeamsCard = () => {
  return (
    <Box
          component="section"
          sx={{
            p: 0,
            bgcolor: "#edf6bc",
            borderRadius: 6,
            minHeight: 200,
            overflow: "hidden",
            width: "100%", 
            maxWidth: 250,
          }}
        >
          <Button
            disableRipple
            variant="text"
            sx={{
              bgcolor: "transparent",
              fontFamily: "Montserrat, sans-serif",
              fontSize: "20px",
              fontWeight: 600,
              color: "#34322e",
              textTransform: "none",
              px: 2,
              overflow: "hidden",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
              py: 2,
              minWidth: "unset", 
              minHeight: "unset",
              lineHeight: 1.2,
              "&:hover": {
                color: "#646464",
              },
            }}
          >
            💼 Core Teams
          </Button>

          <Stack
            direction="row"
            spacing={0}
            sx={{ alignItems: "baseline", pt: 1 }}
          >
            <Button
              disableRipple
              variant="text"
              sx={{
                bgcolor: "transparent",
                fontFamily: "Montserrat, sans-serif",
                fontSize: "40px",
                fontWeight: 700,
                color: "#5f6100",
                textTransform: "none",
                pl: 2, 
                py: 0,
                minWidth: "unset",
                lineHeight: 1.2,
                "&:hover": { color: "#6c5f12" },
              }}
            >
              1K
            </Button>

            <Button
              disableRipple
              variant="text"
              sx={{
                bgcolor: "transparent",
                fontFamily: "Montserrat, sans-serif",
                fontSize: "10px",
                fontWeight: 500,
                color: "#34322e",
                textTransform: "none",
                px: 0,
                py: 0,
                minWidth: "unset",
                lineHeight: 1.2,
                "&:hover": { color: "#646464" },
              }}
            >
              Team members
            </Button>
          </Stack>

          <Stack
            direction="row"
            sx={{ alignItems: "flex-start", pt: 4, px: 2 }}
          >
            <AvatarGroup spacing={16}>
              {["avatar1.png", "avatar2.png", "avatar3.png"].map((src, i) => (
                <Avatar
                  key={i}
                  src={src}
                  sx={{
                    width: 30,
                    height: 30,
                    border: "none",
                    transition: "transform 0.2s ease",
                    "&:hover": {
                      transform: "translateY(-6px)",
                      zIndex: 10, 
                    },
                  }}
                />
              ))}

              <Avatar
                sx={{
                  width: 30,
                  height: 30,
                  border: "none",
                  fontSize: "12px",
                  backgroundColor: "#646464",
                  color: "white",
                  transition: "transform 0.2s ease",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    zIndex: 10,
                  },
                }}
              >
                10+
              </Avatar>
            </AvatarGroup>
          </Stack>
        </Box>
  )
}

export default CoreTeamsCard
