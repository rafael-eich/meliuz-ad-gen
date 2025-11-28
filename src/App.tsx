import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AdGenerator } from './components/AdGenerator';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header />

      <main className="flex-1 py-12 px-4">
        <AdGenerator />
      </main>

      <Footer />
    </div>
  );
}

export default App;
