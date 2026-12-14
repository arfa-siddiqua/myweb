import { BrowserRouter, Route, Routes } from 'react-router'
import './web1.css'
import { Headfab1, Home } from './web1(pg 1)'
import { Read1, Read2 } from './web1Read1'
import { Fababout1 } from './web1About'
import { FabBlog1 } from './web1Blog'
import { FabService1 } from './web1Services'
import { FabFleet1 } from './web1fleet'
import { FabCities1 } from './web1Cities'
import { FabBooknow } from './web1Book'
import { Read3 } from './web1Read2'
import { Read4 } from './web1Read3'
import { Read5 } from './web1Read4'
import { Read6 } from './web1Read5'
import { Read7 } from './web1Read6'
import { Fleet1 } from './web1fleet1'
import { Fleet2 } from './web1fleet2'
import { Fleet3 } from './web1fleet3'
import { Fleet4 } from './web1fleet4'
import { Cities1 } from './web1Mumbai'
import { Cities2 } from './web1Delhi'
import { Cities3 } from './web1Ajmer'
import { Cities4 } from './web1Bangalore'
import { Cities5 } from './web1Chennai'
import { Cities6 } from './web1Hyderabad'
import { Cities7 } from './web1Ahmedabad'
import { Cities8 } from './web1Pune'


function App() {
  return (
    <>
      <BrowserRouter>
        <Headfab1 />
        <Routes>
          <Route path='/' element=<> <Home /> </> />
          <Route path='web1About' element=<Fababout1 /> />
          <Route path='web1Blog' element=<FabBlog1 /> />
          <Route path='web1Services' element=<FabService1 /> />
          <Route path='web1Fleet' element=<FabFleet1 /> />
          <Route path='web1Cities' element=<FabCities1 /> />
          <Route path='web1Book' element=<FabBooknow /> />
          <Route path='web1Read1' element=<> <Read1 /><Read2 /></> />
          <Route path='web1Read2' element=<> <Read3 /><Read2 /> </> />
          <Route path='web1Read3' element=<> <Read4 /> <Read2 /> </> />
          <Route path='web1Read4' element=<> <Read5 /> <Read2 /> </> />
          <Route path='web1Read5' element=<> <Read6 /> <Read2 /> </> />
          <Route path='web1Read6' element=<> <Read7 /> <Read2 /> </> />
          <Route path='web1fleet1' element=<> <Fleet1 /> <Read2 /> </> />
          <Route path='web1fleet2' element=<> <Fleet2 /> <Read2 /> </> />
          <Route path='web1fleet3' element=<> <Fleet3 /> <Read2 /> </> />
          <Route path='web1fleet4' element=<> <Fleet4 /> <Read2 /> </> />
          <Route path='web1Mumbai' element=<> <Cities1 /> <Read2 /> </> />
          <Route path='web1Delhi' element=<> <Cities2 /> <Read2 /> </> />
          <Route path='web1Ajmer' element=<> <Cities3 /> <Read2 /> </> />
          <Route path='web1Bangalore' element=<> <Cities4 /> <Read2 /> </> />
          <Route path='web1Chennai' element=<> <Cities5 /> <Read2 /> </> />
          <Route path='web1Hyderabad' element=<> <Cities6 /> <Read2 /> </> />
          <Route path='web1Ahmedabad' element=<> <Cities7 /> <Read2 /> </> />
          <Route path='web1Pune' element=<> <Cities8 /> <Read2 /> </> />
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
