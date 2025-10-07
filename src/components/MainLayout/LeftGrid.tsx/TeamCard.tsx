import React from 'react'
import Box from "@mui/material/Box";
import { Button, Stack} from "@mui/material";
import AvatarGroup from "@mui/material/AvatarGroup";
import Avatar from "@mui/material/Avatar";

const TeamCard = () => {
      const avatarHover = {
  width: 28,
  height: 28,
  transition: "transform 0.2s ease",
  "&:hover": {
    transform: "translateY(-6px)",
    zIndex: 10,
  },
}
  return (
     <Box
              component="section"
              sx={{
                p: 0,
                bgcolor: "#bddbc6",
                borderRadius: 6,
                minHeight: 200,
                overflow: "hidden",
                width: "100%", // responsive stretch
                maxWidth: 250,
              }}
            >
              <Stack
                direction="row"
                spacing={1}
                sx={{ alignItems: "flex-start", p: 2, pr: 6 }}
              >
                <Button
                  disableRipple
                  disableElevation
                  variant="contained"
                  sx={{
                    bgcolor: "#c5e1cd",
                    height: 28,
                    borderRadius: "20px",
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "10px",
                    fontWeight: 600,
                    color: "#34322e",
                    textTransform: "none",
                    px: 1,
                    minWidth: "40px",
                    maxWidth: "80px",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    textOverflow: "ellipsis",
                    justifyContent: "center",
                    boxShadow: "none",
                  }}
                >
                  ⚡API
                </Button>
    
                <Button
                  disableRipple
                  disableElevation
                  variant="contained"
                  sx={{
                    bgcolor: "transparent",
                    height: 26,
                    borderRadius: "20px",
                    fontFamily: "Montserrat, sans-serif",
                    border: "1px dashed grey",
                    borderColor: "#9a5c80",
                    fontSize: "12px",
                    fontWeight: 500,
                    color: "#34322e",
                    textTransform: "none",
                    px: 2,
                    minWidth: "50px",
                    maxWidth: "100px",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    textOverflow: "ellipsis",
                    justifyContent: "center",
                    boxShadow: "none",
                  }}
                >
                  Web Develo…
                </Button>
              </Stack>
    
              <Stack direction="column" sx={{ alignItems: "flex-start", pt: 1 }}>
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
                    py: 0, 
                    minWidth: "unset", 
                    minHeight: "unset",
                    lineHeight: 1.2,
                    "&:hover": {
                      color: "#646464",
                    },
                  }}
                >
                  Project Beta
                </Button>
                <Button
                  disableRipple
                  variant="text"
                  sx={{
                    bgcolor: "transparent",
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "12px",
                    fontWeight: 500,
                    color: "#147834",
                    textTransform: "none",
                    px: 2,
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    textOverflow: "ellipsis",
                    py: 0, 
                    minWidth: "unset",
                    minHeight: "unset",
                    lineHeight: 1.2,
                    "&:hover": {
                      color: "2e5ee6",
                    },
                  }}
                >
                  Innovating solutions for...
                </Button>
              </Stack>
    
              <Stack
                direction="row"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  pt: 6,
                  px: 2,
                }}
              >
                <AvatarGroup max={2} spacing={16}>
                   <Avatar sx={{ ...avatarHover, border: "2px solid #a227f6 !important" }} src="avatar2.png" />
                   <Avatar sx={{ ...avatarHover, border: "2px solid #fb00cd !important" }} src="avatar1.png" />
                </AvatarGroup>
    
                <Button
                  disableRipple
                  variant="contained"
                  disableElevation
                  sx={{
                    bgcolor: "#c5e1cd",
                    height: 24,
                    borderRadius: "8px",
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "10px",
                    fontWeight: 600,
                    color: "#083c80",
                    textTransform: "none",
                    px: 2,
                    minWidth: "70px",
                    maxWidth: "120px",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    textOverflow: "ellipsis",
                    justifyContent: "center",
                    boxShadow: "none",
                  }}
                >
                  ✨2D left
                </Button>
              </Stack>
            </Box>
  )
}

export default TeamCard
