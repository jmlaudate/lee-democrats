import type {ReactNode} from 'react';
import {Section} from '@astryxdesign/core/Section';
import {VStack} from '@astryxdesign/core/Stack';

type Props = {id?: string; variant?: 'section' | 'brand' | 'navy' | 'red'; children: ReactNode};

/** A full-width color band whose content lines up with every other band. */
export function Band({id, variant = 'section', children}: Props) {
  return (
    <Section
      id={id}
      variant={variant}
      padding={0}
      style={{scrollMarginTop: '4rem'}}>
      <VStack style={{paddingBlock: 'clamp(3.5rem, 7vw, 6rem)', paddingInline: 'max(5vw, var(--spacing-5))'}}>
        <VStack gap={10} style={{width: '100%', maxWidth: '77.5rem', marginInline: 'auto'}}>
          {children}
        </VStack>
      </VStack>
    </Section>
  );
}
