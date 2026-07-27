import Header from './components/header.jsx'
import Banner from './components/banner.jsx'
import ListPost from './components/listPost.jsx'
import './App.css'

function App() 
{
  return (
    <div>
      <Header />

      <main class="pt-20">
          <Banner/>
          <ListPost />
      </main>
    </div>
  );
}

export default App
