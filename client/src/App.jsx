import { PlayerContextProvider } from './context/PlayerContext.jsx';
import Layout from './components/Layout/Layout.jsx';

function AppInner() {
  return <Layout />;
}

function App() {
  return (
    <PlayerContextProvider>
      <AppInner />
    </PlayerContextProvider>
  );
}

export default App;
