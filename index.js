index.jsclass Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  atacar() {
    let ataque = "";

    if (this.tipo === "guerreiro") {
      ataque = "espada";
    } else if (this.tipo === "mago") {
      ataque = "magia";
    } else if (this.tipo === "ninja") {
      ataque = "shuriken";
    } else if (this.tipo === "monge") {
      ataque = "artes marciais";
    }

    console.log(`o ${this.tipo} atacou usando ${ataque}`);
  }
}

let heroi1 = new Heroi("Régis", 50, "guerreiro");
heroi1.atacar();

