import React, { useState } from "react";
import Box from "@mui/material/Box";
import { Button, Stack } from "@mui/material";

const UploadBox = () => {
    const [fileName, setFileName] = useState("");

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setFileName(event.target.files[0].name);
    }
  };
  return (
    <Box
          component="section"
          sx={{
            p: 4,
            bgcolor: "#e2d8f0",
            border: "2px dashed #2e5ee7",
            borderRadius: 6,
            opacity: 1,
            Width: 510,
            height: 155,
            
            textAlign: "center",
            flexShrink: 0,
            overflow: "hidden",
            
          }}
        >
          <Stack
            direction="column"
            spacing={0}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
            }}
          >
            <img src="R.gif" alt="gif" width="40" height="40" />

            <Button
              disableRipple
              variant="text"
              component="label"
              sx={{
                fontFamily: "Montserrat, sans-serif",
                fontSize: "20px",
                fontWeight: 600,
                color: "#2E5EE7",
                textTransform: "none",
                p: 0,
                m: 0,
                "&:hover": {
                  backgroundColor: "transparent", 
                  color: "#2E5EE7", 
                },
              }}
            >
              No Files Available!
              <input hidden type="file" onChange={handleFileChange} />
            </Button>

            <Button
              disableRipple
              variant="text"
              component="label"
              sx={{
                fontFamily: "Montserrat, sans-serif",
                fontSize: "14px",
                fontWeight: 650,
                color: "#282632",
                textTransform: "none",
                p: 0,
                m: 0,
                "&:hover": {
                  backgroundColor: "transparent",
                  color: "#282632", 
                },
              }}
            >
              Unfortunately, there's no open files right now
              <input hidden type="file" onChange={handleFileChange} />
            </Button>

            {fileName && <p>Uploaded: {fileName}</p>}
          </Stack>
        </Box>
  )
}

export default UploadBox
