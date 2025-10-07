import React, { useState, useEffect, useRef } from "react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { Stack } from "@mui/system";
import { ShareAndroidSolid } from "iconoir-react";
import RefreshIcon from "@mui/icons-material/Refresh";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import StopOutlinedIcon from "@mui/icons-material/StopOutlined";

// Stopwatch session type
interface Session {
  id: number;
  duration: string;
}

const Tracker: React.FC = () => {
  const [time, setTime] = useState<number>(0);
  const [running, setRunning] = useState<boolean>(false);
  const [sessions, setSessions] = useState<Session[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // stopwatch effect
  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running]);

  // format time hh:mm:ss
  const formatTime = (time: number): string => {
    const hrs = String(Math.floor(time / 3600)).padStart(2, "0");
    const mins = String(Math.floor((time % 3600) / 60)).padStart(2, "0");
    const secs = String(time % 60).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  };

  // Play button
  const handleStart = (): void => {
    setRunning(true);
  };

  // Stop button
  const handleStop = (): void => {
    setRunning(false);
    if (time > 0) {
      setSessions((prev) => [
        ...prev,
        { id: prev.length + 1, duration: formatTime(time) },
      ]);
    }
  };

  // Reset button
  const handleReset = (): void => {
    setRunning(false);
    setTime(0);
  };

  // Static/customized boxes data
  const staticBoxes = [
    { id: "s1", label: "Session 1", duration: "00:01:23", color: "#cfb2fc" },
    { id: "s2", label: "Session 2", duration: "00:02:15", color: "#e3b9fe" },
    { id: "s3", label: "Session 3", duration: "00:03:05", color: "#feb2f0" },
    { id: "s4", label: "Session 4", duration: "00:04:40", color: "#effbb2" },
    { id: "s5", label: "Session 5", duration: "00:05:55", color: "#b2dabf" },
  ];

  return (
    <Box
      sx={{
      
        ml: 3, 
        borderRadius: 3,
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        p: 2,
        width: 510,
        height: 410,
      }}
    >
       <Box
        sx={{
          px: 2,
          py: 1.5,
          bgcolor: "transparent",
          flexShrink: 0,
        }}
      >
        <Typography
          sx={{
            fontFamily: "Montserrat",
            fontSize: 22,
            fontWeight: 600,
            color: "#15264B",
          }}
        >
          Tracker
        </Typography>
      </Box>
      <Box
        sx={{
          flexGrow: 1,
           display: "flex",
      flexDirection: "column",
          px: 1,
          bgcolor:"#fff",
          borderRadius:6
        }}
      >
      <Box sx={{ display: "flex", justifyContent: "flex-end",mt:1 }}>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            bgcolor: "#e3b9fe",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <IconButton sx={{ color: "#083c80", width: 40, height: 40 }}>
            <ShareAndroidSolid />
          </IconButton>
        </Box>
      </Box>

      {/* Stopwatch Time */}
      <Box sx={{ flexGrow: 0, textAlign: "center", mt: 1 }}>
        <Typography
          sx={{
            fontSize: "35px",
            fontWeight: 600,
            color: "#2a2233",
            fontFamily: "montserrat",
          }}
        >
          {formatTime(time)}
        </Typography>
      </Box>

      {/* Control Buttons */}
      <Stack
        direction="row"
        spacing={1}
        sx={{ alignItems: "center", justifyContent: "center", mt: 4 }}
      >
        <IconButton
          onClick={handleStart}
          sx={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            bgcolor: "#e3b9fe",
            "&:hover": {
              bgcolor: "#e3b9fe",
              border: "1px solid #083c80",
            },
          }}
        >
          <PlayArrowIcon sx={{ color: "#083c80", width: 24, height: 24 }} />
        </IconButton>

        <IconButton
          onClick={handleStop}
          sx={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            bgcolor: "#ea5976",
            "&:hover": {
              bgcolor: "#ea5976",
            },
          }}
        >
          <StopOutlinedIcon sx={{ color: "white", width: 24, height: 24 }} />
        </IconButton>

        <IconButton
          onClick={handleReset}
          sx={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            bgcolor: "#cfb2fc",
            "&:hover": {
              bgcolor: "#e3b9fe",
              border: "1px solid #083c80",
            },
          }}
        >
          <RefreshIcon sx={{ color: "#083c80", width: 24, height: 24 }} />
        </IconButton>
      </Stack>

      {/* Sessions List */}
      <Box
        sx={{
          flexGrow: 1,
          mt: 3,
          overflowY: "auto",
          width: "100%", 
          maxHeight:150,
          mb:2
        }}
      >
        <Stack direction="column" sx={{ gap: 1, width: "100%" }}>
      
          {staticBoxes.map((box) => (
            <Box
              key={box.id}
              sx={{
                width: "100%", 
                height: 50,
                bgcolor: box.color,
                borderRadius: 20,
                px: 2,
              }}
            >
              <Stack
                direction="row"
                sx={{
                  justifyContent: "space-between",
                  alignItems: "center",
                  height: "100%",
                  fontSize: "20px",
                  fontWeight: 600,
                  color: "#083c80",
                  fontFamily: "montserrat",
                }}
              >
                <Typography>{box.label}</Typography>
                <Typography>{box.duration}</Typography>
              </Stack>
            </Box>
          ))}

          {/* Dynamic stopwatch sessions */}
          {sessions.map((session) => (
            <Box
              key={session.id}
              sx={{
                width: "100%", 
                height: 50,
                bgcolor: "#e3b9fe",
                borderRadius: 20,
                px: 2,
                
              }}
            >
              <Stack
                direction="row"
                sx={{
                  justifyContent: "space-between",
                  alignItems: "center",
                  height: "100%",
                  fontSize: "20px",
                  fontWeight: 600,
                  color: "#083c80",
                  fontFamily: "montserrat",
                }}
              >
                <Typography>Session {session.id}</Typography>
                <Typography>{session.duration}</Typography>
              </Stack>
            </Box>
          ))}
        </Stack>
      </Box>
      </Box>
    </Box>
  );
};

export default Tracker;
