import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App';
import {initInteractions} from './interactions';
import './styles.css';
function Portfolio(){React.useEffect(()=>initInteractions(),[]);return <App/>;}
const root=document.getElementById('root');if(!root)throw new Error('Missing root');createRoot(root).render(<Portfolio/>);
