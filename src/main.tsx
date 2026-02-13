import { StrictMode } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Provider } from 'react-redux';
import { setupStore } from './frontEnd/store/index.ts';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';
//import { store } from './frontEnd/store/index.ts';


const router = createBrowserRouter([
  {
    path: 'editor/:author',
    element: <App />,
    // children: [
    //   { path: 'editor/:autor', element: <App /> },
    // ],
  },
]);

const store = setupStore();

const rootElement = document.getElementById('root');
if ( rootElement ) {
  const root = ReactDOM.createRoot( rootElement );
  root.render(
    <StrictMode>
      <Provider store={ store }>
          <RouterProvider router={router} />
      </Provider>
    </StrictMode>
  )
} else {
  console.error("Root element not found");
}


// createRoot(document.getElementById('root')!).render(
//   <StrictMode>
//     {/* <App /> */}
//     <Provider store={ store }>
//         <RouterProvider router={router} />
//     </Provider>
    
//   </StrictMode>,
// )
