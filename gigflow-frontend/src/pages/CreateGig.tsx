import { useState } from "react";


function CreateGig() {
    const [title,setTitle]= useState("");
    const [description,setDescription]= useState("");
    const [budget,setBudget]= useState<number | string>("");

      const [error, setError] = useState<string | null>(null);



    async function handleSubmit(e:React.FormEvent){
        e.preventDefault();
        setError(null);

        const res = await fetch("http://localhost:4000/api/gigs", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include", // 🔴 REQUIRED
            body: JSON.stringify({
             title: title,
             description:description,
              budget: Number(budget),
       
            }),
          });
          const data = await res.json();

  
          if (!res.ok) {
            setError(data.message);
            alert("Error placing bid: " + error);
           setBudget("");
           setDescription("");
              setTitle("");
            return;
          }
    
            setBudget("");
            setDescription("");
              setTitle("");
          alert("Gig created successfully");
      
    }
  return (
    <div className='bg-orange-200 min-h-screen w-full items-center justify-center flex p-10'>
        <div className="flex flex-col bg-white p-6 rounded-md md:w-1/3 w-full">
                <h1 className="md:text-2xl text-lg font-bold mx-auto">Create Gig</h1>
                <form onSubmit={handleSubmit}  className='flex flex-col gap-4 mt-4'>
                    <label htmlFor="" className="font-semibold">Gig Details</label>
                    <input value={title} onChange={(e)=>setTitle(e.target.value)} type="text" placeholder='Gig Title' className='p-2 rounded-md'/>
                    <label htmlFor="" className="font-semibold">Description</label>
                    <textarea value={description} onChange={(e)=>setDescription(e.target.value)} placeholder='Gig Description' rows={4}  className='p-2 rounded-md'></textarea>
                    <label  htmlFor="" className="font-semibold">Budget</label>
                    <input value={budget} onChange={(e)=>setBudget(e.target.value)} type="number"  placeholder='Budget' className='p-2 rounded-md'/>
                    <button  className='bg-green-500 text-white p-2 rounded-md'>Create Gig</button>
                </form>
        </div>
    </div>
  )
}

export default CreateGig