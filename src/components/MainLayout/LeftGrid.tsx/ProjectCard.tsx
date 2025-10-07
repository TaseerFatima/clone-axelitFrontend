import React from 'react'
import Box from "@mui/material/Box";
import { Button, Stack} from "@mui/material"
import AvatarGroup from "@mui/material/AvatarGroup";
import Avatar from "@mui/material/Avatar";

const ProjectCard = () => {
     const avatarHover = {
  width: 28,
  height: 28,
  transition: "transform 0.2s ease",
  "&:hover": {
    transform: "translateY(-6px)",
    zIndex: 10,
  },
};
  return (
            <Box
              component="section"
              sx={{
                p: 0,
                bgcolor: "#c3ace6",
                borderRadius: 6,
                minHeight: 200,
                opacity:2,
                overflow: "hidden",
                width: "100%", 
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
                    bgcolor: "#d9c5f8",
                    height: 28,
                    borderRadius: "20px",
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "10px",
                    fontWeight: 600,
                    color: "#083c80",
                    textTransform: "none",
                    px: 4,
                    minWidth: "70px",
                    maxWidth: "120px",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    textOverflow: "ellipsis",
                    justifyContent: "center",
                    boxShadow: "none",
                  }}
                >
                  📱 Mobile app
                </Button>
    
                <Button
                  disableRipple
                  disableElevation
                  variant="contained"
                  sx={{
                    bgcolor: "transparent",
                    height: 28,
                    borderRadius: "20px",
                    fontFamily: "Montserrat, sans-serif",
                    border: "1px dashed grey",
                    borderColor: "#2E5EE7",
                    fontSize: "12px",
                    fontWeight: 500,
                    color: "#083c80",
                    textTransform: "none",
                    px: 3.5,
                    minWidth: "70px",
                    maxWidth: "120px",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    textOverflow: "ellipsis",
                    justifyContent: "center",
                    boxShadow: "none",
                  }}
                >
                  Marketing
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
                    color: "#083c80",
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
                      color: "#083C8099",
                    },
                  }}
                >
                  Project Alpha
                </Button>
                <Button
                  disableRipple
                  variant="text"
                  sx={{
                    bgcolor: "transparent",
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "12px",
                    fontWeight: 500,
                    color: "#2e5ee7",
                    textTransform: "none",
                    px: 2,
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    textOverflow: "ellipsis",
                    py: 0, // 👈 remove vertical padding
                    minWidth: "unset", // 👈 prevent extra width
                    minHeight: "unset",
                    lineHeight: 1.2,
                    "&:hover": {
                      color: "2e5ee6",
                    },
                  }}
                >
                  Revolutionizing ideas.,...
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
        <AvatarGroup max={3} spacing={16}>
      <Avatar sx={{ ...avatarHover, border: "2px solid #a227f6 !important" }} src="avatar1.png" />
      <Avatar sx={{ ...avatarHover, border: "2px solid #bddbc6 !important" }} src="avatar2.png" />
      <Avatar sx={{ ...avatarHover, border: "2px solid #2e5ee7 !important" }} src="avatar3.png" />
    </AvatarGroup>
    
                <Button
                  disableRipple
                  disableElevation
                  variant="contained"
                  sx={{
                    bgcolor: "#d9c5f8",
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
                  🔥 1h left
                </Button>
              </Stack>
            </Box>
  )
}

export default ProjectCard
