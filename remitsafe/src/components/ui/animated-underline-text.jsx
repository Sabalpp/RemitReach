import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

const AnimatedText = React.forwardRef(
  ({ text, textClassName, underlineClassName, underlineDuration = 1.5, ...props }, ref) => {
    const pathVariants = {
      hidden: { pathLength: 0, opacity: 0 },
      visible: {
        pathLength: 1, opacity: 1,
        transition: { duration: underlineDuration, ease: "easeInOut" },
      },
    }

    return (
      <div ref={ref} className={cn("flex flex-col items-center justify-center gap-2", props.className)}>
        <div className="relative inline-block">
          <motion.span
            className={cn("text-4xl font-bold", textClassName)}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {text}
          </motion.span>
          <motion.svg
            width="100%" height="20" viewBox="0 0 300 20"
            className={cn("absolute -bottom-2 left-0", underlineClassName)}
            preserveAspectRatio="none"
          >
            <motion.path
              d="M 0,10 Q 75,0 150,10 Q 225,20 300,10"
              stroke="currentColor" strokeWidth="3" fill="none"
              variants={pathVariants} initial="hidden" animate="visible"
            />
          </motion.svg>
        </div>
      </div>
    )
  }
)
AnimatedText.displayName = "AnimatedText"
export { AnimatedText }
