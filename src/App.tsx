import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import "./style/global.css"
import UserRoutes from './routes/UserRoutes';

const App = () => {


  return (
    <BrowserRouter>
      <section className="containerApp">
        <Routes children={
          <Route path={"/*"} element={
            <UserRoutes />
          } />
        } />
      </section>
    </BrowserRouter>
  )
}

export default App;
