import { Button, Stack, Typography } from "@mui/material";
import type { Ref } from "react";
import PixelCheck from "./PixelCheck";
import type { ContactFormContent } from "../../content/contact";

interface ContactSuccessProps {
  content: ContactFormContent["success"];
  // Die Überschrift bekommt den Fokus, damit Screenreader die Bestätigung vorlesen
  headingRef: Ref<HTMLHeadingElement>;
  onAgain: () => void;
}

const ContactSuccess = ({ content, headingRef, onAgain }: ContactSuccessProps) => (
  <Stack spacing={3} sx={{ alignItems: "flex-start", py: { xs: 2, md: 4 } }}>
    <PixelCheck />
    <Stack spacing={1}>
      <Typography ref={headingRef} tabIndex={-1} variant="h3" component="h3" sx={{ outline: "none" }}>
        {content.title}
      </Typography>
      <Typography variant="body1" sx={{ color: "text.secondary" }}>
        {content.text}
      </Typography>
    </Stack>
    <Button variant="outlined" color="inherit" onClick={onAgain}>
      {content.again}
    </Button>
  </Stack>
);

export default ContactSuccess;
