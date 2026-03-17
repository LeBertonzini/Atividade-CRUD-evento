const InscricaoModel = require("../models/InscricaoModel");
// const EventoModel = require("../models/EventoModel");
// const ParticipanteModel = require("../models/ParticipanteModel");

// POST /inscricoes
function store(req, res) {
  const { eventoId, participanteId } = req.body;

  if (!eventoId || !participanteId) {
    return res
      .status(400)
      .json({ erro: "eventoId e participanteId são obrigatórios" });
  }

  const resultado = InscricaoModel.criar(
    parseInt(eventoId),
    parseInt(participanteId)
  );

  if (resultado.erro) {
    return res.status(400).json(resultado);
  }

  res.status(201).json(resultado);
}

// GET /inscricoes
function index(req, res) {
  const inscricoes = InscricaoModel.listarTodas();
  res.json(inscricoes);
}

// GET /inscricoes/evento/:eventoId
function listarPorEvento(req, res) {
  const eventoId = parseInt(req.params.eventoId);
  const inscricoes = InscricaoModel.listarPorEvento(eventoId);
  res.json(inscricoes);
}

// PATCH /inscricoes/:id/cancelar
function cancelar(req, res) {
  const id = parseInt(req.params.id);

  const inscricao = InscricaoModel.cancelar(id);

  if (!inscricao) {
    return res.status(404).json({ erro: "Inscrição não encontrada" });
  }

  res.json(inscricao);
}

function obterDetalhes(req, res) {
  const id = parseInt(req.params.id);

  const inscricao = InscricaoModel.buscarPorId(id);

  if (!inscricao) {
    return res.status(404).json({ erro: "Inscrição não encontrada" });
  }

  res.json(inscricao);
}
module.exports = { store, index, listarPorEvento, cancelar, obterDetalhes };