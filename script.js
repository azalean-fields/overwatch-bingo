let bingoOptions = [
    "janek objective time",
    "\"the overwatch ult economy doesn't exist\"",
    "ajax",
    "dumb/shitty potg",
    "C9",
    "cat bastion or cassidy or widow",
    "voice line spam",
    "level 200+ character on either team",
    "ŁUKAAAAAAAAAAAASZ<br>(ruszelnet goes out)",
    "\"masz bana masz bana\"",
    "rage of the severian",
    "eichenwalde landslide win (meow meow meow)",
    "dps moira",
    "repeated person in back to back matches",
    "the toxicity of our city",
    "funny number in mvp vote (from in-game stats)",
    "\"you blew X people!\"",
    "Alice sleeps an ulting enemy",
    "actually good mercy random",
    "same person gets potg 3x in a row",
    "enemy mirrors our tank (at any point)",
    "shion + mizuki in enemy team (grooming)",
    "a wild Zerin appears!",
    "out of nowhere death",
    "alt-tabbed when a mercy resurrects you",
    "lost connection to game server",
    "yeah stand in the fucking disruptor good work<br><small>(sb dies from it)</small>",
    "esoteric character played by one of us",
    "edaters in either team",
    "one of us gets an environmental kill",
    "funny number in character select screen (via levels)",
    "tank counterpicks after one death",
    "someone screams their character's ult",
    "wysi (anywhere in game)",
    "something horny is said",
    "lucio doesnt fucking die",
    "accidental fall into the void",
    "funny number in scoreboard"
]
function randomize() {
    let rollOptions = bingoOptions
    document.querySelectorAll(".bingoOption").forEach(element => {
        let r = Math.random()
        element.classList.remove("green")
        let value = Math.ceil(r*rollOptions.length-1)
        let result = rollOptions[value]
        rollOptions=rollOptions.filter((x)=>x!=result)
        element.innerHTML = result;
    })
    freeSpace.innerHTML = "one of us plays our main<br><b>(free space)</b>"
}
document.querySelectorAll(".bingoOption").forEach(element => {
    element.addEventListener("click", () => {
        element.classList.toggle("green");
    }
)})
// let i = 0
// let done = false
// document.querySelectorAll(".bingoOption").forEach(element => {
//     if (done==true) return
//     done=true
//     if (i!=12) {
//         element.innerHTML = bingoOptions[i]
//         i+=1
//     } else {
//         element.innerHTML = "one of us plays our main<br><b>(free space)</b>"
//         continue // evil and fucked up continue statement that is marked as a problem but works
//     }
// })