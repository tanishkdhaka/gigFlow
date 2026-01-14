interface Bid {
    _id: string;
    gigId: string;
    bidderId: {
        _id: string;
       
        email: string;
    };
    amount: number;
    message: string;
    createdAt: string;
    status: string;
    
}
export type { Bid };