function describeRoom(room){
    if(room === "entrance") {
        return "You step into the dusty entrance of the house.";
    }

    else if(room === "hallway"){
        return "A long dark hallway streches in front of you.";
    }

    else if(room === "kitchen"){
        return "The kitchen smells old and abandoned.";
    }

    else{
        return "You are in a strange room"
    }


    }

    console.log(describeRoom("entrance"));
    console.log(describeRoom("hallway"));
    console.log(describeRoom("kitchen"));


    let exampleNode = {
        image: "entrance.jpg",

        text: "You are standing inside the entrance of an abandoned house.",

        choices: ["Go to hallway", "Go to kitchen"]

    };

    console.log(exampleNode.image);
    console.log(exampleNode.text);
    console.log(exampleNode.choices);




let storyNodes = [

    {
        image: "entrance.jpg",
        text: "You are at the front entrance of the house.",
        choices: ["Go to hallway", "Go to kitchen"]
    },

    {
        image: "hallway.jpg",
        text: "You walk into a long dark hallway.",
        choices:["Go upstairs", "Go back"]
    },

    {
        image: "kitchen.jpg",
        text: "The kitchen is messy and full of dust.",
        choices: ["Look around", "Go back"]
    },

    {
        image: "upstairs.jpg",
        text: "You reach the upstairs landing.",
        choices: ["Open a door", "Go downstairs"]
    }
];

function displayNode(index){

    let node = storyNodes[index];

    let img = document.getElementById("sceneImage");
    let text = document.getElementById("sceneText");

    img.src = node.image;
    text.innerHTML = node.text;
}

displayNode(0);