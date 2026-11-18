import { Box, Typography, type SxProps, type Theme } from "@mui/material";
import type { ReactNode } from "react";
import { fonts } from "../../theme/tokens";

interface EyebrowProps {
  children: ReactNode;
  // Abschnittsnummer wie "02". Ohne sie steht ein kleiner Pixel vor dem Label.
  index?: string;
  indexColor?: string;
  color?: string;
  pixel?: string;
  sx?: SxProps<Theme>;
}

// Kleines Label über einer Überschrift, in Monospace gesetzt wie eine Beschriftung auf einem Bauplan.
const Eyebrow = ({ children, index, indexColor = "text.primary", color = "text.secondary", pixel = "brand.main", sx }: EyebrowProps) => {
  return (
    <Typography
      variant="caption"
      sx={[
        {
          display: "flex",
          alignItems: "center",
          gap: 1.25,
          fontFamily: fonts.mono,
          fontSize: "0.75rem",
          letterSpacing: "0.02em",
          color,
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {index ? (
        <>
          <Box component="span" sx={{ color: indexColor, fontWeight: 500 }}>
            {index}
          </Box>
          <Box component="span" aria-hidden sx={{ width: 24, height: "1px", bgcolor: pixel, flexShrink: 0 }} />
        </>
      ) : (
        <Box component="span" aria-hidden sx={{ width: 8, height: 8, bgcolor: pixel, flexShrink: 0 }} />
      )}
      {children}
    </Typography>
  );
};

export default Eyebrow;
