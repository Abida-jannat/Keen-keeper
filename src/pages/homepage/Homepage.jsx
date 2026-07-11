import { Suspense } from "react";
import Banner from "../../components/Homepage/Banner";

import Friends from "../../components/friends/Friends";

const friendPromise = fetch("/friends.json").then(res => res.json());

const Homepage = () => {
  return (
    <>
    
      <Banner />
      
     

      <Suspense fallback={<h2>Loading Friends...</h2>}>
        <Friends friendPromise={friendPromise} />
      </Suspense>
    </>
  );
};

export default Homepage;