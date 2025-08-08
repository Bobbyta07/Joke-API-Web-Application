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

const favoriteJokes = [];

// middleware

app.use(bodyParser.urlencoded({extended:true}));
app.use(express.static("public"));



// routing

app.get("/", async (req, res) => {

   
    res.render("index.ejs");
    

});

app.post("/getjoke", async (req, res) => {

    console.log(req.body);


     try {

        const response = await axios.get(`${baseURL}/joke/${req.body.Category}?${params.join("&")}`);

        var result = response.data.jokes[Math.floor(Math.random() * response.data.jokes.length)]

        res.render("index.ejs", {content:result});

    

        


    } catch(error){

        console.error(error);

        


    }

    });


// route for favorite ejs

app.get("/favorite", (req, res) => {


    res.render("favorite.ejs");
});

app.post("/addfavorite", (req, res) =>{

    console.log("test")


});








// Server listening 

app.listen(port, () =>{

    console.log("server running on port "+port);
})