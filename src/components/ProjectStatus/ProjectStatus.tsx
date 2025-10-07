import { useState } from "react";
import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  Box,
  Chip,
  Button,
  Stack,
  Pagination,
  Typography,
   PaginationItem,
} from "@mui/material";

// 🧠 Table Data
function createData(
  name: string,
  status: string,
  teamLead: string,
  priority: string,
  remarks: string,
  avatar: string
) {
  return { name, status, teamLead, priority, remarks, avatar };
}


const rows = [
  createData(
    "Web Redesign",
    "In Progress",
    "Alice",
    "High",
    "Design phase completed",
    "4.png"
  ),
  createData(
    "Mobile App",
    "Completed",
    "Bob",
    "Medium",
    "Project deployed",
    "5.png"
  ),
  createData(
    "Campaign",
    "Not Started",
    "Charlie",
    "Low",
    "Campaign to start soon",
    "6.png"
  ),
  createData(
    "E-Commerce",
    "In Progress",
    "Daisy",
    "High",
    "Initial setup",
    "avatar2.png"
  ),
  createData(
    "Social Media",
    "Completed",
    "Eve",
    "Low",
    "Campaign launched",
    "4.png"
  ),
  createData(
    "SEO Optimization",
    "In Progress",
    "Frank",
    "Medium",
    "Keyword analysis ongoing",
    "avatar1.png"
  ),
  createData(
    "UI/UX Revamp",
    "Scheduled",
    "Grace",
    "Low",
    "Resources allocated",
    "6.png"
  ),
];

// 🎨 Helper for status color
const statusColor = (status: string) => {
  switch (status) {
    case "Completed":
      return { color: "#b2dabf", label: "Completed" };
    case "In Progress":
      return { color: "#effbb2", label: "In Progress" };
    case "Not Started":
      return { color: "eee", label: "Not Started" };
    case "Scheduled":
      return { color: "#e2bafe", label: "Scheduled" };
    default:
      return { color: "#eee", label: status };
  }
};

export default function ProjectStatus() {
const [page, setPage] = useState<number>(2);
  return (
    <Box
      sx={{
        width: 600,
        height: 480,
        
      }}
    >
        <Typography sx={{fontFamily: "Montserrat"
 , fontSize:22, fontWeight:600,px: 2 , py:1.5 ,color: "#15264B",bgcolor:"transparent"}}>Project Status</Typography>
      <TableContainer component={Paper} sx={{ boxShadow: "none", borderRadius: 7,mx:2 ,overflow: "auto", }}>
        <Table
          sx={{
            minWidth: 700,
            "& .MuiTableCell-root": {
              paddingY: 0.5,
              paddingX: 1,
              border:"none"
            },
          }}
          size="small"
          aria-label="project status table"
        >
          <TableHead
            sx={{
              "& .MuiTableCell-root": {
                fontFamily: "Montserrat",
                fontSize: 14,
                fontWeight: 650,
                textAlign: "left",
                color: "#333",
                "& td, & th": { border: "none" },
              },
            }}
          >
            <TableCell>Project</TableCell>
            <TableCell align="center">Status</TableCell>
            <TableCell align="center">Team Lead</TableCell>
            <TableCell align="center">Priority</TableCell>
            <TableCell align="center">Remarks</TableCell>
          </TableHead>

          <TableBody>
            {rows.map((row) => (
              <TableRow
                key={row.name}
                sx={{
                  "&:hover": { backgroundColor: "transparent" },
                  "& td, & th": { border: "none" },
                }}
              >
                {/* Project */}
                <TableCell>
                  <Button
                    sx={{
                      fontFamily: "montserrat",
                      fontSize: 16,
                      fontweight: 700,
                      textTransform: "none",
                      color: "#34322E",
                    }}
                  >
                    {row.name}
                  </Button>
                </TableCell>

                {/* Status */}
                <TableCell>
                  <Chip
                    label={statusColor(row.status).label}
                    color={statusColor(row.status).color as any}
                    variant="filled"
                    size="small"
                    sx={{
                      fontWeight: 500,
                      textTransform: "none",
                      borderRadius: "8px",
                      backgroundColor: statusColor(row.status).color,
                      color: "#000",
                    }}
                  />
                </TableCell>

                {/* Team Lead */}
                <TableCell
                  sx={{
                    verticalAlign: "middle",
                    paddingLeft: 3,
                    paddingRight: 1.5,
                  }}
                >
                  <Box
                    sx={{
                      width: 34,
                      height: 34,
                      borderRadius: "50%",
                      backgroundColor: "#646464",
                      display: "flex",
                      alignItems: "center",
                      mx: "auto",
                      justifyContent: "center",
                    }}
                  >
                    <Avatar
                      src={row.avatar}
                      alt={row.teamLead}
                      sx={{ width: 28, height: 28 }}
                    />
                  </Box>
                </TableCell>

                {/* Priority */}
                <TableCell>
                  <Button
                    sx={{
                      fontWeight: 600,
                      fontFamily: "Montserrat",
                      fontSize: 14,
                      textTransform: "none",
                      color: "#34322E",
                    }}
                  >
                    {row.priority}
                  </Button>
                </TableCell>

                {/* Remarks */}
                <TableCell align="left">
                  <Button
                    sx={{
                      fontWeight: 500,
                      fontFamily: "Montserrat",
                      fontSize: 14,
                      textTransform: "none",
                      color: "#34322E",
                    }}
                  >
                    {row.remarks}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Stack direction="row" spacing={2} sx={{pt:5,pl:2}}>
        <Typography sx={{fontFamily:"Montserrat",fontSize:16,fontWeight:400,color: "#15264B",}}>Showing 7 to 20 of 20 entries</Typography>
      <Stack spacing={2} alignItems="center">
      <Pagination
        count={3}
        size="large"
        page={page}
        onChange={(_, value) => setPage(value)}
        shape="rounded"
        renderItem={(item) => (
          <PaginationItem
            {...item}
            slots={{
              previous: () => <span>Previous</span>,
              next: () => <span>Next</span>,
            }}
            disabled={item.type === "previous"}
            sx={{
              fontFamily: "Montserrat",
              fontWeight: 600,
              textTransform: "none",
              borderRadius: "8px",
              border: "1px solid #b2b2b2",
              color: "#8c76f0",
              "&.MuiPaginationItem-root": {
                bgcolor: "white",
              },
              "&.Mui-selected": {
                bgcolor: "#8c76f0",
                color: "#fff",
                border: "1px solid #e3b9fe",
              },
              "&:hover": {
                bgcolor: "#f5e9ff",
              },
            }}
          />
        )}
      />
    </Stack>
      </Stack>
    </Box>
    
  );
}
