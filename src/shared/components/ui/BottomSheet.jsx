// A sheet that rises from the bottom of the screen.
import Overlay from './Overlay.jsx';

export default function BottomSheet(props) {
  return <Overlay variant="sheet" {...props} />;
}
