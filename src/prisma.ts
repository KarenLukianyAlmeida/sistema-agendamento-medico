import { PrismaBetterSQLite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "./generated/prisma";

import path from "path";
import "dotenv/config";

const dbPath = path.resolve(__dirname, "../prisma/dev.db");

const adapter = new PrismaBetterSQLite3({
  url: `file:${dbPath}`
});

// Inicializamos o PrismaClient injetando o adaptador corrigido
export const prisma = new PrismaClient({ adapter });