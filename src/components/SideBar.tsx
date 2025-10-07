import { ExpandLess, ExpandMore } from "@mui/icons-material";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import {
  AppBar,
  Box,
  Collapse,
  CssBaseline,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tab,
  Tabs,
  Toolbar,
  Typography,
} from "@mui/material";
import {
  AppleShortcuts,
  Archive,
  Book,
  BookmarkBook,
  ChatBubbleQuestion,
  Component,
  Handbag,
  HomeAlt,
  KeyframesCouple,
  LayoutRight,
  Lifebelt,
  Map,
  MultiplePages,
  PageStar,
  ReportColumns,
  ShoppingBagPlus,
  ViewGrid,
  WarningTriangle,
} from "iconoir-react";
import React, { useState } from "react";
import CardsGrid from "./MainLayout/CardsGrid";
import Footer from "./MainLayout/Footer";

const drawerWidth = 250;

interface Section {
  title: string;
  heading?: string;
  items?: string[];
  icon?: React.ReactNode;
}

const Sidebar: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState<boolean>(true);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});
  const [tabValues, setTabValues] = useState<Record<string, number>>({});
  const [activeSection, setActiveSection] = useState<string>("");

  const handleDrawerToggle = () => setDrawerOpen(!drawerOpen);

  const handleSectionToggle = (label: string) => {
    setOpenSections((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const handleTabChange = (
    section: string,
    _: React.SyntheticEvent,
    newValue: number
  ) => {
    setTabValues((prev) => ({ ...prev, [section]: newValue }));
  };

  const sections: Section[] = [
    {
      heading: "Dashboard",
      icon: <HomeAlt width={20} height={20} color="#000" />,
      title: "Dashboard",
      items: ["Project", "Ecommerce"],
    },
    {
      title: "Apps",
      icon: <AppleShortcuts width={20} height={20} color="#000" />,
      items: [
        "Calender",
        "Profile",
        "Project Page",
        "To-Do",
        "API",
        "Ticket",
        "Email Page",
        "E-shop",
        "Invoice",
        "Chat",
        "File manager",
        "Bookmark",
        "Kanban Board",
        "Timeline",
        "FAQS",
        "Pricing",
        "Gallery",
        "Blog Page",
      ],
    },
    { title: "Widget", icon: <ViewGrid width={20} height={20} color="#000" /> },

    {
      heading: "Components",
      icon: <Handbag width={20} height={20} color="#000" />,
      title: "UI Kits",
      items: [
        "Cheatsheet",
        "Alert",
        "Badges",
        "Buttons",
        "Cards",
        "Dropdowns",
        "Grid",
        "Avtar",
        "Tabs",
        "Accordions",
        "Progress",
        "Notifications",
        "Lists",
        "Helper Classes",
        "Background",
        "Divider",
        "Ribbons",
        "Editor",
        "Collapse",
        "Footer",
        "Shadow",
        "Wrapper",
        "Bullet",
        "Placeholder",
        "Allignement Thing",
      ],
    },
    {
      title: "Advance UI",
      icon: <ShoppingBagPlus width={20} height={20} color="#000" />,
      items: [
        "Models",
        "Offcanvas Toggle",
        "Sweat Alert",
        "Scrollbar",
        "Spinners",
        "Animation",
        "Video Embed",
        "Tour",
        "Slider",
        "Bootstrap slider",
        "Scrollpy",
        "Rating",
        "Prismjs",
        "Count Down",
        "Count up",
        "Draggable",
        "Tree View",
        "Block Ui",
      ],
    },
    {
      title: "Icons",
      icon: <Component width={20} height={20} color="#000" />,
      items: [
        "Fontawesome",
        "Flag",
        "Tabler",
        "Weather",
        "Animated",
        "Iconoir",
        "Phosphor",
      ],
    },
    {
      title: "Misc",
      icon: <BookmarkBook width={20} height={20} color="#000" />,
    }, // simple item

    {
      heading: "Maps & Charts",
      icon: <Map width={20} height={20} color="#000" />,
      title: "Maps",
      items: ["Google Map", "Leaflet map"],
    },
    {
      title: "Charts",
      icon: <Lifebelt width={20} height={20} color="#000" />,
      items: ["Chart js", "ApexCharts"],
    },

    {
      heading: "Tables & Forms",
      icon: <LayoutRight width={20} height={20} color="#000" />,
      title: "Table",
      items: ["Basic Table", "Data Table"],
    },
    {
      title: "Forms Elements",
      icon: <Archive width={20} height={20} color="#000" />,
      items: [
        "Form Validation",
        "Basic Input",
        "Checkbox & Radio",
        "Input Groups",
        "Input Masks",
        "Floating Label",
        "Datetimepicker",
        "Touchspinr",
        "Select2",
        "Switch",
        "Range slide",
        "Typeahead",
        "Textarea",
        "Clipboard",
        "File Upload",
        "Dual Listbox",
        "Default Form",
      ],
    },
    {
      title: "Ready To Use",
      icon: <ReportColumns width={20} height={20} color="#000" />,
      items: ["Form Wizard", "Form Tables"],
    },

    {
      heading: "Pages",
      title: "Auth Pages",
      icon: <Book width={20} height={20} color="#000" />,
      items: [
        "SignIn",
        "SignIn with Bg-image",
        "Sign Up",
        "Sign up with Bg-image",
        "Password Resset",
        "Password Resset with Bg-image",
        "Password Create",
        "Password Create with Bg-image",
        "Lock Screen",
        "Lock Screen with bg-image",
        "Two-Step Verification",
        "Two-Step Verification with Bg-image",
      ],
    },
    {
      title: "Error Pages",
      icon: <WarningTriangle width={20} height={20} color="#000" />,
      items: [
        "Bad Request",
        "Forbidden",
        "Not Found",
        "Internal Server",
        "Service Unavailable",
      ],
    },
    {
      title: "Other Pages",
      icon: <MultiplePages width={20} height={20} color="#000" />,
      items: [
        "Blank",
        "Maintainance",
        "Landing Page",
        "Coming Soon",
        "Sitemap",
        "Privacy Policy",
        "Terms & conditions",
      ],
    },

    {
      heading: "Others",
      icon: <KeyframesCouple width={20} height={20} color="#000" />,
      title: "2 Level",
      items: ["Blank", "Another Level"],
    },
    {
      title: "Document",
      icon: <PageStar width={20} height={20} color="#000" />,
    }, // simple item
    {
      title: "Support",
      icon: <ChatBubbleQuestion width={20} height={20} color="#000" />,
    }, // simple item
  ];

  return (
    <Box sx={{ display: "flex", fontFamily: "Montserrat, bold" }}>
      <CssBaseline />

      {/* Top Navbar */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backgroundColor: "#F6F6F6",
          ml: drawerOpen ? `${drawerWidth}px` : "60px",
          width: drawerOpen
            ? `calc(100% - ${drawerWidth}px)`
            : `calc(100% - 60px)`,
          transition: "all 0.3s ease",
        }}
      >
        <Toolbar>
          <IconButton
            onClick={handleDrawerToggle}
            sx={{
              backgroundColor: "#E6E6E6",
              borderRadius: "50%",
              p: 1.2,
              "&:hover": { backgroundColor: "#d9d9d9" },
            }}
          >
            <GridViewOutlinedIcon sx={{ color: "#15264B", fontSize: 20 }} />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Sidebar Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerOpen ? drawerWidth : 60,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerOpen ? drawerWidth : 60,
            backgroundColor: "white",
            borderRight: "none",
            paddingTop: 3,
            transition: "width 0.3s ease",
          },
        }}
      >
        {/* Logo */}
        <Box sx={{ textAlign: "center", mb: 2, ml: drawerOpen ? 4 : 0 }}>
          {drawerOpen ? (
            <img src="logo.png" alt="Logo" style={{ width: "160px" }} />
          ) : (
            <img src="logo.png" alt="Logo" style={{ width: "40px" }} />
          )}
        </Box>

        {/* Sections */}
        <List>
          {sections.map((section, index) => (
            <React.Fragment key={index}>
              {/* Heading */}
              {drawerOpen && section.heading && (
                <Typography
                  variant="caption"
                  sx={{
                    fontFamily: "Montserrat, sans-serif",
                    fontWeight: 500,
                    textDecoration: "underline",
                    textTransform: "uppercase",
                    color: "#9f919a",
                    px: 2,
                    mt: 2,
                    mb: 1,
                  }}
                >
                  {section.heading}
                </Typography>
              )}

              {section.items ? (
                <>
                  <ListItemButton
                    disableRipple
                    selected={activeSection === section.title}
                    onClick={() => {
                      handleSectionToggle(section.title);
                      setActiveSection(section.title);
                    }}
                    sx={{
                      "& .MuiTypography-root": {
                        fontFamily: "Montserrat, sans-serif",
                        fontWeight: 500,
                        color: "#282632",
                        fontSize: "16px",
                      },
                      "&.Mui-selected .MuiTypography-root": {
                        color: "#241187",
                        fontWeight: 600,
                        fontSize: "18px",
                      },
                      "&:hover": {
                        backgroundColor: "transparent",
                      },
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: drawerOpen ? 36 : "auto",
                        justifyContent: "center",
                        transition: "all 0.3s ease",
                      }}
                    >
                      {section.icon}
                    </ListItemIcon>

                    {drawerOpen && (
                      <ListItemText
                        primary={section.title}
                        sx={{
                          opacity: drawerOpen ? 1 : 0,
                          transition: "opacity 0.3s ease",
                        }}
                      />
                    )}
                    {drawerOpen &&
                      (openSections[section.title] ? (
                        <ExpandLess />
                      ) : (
                        <ExpandMore />
                      ))}
                  </ListItemButton>

                  <Collapse
                    in={openSections[section.title] && drawerOpen}
                    timeout="auto"
                    unmountOnExit
                  >
                    <Tabs
                      orientation="vertical"
                      value={tabValues[section.title] || 0}
                      onChange={(e, newValue) =>
                        handleTabChange(section.title, e, newValue)
                      }
                      TabIndicatorProps={{
                        sx: { left: 2, right: "auto" },
                      }}
                      sx={{
                        "& .MuiTab-root": {
                          textTransform: "none",
                          alignItems: "flex-start",
                          fontFamily: "Montserrat, sans-serif",
                          fontSize: "14px",
                          fontWeight: 600,
                          color: "#9f919a",
                        },
                        "& .MuiTab-root.Mui-selected": {
                          color: "#c084fc",
                          fontWeight: 600,
                        },
                        "& .MuiTabs-indicator": {
                          backgroundColor: "#c084fc",
                        },
                      }}
                    >
                      {section.items.map((item, i) => (
                        <Tab key={i} label={item} />
                      ))}
                    </Tabs>
                  </Collapse>
                </>
              ) : (
                <ListItemButton
                  sx={{
                    "& .MuiTypography-root": {
                      fontFamily: "Montserrat, sans-serif",
                      fontWeight: 500,
                      color: "#282632",
                      fontSize: "16px",
                    },
                    "&:hover .MuiTypography-root": {
                      color: "#241187",
                      fontWeight: 600,
                      fontSize: "18px",
                    },
                  }}
                >
                  {drawerOpen && section.icon && (
                    <ListItemIcon sx={{ minWidth: 32 }}>
                      {section.icon}
                    </ListItemIcon>
                  )}
                  {drawerOpen && <ListItemText primary={section.title} />}
                </ListItemButton>
              )}
            </React.Fragment>
          ))}
        </List>
      </Drawer>

      <Box
        component="main"
        sx={{
          bgcolor: "#F6F6F6",
          display: "flex",
          flexDirection: "column",
          width: drawerOpen
            ? `calc(100% - ${drawerWidth}px)`
            : `calc(100% - 60px)`,
          transition: "all 0.3s ease",
          mt: 6,
        }}
      >
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexWrap: "wrap",
            gap: 2,
            flex: 1,
          }}
        >
          <CardsGrid />
        </Box>

        <Footer />
      </Box>
    </Box>
  );
};

export default Sidebar;
