type Prioridade = "baixa" | "media" | "alta";

interface Tarefa 
{
  titulo: string;
  prioridade: Prioridade;
  categoria?: string;
}

const listaDeTarefas: Tarefa[] = [];

/**
 * Cria um novo objeto Tarefa, adiciona ao array listaDeTarefas e retorna uma mensagem.
 * @param titulo - Texto descritivo da tarefa
 * @param prioridade - Nível de prioridade ("baixa" | "media" | "alta")
 * @param categoria - Categoria OPCIONAL da tarefa
 * @returns Mensagem de sucesso (string)
 */

function adicionarTarefa(titulo: string, prioridade: Prioridade, categoria?: string): string 
{
  const nova_Tarefa: Tarefa = { titulo, prioridade };
  if (categoria) {
    nova_Tarefa.categoria = categoria;
  }

  listaDeTarefas.push(nova_Tarefa);
  return "Tarefa adicionada com sucesso!";
}

/**
 * Filtra as tarefas registradas com base na prioridade informada.
 * @param prioridade - Nível de prioridade a ser filtrado
 * @returns Lista contendo apenas as tarefas que correspondem à prioridade
 */

function listarTarefasPorPrioridade(prioridade: Prioridade): Tarefa[]
{
  return listaDeTarefas.filter(tarefa => tarefa.prioridade === prioridade);
}

/*---------------------------------
    TESTE SUAS FUNÇÔES AQUI!
---------------------------------*/

console.log(adicionarTarefa("Ver as aulas do TT", "alta", "Estudo"));
console.log(adicionarTarefa("Fazer compras", "baixa"));
console.log(adicionarTarefa("Praticar exercícios", "alta", "Saúde"));

console.log("Tarefas de alta prioridade:", listarTarefasPorPrioridade("alta"));
