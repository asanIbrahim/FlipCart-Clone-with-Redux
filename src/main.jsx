import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from "react-router-dom";
import {store} from './app/store'
import {Provider} from 'react-redux'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
   <HashRouter> 
    <App />
    </HashRouter>
    </Provider>
  </StrictMode>,

)
