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

//🏰 NÍVEL 3: O CASTELO DOS ARRAYS

// === NOVOS ELEMENTOS PARA O CASTELO DOS ARRAYS ===
// Inventário mágico - primeira coleção arcana
let inventario = ["Poção de Vida", "Adaga das Sombras", "Veste das Nuvens"];
let aliados = ["Kaito, o Mestre da Furtividade", "Hana, a Curandeira do Vento", "Jiro, o Tanka da Terra"];
let inimigosEncontrados = ["Kage, a Ninja da Sombra", "Goro, o Samurai de Terra", "Yumi, a Sacerdotisa da Água"];
let salasCastelo = ["Biblioteca Perdida", "Armadilha de Lava", "Torre do Monstro"];
let tesouroColetado = [];

console.log("🏰 === " + nome + " ADENTRA O CASTELO DA MALDIÇÃO ===");
console.log("Após as vitórias dos níveis anteriores, nosso herói chegou ao castelo lendário...");
console.log("Inventário inicial: " + inventario.length + " itens mágicos");

//2 📦 ARRAYS - AS COLEÇÕES ARCANAS

// === CAPÍTULO 1: DESCOBERTA DAS COLEÇÕES ARCANAS ===
console.log("");
console.log("🗝️ CAPÍTULO 1: Os Baús Arcanos do Castelo");

// 3.5.1. Declaração e inicialização
let pocoesEncontradas = ["Velocidade somrbia", "Passo de Pena", "Invisibilidade"];
let armadilhasAtiradas = []; // Array vazio - será preenchido na aventura

// 3.5.2. Acesso e modificação de elementos
console.log("🧪 Primeira poção encontrada: " + pocoesEncontradas[0]);
console.log("⚗️ Total de poções mágicas: " + pocoesEncontradas.length);

// Modificando elemento específico
inventario[0] = "Poção de Velocidade do Trovão"; // Upgrade da poção!
console.log("✨ " + nome + " aprimorou uma poção!");

// 3.5.3. Métodos de array fundamentais
inventario.push("Anel de Proteção"); // Adiciona no final
console.log("💍 Novo item adicionado! Inventário: " + inventario);

let itemRemovido = inventario.pop(); // Remove do final
console.log("📤 Item removido: " + itemRemovido);
console.log("🎒 Inventário atual: " + inventario);

// 3 🔄 FOR LOOP TRADICIONAL - O RITUAL DA REPETIÇÃO
// === CAPÍTULO 2: O RITUAL DA EXPLORAÇÃO ===
console.log("");
console.log("⚔️ CAPÍTULO 2: Explorando as Masmorras do Além");

// Explorando cada sala do castelo usando for tradicional
console.log("🗺️ Começando exploração das " + salasCastelo.length + " salas mágicas...");

for (let i = 0; i < salasCastelo.length; i++) {
console.log("🚪 Sala " + (i + 1) + ": " + salasCastelo[i]);

// Lógica diferente para cada sala baseada no índice
if (i === 0) {
console.log("📚 " + nome+ " encontra segredos antigos!");
experiencia += 50;
} else if (i === 1) {
console.log("💎 Cristais brilhantes concedem poder mistico!");
tesouroColetado.push("Cristal Mistico");
} else {
console.log("⏰ O tempo distorce ao redor de " + nome + "!");
vidaAtual -= 10; // Pequeno dano temporal
}
}

console.log("📊 Exploração completa! XP: " + experiencia + " | Vida: " + vidaAtual);

// 4 🤝 GERENCIAMENTO DE ALIADOS COM FOR
// === CAPÍTULO 3: A UNIÃO DOS ALIADOS ===
console.log("");
console.log("🤝 CAPÍTULO 3: Reunindo os Aliados Arcanos");

// Recrutando aliados com for tradicional
console.log("🏹 " + nome + " convoca seus aliados para a batalha final:");

for (let i = 0; i < aliados.length; i++) {
let aliado = aliados[i];
console.log("⚡ Aliado " + (i + 1) + ": " + aliado + " se junta à missão!");

// Cada posição no array determina habilidade especial
if (i === 0) { // Primeiro aliado - Líder mágico
console.log("🔮 Como líder mágico, " + aliado + " multiplica o poder da equipe!");
ouro += 50;
} else if (i === 1) { // Segundo aliado - Defensor
console.log("🛡️ Como defensor principal, " + aliado + " fortalece a resistência!");
vidaMaxima += 30;
} else { // Demais aliados - Especialistas
console.log("🏹 Como especialista, " + aliado + " aprimora táticas de combate!");
experiencia += 40;
}
}

console.log("🎖️ Equipe completa! Ouro: " + ouro + " | Vida máxima: " + vidaMaxima);

// 5 ⚔️ BATALHA FINAL - ARRAYS E FOR COMBINADOS
// === CAPÍTULO 4: A BATALHA FINAL DOS ARRAYS ===
console.log("");
console.log("🐉 CAPÍTULO 4: Confronto com as Criaturas Malignas");

// Sistema de batalha usando arrays e for tradicional
let inimigosBatalha = ["Guardião do Além", "Senhor das Profundezas", "Dragão da Sombras"];
let danoRecebido = [];

console.log("💀 " + nome + " enfrenta " + inimigosBatalha.length + " inimigos épicos!");

// Batalha usando for tradicional para controle preciso
for (let i = 0; i < inimigosBatalha.length; i++) {
let inimigo = inimigosBatalha[i];
let dano = Math.floor(Math.random() * 30) + 10; // Dano entre 10 e 39

console.log("⚔️ Rodada " + (i + 1) + " - Enfrentando: " + inimigo);
console.log("💥 " + nome + " causa " + dano + " de dano!");

danoRecebido.push(dano); // Armazena dano para cálculos posteriores

// Lógica especial para cada rodada baseada no índice
if (i === 0) {
console.log("💎 Primeira vitória! Cristais fragmentados concedem bônus!");
tesouroColetado.push("Fragmento de Cristal");
} else if (i === 1) {
console.log("🌑 Segunda batalha! O além drena energia, mas " + nome + " resiste!");
vidaAtual -= 15;
} else {
console.log("🔥 Batalha final! O dragão recua! Vitória épica alcançada!");
experiencia += 100;
tesouroColetado.push("Adaga do Dragão");
}
}

// Calculando estatísticas da batalha usando for tradicional
let danoTotal = 0;
for (let i = 0; i < danoRecebido.length; i++) {
danoTotal += danoRecebido[i];
console.log("📊 Rodada " + (i + 1) + " - Dano: " + danoRecebido[i]);
}

console.log("⚡ Dano total causado: " + danoTotal);
console.log("🏆 Tesouros coletados: " + tesouroColetado.length + " itens épicos!");

// 6 📜 EPÍLOGO ÉPICO - A LENDA CONTINUA
// === EPÍLOGO: O MESTRE DOS ARRAYS ===
console.log("");
console.log("👑 === EPÍLOGO: " + nome + " - CONQUISTADOR DO CASTELO ===");

// Estatísticas finais da jornada
console.log("📈 Estatísticas Finais da Aventura:");
console.log("• Nível alcançado: " + nivel);
console.log("• Experiência total: " + experiencia);
console.log("• Vida restante: " + vidaAtual + "/" + vidaMaxima);
console.log("• Ouro acumulado: " + ouro);
console.log("• Itens no inventário: " + inventario.length);
console.log("• Aliados conquistados: " + aliados.length);
console.log("• Tesouros épicos: " + tesouroColetado.length);

// === ADICIONE SUAS 10+ LINHAS ÉPICAS DE CONTINUAÇÃO AQUI ===
console.log("");
console.log("🌟 A LENDA CONTINUA...");
console.log("Após acabar com o Castelo da Maldição, " + nome + " se sentia diferente.");
console.log("O poder de tudo que ele derrotou estava mexendo com ele como nunca visto antes.");
console.log("Então com a ajuda de seus aliados ele foi atrás dde uma solução para controlar tanto poder.");
console.log("Então ele foi em vários templos ao redor do mundo, até achar um templo no japão que tinha um monge que conseguia ajudá-lo");
console.log("Depois de horas de conversa com o monge, ele foi atrás dos itens necessários para seu ritual para aprender a controlar seu poder.");
console.log("Ele derrotou inúmeros montros poderosos até conseguir os itens.");
console.log("Slade voltou até o templo com os itens e fez o ritual.");
console.log("Depois de dias após a batalha final ele aprendeu a controlar seu poder, tornando-se o ninja mais forte do mundo.");
console.log("Assim ele voltou a sua vida de herói, salvando todos que precisavam da sua ajuda.");
console.log("Mas tudo isso era apenas o começo de uma coisa maior.");
console.log("Pois " + nome + " provou lidar com qualquer poder que aparecer em sua frente:");
console.log("⚡ NINJA DO TROVÃO ⚡");

console.log("");
console.log("🎯 FIM DO NÍVEL 3 | AGUARDE FUTURAS AVENTURAS NA ACADEMIA DOS CÓDIGOS! 🎯");