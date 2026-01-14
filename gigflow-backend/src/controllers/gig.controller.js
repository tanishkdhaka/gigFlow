import Gig from "../models/gig.js"


export const getGigsDetail= async(req,res)=>{
  const {id}= req.params;
  if(!id){
    return res.status(400).json({message:"Gig id is required"});

  }
  const gigs = await Gig.findById(id).populate("ownerId","email");
  if(!gigs){
    return res.status(400).json({message:"Gig not found"});

  }
  else{
    return res.json(gigs);
  }

}
export const myGigs = async (req,res)=>{
  const gigs = await Gig.find({ownerId:req.user._id}).sort({createdAt:-1});
  return res.json(gigs);
}


export const getGigs = async (req, res) => {
    const { q } = req.query;
    const filter = {
        status: "open"
    };
   
  if (typeof q === "string" && q.trim() !== "") {
    filter.title = { $regex: q, $options: "i" };
  }
    const gigs = await Gig.find(filter).sort({ createdAt: -1 }).populate("ownerId", "email");
   return res.json(gigs);
}

export const createGig = async (req, res) => {
    const { title, description, budget } = req.body;
  
 
    if (!title || !description || !budget) {
      return res.status(400).json({ message: "Missing fields" });
    }
  
    
    const gig = await Gig.create({
      title,
      description,
      budget,
      ownerId: req.user._id
    });
  
   
   return res.status(201).json(gig);
  };

  
  export const closeGig = async (req, res) => {
    const { id } = req.params;
  
   
    const gig = await Gig.findById(id);
  
    if (!gig) {
      return res.status(404).json({ message: "Gig not found" });
    }
  
   
    if (gig.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not allowed" });
    }
  
   
    gig.status = "assigned";
    await gig.save();
  
    res.json({ message: "Gig closed successfully" });
  };
  