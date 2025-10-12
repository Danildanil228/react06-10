import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Header from './Components/Header/Header';
import MainNumbers from './Components/Main/MainNumbers'
import MainGet from './Components/Main/MainGet'
import MainWatch from './Components/Main/MainWatch'
import MainNoNeed from './Components/Main/MainNoNeed'
import MainPrice from './Components/Main/MainPrice'
import MainMeet from './Components/Main/MainMeet'
import MainAsked from './Components/Main/MainAsked'
import MainPeople from './Components/Main/MainPeople'
import MainPress from './Components/Main/MainPress'

function App() {

  const [data, setData] = useState([]);
  const [teamData, setTeamData] = useState([]);

  const fetchItems = async () => {
    try {
      const response = await axios.get("http://localhost:3000/price");
      setData(response.data);
    } catch (error) {
      console.error("Error fetching data", error);
    }
  };
  const fetchTeam = async () => {
    try {
      const response = await axios.get("http://localhost:3000/teamperson");
      setTeamData(response.data);
    } catch (error) {
      console.error("Error fetching team data", error);
    }
  };

  useEffect(() => {
    fetchItems();
    fetchTeam();
  }, []);

  const item1 = data.find(item => item.priceId === 1);
  

  

  return (
    <>
      <body>
        <header>
          <Header/>
        </header>
        <main>
          <MainNumbers/>
          <MainGet/>
          <MainWatch/>
          <MainNoNeed/>
          <MainPrice/>
          <MainMeet/>
          <MainAsked/>
          <MainPeople/>
          <MainPress/>
        </main>
        <footer>

        </footer>
      </body>
    </>
  )
}

export default App
