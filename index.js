class Heroi
{
    constructor(nome, idade, tipo)
    {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }
    atacar()
    {
        if (this.tipo== "mago"|| this.tipo =="Mago")
        {
            return `o ${this.tipo} atacou usando magia`;
        }
        else if(this.tipo == "guerreiro" || this.tipo =="Guerreiro")
        {
           return  `O ${this.tipo} atacou usando espada`;
        }
        else if(this.tipo == "monge" || this.tipo== "Monge")
        {
            return` O ${this.tipo} atacou usando artes maciais`;
        }
        else if(this.tipo =="ninja" ||thi.tipo == "Ninja")
        {
           return  `O ${this.tipo} atacou usando shuriken`;
        }
    }
}

let novoHeroi = new Heroi("Maria" ,32,"mago");

console.log(novoHeroi.atacar());