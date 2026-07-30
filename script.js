/* ===================================================
   BVE Dashboard Operacional
   Script v1.2
   =================================================== */


let config = {};


// ==========================================
// Inicialização
// ==========================================


document.addEventListener(
    "DOMContentLoaded",
    ()=>{


        loadConfig();

        updateClock();

        setInterval(
            updateClock,
            1000
        );


        checkInternet();


        loadOperationalData();

        loadResources();

        loadSystems();


    }
);




// ==========================================
// Configuração
// ==========================================


async function loadConfig(){


try{


const response =
await fetch(
"config.json"
);


config =
await response.json();


}

catch(error){

console.log(
"Config não encontrada"
);


}


}



// ==========================================
// Relógio
// ==========================================


function updateClock(){


const now =
new Date();



const date =
now.toLocaleDateString(
"pt-PT"
);



const time =
now.toLocaleTimeString(
"pt-PT"
);



document.getElementById(
"date"
).innerHTML=date;



document.getElementById(
"clock"
).innerHTML=time;



}



// ==========================================
// Internet
// ==========================================


function checkInternet(){


const status =
document.getElementById(
"internetStatus"
);



if(navigator.onLine){


status.innerHTML =
"🟢 Internet Online";


}

else{


status.innerHTML =
"🔴 Sem Internet";


}


}


window.addEventListener(
"online",
checkInternet
);


window.addEventListener(
"offline",
checkInternet
);




// ==========================================
// Dados operacionais
// ==========================================


async function loadOperationalData(){


try{


const response =
await fetch(
"data/operational.json"
);



const data =
await response.json();



document.getElementById(
"riskLevel"
).innerHTML =

data.risk.level;



document.getElementById(
"alertLevel"
).innerHTML =

data.alert.state;




document.getElementById(
"riskPanel"
).innerHTML =


`
<strong>
${data.risk.district}
</strong>

<br>

Concelho:
${data.risk.municipality}

<br><br>

🔥 Perigo:
${data.risk.level}

<br><br>

Atualizado:
${data.updated}

`;



}

catch(error){


console.log(
"Erro dados operacionais",
error
);


}


}




// ==========================================
// Recursos
// ==========================================


async function loadResources(){


try{


const response =
await fetch(
"data/resources.json"
);



const data =
await response.json();



let html="";



data.vehicles.forEach(
vehicle=>{


html +=

`
<div>

🚒 ${vehicle.name}

<br>

Estado:

<strong>
${vehicle.status}
</strong>

</div>

<hr>

`;


}

);



html +=

`
👨‍🚒 Bombeiros disponíveis:

${data.crew.available}

`;



document.getElementById(
"resourcesPanel"
).innerHTML =
html;



}

catch(error){


console.log(
"Erro recursos"
);


}


}



// ==========================================
// Sistemas
// ==========================================


async function loadSystems(){


try{


const response =
await fetch(
"data/systems.json"
);



const systems =
await response.json();



let html="";



systems.forEach(
system=>{


html +=

`
<div>

${system.icon}

${system.name}

<br>

${system.status}

</div>

<hr>

`;



}

);



document.getElementById(
"systemsPanel"
).innerHTML =
html;



document.getElementById(
"systemState"
).innerHTML =
"🟢 Operacional";



}

catch(error){


document.getElementById(
"systemState"
).innerHTML =
"🔴 Erro";


}


}



// ==========================================
// Atualização manual
// ==========================================


document
.getElementById(
"refreshAll"
)
.addEventListener(
"click",
()=>{


loadOperationalData();

loadResources();

loadSystems();


}

);




// ==========================================
// Full Screen
// ==========================================


document
.getElementById(
"fullscreen"
)
.addEventListener(
"click",
()=>{


if(!document.fullscreenElement){


document.documentElement
.requestFullscreen();


}

else{


document.exitFullscreen();


}


}

);
