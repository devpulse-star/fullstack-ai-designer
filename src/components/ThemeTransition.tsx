import { AnimatePresence, motion } from "framer-motion";
import { useMemo } from "react";
import { useTheme } from "./ThemeProvider";
import SakuraBlossom from "./SakuraBlossom";

const sr = (s: number) => {
  const x = Math.sin(s + 1) * 10000;
  return x - Math.floor(x);
};

/**
 * Full-screen overlay shown while toggling theme.
 * A wave of cherry blossoms sweeps across the screen, masking the
 * background image swap so the change feels intentional and magical.
 */
const ThemeTransition = () => {
  const { isTransitioning, theme } = useTheme();

  const blossoms = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        x: sr(i * 7) * 100,
        y: sr(i * 13) * 100,
        size: 22 + sr(i * 3) * 38,
        delay: sr(i * 11) * 0.5,
        rot: sr(i * 17) * 360,
        drift: (sr(i * 19) - 0.5) * 200,
      })),
    []
  );

  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          key="theme-transition"
          className="pointer-events-none fixed inset-0 z-[200] overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Soft veil that briefly tints the screen */}
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.85, 0] }}
            transition={{ duration: 1.2, times: [0, 0.4, 1], ease: "easeInOut" }}
            style={{
              background:
                theme === "light"
                  ? "radial-gradient(circle at 50% 50%, hsla(230, 30%, 10%, 0.7), hsla(230, 30%, 5%, 0.95))"
                  : "radial-gradient(circle at 50% 50%, hsla(345, 60%, 92%, 0.85), hsla(345, 50%, 88%, 0.95))",
            }}
          />
          {/* Burst of cherry blossoms */}
          {blossoms.map((b) => (
            <motion.div
              key={b.id}
              className="absolute"
              style={{ left: `${b.x}%`, top: `${b.y}%` }}
              initial={{ scale: 0, opacity: 0, rotate: b.rot }}
              animate={{
                scale: [0, 1.1, 0.9, 0],
                opacity: [0, 1, 1, 0],
                rotate: b.rot + 180,
                x: [0, b.drift * 0.5, b.drift],
                y: [0, 40, 120],
              }}
              transition={{
                duration: 1.2,
                delay: b.delay,
                ease: "easeOut",
              }}
            >
              <SakuraBlossom size={b.size} filled />
            </motion.div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ThemeTransition;
