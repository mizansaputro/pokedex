import type { ReactNode } from 'react'
import { motion } from 'motion/react'

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.04 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0 },
}

/** Responsive grid with a staggered reveal of its children (DESIGN.md motion). */
export function PokemonGrid({ children }: { children: ReactNode }) {
  return (
    <motion.ul
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
    >
      {children}
    </motion.ul>
  )
}

/** A single grid cell carrying the staggered entrance (keeps list semantics). */
export function PokemonGridItem({ children }: { children: ReactNode }) {
  return (
    <motion.li variants={itemVariants} transition={{ duration: 0.25, ease: 'easeOut' }}>
      {children}
    </motion.li>
  )
}
