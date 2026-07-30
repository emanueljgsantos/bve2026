/* =====================================
   BVE Dashboard Operacional
   JavaScript v1.0
   ===================================== */


// ================================
// Relógio e Data
// ================================

function updateClock() {

    const now = new Date();


    const date = now.toLocaleDateString(
        "pt-PT",
        {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        }
    );


    const time = now.toLocaleTimeString(
        "pt-PT"
    );


    const clock =
        document.getElementById("clock");


    if(clock){

        clock.innerHTML =
            `${date}<br>${time}`;

    }

}


setInterval(
    updateClock,
    1000
);


updateClock();



// ================================
// Verificação Internet
// ================================


function checkInternet(){

    const status =
        document.getElementById(
            "internetStatus"
        );


    if(
        navigator.onLine
    ){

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


checkInternet();



// ================================
// Atualizar iframe
// ================================


function reloadFrame(id){

    const frame =
        document.getElementById(id);


    if(frame){

        frame.src =
            frame.src;

    }

}



// ================================
// Atualizar todos os painéis
// ================================


document
.getElementById("refreshAll")
.addEventListener(
    "click",
    function(){

        const frames =
            document.querySelectorAll(
                "iframe"
            );


        frames.forEach(
            frame => {

                frame.src =
                    frame.src;

            }
        );


    }
);



// ================================
// Full Screen
// ================================


document
.getElementById("fullscreen")
.addEventListener(
    "click",
    function(){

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



// ================================
// Atualização automática
// ================================


const refreshTime =
    300000;
// 5 minutos



setInterval(

    function(){

        const frames =
            document.querySelectorAll(
                "iframe"
            );


        frames.forEach(
            frame => {

                frame.src =
                    frame.src;

            }
        );


    },

    refreshTime

);



// ================================
// Estado inicial
// ================================


console.log(
    "BVE Dashboard iniciado"
);
