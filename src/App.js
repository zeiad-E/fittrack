import logo from './logo.svg';
import './App.css';
import NavBar from './component/NavBar/NavBar';
import Header from './component/Header/Header';
import Services from './component/Services/Services';
import UsersSay from './component/UsersSay/UsersSay';
import Plans from './component/Plans/Plans';
import GetStarted from './component/GetStarted/GetStarted';
import Footer from './component/Footer/Footer';
function App() {
  return (
   <>
   <NavBar/>
   <Header/>
   <Services/>
   <UsersSay/>
   <Plans/>
   <GetStarted/>
   <Footer/>
   </>
  );
}

export default App;
