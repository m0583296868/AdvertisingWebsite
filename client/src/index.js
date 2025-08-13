import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import ColorSlice from './Store/ColorSlice';
import { Provider } from 'react-redux'
const root = ReactDOM.createRoot(document.getElementById('root'));
const myStore = configureStore({
  reducer: {
    ColorSlice
  }
})
root.render(
  //<React.StrictMode>
     <BrowserRouter>
        <Provider store={myStore}>  

   <App /> 
      </Provider>

    </BrowserRouter>
  //</React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
