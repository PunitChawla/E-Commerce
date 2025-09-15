const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const app = express();
const cookieParser = require('cookie-parser');
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.BACKEND_URL || 'mongodb+srv://admin:Punit1234@cluster0.gzacrdj.mongodb.net/amazon').then(() => {
    console.log("mongo db is connect")
}).catch((error) => {
    console.log(error)
})

app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'DELETE', 'PUT'],
    allowedHeaders: [
        "Content-Type",
        "Authorization",
        'Cache-Control',
        'Expires',
        'Pragma'
    ],
    credentials: true
}));

app.use(cookieParser)
app.use(express.json());

app.listen(PORT, () => {
    console.log(`server is runnig on ${PORT}`)
})
