import express from "express";
import cors from "cors";
import healthRoutes from "./routes/health.routes.js";
import authRoutes from './routes/auth.routes.js'
import cookieParser from "cookie-parser";
import protectedRoutes from "./routes/protected.routes.js";
import gigRoutes    from "./routes/gig.routes.js";
import bidRoutes from "./routes/bid.routes.js";
const app = express();

app.use(cors(
    {
        origin: 'http://localhost:5173',
        credentials: true
    }
));
app.use(express.json());
app.use(cookieParser());
app.use("/api", healthRoutes);
app.use("/api/auth", authRoutes)
app.use('/api', protectedRoutes)
app.use('/api/gigs', gigRoutes)
app.use("/api/bids",bidRoutes)

export default app;