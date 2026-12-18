import { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '../../lib/utils';

interface BlurTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  id?: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function BlurText({
  text,
  as: Tag = 'p',
  id,
  className,
  delay = 0,
  stagger = 0.035,
}: BlurTextProps) {
  const prefersReduced = useReducedMotion();
  const words = useMemo(() => text.trim().split(/\s+/), [text]);

  if (prefersReduced) {
    return (
      <Tag id={id} className={className}>
        {text}
      </Tag>
    );
  }

  return (
    <Tag id={id} className={cn('inline-block', className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline">
        {words.map((word, index) => (
          <motion.span
            key={`${word}-${index}`}
            initial={{ opacity: 0, filter: 'blur(4px)', y: 8 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.42,
              delay: delay + index * stagger,
              ease: EASE_EDITORIAL,
            }}
            className="inline-block will-change-[transform,opacity,filter]"
          >
            {word}
            {index < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        ))}
      </span>
    </Tag>
  );
}
