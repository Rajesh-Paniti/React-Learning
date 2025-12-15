import React from 'react'


const Header = () => {
  return (
    <header className='header'>
      <img src="/react.svg" className='nav-logo' alt="react logo"/>
      <nav>
        <ul className='nav-list'>
          <li className='nav-list-item'>Pricing</li>
          <li className='nav-list-item'>About</li>
          <li className='nav-list-item'>Contact</li>
        </ul>
      </nav>
    </header>
  )
}

const Main = () => {
  return (
    <main className='main'>
      <h1>The reason I am excited to learn React</h1>
      <ol>
        <li>React is a popular library</li>
        <li>I am likely to get a job</li>
      </ol>
    </main>
  )
}

const Footer = () => {
  return (
    <footer className='footer'>
      <small>@2024 Rajesh Development. All rights reserved.</small>
    </footer>
  )
}

const ComponentChallenge = () => {
  return (
    <>
      <Header/>
      <Main/>
      <Footer/>
    </>
  )
}

export default ComponentChallenge