import type { Gig } from "@/types/Gig";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";



export default function Home() {
  const navigate = useNavigate();
  const [gigs, setGigs] = useState<Gig[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
 
  useEffect(() => {
    fetch("http://localhost:4000/api/gigs")
      .then(res => res.json())
      .then(data => setGigs(data));
  }, []);

  const handleFilter = () => () => {
    fetch(`http://localhost:4000/api/gigs?q=${searchTerm}`)
      .then(res => res.json())
      .then(data => setGigs(data));
  };


  return (
    <div className="flex px-6 py-5 flex-col md:pt-25 pt-20 gap-4 bg-blue-100 min-h-screen">
      <div className="flex mx-auto"> 
<form action="" className="flex" onSubmit={e => { e.preventDefault(); handleFilter()(); }}>
<input
        type="text"
        className="border border-gray-700 bg-white rounded-md px-2"
        placeholder="Search for gigs..."
        onChange={e => setSearchTerm(e.target.value)}
      />
      <button onClick={handleFilter()} className="bg-blue-500 text-white px-2 py-1 rounded ml-2">
        Search
      </button>
</form>
    </div>
      

      {/* Gigs */}
   <div className="grid md:grid-cols-3   gap-4">
   {gigs.map((gig:Gig) => (
        <div key={gig._id} onClick={()=>navigate(`/gig/${gig._id}`)} className=" border-2 border-green-500 bg-white  p-3 bo rounded-lg flex flex-col gap-2">
          <h2 className="font-semibold text-xl">{gig.title}</h2>
          <p className="text-sm ">{gig.description}</p>
          <p className="text-lg font-semibold opacity-96">₹{gig.budget} </p>
        </div>
      ))}
   </div>
    </div>
  );
}
