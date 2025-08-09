import express from "express";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
const port = 3000;
const baseURL = "https://v2.jokeapi.dev";
var categories = [];

const params = [
    "amount=5",
    "type=twopart",
];

var favoriteJokes = []
var jokes = [];

// middleware

app.use(bodyParser.urlencoded({extended:true}));
app.use(express.static("public"));



// routing

app.get("/", async (req, res) => {

   
    res.render("index.ejs");
    

});

app.post("/getjoke", async (req, res) => {



     try {

        const response = await axios.get(`${baseURL}/joke/${req.body.Category}?${params.join("&")}`);

        var result = response.data.jokes[Math.floor(Math.random() * response.data.jokes.length)]
        jokes.push(result);

        res.render("index.ejs", {content:result});

    

        


    } catch(error){

        console.error(error);

        


    }

    });


// route for favorite ejs

app.get("/favorite", (req, res) => {

    const page = parseInt(req.query.page) || 1;
    const limit = 5; 

    
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    const paginatedFavorites = favoriteJokes.slice(startIndex, endIndex)

    console.log(paginatedFavorites);
    


    res.render("favorite.ejs", {
        // content:favoriteJokes.reverse(),
        content: paginatedFavorites.reverse(),
        currentPage: page,
        totalPages: Math.ceil(favoriteJokes.length / limit)
    });
});

app.post("/addfavorite", async (req, res) =>{

    console.log(jokes.length)

    if (jokes.length > 0) {

        if (favoriteJokes.length !== jokes.length){

         favoriteJokes.push(jokes[jokes.length-1]);


         }



         res.redirect("/");



    } else {

         res.redirect("/");


    }

   
    


   

    

});


app.post("/deleteJoke/:jokeIndex", (req, res) => {

    var jokeIndex = parseInt(req.body.jokeIndex);

    console.log((jokeIndex >= 0 && jokeIndex < jokes.length));


    if (jokeIndex >= 0 && jokeIndex < jokes.length){

        favoriteJokes.splice(jokeIndex, 1);
        res.redirect("/favorite");

    } else {

        res.status(404).send('Joke not found');
    }






});








// Server listening 

app.listen(port, () =>{

    console.log("server running on port "+port);
})