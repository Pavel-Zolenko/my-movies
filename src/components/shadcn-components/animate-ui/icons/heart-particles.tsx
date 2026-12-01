'use client';

import { useEffect, useRef } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from 'cn';
import { motion, useAnimationControls, useReducedMotion } from 'motion/react';
import { IconButton } from '@animate-ui/react/primitives/buttons/icon';
import { FavouriteIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

const iconButtonVariants = cva(
  "focus-visible:border-ring focus-visible:ring-ring/50 inline-flex shrink-0 items-center justify-center rounded-lg transition-[color,background-color,border-color,box-shadow] outline-none focus-visible:ring-3 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        accent: 'bg-accent text-accent-foreground hover:bg-accent/90',
        outline:
          'bg-background hover:bg-muted hover:text-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 border',
        ghost: 'hover:bg-muted hover:text-foreground dark:hover:bg-muted/50',
      },
      size: {
        default: 'size-9',
        sm: 'size-8',
        lg: 'size-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

type IconHeartProps = VariantProps<typeof iconButtonVariants> & {
  favorite: boolean;
};

export function IconHeart({
  favorite,
  variant = 'outline',
  size = 'default',
}: IconHeartProps) {
  const reduce = useReducedMotion();
  const animationControls = useAnimationControls();
  const previousFavorite = useRef(favorite);

  useEffect(() => {
    if (previousFavorite.current === favorite) return;

    previousFavorite.current = favorite;

    if (reduce) return;

    animationControls.start({
      scale: favorite ? [1, 1.3, 1] : [1, 0.85, 1],
      transition: {
        duration: 0.4,
        times: [0, 0.4, 1],
        ease: ['easeOut', [0.34, 1.56, 0.64, 1]],
      },
    });
  }, [favorite, reduce, animationControls]);

  return (
    <IconButton
      aria-label="Like"
      aria-pressed={favorite}
      className={cn(iconButtonVariants({ variant, size }))}
    >
      <motion.span className="inline-flex" animate={animationControls}>
        <HugeiconsIcon
          icon={FavouriteIcon}
          strokeWidth={2}
          className={cn(
            'size-5 fill-transparent transition-[fill,color] duration-200 ease-out',
            favorite && 'fill-red-500 text-red-500'
          )}
        />
      </motion.span>
    </IconButton>
  );
}
