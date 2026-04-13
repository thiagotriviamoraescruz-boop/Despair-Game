class Entidade{
    constructor(x, y, a, l,cor) {
        this.x=x;
        this.y=y;
        this.l=l;
        this.a=a;
        this.cor=cor;
    }
    desenhar(){
        ctx.fillStyle = this.cor;
        ctx.fillRect(this.x, this.y, this.a, this.l);
    }
}
