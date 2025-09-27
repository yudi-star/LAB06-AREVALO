
import postService from "../services/postService.js";

class PostController {

  
    async getAll(req, res) {
        try {
            const posts = await postService.getPosts();
            
            res.render("posts", { posts }); 
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

 
    showCreateForm(req, res) {
        res.render("new-post"); 
    }
    
    // Procesa los datos del formulario de creación
    async create(req, res) {
        try {
            const { title, content, imageUrl, hashtags, userId } = req.body;
            
            const postData = {
                title,
                content,
                imageUrl,
                
                hashtags: hashtags ? hashtags.split(',').map(tag => tag.trim()) : [],
            };
            
            await postService.createPost(userId, postData);
            res.redirect("/posts"); // Redirige a la lista de posts tras crear uno
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Muestra el formulario para editar, con los datos del post
    async showEditForm(req, res) {
        try {
            const { id } = req.params;
            const post = await postService.getPostById(id);
            if (!post) {
                 return res.status(404).send("Post no encontrado");
            }
            res.render("edit-post", { post });
        } catch (error) {
             res.status(500).json({ error: error.message });
        }
    }

    // Procesa la actualización del post
    async update(req, res) {
        try {
            const { id } = req.params;
            const { title, content, imageUrl, hashtags } = req.body;

            const postData = {
                title,
                content,
                imageUrl,
                hashtags: hashtags ? hashtags.split(',').map(tag => tag.trim()) : [],
            };

            await postService.updatePost(id, postData);
            res.redirect("/posts");
      } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Procesa la eliminación del post
    async delete(req, res) {
        try {
            const { id } = req.params;
            await postService.deletePost(id);
            res.redirect("/posts");
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

export default new PostController();