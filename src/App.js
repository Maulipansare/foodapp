import './App.css';
import Footer from './component/footer';
import Navbar from './component/navbar';
import Routers from './routers';
function App() {
  return (
    <div className="App">
      <Navbar />
      <Routers/>
      <Footer />
    </div>
  );
}

export default App;
