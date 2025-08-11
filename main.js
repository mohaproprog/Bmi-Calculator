const hightBox = document.getElementById("hightBox");
const weightBox = document.getElementById("weightBox");
const button = document.querySelector("button");
button.addEventListener("click",()=>{
    const HV = hightBox.value;
    const WV = weightBox.value;

    if(HV == "" || WV == ""){
        alert("Please Enter Hight and Weight first");
    }
    else{
        const toMeter = HV/100;
        const HVR = toMeter*toMeter;
        const Bmi = WV / HVR;
        const result = document.querySelector(".result");
        result.innerHTML = "";
        result.style.display = "block";
        const bmiRes = document.createElement("p");
        bmiRes.innerText = `Your BMI: ${Bmi.toFixed(2)}`;
        bmiRes.classList.add("resultBmi");
        result.appendChild(bmiRes);

        if (Bmi<18.5){
            const bmiSE = document.createElement("p");
            bmiSE.innerText = "You're underweight";
        
            result.append(bmiSE);

            const bmiAdv = document.createElement("p");
            bmiAdv.innerText = "please Gain weight Beacuse You're UnderWeight";
            bmiAdv.style.color = "red";
        
            result.append(bmiAdv);
            
        }
        else if (Bmi>18.5 && Bmi<24.9){
            const bmiSE = document.createElement("p");
            bmiSE.innerText = "You're Normal";
        
            result.append(bmiSE);

            const bmiAdv = document.createElement("p");
            bmiAdv.innerText = "you're Normal amd healthy, keep exercising";
            bmiAdv.style.color = "green";
        
            result.append(bmiAdv);

            
        }
        else if (Bmi>25){
            const bmiSE = document.createElement("p");
            bmiSE.innerText = "You're OverWeight";
        
            result.append(bmiSE);

            const bmiAdv = document.createElement("p");
            bmiAdv.innerText = "you're Overweight Please Do Exercise To Loss Some Weight";
            bmiAdv.style.color = "red";
        
            result.append(bmiAdv);
            
        }
        hightBox.value = "";
        weightBox.value = "";


    }
})