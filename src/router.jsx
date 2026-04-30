import {createBrowserRouter} from 'react-router'
import Home from './pages/Home'
import WeatherPage from './pages/WeatherPage'

const router = createBrowserRouter([
    {
        path:'/',
        element:<Home />,
    },
    {
        path:'/weather/:region/:city',
        element:<WeatherPage />,
    }
],{
    basename:'/weatherApptest',
})

​

export default router