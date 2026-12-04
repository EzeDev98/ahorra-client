// A link to an in-app route or an external address.
import { Link } from 'react-router';
import './TextLink.css';
import { cx } from '@shared/utils/classNames.js';

export default function TextLink({ to, href, className, children, ...rest }) {
  const classes = cx('ui-link', className);

  if (to !== undefined) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={classes} {...rest}>
      {children}
    </a>
  );
}
