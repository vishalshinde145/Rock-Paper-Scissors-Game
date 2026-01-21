const gamecontainer=document.querySelector(".container"),
userresult=document.querySelector(".user_result img"),
cpuresult=document.querySelector(".cpu_result img"),
result=document.querySelector(".result"),
optionimages = document.querySelectorAll(".option_image");

optionimages.forEach((image,index) => {
    image.addEventListener("click", () => {
        image.classList.add("active");

    optionimages.forEach((image2,index2) => {
    index !== index2 && image2.classList.remove("active");
    });

     let imagesrc=image.querySelector("img").src;
    userresult.src=imagesrc;

    let randomnumber=Math.floor(Math.random()*3);
    
    let cpuImages=["rock.png","paper.png","scissors.png"];

    cpuresult.src=cpuImages[randomnumber];

    let cpuValue=["R","P","S"][randomnumber];
    let userValue=["R","P","S"][index];

    let outcomes={
      RR: "Draw",
      RP : "Cpu",
      RS: "User",
      PP: "Draw",
      PR: "Cpu",
      PS: "Cpu",
      SS: "Draw",
      SR: "Cpu",
      SP: "User",
    };
    let outcomevalue=outcomes[userValue+cpuValue];
    result.textContent = userValue === cpuValue ? "Match Draw" : `${outcomevalue} won`
    
     
});  

});
