"use client";

import { motion } from "motion/react";
import Link from "next/link";

const HomeScreen = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden flex justify-end items-start font-sans flex-col gap-2 uppercase pb-20 px-4 md:pb-20 md:px-20 xl:pb-40 xl:px-40">
      <div
        className="absolute w-full inset-0 -z-10 opacity-15"
        style={{
          backgroundImage: `linear-gradient(to right, var(--color-primary) 1px, transparent 1px), linear-gradient(to bottom, var(--color-primary) 1px, transparent 1px)`,
          backgroundSize: "120px 120px",
        }}
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-background via-primary/5 to-background mask-[radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      <motion.div
        variants={{
          initial: {
            opacity: 0,
            y: "-100%",
          },
          animate: {
            opacity: 1,
            y: "0%",
          },
        }}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        transition={{
          duration: 0.8,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="font-bold text-lg md:text-xl  xl:text-2xl text-primary z-10"
      >
        Snyth
      </motion.div>

      <motion.div
        variants={{
          initial: {
            opacity: 0,
            x: "-100%",
          },
          animate: {
            opacity: 1,
            x: "0%",
          },
        }}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        transition={{
          duration: 0.8,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="font-bold text-4xl md:text-5xl xl:text-7xl text-black dark:text-white z-10"
      >
        Build <span className="text-primary">Faster</span> Everywhere
      </motion.div>

      <motion.div
        variants={{
          initial: {
            opacity: 0,
            y: "100%",
          },
          animate: {
            opacity: 1,
            y: "0%",
          },
        }}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        transition={{
          duration: 0.8,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="font-semibold text-lg md:text-xl xl:text-3xl text-black/80 dark:text-white/80 z-10"
      >
        Premium UI blocks for<span className="text-primary"> Web</span> and
        <span className="text-primary"> Mobile.</span>{" "}
      </motion.div>

      <Link href={"/docs"} className="mt-4 z-10">
        <motion.div
          variants={{
            initial: {
              opacity: 0,
              y: "150%",
            },
            animate: {
              opacity: 1,
              y: "0%",
            },
          }}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="py-2 px-8 border-primary border-2 text-primary transition-colors hover:bg-primary origin-left hover:text-white font-semibold text-md lg:text-xl"
        >
          Explore
        </motion.div>
      </Link>
    </div>
  );
};

export default HomeScreen;
