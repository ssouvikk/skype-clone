import * as React from "react";
import { Button, Container, CssBaseline, Typography } from "@mui/material";

export default function App() {
  return (
    <>
      <CssBaseline />
      <Container maxWidth="sm" className="py-10">
        <Typography variant="h4" className="mb-6 font-semibold">
          Skype Clone — Web
        </Typography>
        <Typography variant="body1" className="mb-4">
          Vite + TypeScript + MUI + Tailwind scaffold is ready.
        </Typography>
        <Button variant="contained">Hello</Button>
      </Container>
    </>
  );
}
