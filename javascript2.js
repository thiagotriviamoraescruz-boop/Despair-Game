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
    lado: 20,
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

var invisivel = [
    { x: 150, y: 80, l: 500, a: -300},
    { x: 10, y: 130, l: 67, a: 300 },
    { x: 200, y: 300, l: 40, a: 200 },
    { x: 230, y: 300, l: 30, a: 30 },
]

var obstaculos = [
    ...paredes,
    //chegada,
    { x: 150, y: 50, l: 350, a: 30 },
    { x: 400, y: 90, l: 10, a: 300 },
    { x: 100, y: 200, l: 200, a: 30 },
    { x: 200, y: 300, l: 5, a: 200 },
    { x: 230, y: 330, l: 5, a: 170 },
    { x: 30, y: 50, l: 30, a: 30 },
    { x: 520, y: 50, l: 150, a: 10 },
    { x: 200, y: 300, l: 60, a: 5 },
    { x: 230, y: 330, l: 30, a: 5 },
    { x: 50, y: 130, l: 10, a: 300 },
    { x: 40, y: 40, l: 40, a: 40 },
]

function desenhar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let p of obstaculos) {
        ctx.fillStyle = "black";
        ctx.fillRect(p.x, p.y, p.l, p.a);
    }

    for (let d of invisivel){
        ctx.fillStyle = "black";
      ctx.fillRect(d.x, d.y, d.l, d.a);
    }

    player.desenhar();

    chegada.desenhar();
}

window.onload = function () {
    desenhar();
}

document.addEventListener("keydown", function (event) {
    let vel = 5;

    if (event.key === "a") {
        if (!colisao((player.x + vel), player.y)) {
            player.x += vel;
        }
    }

    if (event.key === "w") {
        if (!colisao(player.x, (player.y + vel))) {
            player.y += vel;
        }
    }

    if (event.key === "d") {
        if (!colisao((player.x - vel), player.y)) {
            player.x -= vel;
        }
    }

    if (event.key === "s") {
        if (!colisao(player.x, (player.y - vel))) {
            player.y -= vel;
        }

    }

    if (event.key === "e") {
        if (!colisao((player.x - vel), (player.y + vel))) {
            player.x -= vel;
            player.y += vel;
        }
    }

    if (event.key === "q") {
        if (!colisao((player.x + vel), (player.y + vel))) {
            player.x += vel;
            player.y += vel;
        }
    }

    if (event.key === "z") {
        if (!colisao((player.x + vel), (player.y - vel))) {
            player.x += vel;
            player.y -= vel;
        }
    }

    if (event.key === "c") {
        if (!colisao((player.x - vel), (player.y - vel))) {
            player.x -= vel;
            player.y -= vel;
        }
    }

    desenhar();
    MudarFase();
});



function colisao(nx, ny) {
    for (let obj of obstaculos) {
        if (nx < obj.x + obj.l && nx + 20 > obj.x &&
            ny < obj.y + obj.a && ny + 20 > obj.y
        ) {
            return true
        }
    }
    return false;
}

function MudarFase() {
    if (player.x < chegada.x + chegada.l && player.x + 20 > chegada.x &&
        player.y < chegada.y + chegada.a && player.y + 20 > chegada.y
    ) {
        console.log("mudar fase");
        alert("Mudar Fase");
        player.x = 20;
        player.y = 20;
        desenhar();
        window.location.href = "fase4.html";
    }
    else return false;
}