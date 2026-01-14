import mongoose from "mongoose";

const bidSchema = new mongoose.Schema({

    // gigId, freelancerId, message, status (pending, hired, rejected).
    gigId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Gig",
        required:true,
    },
    bidderId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    amount:{
        type:Number,
        required:true,

    },
    message:{
        type:String,
        required:true,
    },
    status:{
        type:String,
        enum:["pending","accepted","rejected"],
        default:"pending",
    }
}
,{
    timestamps:true
});
bidSchema.index({ gigId: 1, bidderId: 1 }, { unique: true });

export default mongoose.model("Bid",bidSchema);