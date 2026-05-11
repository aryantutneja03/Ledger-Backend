const express = require ("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")



const authRouter = require("./routes/auth.routes")
const accountRouter = require("./routes/account.routes")
const transactionRouter = require("./routes/transaction.routes")
const app = express()


const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173,http://127.0.0.1:5173")
    .split(",")
    .map(s => s.trim())

app.use(cors({
    origin: function (origin, callback) {
        if (!origin) return callback(null, true)
        if (allowedOrigins.includes(origin)) return callback(null, true)
        return callback(new Error("CORS: origin not allowed"), false)
    },
    credentials: true
}))

app.use(express.json())
app.use(cookieParser())

app.get("/", (req, res) => res.json({ status: "ok", service: "Ledger API" }))



app.use("/api/auth",authRouter)
app.use("/api/accounts",accountRouter)
app.use("/api/transactions",transactionRouter)




module.exports = app