let bingoOptions = [
    "janek objective time",
    "\"the overwatch ult economy doesn't exist\"",
    "ajax",
    "dumb/shitty potg",
    "C9",
    "cat bastion or cassidy or widow",
    "voice line spam",
    "level 200+ character on either team",
    "ŁUKAAAAAAAAAAAASZ<br><small>(internet goes out)</small>",
    "\"masz bana masz bana\"",
    "teammate with 40+ elims",
    "eichenwalde landslide win (meow meow meow)",
    "dps moira",
    "repeated person in back to back matches",
    "the toxicity of our city",
    "funny number in mvp vote (from in-game stats)",
    "\"you blew X people!\"",
    "Alice sleeps an ulting enemy",
    "actually good mercy random",
    "same person gets potg 3x in a row",
    "enemy mirrors our tank <br><small>(at any point)</small>",
    "shion + mizuki in enemy team (grooming)",
    "a wild Zerin appears!",
    "out of nowhere death",
    "alt-tabbed when a mercy resurrects you",
    "yeah stand in the fucking disruptor good work<br><small>(sb dies from it)</small>",
    "esoteric character played by one of us",
    "edaters in either team",
    "one of us gets an environmental kill",
    "funny number in character select screen <small>(hero levels)</small>",
    "tank counterpicks after one death",
    "someone screams their character's ult",
    "wysi (anywhere in game)",
    "something horny is said",
    "enemy lucio doesnt fucking die",
    "accidental fall into the void",
    "funny number in scoreboard",
    "CWELU GIIIIIIIIIIIŃ <small>(nanoblade)</small>",
    "total defeat <small>(we don't capture ANYTHING in control/hybrid/push)</small>",
    "lost connection to game server <small>(blizzard's fault)</small>",
    "someone posts cringe in chat",
    "solo ult",
    "3 deaths from a hanzo headshot",
    "bracia pierdolec (the shimadas)",
    "someone dies from junkrat passive"
]
function randomize() {
    let rollOptions = bingoOptions
    document.querySelectorAll(".bingoOption").forEach(element => {
        let r = Math.random()
        element.classList.remove("green")
        element.classList.remove("yellow")
        let value = Math.ceil(r*rollOptions.length-1)
        let result = rollOptions[value]
        rollOptions=rollOptions.filter((x)=>x!=result)
        element.innerHTML = result;
    })
    freeSpace.innerHTML = "one of us plays our main<br><b>(free space)</b>"
}
document.querySelectorAll(".bingoOption").forEach(element => {
    element.addEventListener("click", () => {
        element.classList.remove("yellow")
        element.classList.toggle("green")
    },
    element.addEventListener("contextmenu", (event) => {
        event.preventDefault()
        element.classList.remove("green")
        element.classList.toggle("yellow")
    })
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