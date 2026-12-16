import Button from "@mui/material/Button";
import LogoAppBar from "../components/LogoAppBar";
import Box from "@mui/material/Box";

export default function HomePage() {

  return (
    <div className="Homepage">
      <LogoAppBar />
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <h1>Home</h1>
      <p>Wellcome to MediaWatch</p>
      <p>Your watchlist for everywhere</p>
        <Button 
          variant="outlined"
          href="/signUp"
        >SIGN UP</Button>
        <Button 
          variant="outlined"
          href="/signIn"
        >SIGN IN</Button>
      </Box>
    </div>
  ); 
}