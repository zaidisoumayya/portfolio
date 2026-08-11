import { motion } from 'framer-motion'

const variants = {
  primary:
    'bg-pink-gradient text-white shadow-glow hover:shadow-[0_0_55px_rgba(236,72,153,0.5)]',
  outline:
    'border-2 border-primary text-primary dark:text-primary-300 hover:bg-primary hover:text-white',
  ghost:
    'text-dark dark:text-white hover:text-primary',
}

export default function Button({
  as = 'button',
  href,
  variant = 'primary',
  icon: Icon,
  iconPosition = 'right',
  children,
  className = '',
  ...props
}) {
  const classes = `cursor-pointer inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm tracking-wide transition-all duration-300 ${variants[variant]} ${className}`

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="text-lg" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="text-lg" />}
    </>
  )

  const MotionComp = motion[as === 'a' ? 'a' : 'button']

  return (
    <MotionComp
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.96 }}
      href={as === 'a' ? href : undefined}
      className={classes}
      {...props}
    >
      {content}
    </MotionComp>
  )
}
