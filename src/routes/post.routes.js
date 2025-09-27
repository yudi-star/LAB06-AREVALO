
import express from "express";
import postController from "../controllers/postController.js";

const router = express.Router();

// Listar todos los posts
router.get("/", postController.getAll);

// Crear Post
router.get("/new", postController.showCreateForm); // Muestra el formulario
router.post("/", postController.create);           // Procesa el formulario de creación

// Editar Post
router.get("/edit/:id", postController.showEditForm); // Muestra el formulario de edición
router.post("/update/:id", postController.update);    // Procesa el formulario de actualización

// Eliminar Post
router.post("/delete/:id", postController.delete);    // Procesa la eliminación

export default router;