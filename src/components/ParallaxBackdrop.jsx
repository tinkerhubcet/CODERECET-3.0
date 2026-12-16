import { motion, useScroll, useSpring, useTransform, useReducedMotion } from "framer-motion";

/**
 * Whole-page atmospheric parallax backdrop layered over the root noise gradient.
 */
export default function ParallaxBackdrop() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 26,
    restDelta: 0.001,
  });

  const topOrbY = useTransform(smoothProgress, [0, 1], [0, -220]);
  const midOrbY = useTransform(smoothProgress, [0, 1], [80, -260]);
  const bottomOrbY = useTransform(smoothProgress, [0, 1], [160, -140]);
  const accentScale = useTransform(smoothProgress, [0, 0.5, 1], [1, 1.12, 0.96]);

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <motion.div
        style={{ y: topOrbY, scale: accentScale }}
        className="absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full opacity-35 blur-[110px] will-change-transform"
        initial={false}
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(22, 68, 80, 0.7) 0%, rgba(17, 27, 32, 0.2) 55%, transparent 75%)",
          }}
        />
      </motion.div>

      <motion.div
        style={{ y: midOrbY }}
        className="absolute top-[34%] -right-32 h-[480px] w-[480px] rounded-full opacity-25 blur-[120px] will-change-transform"
        initial={false}
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255, 107, 61, 0.42) 0%, rgba(229, 154, 60, 0.14) 50%, transparent 75%)",
          }}
        />
      </motion.div>

      <motion.div
        style={{ y: bottomOrbY }}
        className="absolute bottom-[-12%] left-[18%] h-[540px] w-[540px] rounded-full opacity-25 blur-[130px] will-change-transform"
        initial={false}
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(229, 154, 60, 0.34) 0%, rgba(23, 36, 42, 0.45) 50%, transparent 75%)",
          }}
        />
      </motion.div>
    </div>
  );
}
