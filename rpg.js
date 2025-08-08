// 1 🔹 CRIAÇÃO DAS VARIÁVEIS PRINCIPAIS

let nome = "Slade";
let classe = "Ninja";
let nivel = 30;
let vida = 100;
let ouro = 40;
let xp = 60;

// 2 🔸 DEFINIÇÃO DE CONSTANTES MÁGICAS

const NOME_ARMA = "Katana do Trovão";
let  DANO_BASE = "100";
const NOME_ARMADURA = "Veste da Tempestade";
const DEFESA_BASE = 80;

// 3 ⚙️ APLICAÇÃO DE OPERADORES DE ATRIBUIÇÃO

let treino = xp + 150;
let comprouPocao = ouro - 30;
let usouPocao = vida + 40;
let armaEncantada = DANO_BASE *2;

console.log("Relatorio final da jornada");
console.log(`Herói: ${nome}`);
console.log(`Dano Base da Arma: ${DANO_BASE}`);
console.log(`XP: ${xp}`);
console.log(`Ouro: ${ouro}`);
console.log(`Vida: ${vida}`);

// 4 ➕ CÁLCULO DE ATRIBUTOS FINAIS

let ataqueTotal = nivel + DANO_BASE
let defesaTotal = DEFESA_BASE + (nivel / 2)

// 5 🔐 AVALIAÇÃO DE PRONTIDÃO COM OPERADORES LÓGICOS

let vidaSuficiente = vida > 70
let ataqueForte = ataqueTotal > 60
let nivelAvancado = nivel >= 10
let podeEnfrentarMascarado = vidaSuficiente && (ataqueForte || nivelAvancado)

console.log(`Você pode enfrentar o Mascarado? ${podeEnfrentarMascarado}`);

console.log("");

console.log(" LORE DO HERÓI: Slade");
console.log("");
console.log("Slade, O ninja do trovão era apenas uma criança que vivia uma bela vida com seus pais, até que um dia sua vila foi atacada por homens mascarados, e Slade viu seu pai lutando para salvar a todos, mas depois de seu pai ter acabado com todos os mascarados ele acaba morrendo na frente de seu filho, que depois desse dia, decidiu que iria honrar o legado de seu pai.");
console.log("Depois desse dia, ele foi atrás da pessoa que treinou seu pai e começou a praticar com ela, ficando cada vez mais forte a cada dia que se passava.");
console.log("Ele saiu em busca de derrotar a liga dos mascarados, e derrotava todos os oponentes que ficavam no seu caminho com a espada de seu pai que sua mãe deu antes de sair em busca de vingança.");
console.log("Em seu caminho de vingança, Slade conheceu uma mulher chamada Galadriel, e eles começam a namorar enquanto ela o acompanha em sua jornada.");
console.log("Mas como seu caminho de vingança era muito perigoso, Slade acaba perdendo Galadriel para um mascarado, que acabou matando ela a sangue frio em sua frente.");
console.log("Desde esse ocorrido, sua sede de vingança se tornou muito maior, matando todos os mascarados ou pessoas que tinha informações valiosas a sangue frio.");
console.log("E depois de muito tempo, ele descobre onde é o local da liga, e acaba com todos la dentro, assim encerrando sua caminhada de vingança e honrando o legado de seu pai.");
console.log("Hoje em dia Slade se tornou uma lenda, salvando todas as pessoas que precisam de sua ajuda.");

// Nível 2
// Resgate do Nível 1


let vidaAtual = 3000;
let vidaMaxima = 4500;
let manaAtual = 120;
let manaMaxima = 700;
let experiencia = 2500;
let ouroAtual = 30;
let poderMascarado = 40;

// Novos atributos para batalha
let forca = 900;
let defesa = 400;
let agilidade = 1500;
let combatesVencidos = 0;

// Estado atual da história (continue de onde parou no Nível 1)
let localAtual = "Togakushi ";
let missaoAtual = "Liga dos Assasinos";

// CAPÍTULO 1: Condicionais Simples na narrativa
console.log("🌅 CAPÍTULO 1: Liga dos Assassinos");

if (nivel < 50) {
    console.log(" O Assassino não te adverteu pois seu nivel é maior:)")
} 

if (ouro >= 100) {
    console.log("💰 Suas moedas tilintam no bolso, atraindo olhares cobiçosos...");
}

if (classe === "Mago") {
    console.log("✨ A energia mágica flui através de suas veias...");
} else {
    console.log("Verificaram sua classe e você não é um mago");
} 
console.log("");

console.log("🛡️ CAPÍTULO 2: A Liga dos Assassinos ");

if (ouro >= 50) {
    console.log("💰 Com ouro suficiente, " + nome + " compra equipamentos melhores!");
    forca += 5;
    defesa += 3;
    ouro -= 50;
    console.log("Força e defesa aumentaram! Ouro restante: " + ouro);
} else {
    console.log("💔 Sem ouro suficiente, " + nome + " deve confiar apenas em suas habilidades!");
    console.log("A adversidade fortalece o espírito! Agilidade +10");
    agilidade += 10;
}
console.log("");

if (experiencia >= 100) {
    console.log("🎉 A sabedoria acumulada se manifesta! " + nome + " sente-se mais poderoso!");
    nivel++;
    experiencia = 0;
    vidaAtual = vidaMaxima; // Vida restaurada
} else {
    console.log("📊 " + nome + " ainda busca mais conhecimento e experiência...");
    console.log("Sabedoria atual: " + experiencia + "/100");
}
console.log("");

console.log("⚔️ CAPÍTULO 3: The last Fight");

if (vidaAtual <= 30) {
    console.log("🆘 Com pouca vida, " + nome + " usa uma tática desesperada!");
    console.log("Ataque final com toda a força restante!");
    poderMascarado -= (forca * 2);
} else if (manaAtual >= 30 && classe === "Mago") {
    console.log("✨ " + nomePersonagem + " canaliza todo seu poder mágico!");
    console.log("Magia devastadora!");
    poderMascarado -= (forca + 20);
    manaAtual -= 30;
} else if (agilidade >= 15) {
    console.log("🏃‍♂️ Com grande agilidade, executa um ataque certeiro com sua Katana do Trovão, e acaba com essa legião de mascarados!");
    poderMascarado -= forca;
} else {
    console.log("🛡️ The last Fight!");
    poderMascarado -= (forca / 2);
    vidaAtual += 10; // Recupera um pouco de vida
}

console.log("");
console.log("📜 === CONTINUAÇÃO DA JORNADA DE " + nome + " ===");
console.log("");

console.log("Após as lutas do " + localAtual + ", nosso herói " + nome);
console.log("da classe " + classe + " se depara com um novo desafio...");
console.log("");

//6 💡 EXEMPLO DE IMPLEMENTAÇÃO NARRATIVA COMPLETA

console.log("📜 === CONTINUAÇÃO DA JORNADA DE " + nome + " ===");
console.log("");

// PRÓLOGO - Conexão com o Nível 1
console.log("Após os eventos do " + localAtual + ", nosso herói " + nome);
console.log("da classe " + classe + " se depara com um novo desafio...");
console.log("Derrotar o filho do lider da Liga dos Mascarados, que está buscarndo vingança por seu pai ter sido morto por Slade");
console.log("Ele encontra seu inimigo atual na sua ex vila, e conta o porque de ter matado seu pai, porém o filho do líder não o escuta, e assim se inicia uma batalha épica.");
console.log("E depois de um tempo de batalha, Slade com sua Katana de Trovão finalmente o derrota.");



// [Aqui você implementa os 3 capítulos com os conceitos das etapas anteriores]

// EPÍLOGO - Resultado final
if (poderMascarado <= 0) {
    console.log("🎉 VITÓRIA ÉPICA! " + nome + " triunfa!");
    experiencia += 100;
    combatesVencidos++;
    console.log("A lenda de " + nome + " cresce...");
} else {
    console.log("⚔️ A batalha foi árdua, mas " + nome + " sobrevive para lutar outro dia!");
}

console.log("");
console.log("🏁 FIM DO CAPÍTULO - Aguarde o próximo nível da aventura!");