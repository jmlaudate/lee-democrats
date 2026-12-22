import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Dialog, DialogHeader} from '@astryxdesign/core/Dialog';
import {Icon} from '@astryxdesign/core/Icon';
import {Link} from '@astryxdesign/core/Link';
import {VStack} from '@astryxdesign/core/Stack';

const countyMap =
  'https://cms5.revize.com/revize/leecounty/Document%20Center/Department/Election/commissioner_districts_1.pdf';

export type DistrictMapProps = {
  /** A district number, or 'at-large' for a seat that covers the whole county. */
  district: number | 'at-large';
  image: string;
};

/** An info button that opens the county's commissioner map with the area a seat covers highlighted. */
export function DistrictMap({district, image}: DistrictMapProps) {
  const isAtLarge = district === 'at-large';
  const area = isAtLarge ? 'the at-large area' : `District ${district}`;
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
          <DialogHeader title={isAtLarge ? 'At-large seats' : `Commissioner District ${district}`} onOpenChange={setIsOpen} />
          <img
            src={image}
            alt={
              isAtLarge
                ? 'Map of Lee County with the entire county highlighted'
                : `Map of Lee County commissioner districts with District ${district} highlighted`
            }
            style={{width: '100%', maxHeight: '70dvh', objectFit: 'contain'}}
          />
          <Link href={countyMap} hasUnderline target="_blank" rel="noopener">
            Open the county’s full map (PDF)
          </Link>
        </VStack>
      </Dialog>
    </>
  );
}
