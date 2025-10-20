import { useEffect, useState } from "react";
import UserCard from "./components/UserCard";
import {getPosts, getRandomUser} from "./api";
import './App.css';

import PostCard from "./components/PostCard";

function App() {
  const [data, setData] = useState(null);
  const [userData, setUserData] = useState(null);
  useEffect(() => {
    getPosts().then((posts) => setData(posts));
    
  }, [])

  useEffect(() => {
    getRandomUser().then((user) => setUserData(user.results[0]));
    
  }, []);

  console.log(userData);
  const refresh = () => {
    getRandomUser().then((user) => setUserData(user.results[0]));
  }
  
  return (
    <div className="App">
      {userData && <UserCard data={userData} />}
      <button onClick={refresh}>Refresh User</button>
      {data ? data.map((e) => <PostCard title = {e.title} body = {e.body} />) : <p>No Data</p>
      }
      
    </div>
  );
}

export default App;
