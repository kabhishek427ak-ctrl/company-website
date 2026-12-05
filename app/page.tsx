import FeaturedBlogs from "@/components/FeaturedBlogs";
// "use client";

// import { useState, useEffect } from "react";

// function Team({name, age}) {
//   return(
//     <div>
//       <h1>{name}</h1>
//       <h2>{age}</h2>
//     </div> 
//   );
// }

// function User() {
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     async function fetchUser() {
//       const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
//       const data = await response.json();
//       setUser(data);
//     }
//     fetchUser();
//   }, []);

//   if (!user) {
//     return <div>Loading...</div>;
//   }

//   return(
//     <div>
//       <h1>{user.name}</h1>
//       <h2>{user.email}</h2>
//     </div>
//   );
// }

// function Counter() {
//   const [count, setCount] = useState(0);

//   return(
//     <div>
//       <h1>{count}</h1>
//       <div>
//         <button onClick={() => setCount(count + 1)}>Increment</button>
//       </div>
//       <div>
//         <button onClick={() => setCount(count - 1)}>Decrement</button>
//       </div>
      
      
      
//     </div>
//   );
// }

// function ServiceCard({title}) {
//   return(
//     <div>
//       <h1>{title}</h1>
//     </div>
//   );
// }
// function Home() {

//   const services = [
//     {
//       id : 1,
//       title : "Web Development"
//     },
//     {
//       id : 2,
//       title : "App Development"
//     }
//   ]


//   return (

//     <div>
//       <Counter />
//       <h1>Services</h1>
//       {
//         services.map((service) => (
//           <ServiceCard key={service.id} title={service.title} />
//         ))
//       }
//       <User />
//       <Team
//         name = "Abhishek"
//         age = "24"
//       />
//     </div>
//   );
// }
// export default Home;

export default function Home() {
  return (
    <main className="bg-white text-gray-900 dark:bg-gray-950 dark:text-white min-h-screen">
      <h1 className="text-4xl font-bold">
        Welcome to Our Company
      </h1>

      <p className="text-gray-600 dark:text-gray-300">
        We build modern digital experiences.
      </p>

      <FeaturedBlogs />
    </main>
  );
}