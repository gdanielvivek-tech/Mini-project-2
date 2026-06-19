import HomeView from '../Home/HomeView.jsx';
import LibraryView from '../Library/LibraryView.jsx';

export default function MainContent({ currentView, state }) {
  switch (currentView) {
    case 'home':
      return <HomeView state={state} />;
    case 'library':
      return <LibraryView />;
    case 'favorites':
      return <LibraryView filter="favorites" />;
    default:
      return <HomeView state={state} />;
  }
}
