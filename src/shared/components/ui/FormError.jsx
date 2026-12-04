// Error text for a field or a whole form.
import './FormField.css';
import { cx } from '@shared/utils/classNames.js';

export default function FormError({ id, className, children }) {
  if (!children) return null;
  return (
    <p id={id} role="alert" className={cx('ui-form-error', className)}>
      {children}
    </p>
  );
}
