import { Request, Response } from "express";
import { UserService } from "../services/user.service";
type AuthRequest = Request & {
  user?: {
    id: string;
    name: string;
  };
};

export class UserController {
  private userService = new UserService();
  getAllUsers = async (req: Request, res: Response) => {
    try {
      const users = await this.userService.getAllUsers();
      res.json(users);
    } catch (error) {
      console.error("Erro ao listar usuários:", error);
      res.status(500).json({ message: "Erro ao listar usuários" });
    }
  };
  getProfile = async (req: Request, res: Response) => {
    const authReq = req as AuthRequest;
    if (!authReq.user) {
      return res.status(401).json({ message: "Usuário não autenticado" });
    }

    try {
      const perfil = await this.userService.getProfile(authReq.user.id);
      if (!perfil) {
        return res.status(404).json({ message: "Usuário não encontrado" });
      }
      return res.json({ message: "Perfil do usuário", perfil });
    } catch (error) {
      console.error("Erro ao obter perfil do usuário:", error);
      return res
        .status(500)
        .json({ message: "Erro ao obter perfil do usuário" });
    }
  };
}
