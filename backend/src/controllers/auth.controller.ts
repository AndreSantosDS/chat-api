import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";
import { createUserToken } from "../middlewares/create-user-token.middleware";

export class AuthController {
  private authService = new AuthService();
  register = async (req: Request, res: Response) => {
    const { name, email, password, confirmPassword } = req.body;
    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }
    if (!password) {
      return res.status(400).json({ message: "Password is required" });
    }
    if (!confirmPassword) {
      return res.status(400).json({ message: "Confirm Password is required" });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    try {
      const user = await this.authService.create({ name, email, password });
      const token = createUserToken(user);

      return res.status(201).json({
        message: "Usuário criado com sucesso!",
        token,
        userId: user.id,
      });
    } catch (error) {
      return res.status(500).json({ message: "Internal server error" });
    }
  };
  login = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }
    if (!password) {
      return res.status(400).json({ message: "Password is required" });
    }

    try {
      const user = await this.authService.login({ email, password });
      const token = createUserToken(user);

      return res.status(200).json({
        message: "Login realizado com sucesso!",
        token,
        userId: user.id,
      });
    } catch (error: any) {
      return res.status(401).json({ message: error.message });
    }
  };
}
