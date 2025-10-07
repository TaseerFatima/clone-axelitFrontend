import React from "react";
import Box from "@mui/material/Box";
import { Stack} from "@mui/material";
import Charts from "./RightGrid/Charts";
import Tracker from "./Tracker/Tracker";
import TotalHoursCard from './LeftGrid.tsx/TotalHoursCard'
import ProjectCard from "./LeftGrid.tsx/ProjectCard";
import TeamCard from "./LeftGrid.tsx/TeamCard";
import CoreTeamsCard from "./LeftGrid.tsx/CoreTeamsCard";
import UploadBox from "./RightGrid/UploadBox";
import GetStartedCard from "./GetStarted/GetStartedCard";
import Todaytasks from "./TodayTasks/Todaytasks";
import ProjectStatus from "../ProjectStatus/ProjectStatus";


const CardsGrid = () => {
  


  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          md: "repeat(2, 250px) 1fr", 
        },
        gap: 3,
        m: 2,
        mt: 4,
        alignItems: "start",
        width: "100%",
       
      }}
    >
      {/* LeftGrid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 3,
          gridColumn: { xs: "1 / -1", md: "span 2" },
        }}
      >
      <TotalHoursCard />
      <ProjectCard/>
      <TeamCard/>       
      <CoreTeamsCard/>       
      </Box>

      {/* Right Side Box */}
      <Stack direction="column">
       <UploadBox/> 
       <Charts />
      </Stack>


{/* Get Started + tracker */}
<Box sx={{ display: "flex", justifyContent: "space-between"}}>
     <GetStartedCard/>
      <Tracker/>
</Box>


{/* Todaytasks */}
<Stack spacing={3} direction="row" sx={{mt:62, display: "flex", justifyContent: "space-between"}}>
<Box sx={{ flex: 1, maxWidth: 420 }}>
    <Todaytasks />
  </Box>
<Box sx={{ flex: 1, maxWidth: 500 }}>
    <ProjectStatus /></Box>
</Stack>
      </Box>  
  
  );
};

export default CardsGrid;
