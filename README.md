
💸 Refund API
API RESTful para gerenciamento de reembolsos corporativos, com autenticação JWT, upload de comprovantes e controle de permissões por perfil de usuário.
Esse projeto é parte da minha jornada de aprendizado na [Rocketseat](https://www.rocketseat.com.br/). 

* 📚 By Dev. Eduardo José Marinho

--------

🚀 Tecnologias
- Node.js
- Express
- TypeScript
- Prisma ORM
- SQLite
- Zod
- JWT
- Multer

📁 Estrutura de Pastas
```refund_api/
├── src/
│   ├── controllers/
│   ├── middlewares/
│   ├── routes/
│   ├── providers/
│   ├── configs/
│   ├── utils/
│   └── server.ts
├── prisma/
│   └── schema.prisma
├── tmp/
├── uploads/
├── README.md


```
🔐 Perfis de Usuário
|  |  | 
| employee |  | 
| manager |  | 



📦 Instalação
git clone https://github.com/edujmarinho/refund_api.git
cd refund_api
npm install

------

⚙️ Migrations e Prisma
npx prisma migrate dev
npx prisma generate



🧪 Testes com Insomnia
Importe o arquivo de requisições e use os tokens gerados para testar os endpoints protegidos.
⚠️ Para enviar arquivos, autorize o acesso à pasta em Preferences → Security → What folders can Insomnia access


📤 Uploads
- Arquivos são enviados para tmp/
- Após validação, são movidos para uploads/
- Tipos permitidos: .jpeg, .jpg, .png
- Tamanho máximo: 3MB

📄 Endpoints principais
🔐 Autenticação
- POST /sessions → Login e geração de token
👤 Usuários
- POST /users → Cadastro
- GET /users → Listagem (restrita)
💸 Reembolsos
- POST /refunds → Criar reembolso (employee)
- GET /refunds → Listar reembolsos (manager)
📎 Uploads
- POST /uploads → Enviar comprovante (employee)



---

#
🧠 Analisar 📚 Aprender ❌ Errar  
   🔁 Refatorar  🛠️ Construir  
               → → → → → → →  
→ Esse é o caminho do Dev. — Edu Marinho


