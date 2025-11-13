import React from 'react'
import './index.css'
import LandingPage from './stores/pages/LandingPage'
import { Routes,Route } from 'react-router-dom'
import MobilePage from './stores/pages/MobilePage'
import AcPage from './stores/pages/AcPage'
import ComputerPage from './stores/pages/ComputerPage'
import BooksPage from './stores/pages/BooksPage'
import FridgePage from './stores/pages/FridgePage'
import FurniturePage from './stores/pages/FurniturePage'
import KitchenPage from './stores/pages/KitchenPage'
import MensPage from './stores/pages/MensPage'
import WomenPage from './stores/pages/WomenPage'
import SpeakerPage from './stores/pages/SpeakersPage'
import TvPage from './stores/pages/TvPage'
import WatchPage from './stores/pages/WatchPage'
import MobileSingle from './singles/MobileSingle'
import AcSingle from './singles/AcSingle'
import BooksSingle from './singles/BooksSingle'
import ComputerSingle from './singles/ComputerSingle'
import FridgeSingle from './singles/FridgeSingle'
import FurnitureSingle from './singles/FurnitureSingle'
import KitchenSingle from './singles/KitchenSingle'
import MensSingle from './singles/MensSingle'
import WomanSingle from './singles/WomanSingle'
import SpeakerSingle from './singles/SpeakerSingle'
import TvSingle from './singles/TvSingle'
import WatchSingle from './singles/WatchSingle'
import UserCart from './stores/UserCart'
import PrivateRoute from './stores/PrivateRoute'
import LoginPage from './stores/LoginPage'
import Checkout from './stores/Checkout'
const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<LandingPage></LandingPage>}></Route>
       <Route path='/mobiles' element={<MobilePage></MobilePage>}></Route>
       <Route path='/computers' element={<ComputerPage></ComputerPage>}></Route>
       <Route path='/ac' element={<AcPage></AcPage>}></Route>
       <Route path='/books' element={<BooksPage></BooksPage>}></Route>
       <Route path='/fridges' element={<FridgePage></FridgePage>}></Route>
       <Route path='/furniture' element={<FurniturePage></FurniturePage>}></Route>
       <Route path='/kitchen' element={<KitchenPage></KitchenPage>}></Route>
       <Route path='/mens' element={<MensPage></MensPage>}></Route>
       <Route path='/woman' element={<WomenPage></WomenPage>}></Route>
       <Route path='/speakers' element={<SpeakerPage></SpeakerPage>}></Route>
       <Route path='/tv' element={<TvPage></TvPage>}></Route>
       <Route path='/watches' element={<WatchPage></WatchPage>}></Route>
       <Route path='/cart' element={<UserCart></UserCart>}></Route>
        <Route path='/mobiles/:id' element={<MobileSingle></MobileSingle>}></Route>
         <Route path='/computers/:id' element={<ComputerSingle></ComputerSingle>}></Route>
           <Route path='/books/:id' element={<BooksSingle></BooksSingle>}></Route>
           <Route path='/fridges/:id' element={<FridgeSingle></FridgeSingle>}></Route>
           <Route path='/furniture/:id' element={<FurnitureSingle></FurnitureSingle>}></Route>
           <Route path='/kitchen/:id' element={<KitchenSingle></KitchenSingle>}></Route>
          <Route path='/men/:id' element={<MensSingle></MensSingle>}></Route>
           <Route path='/woman/:id' element={<WomanSingle></WomanSingle>}></Route>
            <Route path='/speakers/:id' element={<SpeakerSingle></SpeakerSingle>}></Route>
        <Route path='/ac/:id' element={<AcSingle></AcSingle>}></Route>
         <Route path='/tv/:id' element={<TvSingle></TvSingle>}></Route>
          <Route path='/watches/:id' element={<WatchSingle></WatchSingle>}></Route>
       
        <Route path="/login" element={<LoginPage></LoginPage>} />
         <Route path='/checkout' element={<PrivateRoute><Checkout></Checkout></PrivateRoute>}></Route>
      
      </Routes>
     
    </div>
  )
}

export default App