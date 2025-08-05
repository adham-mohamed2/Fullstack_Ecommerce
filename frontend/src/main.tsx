import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import "./styles/globalStyle.css"
import { Provider } from 'react-redux';
import { Store } from './store/Store.ts';
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={Store}>
        <App />
    </Provider>
    
  </StrictMode>,
)
