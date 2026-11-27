import { Router } from "express";
import authorRoutes from "../../modules/authors/authors.routes";
import bookRoutes from "../../modules/books/books.routes";
import categoryRoutes from "../../modules/categories/categories.routes";
import loanRoutes from "../../modules/loans/loans.routes";

const router = Router();

router.use("/authors", authorRoutes);
router.use("/books", bookRoutes);
router.use("/categories", categoryRoutes);
router.use("/loans", loanRoutes);

export default router;

// hola si
// npm run dev
// npm run dev:frontend
//npm run build
//node build/server.js

//  git push origin main   / subir a git todo

// acomdar las carpetas

//npm --prefix .\Api-biblioteca-main run dev


//npm run dev
//npm run dev:frontend

/* $git='C:\Program Files\Git\cmd\git.exe'

& $git add .
& $git commit -m "Actualización del proyecto"
& $git push origin main

*/
// npm --prefix .\biblioteca-frontend start -- --host 0.0.0.0