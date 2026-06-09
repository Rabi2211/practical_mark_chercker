const prompt = require("prompt-sync")()
const Learner_name = prompt("enter name")
const assessment_mark = parseFloat(prompt("enter mark"))

if (assessment_mark >= "50"){
    console.log("learner", Learner_name + " " +"has passed with mark:"+ assessment_mark );

} 
else if (assessment_mark < "50"){
    console.log("learner", Learner_name + " " +"has faild with mark:"+ assessment_mark)
}
else if (assessment_mark >= "80"){
    console.log("learner", Learner_name + " " +"has passed very well with mark:"+ assessment_mark)
}