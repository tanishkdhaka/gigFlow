
import { Button } from "@/components/ui/button";
import type { Bid } from "@/types/Bids";

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function CheckBids() {
  const { gigId } = useParams<{ gigId: string }>();
  const [bids, setBids] = useState([]);

  useEffect(()=>{
    if(!gigId) return;
    fetch(`http://localhost:4000/api/bids/${gigId}`,{
      credentials:"include",
    }).then(res=>res.json())
    .then(data=>setBids(data))
   
  },[gigId])
async function acceptBid(bidId:string){
  console.log(bidId);
  // http://localhost:4000/api/bids/696755ad5e6457e0c3694fa3/hire
  const res = await fetch(`http://localhost:4000/api/bids/hire/${bidId}/`, {
    method: "POST",

    credentials: "include", // 🔴 REQUIRED
  });
  const data = await res.json();
  if (!res.ok) {
    alert("Error accepting bid: " + data.message);
    return;
  }
  alert("Bid accepted successfully");
}
  return (
    <div>
      <div className="flex px-6 py-5 flex-col md:pt-25 pt-20 gap-4 bg-blue-100 min-h-screen">
      <div className="flex mx-auto">
    <h1 className="text-2xl font-bold pb-4">Bids for Gig</h1>
    </div>
      
 

     <div className="grid md:grid-cols-3   gap-4">
     {bids.map((bid:Bid) => (
          <div key={bid._id} className=" border-2 border-green-500 bg-white  p-3 bo rounded-lg flex flex-col gap-2">
            <h2 className="font-semibold text-xl">Bid Amount: ₹{bid.amount}</h2>
            {bid._id}
            <p className="text-sm ">Message: {bid.message}</p>
            <p className="text-lg font-semibold opacity-96">By User ID: {bid.bidderId.email} </p>
         
           {bid.status === "accepted" && (
             <p className="text-green-600 font-bold">Bid Accepted</p>
            )|| bid.status == "rejected" &&(
              <p className="text-red-600 font-bold">Bid Rejected</p>
            )||
          
           ( <Button onClick={()=>acceptBid(bid._id)}>Accept Bid</Button>)}
          </div>
        ))}
     </div>
      </div>
    </div>
  )
}

export default CheckBids