var canvas = document.getElementById("meucanvas");

var ctx = canvas.getContext("2d");

var x = 20;
var y = 20;

var paredes = [
    { x: 0, y: 0, l: canvas.width, a: 10 },
    { x: 0, y: canvas.height - 10, l: canvas.width, a: 10 },
    { x: 0, y: 0, l: 10, a: canvas.height },
    { x: canvas.width - 10, y: 0, l: 10, a: canvas.height }
]


var varPlayer = {
    lado: 80,
    cor: "rgb(31, 149, 43)"
}

var player = new Entidade(x, y, varPlayer.lado, varPlayer.lado, varPlayer.cor)


var varChegada = {
    x: canvas.width - 80 - 20,
    y: canvas.height - 80 - 20,
    lado: 80,
    cor: "rgba(133, 27, 27, 1)"
}

var chegada = new Entidade(varChegada.x, varChegada.y, varChegada.lado, varChegada.lado, varChegada.cor)

var obstaculos = [
    ...paredes,
    //chegada,
    { x: 150, y: 0, l: 50, a: 300 },
    { x: 400, y: 90, l: 50, a: 300 },
]

function desenhar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let p of obstaculos) {
        ctx.fillStyle = "black";
        ctx.fillRect(p.x, p.y, p.l, p.a);
    }

    player.desenhar();

    chegada.desenhar();
}

window.onload = function () {
    desenhar();
}

alert("Tutorialzinho só pra você entender como funciona");

document.addEventListener("keydown", function (event) {
    let vel = 5;

    if (event.key === "a") {
        if (!colisao((player.x - vel), player.y)) {
            player.x -= vel;
        }
    }

    if (event.key === "w") {
        if (!colisao(player.x, (player.y - vel))) {
            player.y -= vel;
        }
    }

    if (event.key === "d") {
        if (!colisao((player.x + vel), player.y)) {
            player.x += vel;
        }
    }

    if (event.key === "s") {
        if (!colisao(player.x, (player.y + vel))) {
            player.y += vel;
        }

    }

    if (event.key === "e") {
        if (!colisao((player.x + vel), (player.y - vel))) {
            player.x += vel;
            player.y -= vel;
        }
    }

    if (event.key === "q") {
        if (!colisao((player.x - vel), (player.y - vel))) {
            player.x -= vel;
            player.y -= vel;
        }
    }

    if (event.key === "z") {
        if (!colisao((player.x - vel), (player.y + vel))) {
            player.x -= vel;
            player.y += vel;
        }
    }

    if (event.key === "c") {
        if (!colisao((player.x + vel), (player.y + vel))) {
            player.x += vel;
            player.y += vel;
        }
    }

    desenhar();
    MudarFase();
});



function colisao(nx, ny) {
    for (let obj of obstaculos) {
        if (nx < obj.x + obj.l && nx + 80 > obj.x &&
            ny < obj.y + obj.a && ny + 80 > obj.y
        ) {
            return true
        }
    }
    return false;
}

function MudarFase() {
    if (player.x < chegada.x + chegada.l && player.x + 80 > chegada.x &&
        player.y < chegada.y + chegada.a && player.y + 80 > chegada.y
    ) {
        console.log("mudar fase");
        alert("Mudar Fase");
        player.x = 20;
        player.y = 20;
        desenhar();
        window.location.href = "telafinal.html";
    }
    else return false;
}