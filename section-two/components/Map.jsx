import React from 'react'
import jokesData from '../jokesData';
import Joke from './Joke';

const Map = () => {
    const ninjaTurtles = ["Donatello", "Michaelangelo", "Rafael", "Leonardo"];
    const jokeElements = jokesData.map(joke =>{
      return <Joke setup = {joke.setup} punchLine = {joke.punchline}/>
    })
  return (
    <>
      {jokeElements}
    </>
  )
}

export default Map