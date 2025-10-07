import React from 'react'
import Box from "@mui/material/Box";
import { Button, Stack} from "@mui/material";
const TotalHoursCard = () => {
  return (

      <Box
                component="section"
                sx={{
                  border: "2px dashed grey",
                  borderColor: "#7d6eb3",
                  borderRadius: 6,
                  minHeight: 200,
                  display: "flex",
                  flexDirection: "column",
                  width: "100%",
                  maxWidth: 250,
                  alignItems: "flex-start",
                  justifyContent: "flex-start",
                  p: 0,
                }}
              >
                <Stack
                  direction="column"
                  spacing={0.5}
                  sx={{ alignItems: "flex-start", pl: 2 }}
                >
                  <Button
                    disableRipple
                    variant="text"
                    sx={{
                      color: "#2a2233",
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: "20px",
                      fontWeight: 600,
                      textTransform: "none",
                      pt: 3,
                      minWidth: "unset",
                      lineHeight: 1,
                      "&:hover": { backgroundColor: "transparent",  color: "#646464", },
                    }}
                  >
                    Total Hours
                  </Button>
      
                  <Button
                    disableRipple
                    variant="text"
                    sx={{
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: "40px",
                      fontWeight: 700,
                      color: "#2c1487",
                      textTransform: "none",
                      minWidth: "unset",
                      lineHeight: 1,
                      "&:hover": { backgroundColor: "transparent", color: "#1a0d66" },
                    }}
                  >
                    12H
                  </Button>
                </Stack>
      
                {/* Bottom Labels + Bars */}
                <Stack
                  direction="row"
                  alignItems="flex-start"
                  sx={{
                    px: 3,
                    pt: 6,
                    pb: 3,
                    width: "100%",
                    gap: 0.5,
                  }}
                >
                  {/* Productive */}
                  <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
                    <Button
                      disableRipple
                      variant="text"
                      sx={{
                        fontFamily: "Montserrat, sans-serif",
                        fontSize: "14px",
                        fontWeight: 600,
                        textTransform: "none",
                        color: "#2E5EE7",
                        p: 0,
                        minWidth: "unset",
                        lineHeight: 1,
                        "&:hover": { backgroundColor: "transparent" },
                      }}
                    >
                      Productive
                    </Button>
                    <Box
                      sx={{
                        height: 8,
                        width: "100%", 
                        borderRadius: 8,
                        bgcolor: "#083c80",
                        mt: 0.5,
                      }}
                    />
                  </Box>
      
                  {/* Middle */}
                  <Box
                    sx={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-end",
                    }}
                  >
                    <Button
                      disableRipple
                      variant="text"
                      sx={{
                        fontFamily: "Montserrat, sans-serif",
                        fontSize: "14px",
                        fontWeight: 600,
                        textTransform: "none",
                        color: "#2E5EE7",
                        p: 0,
                        minWidth: "unset",
                        lineHeight: 1,
                        "&:hover": { backgroundColor: "transparent" },
                      }}
                    >
                      Middle
                    </Button>
                    <Box
                      sx={{
                        height: 8,
                        width: "100%",
                        borderRadius: 8,
                        bgcolor: "#083C8099",
                        mt: 0.5,
                      }}
                    />
                  </Box>
      
                  {/* Idle */}
                  <Box
                    sx={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-end",
                    }}
                  >
                    <Button
                      disableRipple
                      variant="text"
                      sx={{
                        fontFamily: "Montserrat, sans-serif",
                        fontSize: "14px",
                        fontWeight: 600,
                        textTransform: "none",
                        color: "#2E5EE7",
                        p: 0,
                        minWidth: "unset",
                        lineHeight: 1,
                        "&:hover": { backgroundColor: "transparent" },
                      }}
                    >
                      Idle
                    </Button>
                    <Box
                      sx={{
                        height: 8,
                        width: "100%",
                        borderRadius: 8,
                        bgcolor: "#2E5EE74D",
                        mt: 0.5,
                      }}
                    />
                  </Box>
                </Stack>
              </Box>

  )
}

export default TotalHoursCard
