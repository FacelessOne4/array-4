const tarefas=[]
let contador=0, qtdTarefas;

qtdTarefas = Number(prompt("Quantos produtos estão cadastrados?"));
do {
    tarefas[contador] = prompt("Digite suas tarefas");
    contador++;

} while (contador != qtdTarefas);

contador = 0;

do {
    alert("Tarefas: " + tarefas[contador]);
    contador++
} while (contador != qtdTarefas);