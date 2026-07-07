import { useState } from 'react'
import Home from '../pages/Home.jsx'
import BooksList from '../pages/BooksList.jsx'
import BookDetails from '../pages/BookDetails.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import DefaultLayout from './assets/DefaultLayout.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route element={<DefaultLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<BooksList />} />
          <Route path="/books/:id" element={<BookDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
