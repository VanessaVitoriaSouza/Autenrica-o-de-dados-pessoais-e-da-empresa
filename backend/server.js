// Importa o framework Express (cria servidor HTTP facilmente)
import express from "express";

// Importa o CORS (permite requisições do frontend)
import cors from "cors";

// Cria a aplicação Express
const app = express();

//  Habilita CORS para permitir acesso do frontend (ex: localhost:3000)
app.use(cors());

// Permite que o servidor entenda JSON no body das requisições
app.use(express.json());

/* =====================================================
  "BANCO DE DADOS" EM MEMÓRIA
   (Some quando reinicia o servidor)
===================================================== */

// Array que armazena os usuários
let usuarios = [];

// Controlador de ID automático
let idAtual = 1;

/* =====================================================
    CREATE — Criar usuário
   Rota: POST /usuarios
===================================================== */
app.post("/usuarios", (req, res) => {
  // Cria um novo usuário juntando:
  // - id automático
  // - dados enviados no body
  const usuario = {
    id: idAtual++, // incrementa o ID a cada novo usuário
    ...req.body
  };

  // Adiciona no "banco"
  usuarios.push(usuario);

  // Retorna status 201 (criado) + usuário criado
  res.status(201).json(usuario);
});

/* =====================================================
   READ — Listar usuários
   Rota: GET /usuarios
===================================================== */
app.get("/usuarios", (req, res) => {
  // Retorna todos os usuários cadastrados
  res.json(usuarios);
});

/* =====================================================
   UPDATE — Atualizar usuário
   Rota: PUT /usuarios/:id
===================================================== */
app.put("/usuarios/:id", (req, res) => {
  // Procura usuário pelo ID recebido na URL
  const usuario = usuarios.find(u => u.id == req.params.id);

  // Se não encontrar → erro 404
  if (!usuario) {
    return res.status(404).json({ erro: "Não encontrado" });
  }

  // Atualiza os dados do usuário com os novos dados do body
  Object.assign(usuario, req.body);

  // Retorna o usuário atualizado
  res.json(usuario);
});

/* =====================================================
   DELETE — Remover usuário
   Rota: DELETE /usuarios/:id
===================================================== */
app.delete("/usuarios/:id", (req, res) => {
  // Filtra removendo o usuário com o ID informado
  usuarios = usuarios.filter(u => u.id != req.params.id);

  // Retorna mensagem de sucesso
  res.json({ mensagem: "Removido com sucesso" });
});

/* =====================================================
    Inicialização do servidor
===================================================== */
app.listen(3001, () => {
  console.log("Servidor rodando ");
});