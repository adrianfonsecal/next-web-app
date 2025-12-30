import express from 'express'

const app = express()

app.get('/products', (req, res) => {
    res.json([{
        id: 1,
        name: "laptop gaming",
        price: 1000,
        description: "laptop gaming",
        imageUrl: "https://m.media-amazon.com/images/I/71lxt+pw32L.jpg"
    }])
})

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log("server on port ", port)
})