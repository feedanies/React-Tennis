import React from 'react'
import styled from 'styled-components';
import Header from './Components/Header';
import MainHeader from './Components/MainHeader';
import MainCard from './Components/MainCard';
import Footer from './Components/Footer';

let links = [
  { id: 1, text: "Home" },
  { id: 2, text: "About" },
  { id: 3, text: "Programs" },
  { id: 4, text: "Contact" }
];

let features = [
  {
    id: 1,
    icon: "🎾",
    title: "Training",
    text: "Improve your technique with professional coaches."
  },
  {
    id: 2,
    icon: "👥",
    title: "Community",
    text: "Meet other tennis lovers and play together."
  },
  {
    id: 3,
    icon: "🏆",
    title: "Tournaments",
    text: "Join club tournaments and challenge yourself."
  }
];

let Cards = styled.section`
display: flex;
justify-content: space-between;
padding: 40px 100px;
`;

export default function App() {
  return (
    <div>
      <Header title="Tennis Club" links={links} />

      <MainHeader
        title="Welcome to Tennis Club"
        text="Play, train and improve your tennis skills with our friendly community."
        buttonText="Join the Club"
      />

      <Cards>
        {
          features.map((feature) => (
            <MainCard key={feature.id} feature={feature} />
          ))
        }
      </Cards>

      <Footer text="© 2025 Tennis Club. All rights reserved." />

    </div>
  )
}
