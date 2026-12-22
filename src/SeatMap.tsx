import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Dialog, DialogHeader} from '@astryxdesign/core/Dialog';
import {Icon} from '@astryxdesign/core/Icon';
import {Link} from '@astryxdesign/core/Link';
import {VStack} from '@astryxdesign/core/Stack';

export type SeatMapProps = {
  title: string;
  /** What the map highlights, as it reads in "Show … on a map". */
  area: string;
  image: string;
  source: {label: string; href: string};
};

/** An info button that opens a map with the area an elected seat covers highlighted. */
export function SeatMap({title, area, image, source}: SeatMapProps) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <Button
        label={`Show ${area} on a map`}
        isIconOnly
        variant="ghost"
        size="sm"
        icon={<Icon icon="info" color="accent" />}
        onClick={() => setIsOpen(true)}
      />
      <Dialog isOpen={isOpen} onOpenChange={setIsOpen} width="min(94vw, 60rem)" maxHeight="92dvh">
        <VStack gap={4}>
          <DialogHeader title={title} onOpenChange={setIsOpen} />
          <img
            src={image}
            alt={`Map with ${area} highlighted`}
            loading="lazy"
            style={{width: '100%', maxHeight: '70dvh', objectFit: 'contain'}}
          />
          <Link href={source.href} hasUnderline target="_blank" rel="noopener">
            {source.label}
          </Link>
        </VStack>
      </Dialog>
    </>
  );
}
