// ============================================
// Controle de estoque - Loja de informática 💻
// ============================================

// 1. Cria um array chamado produtos com 10 itens já cadastrados
let produtos = [
  "Notebook",
  "Mouse",
  "Teclado",
  "Monitor",
  "Headset",
  "Webcam",
  "Impressora",
  "Cabo HDMI",
  "SSD 1TB",
  "Memória RAM"
];

// 2. Utiliza push() para cadastrar novos produtos na lista
produtos.push("Processador");   // adiciona ao final do array
produtos.push("Cooler");
produtos.push("Placa de vídeo");

// 3. Utiliza includes() para verificar se um produto está cadastrado,
//    exibindo uma mensagem diferente para cada resultado
const produtoBuscado = "Monitor";

if (produtos.includes(produtoBuscado)) {
  // Produto encontrado na lista
  console.log(`✅ O produto "${produtoBuscado}" está cadastrado no estoque.`);
} else {
  // Produto não encontrado na lista
  console.log(`❌ O produto "${produtoBuscado}" NÃO está cadastrado no estoque.`);
}

// Testando também um produto que não existe
const produtoAusente = "Scanner";

if (produtos.includes(produtoAusente)) {
  console.log(`✅ O produto "${produtoAusente}" está cadastrado no estoque.`);
} else {
  console.log(`❌ O produto "${produtoAusente}" NÃO está cadastrado no estoque.`);
}

// 4. Utiliza filter() para criar uma nova lista apenas com os
//    produtos cujo nome tem mais de 5 letras
const produtosFiltrados = produtos.filter(produto => produto.length > 5);

// 5. Exibe no console o array original e o array filtrado
console.log("\n📦 Lista original de produtos (" + produtos.length + " itens):");
console.log(produtos);

console.log("\n🔍 Produtos com nome de mais de 5 letras (" + produtosFiltrados.length + " itens):");
console.log(produtosFiltrados);
