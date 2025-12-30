

export const logoVariants = {
  hidden: {
    opacity: 0,
    scale: 0.6,
    rotateY: -90, 
  },
  visible: {
    opacity: 1,
    scale: 1,
    rotateY: 0,
    transition: {
      type: "spring",
      stiffness: 500,  
      damping: 20,   
        },
  },
};

export const navListVariants = {
  hidden: {
    opacity: 0,
    scale: 0.6,
    rotateX: -90, 
  },
  visible: {
    opacity: 1,
    scale: 1,
    rotateX: 0,
    transition: {
        delay : 0.2,
      type: "spring",
      stiffness: 300,  
      damping: 22,    
    },
  },
};

export const heroTextVariants = {
  hidden: {
    opacity: 0,
    x: -90,
  },
  visible: (custom) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.1 + custom * 0.1, 
      duration: 0.4,             
      ease: "easeOut",
    },
  }),
};




