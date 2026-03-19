const express = require("express")
const path = require("path")

const app = express()

// set EJS as template engine
app.set("view engine", "ejs")

// route
app.get("/", (req , res) => {

    res.render("profile", {
        name : "Vicky",
        branch : "Computer Engineering",
        year : "SE"
    })

})

app.listen(3000 , () => {
    console.log("Server running at http://localhost:3000")
})
