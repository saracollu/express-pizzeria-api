const { log } = require('console')
const express = require('express')
const { getHeapStatistics } = require('v8')
const app = express()
const port = 3000

//statict assets

app.use(express.static('public'))



// start the server

app.listen(port, () => {
    console.log(`Server listening http://localhost:${port}`);

})


//routes

app.get('/', (req, res) => {
    res.json({
        message: "Welcome to my new pizzeria API"
    })
})

// get pizzas


const pizzas = [
    {
        name: "Margherita",
        image: "img/margherita.webp",
        ingredients: ["pomodoro", "mozzarella"],
    },
    {
        name: "Marinara",
        image: "img/marinara.jpeg",
        ingredients: ["pomodoro", "aglio", "origano"],
    },
    {
        name: "Diavola",
        image: "img/diavola.jpeg",
        ingredients: ["pomodoro", "mozzarella", "salame piccante"],
    },
    {
        name: "Bufalina",
        image: "img/bufalina.jpeg",
        ingredients: ["pomodoro", "mozzarella di bufala"],
    },
    {
        name: "4 formaggi",
        image: "img/4_formaggi.jpeg",
        ingredients: ["pomodoro", "mozzarella", "gorgonzola", "parmigiano", "ricotta"],
    }

];






app.get('/pizzas', (req, res) => {
    res.json(pizzas)
})



