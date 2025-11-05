
import { Route, Routes } from 'react-router';
import HomePage from './pages/HomePage';
import CreatePage from './pages/CreatePage';
import NoteDetailPage from './pages/NoteDetailPage';


const App = () => {
  return (

    <div className="relative h-full w-full">
     
<div class="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(120%_120%_at_50%_10%,#0d0a08_20%,#1a0f0a_70%,#2b1b12_100%)]"></div>



      <Routes>

      <Route path='/' element={<HomePage/>} />
      <Route path='/create' element={<CreatePage/>} />
      <Route path='/note/:id' element={<NoteDetailPage/>} />

      </Routes>
    </div>
    );
  
};

export default App;