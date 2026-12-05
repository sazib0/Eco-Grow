import { TreeDeciduous, Leaf } from 'lucide-react';

interface IconProps {
  className?: string;
}

export const TreeIcon = ({ className }: IconProps) => (
  <TreeDeciduous className={className} />
);

export const DurstIcon = ({ className }: IconProps) => (
  <Leaf className={className} />
);
