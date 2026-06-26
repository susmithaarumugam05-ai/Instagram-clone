
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './assets/App.jsx'
import { createBrowserRouter ,RouterProvider} from 'react-router-dom'
import ViewStory from './assets/ViewStory.jsx'
import Profile from './assets/Profile.jsx'

const router=createBrowserRouter([
  {
    path: '/',
    element:<App/>
  },
  {
    path: '/story/:id/:tot',
    element:<ViewStory/>
  },
  {
    path:'/profile',
    element:<Profile/>
  }
]
)
createRoot(document.getElementById('root')).render(
  
    <RouterProvider router={router}/>

)
