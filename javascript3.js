var canvas = document.getElementById("meucanvas");

var ctx = canvas.getContext("2d");


var x = 20;
var y = 20;

var paredes = [
    { x: 0, y: 0, l: canvas.width, a: 10 },
    { x: 0, y: canvas.height - 10, l: 400, a: 10 },
    { x: 450, y: canvas.height - 10, l: 20, a: 10 },
    { x: 0, y: 0, l: 10, a: canvas.height },
    { x: canvas.width - 10, y: 0, l: 10, a: canvas.height }
]


var varPlayer = {
    lado: 30,
    cor: "rgb(0 251 251)"
}

var player = new Entidade(x, y, varPlayer.lado, varPlayer.lado, varPlayer.cor)


var varChegada = {
    x: canvas.width - 30 - 20,
    y: canvas.height - 30 - 20,
    lado: 30,
    cor: "rgb(0 251 251)"
}

var chegada = new Entidade(varChegada.x, varChegada.y, varChegada.lado, varChegada.lado, varChegada.cor)

var invisivel = [
    { x: 0, y: canvas.height - 10, l: canvas.width, a: 10 },
]

var obstaculos = [
    ...paredes,
    //chegada,
    { x: 150, y: 0, l: 10, a: 300 },
    { x: 450, y: 0, l: 10, a: 400 },
    { x: 300, y: 300, l: 10, a: 200}, 
    { x: 300, y: 0, l: 10, a: 200}, 
]

function desenhar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let p of obstaculos) {
        ctx.fillStyle = "rgb(0 254 250)";
        ctx.fillRect(p.x, p.y, p.l, p.a);
    }

    for (let f of invisivel) {
        ctx.fillStyle = "rgb(0 254 250)";
        ctx.fillRect(f.x, f.y, f.l, f.a);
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
    //if (event.key === "Shift"){
        //if(!colisao((player.l -20))){
        //player.l -= 20
        //}
    //}
    desenhar();
    MudarFase();
});



function colisao(nx, ny) {
    for (let obj of obstaculos) {
        if (nx < obj.x + obj.l && nx + 30 > obj.x &&
            ny < obj.y + obj.a && ny + 30 > obj.y
        ) {
            return true
        }
    }
    return false;
}

function MudarFase() {
    if (player.x < chegada.x + chegada.l && player.x + 30 > chegada.x &&
        player.y < chegada.y + chegada.a && player.y + 30 > chegada.y
    ) {
        console.log("mudar fase");
        alert("Mudar Fase");
        player.x = 20;
        player.y = 20;
        desenhar();
        window.location.href = "fase5.html";
    }
    else return false;
}