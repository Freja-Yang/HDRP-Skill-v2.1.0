import React from 'react'
import ReactDOM from 'react-dom/client'
import '@arco-design/web-react/dist/css/arco.css'
import './styles/tokens.css'
import './styles/arco-theme.css'
import './styles/hd-overrides.css'
import './styles/patterns.css'
import App from './App.jsx'

// Arco 的 Modal / Message 会挂载到 body，给 body 加作用域使覆盖样式对浮层同样生效
document.body.classList.add('hd-override')

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
