import './App.css';
import "./style/global.css";
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import UserRoutes from './routes/UserRoutes';
import ContainerSection from './components/common/containerSect/ContainerSection';

const App = () => {


  return (
    <BrowserRouter>
      <ContainerSection id={"containerApp"} className={"containerApp"} onClick={() => { }}
        children={

          <Routes children={

            <Route path={"/*"} element={
              <UserRoutes />
            } />

          } />
        }
      />
    </BrowserRouter>
  )
}

export default App;
