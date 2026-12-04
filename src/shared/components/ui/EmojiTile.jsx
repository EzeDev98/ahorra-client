// A small tinted square holding one decorative emoji.
import './EmojiTile.css';
import { cx } from '@shared/utils/classNames.js';

export default function EmojiTile({ emoji, size = 'md', className }) {
  return (
    <span className={cx('ui-emoji-tile', `ui-emoji-tile--${size}`, className)} aria-hidden="true">
      {emoji}
    </span>
  );
}
