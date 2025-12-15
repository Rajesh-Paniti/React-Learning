import Header from './components/Header.jsx'
import Entry from './components/Entry.jsx'
import Contact from './components/Contact.jsx'

const App = () => {
  return (
    <>
      {/* <Header/>
      <Entry/>
      <Entry/>
      <Entry/>
      <Entry/>
      <Entry/><Entry/> */}
      <div className="contacts">
        <Contact 
          img = '../src/animal-cute-eyes-617278.jpg'
          name = "Mr. Whiskerson"
          phone = "(212) 555-1234 "
          email = "mr.whiskaz@catnap.meow"
        />
        <Contact
          img = '../src/adorable-animal-animal-photography-1170986.jpg'
          name = "Mr. Fluffykins"
          phone = "(112) 555-1234 "
          email = "mr.Fluffykins@catnap.meow"
        />
        <Contact
          img = '../src/adorable-animal-cat-1543793.jpg'
          name = "Mr. Pumpkin"
          phone = "(015) 555-1234 "
          email = "mr.Pumpkin@catnap.meow"
        />
        <Contact
          img = '../src/pexels-wojciech-kumpicki-1084687-2071882.jpg'
          name = "Mr. Vladimir"
          phone = "(091) 555-1234 "
          email = "mr.whiskaz@catnap.meow"
        />
      </div>
    </>
  )
}

export default App