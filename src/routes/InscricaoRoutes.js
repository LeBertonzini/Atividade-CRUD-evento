const express = require("express");
const router = express.Router();
const InscricaoController = require("../controllers/InscricaoController");

// router.get("/", InscricaoController.index);
// router.post("/", InscricaoController.store);
// router.get("/evento/:eventoId", InscricaoController.listarPorEvento);
// router.get("/:id", InscricaoController.obterDetalhes);
// router.patch("/:id/cancelar", InscricaoController.cancelar);

/**
 * @swagger
 * components:
 *   schemas:
 *     Inscricao:
 *       type: object
 *       required:
 *         - participanteId
 *         - eventoId
 *       properties:
 *         id:
 *           type: integer
 *         participanteId:
 *           type: integer
 *         eventoId:
 *           type: integer
 *         status:
 *           type: string
 *         dataInscricao:
 *           type: string
 */

/**
 * @swagger
 * /inscricoes:
 *   get:
 *     summary: Listar todas as inscrições
 *     tags: [Inscricoes]
 *     responses:
 *       200:
 *         description: Lista de inscrições
 */
router.get("/", InscricaoController.index);

/**
 * @swagger
 * /inscricoes:
 *   post:
 *     summary: Criar uma nova inscrição
 *     tags: [Inscricoes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - participanteId
 *               - eventoId
 *             properties:
 *               participanteId:
 *                 type: integer
 *               eventoId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Inscrição criada com sucesso
 */
router.post("/", InscricaoController.store);

/**
 * @swagger
 * /inscricoes/evento/{eventoId}:
 *   get:
 *     summary: Listar inscrições por evento
 *     tags: [Inscricoes]
 *     parameters:
 *       - in: path
 *         name: eventoId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lista de inscrições do evento
 */
router.get("/evento/:eventoId", InscricaoController.listarPorEvento);

/**
 * @swagger
 * /inscricoes/{id}:
 *   get:
 *     summary: Buscar inscrição por ID
 *     tags: [Inscricoes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Inscrição encontrada
 *       404:
 *         description: Não encontrada
 */
router.get("/:id", InscricaoController.obterDetalhes);

/**
 * @swagger
 * /inscricoes/{id}/cancelar:
 *   patch:
 *     summary: Cancelar inscrição
 *     tags: [Inscricoes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Inscrição cancelada
 */
router.patch("/:id/cancelar", InscricaoController.cancelar);

module.exports = router;