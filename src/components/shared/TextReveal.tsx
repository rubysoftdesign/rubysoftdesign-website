import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface TextRevealProps {
  text: string;
  highlightText?: string;
  highlightClassName?: string;
  className?: string;
  delay?: number;
  charDelay?: number;
}

export const TextReveal: React.FC<TextRevealProps> = ({
  text,
  highlightText,
  highlightClassName = 'text-[#DB0F27]',
  className = '',
  delay = 0,
  charDelay = 0.036,
}) => {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(containerRef, { once: true });

  const words = text.split(' ');
  const highlightWords = highlightText ? highlightText.split(' ') : [];

  let charIndex = 0;

  const renderWord = (word: string, wordKey: string, extraClass = '') => (
    <span key={wordKey} className={`inline-flex whitespace-nowrap ${extraClass}`}>
      {word.split('').map((char, cIdx) => {
        const currentDelay = delay + charIndex * charDelay;
        charIndex += 1;
        return (
          <motion.span
            key={`${wordKey}-${cIdx}`}
            initial={{ opacity: 0, filter: 'blur(8px)', y: -10 }}
            animate={
              isInView
                ? { opacity: 1, filter: 'blur(0px)', y: 0 }
                : { opacity: 0, filter: 'blur(8px)', y: -10 }
            }
            transition={{
              duration: 0.75,
              delay: currentDelay,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block"
          >
            {char}
          </motion.span>
        );
      })}
    </span>
  );

  return (
    <span
      ref={containerRef}
      className={`inline-flex flex-wrap justify-center gap-x-[0.26em] gap-y-0.5 ${className}`}
    >
      {words.map((word, idx) => renderWord(word, `w-${idx}`))}

      {highlightWords.length > 0 && (
        <>
          <span className="basis-full h-0" aria-hidden="true" />
          {highlightWords.map((word, idx) =>
            renderWord(word, `hl-${idx}`, highlightClassName)
          )}
        </>
      )}
    </span>
  );
};
