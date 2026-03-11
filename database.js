import * as SQLite from 'expo-sqlite';
import dados from './questions.json';

let database = null;
let perguntasRespondidas = []; // IDs das perguntas já feitas

// Inicializa o banco de dados
export const initDatabase = async () => {
  try {
    // Abre ou cria o banco de dados
    database = await SQLite.openDatabaseAsync('quiz.db');

    // Cria a tabela se não existir
    await database.execAsync(`
      CREATE TABLE IF NOT EXISTS perguntas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        pergunta TEXT NOT NULL,
        opcao1 TEXT NOT NULL,
        opcao2 TEXT NOT NULL,
        resposta_correta INTEGER NOT NULL
      );
    `);

    // Verifica se a tabela já tem dados
    const result = await database.getFirstAsync('SELECT COUNT(*) as count FROM perguntas');
    
    if (result.count === 0) {
      // Popula o banco de dados com os dados iniciais
      for (const item of dados) {
        await database.runAsync(
          'INSERT INTO perguntas (pergunta, opcao1, opcao2, resposta_correta) VALUES (?, ?, ?, ?)',
          [item[0], item[1], item[2], item[3]]
        );
      }
      console.log('Banco de dados populado com sucesso!');
    }

    console.log('Banco de dados inicializado!');
    return database;
  } catch (error) {
    console.error('Erro ao inicializar banco de dados:', error);
    throw error;
  }
};

// Função para sortear uma pergunta aleatória (sem repetição)
export const sortearPergunta = async () => {
  if (!database) return null;
  
  try {
    let query = 'SELECT * FROM perguntas';
    
    // Exclui perguntas já respondidas
    if (perguntasRespondidas.length > 0) {
      const idsExcluidos = perguntasRespondidas.join(',');
      query += ` WHERE id NOT IN (${idsExcluidos})`;
    }
    
    query += ' ORDER BY RANDOM() LIMIT 1';
    
    const pergunta = await database.getFirstAsync(query);
    
    // Se encontrou uma pergunta, adiciona ao array de respondidas
    if (pergunta) {
      perguntasRespondidas.push(pergunta.id);
    }
    
    return pergunta;
  } catch (error) {
    console.error('Erro ao sortear pergunta:', error);
    return null;
  }
};

// Reseta as perguntas respondidas (para novo jogo)
export const resetPerguntasRespondidas = () => {
  perguntasRespondidas = [];
};

// Retorna quantas perguntas já foram respondidas
export const getPerguntasRespondidas = () => perguntasRespondidas.length;

// Retorna a instância do banco de dados
export const getDatabase = () => database;
