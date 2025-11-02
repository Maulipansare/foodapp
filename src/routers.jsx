import { Route,Routes } from 'react-router-dom'
import Home from './component/home'
import Link from './component/link'

export default function Routers() {
    return (
        <div>
          
                
                <Routes>
                    <Route path='/home' element={<Home/>}/>
                    <Route path='/link' element={<Link/>}/>
                </Routes>
            
        </div>
    )
}
