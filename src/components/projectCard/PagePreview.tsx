import { Box } from "@mui/material";
import { useInView } from "../../hooks/useInView";
import { scrollPage } from "../../theme/keyframes";
import { motion } from "../../theme/tokens";

interface PagePreviewProps {
  // Screenshot der ganzen Seite, von oben bis unten
  image: string;
  alt: string;
}

const SCROLL_MS = 7000;
const RETURN_MS = 900;

// Liegt über dem Kartenbild. Mit Maus blendet es beim Hovern ein und scrollt die ganze Seite herunter.
// Auf Touchscreens scrollt es von selbst auf und ab, solange die Karte im Bild ist.
// Das Bild lädt erst, wenn die Karte in die Nähe des Sichtbereichs kommt.
const PagePreview = ({ image, alt }: PagePreviewProps) => {
  const [ref, near] = useInView<HTMLDivElement>({ rootMargin: "200px 0px" });

  return (
    <Box ref={ref} sx={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {near && (
        <Box
          className="page-preview"
          component="img"
          src={image}
          alt={alt}
          decoding="async"
          sx={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "100%",
            height: "auto",
            display: "block",
            opacity: 0,
            transition: `opacity ${motion.duration.fast}ms, top ${RETURN_MS}ms ${motion.ease.out}, transform ${RETURN_MS}ms ${motion.ease.out}`,
            "@media (hover: hover)": {
              ".project-card:hover &": {
                opacity: 1,
                top: "100%",
                transform: "translate3d(0, -100%, 0)",
                transition: `opacity ${motion.duration.fast}ms, top ${SCROLL_MS}ms ${motion.ease.inOut} 250ms, transform ${SCROLL_MS}ms ${motion.ease.inOut} 250ms`,
              },
            },
            "@media (hover: none)": {
              opacity: 1,
              animation: `${scrollPage} ${SCROLL_MS * 2}ms ${motion.ease.inOut} infinite alternate`,
            },
          }}
        />
      )}
    </Box>
  );
};

export default PagePreview;
