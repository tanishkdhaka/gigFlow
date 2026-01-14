import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/useAuth";
import type { Gig } from "@/types/Gig";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";


function GigDetails() {
  const { gigId } = useParams<{ gigId: string }>();
  const [gig, setGig] = useState< Gig| null>(null);
  const [popUp,setPopUp]=useState<boolean>(false);
  const user = useAuth().user;
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!gigId) return;

    fetch(`http://localhost:4000/api/gigs/details/${gigId}`, {
      credentials: "include",
    })
      .then(res => {
        if (!res.ok) throw new Error("Unauthorized");
        return res.json();
      })
      .then(data => setGig(data))
      .catch(err => console.error(err));
  }, [gigId]);
 

  async function placeBid(e:React.FormEvent){
    e.preventDefault();
    setError(null);
    

    const res = await fetch("http://localhost:4000/api/bids", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // 🔴 REQUIRED
        body: JSON.stringify({
          gigId,
          amount: Number(amount),
          message,
        }),
      });
  
      const data = await res.json();

  
      if (!res.ok) {
        setError(data.message);
        alert("Error placing bid: " + error);
        setPopUp(false);
        setAmount("");
        setMessage('');
        return;
      }
  setPopUp(false);
  setAmount("");
  setMessage('');
      alert("Bid placed successfully");
  }
  
  
  
  if (!gig || !user) return <div className=" flex items-center justify-center min-h-screen">  PLease Login...</div>;

  return (
    <div className="flex px-6 py-5 flex-col items-center justify-center gap-4 bg-blue-100 min-h-screen">
        <div className=" border-2 border-green-500 bg-white  p-6 rounded-lg flex flex-col gap-4 w-full md:w-6/15">
        <h1 className="text-3xl font-bold mb-4">{gig.title}</h1>
        <p className="text-lg mb-2">{gig.description}</p>
        <p className="text-xl font-semibold">Budget: ₹{gig.budget}</p>
        {user?._id !== gig.ownerId._id && (
             <Button onClick={()=>setPopUp(true)} size={"default"}  className=" bg-green-600  text-lg font-semibold">
            
           
              Place Bid</Button> 
        
        )||(
          <Button onClick={()=>{navigate(`/checkBids/${gig._id}`)}} className=" bg-green-600  text-lg font-semibold">Check Bids</Button>
        )
        }

        </div>
        {popUp && (
            <div className="fixed   inset-0 backdrop-blur-md bg-opacity-50 flex items-center justify-center">
               <div onClick={()=>setPopUp(false)} className=" fixed w-full h-full z-0"></div>
                <div className="bg-white z-999 p-6 rounded-lg w-96">
                <h2 className="text-2xl font-bold mb-4">Place Your Bid</h2>
                <form onSubmit={placeBid} className="flex flex-col gap-4">
                    <input
                    type="number"
                    placeholder="Your Bid Amount"
                    className="border border-gray-300 p-2 rounded"
                    onChange={(e) => setAmount(e.target.value)}
                    value={amount}
                    />
                    <textarea
                    onChange={(e) => setMessage(e.target.value)}
                    value={message}
                    placeholder="Additional Details"
                    className="border border-gray-300 p-2 rounded"
                    ></textarea>
                    <div className="flex justify-end gap-2">
                    <Button type="button" variant="outline" onClick={() => setPopUp(false)}>
                        Cancel
                    </Button>
                    <Button onClick={()=>placeBid} type="submit" className="bg-green-600 text-white">
                        Submit Bid
                    </Button>
                    </div>
                </form>
                </div>
            </div>
            )}
    </div>
  );
}

export default GigDetails;
