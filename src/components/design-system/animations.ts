// Shared Animation Variants for Design System Components
// Provides smooth, sci-fi inspired animations across all sections

export const containerVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.05
    }
  }
}

export const itemVariants = {
  initial: { 
    opacity: 0, 
    y: 12,
    filter: "blur(4px)" 
  },
  animate: { 
    opacity: 1, 
    y: 0, 
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 22,
      mass: 0.6
    }
  }
}

export const cardVariants = {
  initial: { 
    opacity: 0, 
    y: 16,
    scale: 0.98
  },
  animate: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 180,
      damping: 20,
      mass: 0.5
    }
  }
}

export const headerVariants = {
  initial: { 
    opacity: 0, 
    x: -8,
    filter: "blur(3px)"
  },
  animate: { 
    opacity: 1, 
    x: 0,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 220,
      damping: 24
    }
  }
}

// For sidebar items - matching the Fundamentos pattern
export const sidebarItemVariants = {
  initial: { 
    opacity: 0, 
    x: -12, 
    filter: "blur(6px)" 
  },
  animate: { 
    opacity: 1, 
    x: 0, 
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 180,
      damping: 20,
      mass: 0.6
    }
  }
}

// Stagger container for lists
export const staggerContainer = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1
    }
  }
}

// Fade in from bottom
export const fadeInUp = {
  initial: { 
    opacity: 0, 
    y: 20 
  },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: "spring",
      stiffness: 160,
      damping: 20
    }
  }
}

// Scale in
export const scaleIn = {
  initial: { 
    opacity: 0, 
    scale: 0.9 
  },
  animate: { 
    opacity: 1, 
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 18
    }
  }
}

// Slide in from left
export const slideInLeft = {
  initial: { 
    opacity: 0, 
    x: -24,
    filter: "blur(4px)"
  },
  animate: { 
    opacity: 1, 
    x: 0,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 180,
      damping: 22
    }
  }
}
