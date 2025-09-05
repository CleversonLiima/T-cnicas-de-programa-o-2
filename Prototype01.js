// Classe  Pessoa - Padrão que será clonada:
class Pessoa{
    constructor(id, nome, idade){
        this.id = id
        this.nome = nome;
        this.idade = idade;
    }

    // Metodo clone - Realiza uma copia superficial do objeto:
    clone(){
        return new Pessoa(this.id, this.nome, this.idade);
    }
}

// Classe PessoaManager - Gerencia instancias de Pessoa:
class PessoaManager{
    constructor(){
        this.pessoas = {};
    }

    // Metodo addPessoa - Adiciona pessoas ao dicionario Pessoas:
    addPessoa(id, nome, idade){
        const pessoa = new Pessoa(id, nome, idade);
        this.pessoas[id] = pessoa;
    }

    // Metodo getPessoaId - Solicita uma pessoa eplo id e retorna uma copia dela:
    getPessoaById(id){
        const pessoaOriginal = this.pessoas[id];
        if(pessoaOriginal){
            return pessoaOriginal.clone();
        }else{
            return null;
        }
    }
}

// Criando uma instancia de PessoaManager:
const manager = new PessoaManager();

// Add Tres pessoas:
manager.addPessoa(1, 'João da Silva', 30);
manager.addPessoa(2, 'Maria da Silva', 27);

// Clonando 1 Pessoas e Modificando:
const pessoaClone1 = manager.getPessoaById(1);
if(pessoaClone1){
    pessoaClone1.nome = 'Dolly da Silva Clonado';
    pessoaClone1.id = 3;
}

// Clonando 1 Pessoas e Modificando:
const pessoaClone2 = manager.getPessoaById(2);
if(pessoaClone2){
    pessoaClone2.idade = '9999';
    pessoaClone2.id = 4;
}

// Imprimindo as Pessoas:
console.log("Pessoa Original - 1:");
console.log(manager.getPessoaById(1));
console.log("Pessoal Clonada 1:");
console.log(pessoaClone1);
console.log("--------------------------------------")
console.log("Pessoa Original - 2:");
console.log(manager.getPessoaById(2));
console.log("Pessoal Clonada 2:");
console.log(pessoaClone2);
console.log("--------------------------------------")