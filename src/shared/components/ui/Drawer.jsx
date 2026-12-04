// A panel that slides over the screen from the side.
import Overlay from './Overlay.jsx';

export default function Drawer({ label = 'Menu', ...props }) {
  return <Overlay variant="drawer" label={label} {...props} />;
}
