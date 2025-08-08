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

var favoriteJokes = [];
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




    res.render("favorite.ejs", {content:favoriteJokes.reverse()});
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


    console.log(req.body);





});








// Server listening 

app.listen(port, () =>{

    console.log("server running on port "+port);
})