import Header from './sections/header';
import Footer from './sections/footer';
import Content from './sections/content';
import "./i18n.js"
import './App.css'

function App() {
  return (
    <main className="flex flex-col">
      <Header />
      <Content />
      <Footer />
    </main>
  );
}

export default App
