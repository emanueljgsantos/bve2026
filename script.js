/* ===================================================
   BVE Dashboard Operacional
   JavaScript v1.1
   =================================================== */


let dashboardConfig = {};


// ==================================================
// Inicialização
// ==================================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        loadConfig();

        updateClock();

        checkInternet();

        setInterval(
            updateClock,
            1000
        );


        setInterval(
            checkInternet,
            15000
        );


    }
);



// ==================================================
// Carregar configuração
// ==================================================

async function loadConfig(){

    try {


        const response =
            await fetch(
                "config.json"
            );


        dashboardConfig =
            await response.json();


        console.log(
            "Configuração carregada",
            dashboardConfig
        );


    }

    catch(error){

        console.warn(
            "Não foi possível carregar configuração",
            error
        );

    }

}



// ==================================================
// Relógio
// ==================================================

function updateClock(){


    const now =
        new Date();



    const date =
        now.toLocaleDateString(
            "pt-PT",
            {

                weekday:"long",

                year:"numeric",

                month:"long",

                day:"numeric"

            }
        );


    const time =
        now.toLocaleTimeString(
            "pt-PT"
        );



    const dateElement =
        document.getElementById(
            "date"
        );


    const clockElement =
        document.getElementById(
            "clock"
        );



    if(dateElement){

        dateElement.innerHTML =
            date;

    }



    if(clockElement){

        clockElement.innerHTML =
            time;

    }


}



// ==================================================
// Internet
// ==================================================

function checkInternet(){


    const element =
        document.getElementById(
            "internetStatus"
        );


    if(!element)
        return;



    if(
        navigator.onLine
    ){

        element.innerHTML =
            "🟢 Internet Online";


        element.style.background =
            "#065f46";

    }

    else{


        element.innerHTML =
            "🔴 Sem Internet";


        element.style.background =
            "#991b1b";


    }


}



// ==================================================
// Atualizar tudo
// ==================================================

const refreshButton =
    document.getElementById(
        "refreshAll"
    );


if(refreshButton){


refreshButton.addEventListener(
    "click",
    ()=>{


        location.reload();


    }
);


}



// ==================================================
// Full Screen
// ==================================================

const fullscreenButton =
    document.getElementById(
        "fullscreen"
    );


if(fullscreenButton){


fullscreenButton.addEventListener(
    "click",
    ()=>{


        if(
            !document.fullscreenElement
        ){

            document.documentElement
            .requestFullscreen();

        }

        else{


            document.exitFullscreen();

        }


    }
);


}



// ==================================================
// Abrir sistemas
// ==================================================

function openSystem(system){


    if(
        dashboardConfig.systems &&
        dashboardConfig.systems[system]
    ){


        window.open(

            dashboardConfig.systems[system].url,

            "_blank"

        );


    }

}



// ==================================================
// Atualização automática
// ==================================================

function automaticRefresh(){


    if(
        dashboardConfig.settings &&
        dashboardConfig.settings.automaticRefresh
    ){


        const interval =

        dashboardConfig.settings.refreshInterval
        ||
        300000;



        setInterval(

            ()=>{

                console.log(
                    "Atualização automática"
                );


                location.reload();


            },

            interval

        );


    }

}


setTimeout(
    automaticRefresh,
    2000
);



// ==================================================
// Atalho modo TV
// ==================================================

document.addEventListener(
    "keydown",
    (event)=>{


        if(
            event.key === "F11"
        ){


            event.preventDefault();


            document.body
            .classList
            .toggle(
                "tv-mode"
            );


        }


    }
);



// ==================================================
// Informação de sistema
// ==================================================

console.log(
`
=================================
BVE Dashboard Operacional
Versão 1.1
Sistema iniciado
=================================
`
);
