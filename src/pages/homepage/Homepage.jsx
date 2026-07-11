import { Suspense } from "react";
import Banner from "../../components/Homepage/Banner";

import Friends from "../../components/friends/Friends";

const friendPromise = new Promise((resolve) => {
  setTimeout(() => {
    fetch("/friends.json")
      .then((res) => res.json())
      .then(resolve);
  },); 
});
const Homepage = () => {
  return (
    <>
    
      <Banner />
      
     

      <Suspense fallback={<h2>Loading</h2>}>
        <Friends friendPromise={friendPromise} />
      </Suspense>
    </>
  );
};

export default Homepage;