import React from 'react'
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button,
} from "@mui/material";

const Navbar = () => {
  return (
    <AppBar position="static" style={{ background: '#ADD8E6' }}>
      <Toolbar
        variant="dense"
        sx={{ display: "flex", justifyContent: "space-between" }}
      >
        {/* Left side: Title */}
        <Typography
          variant="h4"
          component="div"
          sx={{
            fontFamily: "revert",
            fontSize: "500",
            color: "black",
          }}
        >
          Job Portal
        </Typography>

        {/* Right side: Buttons */}
        <Box sx={{ display: "flex", gap: 2 }}>
          <Button variant="outlined" href='http://localhost:3000'>Home</Button>
          <Button variant="outlined" href='http://localhost:3000/create'>Add Job</Button>
          <Button variant="outlined" href='https://telusko.com/'>Contact</Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;