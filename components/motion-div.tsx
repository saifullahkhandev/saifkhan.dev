// "use client"
// import React from 'react'
// import {AnimationProps, motion } from "motion/react"

// function MotionDiv(props: AnimationProps & {children?: React.ReactNode}) {
//   return (
//     <motion.div {...props} />
//   )
// }

// export default MotionDiv


"use client";
import React from "react";
import { motion } from "motion/react";

import type { HTMLMotionProps } from "motion/react";

type MotionDivProps = HTMLMotionProps<"div">;

export default function MotionDiv(props: MotionDivProps) {
  return <motion.div {...props} />;
}
