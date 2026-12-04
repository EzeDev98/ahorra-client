// Placeholder rows shown while a list loads.
import './Skeleton.css';
import { cx } from '@shared/utils/classNames.js';

export default function Skeleton({ rows = 3, label = 'Loading', className }) {
  return (
    <div role="status" aria-label={label} className={cx('ui-skeleton', className)}>
      {Array.from({ length: rows }, (_, index) => (
        <span key={index} className={cx('ui-skeleton__row', index === rows - 1 && rows > 1 && 'ui-skeleton__row--short')} />
      ))}
    </div>
  );
}
