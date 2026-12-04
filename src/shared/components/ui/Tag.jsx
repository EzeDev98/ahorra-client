// A small label.
import './Tag.css';
import { cx } from '@shared/utils/classNames.js';

export default function Tag({ tone = 'neutral', className, children }) {
  return <span className={cx('ui-tag', `ui-tag--${tone}`, className)}>{children}</span>;
}
