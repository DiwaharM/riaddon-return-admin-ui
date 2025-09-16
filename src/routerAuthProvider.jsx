// import { createContext, useContext, useEffect, useState } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import { configuration } from './config/server.configuration';
// import { login } from './functionality/login.functionality';
// import { client } from './config/graphql.configuration';
// import { install } from './functionality/login.functionality';

export const RouterAuthProvider = ({ children }) => {
  // const { search } = useLocation();
  // const urlSearchParams = new URLSearchParams(search);
  // const params = Object.fromEntries(urlSearchParams.entries());
  // console.log(params,"paramsss")

  // const [loading, setLoading] = useState(true);

  // useEffect(() => {


  //   if('code' in params) {
  //     install(client,params)
  //   }else{
  //     login(client,params)
  //     setLoading(false)
  //   }
  //   // if ('code' in params) {
  //   //   const url = `${configuration.url}install`;
  //   //   fetch(url, { method: 'POST', body: JSON.stringify(params) ,  headers: {
  //   //     "Content-Type": "application/json",
  //   //     // 'Content-Type': 'application/x-www-form-urlencoded',
  //   //   } })
  //   //     .then(async (response) => {
  //   //       if (!response.ok) {
  //   //         throw new Error(`HTTP error! Status: ${response.status}`);
  //   //       }

  //   //       const data = await response.json();
          
  //   //       console.log(data);
  //   //     })
  //   //     .catch((error) => {
  //   //       console.error('Fetch error:', error);
  //   //     })
  //   //     .finally(() => {
  //   //       // Set loading to false when the async operation is complete
  //   //       setLoading(false);
  //   //     });
  //   //   // If 'code' is present in params, no need to perform async operation
  //   //   setLoading(false);
  //   // } else {
  //     // const url = `${configuration.url}login`;
  //     //    console.log(params)
  //     // fetch(url, { method: 'POST', body: JSON.stringify(params) ,  headers: {
  //     //   "Content-Type": "application/json",
  //     //   // 'Content-Type': 'application/x-www-form-urlencoded',
  //     // } })
  //     //   .then(async (response) => {
  //     //     if (!response.ok) {
  //     //       throw new Error(`HTTP error! Status: ${response.status}`);
  //     //     }

  //     //     const data = await response.json();
  //     //     if (!data?.isLogin && data?.needRedirect) {
  //     //       location.href = data?.redirecturl;
  //     //     }
  //     //     console.log(data);
  //     //   })
  //     //   .catch((error) => {
  //     //     console.error('Fetch error:', error);
  //     //   })
  //     //   .finally(() => {
  //     //     // Set loading to false when the async operation is complete
  //     //     setLoading(false);
  //     //   });

      
  //   // }
  // }, []);

  // return loading ? <div>Loading...</div> : children;
};
