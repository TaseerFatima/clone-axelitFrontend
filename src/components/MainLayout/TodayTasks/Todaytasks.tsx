import React from "react";
import {
  Box,
  Typography,
  Avatar,
  AvatarGroup,
  LinearProgress,
  Stack
} from "@mui/material";
import { Group,MoreHoriz,Copy } from "iconoir-react";
import { keyframes } from "@mui/system"; 

// Animation
const scrollAnimation = keyframes`
  0% { transform: translateY(0); }
  100% { transform: translateY(-45%); } 
`;
const Todaytasks = () => {
  const avatarHover = {
    width: 34,
    height: 34,
    transition: "transform 0.2s ease",
        "&:hover": {
      transform: "translateY(-6px)",
      zIndex: 10,
    },
  };
  return (
    <Box
  sx={{
    borderRadius: 6,
    
    height: 550,
    width: "425px",
    flexShrink: 0,
    display: "flex",
    ml: -34,
    flexDirection: "column",
    overflow: "hidden",
  }}
>
  {/* Static header */}
  <Box sx={{ px: 2, py: 1.5, bgcolor: "transparent" }}>
    <Typography
      sx={{
        fontFamily: "montserrat", 
        fontSize: 22,
        fontWeight: 600,
        color: "#15264B",
      }}
    >
      Today Tasks
    </Typography>
  </Box>

  {/* Scrolling content */}
  <Box
    sx={{
      flexGrow: 1,
      overflow: "hidden",
      position: "relative",
    }}
  >
    <Box
      sx={{
        display: "inline-block",
        animation: `${scrollAnimation} 5s linear infinite`,
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
      }}
    >
      <Stack direction="column" spacing={2}>
      {/* Develop API Integration */}
      <Box
        sx={{
          borderRadius: 6,
          height: 150,
          mx: 0.5,
          bgcolor: "#e2bafe",
        }}
      >
        <Typography
          sx={{
            fontFamily: "montserrat",
            fontSize: 16,
            fontWeight: 550,
            pt: 2,
            px: 3,
            color: "#2c1487",
          }}
        >
          Develop API Integration
        </Typography>

        {/* Avatars */}
        <Box
          sx={{ display: "flex", justifyContent: "flex-start", pl: 3, pt: 2 }}
        >
          <AvatarGroup
            max={3}
            spacing={16}
            sx={{
              "& .MuiAvatar-root": {
                border: "none",
                borderRadius: "50%",
              },
            }}
          >
            <Avatar src="6.png" sx={{ ...avatarHover, bgcolor: "#e6f4a3" }} />
            <Avatar src="4.png" sx={{ ...avatarHover, bgcolor: "#a119fb" }} />
            <Avatar src="5.png" sx={{ ...avatarHover, bgcolor: "#520bb0" }} />
          </AvatarGroup>
        </Box>

        {/* Progress bar + Percentage box */}
        <Box sx={{ display: "flex", alignItems: "center", mt: 3, mx: 3 }}>
          {/* Progress bar */}
          <Box sx={{ flexGrow: 1 }}>
            <LinearProgress
              variant="determinate"
              value={60}
              sx={{
                height: 15,
                borderRadius: 5,
                backgroundColor: "#d1c4e9",
                "& .MuiLinearProgress-bar": {
                  borderRadius: 5,
                  backgroundImage:
                    "linear-gradient(90deg,rgba(44, 20, 135, 1) 0%, rgba(0, 212, 255, 1) 35%, rgba(44, 20, 135, 1) 100%)", // gradient bar
                },
              }}
            />
          </Box>

          {/* Percentage small box */}
          <Box
            sx={{
              ml: 2,
              bgcolor: "#cac9ca", 
              color: "#807878",
              px: 1,
              py: 0.5,
              borderRadius: "8px",
              fontSize: 12,
              fontWeight: 600,
              minWidth: "50px",
              textAlign: "center",
               
            }}
          >
            + 60%
          </Box>
        </Box>
      </Box>

      {/* Test User Feedback */}
      <Box
        sx={{
          borderRadius: 6,
          height: 150,
          mx: 0.5,
          bgcolor: "#b2dabf",
        }}
      >
        <Typography
          sx={{
            fontFamily: "montserrat",
            fontSize: 16,
            fontWeight: 550,
            pt: 2,
            px: 3,
            color: "#34322E",
          }}
        >
          Test User Feedback
        </Typography>

        {/* Avatars */}
        <Box
          sx={{ display: "flex", justifyContent: "flex-start", pl: 3, pt: 2 }}
        >
          <AvatarGroup
            max={3}
            spacing={16}
            sx={{
              "& .MuiAvatar-root": {
                border: "none",
                borderRadius: "50%",
              },
            }}
          >
            <Avatar src="6.png" sx={{ ...avatarHover, bgcolor: "#1d532f" }} />
            <Avatar src="4.png" sx={{ ...avatarHover, bgcolor: "#a119fb" }} />
            <Avatar src="5.png" sx={{ ...avatarHover, bgcolor: "#520bb0" }} />
          </AvatarGroup>
        </Box>

        {/* Progress bar + Percentage box */}
        <Box sx={{ display: "flex", alignItems: "center", mt: 3, mx: 3 }}>
          {/* Progress bar */}
          <Box sx={{ flexGrow: 1 }}>
            <LinearProgress
              variant="determinate"
              value={80}
              sx={{
                height: 15,
                borderRadius: 5,
                backgroundColor: "#d1c4e9",
                "& .MuiLinearProgress-bar": {
                  borderRadius: 5,
                  backgroundImage:
                    "linear-gradient(90deg,rgba(52, 50, 46, 1) 0%, rgba(171, 140, 85, 1) 44%, rgba(66, 59, 47, 1) 100%)", // gradient bar
                },
              }}
            />
          </Box>

          {/* Percentage small box */}
          <Box
            sx={{
              ml: 2,
              bgcolor: "#cac9ca", 
              color: "#807878",
              px: 1,
              py: 0.5,
              borderRadius: "8px",
              fontSize: 12,
              fontWeight: 600,
              minWidth: "50px",
              textAlign: "center",
               
            }}
          >
            + 80%
          </Box>
        </Box>
      </Box>

      {/* Finalize Project Proposel */}
      <Box
        sx={{
          borderRadius: 6,
          height: 150,
          mx: 0.5,
          bgcolor: "#feb2f0",
        }}
      >
        <Typography
          sx={{
            fontFamily: "montserrat",
            fontSize: 16,
            fontWeight: 550,
            pt: 2,
            px: 3,
            color: "#963f86",
          }}
        >
          Finalize Project Proposel
        </Typography>

        {/* Avatars */}
        <Box
          sx={{ display: "flex", justifyContent: "flex-start", pl: 3, pt: 2 }}
        >
          <AvatarGroup
            max={3}
            spacing={16}
            sx={{
              "& .MuiAvatar-root": {
                border: "none",
                borderRadius: "50%",
              },
            }}
          >
            <Avatar src="6.png" sx={{ ...avatarHover, bgcolor: "#e859ce" }} />
            <Avatar src="4.png" sx={{ ...avatarHover, bgcolor: "#a119fb" }} />
            <Avatar src="5.png" sx={{ ...avatarHover, bgcolor: "#520bb0" }} />
          </AvatarGroup>
        </Box>

        {/* Progress bar + Percentage box */}
        <Box sx={{ display: "flex", alignItems: "center", mt: 3, mx: 3 }}>
          {/* Progress bar */}
          <Box sx={{ flexGrow: 1 }}>
            <LinearProgress
              variant="determinate"
              value={68}
              sx={{
                height: 15,
                borderRadius: 5,
                backgroundColor: "#d4cae7ff",
                "& .MuiLinearProgress-bar": {
                  borderRadius: 5,
                  backgroundImage:
                    "linear-gradient(90deg,rgba(150, 63, 134, 1) 10%, rgba(191, 128, 177, 1) 44%, rgba(158, 0, 126, 1) 100%)", // gradient bar
                },
              }}
            />
          </Box>

          {/* Percentage small box */}
          <Box
            sx={{
              ml: 2,
              bgcolor: "#cac9ca", 
              color: "#807878",
              px: 1,
              py: 0.5,
              borderRadius: "8px",
              fontSize: 12,
              fontWeight: 600,
              minWidth: "50px",
              textAlign: "center",
               
            }}
          >
            + 68%
          </Box>
        </Box>
      </Box>
      
      {/* Meeting */}
     <Box
  sx={{
    borderRadius: 6,
    height: 50,
    mx: 0.5,
    bgcolor: "#cfb2fc",
    px: 2,
  }}
>
  <Stack
    direction="row"
    alignItems="center"
    sx={{ height: "100%" }}
  >
    {/* Left Circle Icon */}
    <Box
      sx={{
        height: 36,
        width: 36,
        borderRadius: "50%",
        bgcolor: "#6100f2",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
      }}
    >
      <Group style={{ color: "white" }} />
    </Box>

    {/* Center Text */}
    <Typography
      sx={{
        flexGrow: 1,            
        textAlign: "center",   
        fontFamily: "montserrat",
        fontSize: 16,
        fontWeight: 550,
      }}
    >
      Meeting
    </Typography>

    {/* Right Side Icons */}
    <Stack direction="row" spacing={0.5}>
      <Box
        sx={{
          height: 36,
          width: 36,
          borderRadius: "50%",
          bgcolor: "#e1dede",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <MoreHoriz style={{ color: "#2c1487" }} />
      </Box>
      <Box
        sx={{
          height: 36,
          width: 36,
          borderRadius: "50%",
          bgcolor: "#e1dede",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Copy style={{ color: "#2c1487" }} />
      </Box>
    </Stack>
  </Stack>
</Box>

      {/* Design Homepage Layout */}
      <Box
        sx={{
          borderRadius: 6,
          height: 150,
          mx: 0.5,
          bgcolor: "#effbb2",
        }}
      >
        <Typography
          sx={{
            fontFamily: "montserrat",
            fontSize: 16,
            fontWeight: 550,
            pt: 2,
            px: 3,
            color: "#676b2c",
          }}
        >
         Design Homepage Layout
        </Typography>

        {/* Avatars */}
        <Box
          sx={{ display: "flex", justifyContent: "flex-start", pl: 3, pt: 2 }}
        >
          <AvatarGroup
            max={3}
            spacing={16}
            sx={{
              "& .MuiAvatar-root": {
                border: "none",
                borderRadius: "50%",
              },
            }}
          >
            <Avatar src="6.png" sx={{ ...avatarHover, bgcolor: "#d6ea6f" }} />
            <Avatar src="4.png" sx={{ ...avatarHover, bgcolor: "#a119fb" }} />
            <Avatar src="5.png" sx={{ ...avatarHover, bgcolor: "#520bb0" }} />
          </AvatarGroup>
        </Box>

        {/* Progress bar + Percentage box */}
        <Box sx={{ display: "flex", alignItems: "center", mt: 3, mx: 3 }}>
          {/* Progress bar */}
          <Box sx={{ flexGrow: 1 }}>
            <LinearProgress
              variant="determinate"
              value={35}
              sx={{
                height: 15,
                borderRadius: 5,
                backgroundColor: "#d8d8daff",
                "& .MuiLinearProgress-bar": {
                  borderRadius: 5,
                  backgroundImage:
                    "linear-gradient(90deg,rgba(103, 107, 44, 1) 10%, rgba(87, 87, 64, 1) 44%, rgba(57, 59, 29, 1) 100%)",
                },
              }}
            />
          </Box>

          {/* Percentage small box */}
          <Box
            sx={{
              ml: 2,
              bgcolor: "#cac9ca", 
              color: "#807878",
              px: 1,
              py: 0.5,
              borderRadius: "8px",
              fontSize: 12,
              fontWeight: 600,
              minWidth: "50px",
              textAlign: "center",
               
            }}
          >
            + 35%
          </Box>
        </Box>
      </Box>

      {/* Meeting */}
     <Box
  sx={{
    borderRadius: 6,
    height: 50,
    mx: 0.5,
    bgcolor: "#cfb2fc",
    px: 2,
  }}
>
  <Stack
    direction="row"
    alignItems="center"
    sx={{ height: "100%" }}
  >
    {/* Left Circle Icon */}
    <Box
      sx={{
        height: 36,
        width: 36,
        borderRadius: "50%",
        bgcolor: "#6100f2",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
      }}
    >
      <Group style={{ color: "white" }} />
    </Box>

    {/* Center Text */}
    <Typography
      sx={{
        flexGrow: 1,            
        textAlign: "center",   
        fontFamily: "montserrat",
        fontSize: 16,
        fontWeight: 550,
      }}
    >
      Meeting
    </Typography>

    {/* Right Side Icons */}
    <Stack direction="row" spacing={0.5}>
      <Box
        sx={{
          height: 36,
          width: 36,
          borderRadius: "50%",
          bgcolor: "#e1dede",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <MoreHoriz style={{ color: "#2c1487" }} />
      </Box>
      <Box
        sx={{
          height: 36,
          width: 36,
          borderRadius: "50%",
          bgcolor: "#e1dede",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Copy style={{ color: "#2c1487" }} />
      </Box>
    </Stack>
  </Stack>
</Box>

      {/* Meeting */}
     <Box
  sx={{
    borderRadius: 6,
    height: 50,
    mx: 0.5,
    bgcolor: "#b2dabf",
    px: 2,
  }}
>
  <Stack
    direction="row"
    alignItems="center"
    sx={{ height: "100%" }}
  >
    {/* Left Circle Icon */}
    <Box
      sx={{
        height: 36,
        width: 36,
        borderRadius: "50%",
        bgcolor: "#295035",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
      }}
    >
      <Group style={{ color: "white" }} />
    </Box>

    {/* Center Text */}
    <Typography
      sx={{
        flexGrow: 1,            
        textAlign: "center",   
        fontFamily: "montserrat",
        fontSize: 16,
        fontWeight: 550,
      }}
    >
      Meeting
    </Typography>

    {/* Right Side Icons */}
    <Stack direction="row" spacing={0.5}>
      <Box
        sx={{
          height: 36,
          width: 36,
          borderRadius: "50%",
          bgcolor: "#e1dede",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <MoreHoriz style={{ color: "#2c1487" }} />
      </Box>
      <Box
        sx={{
          height: 36,
          width: 36,
          borderRadius: "50%",
          bgcolor: "#e1dede",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Copy style={{ color: "#2c1487" }} />
      </Box>
    </Stack>
  </Stack>
</Box>
      </Stack>
      </Box>
      </Box>
    </Box>
  );
};

export default Todaytasks;
