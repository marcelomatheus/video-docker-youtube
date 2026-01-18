# Aplicação Docker com Node.js e Redis

Este projeto serve como exemplo para o vídeo sobre **Docker** [no meu canal no YouTube](https://youtu.be/awy84PMD6yw) com uma explicação sobre Docker demonstrando como criar uma aplicação Node.js containerizada que se comunica com o Redis.

##  Sobre o Projeto

Esta é uma aplicação simples que utiliza:
- **Node.js** com Express para criar uma API REST
- **Redis** como banco de dados em memória
- **Docker Compose** para orquestrar os containers

A aplicação possui dois endpoints:
- `POST /save` - Salva um nome no Redis
- `GET /get` - Recupera o nome salvo do Redis

##  Composição da Aplicação

### Container App (Node.js)
- **Imagem**: Construída a partir do Dockerfile usando Node.js 22 Alpine
- **Porta**: 3000 (mapeada para 3000 no host)
- **Dependências**: Express, ioredis, dotenv
- **Função**: API REST que se comunica com o Redis

### Container Redis
- **Imagem**: redis:latest (oficial do Docker Hub)
- **Porta**: 6379 (mapeada para 6379 no host)
- **Configuração**: Protegido por senha definida via variável de ambiente
- **Função**: Banco de dados em memória para armazenar dados

##  Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto `app/` com as seguintes variáveis:

```env
REDIS_PASSWORD=sua_senha_segura_aqui
REDIS_URL=redis://:sua_senha_segura_aqui@redis:6379
```

### Explicação das Variáveis

- **REDIS_PASSWORD**: Senha para proteger o Redis
- **REDIS_URL**: URL de conexão completa com o Redis
  - Formato: `redis://:[senha]@[host]:[porta]`
  - O host é `redis` (nome do serviço no docker-compose)

##  Passo a Passo para Executar

### Pré-requisitos
- Docker instalado ([Download Docker](https://www.docker.com/products/docker-desktop))
- Docker Compose instalado (geralmente já vem com o Docker Desktop)

### 1. Clone o diretório do projeto

```bash
git clone https://github.com/marcelomatheus/video-docker-youtube.git
```

### 2. Crie o arquivo .env

Crie um arquivo chamado `.env` no diretório `app/` com as variáveis de ambiente:

```env
REDIS_PASSWORD=minhasenha123
REDIS_URL=redis://:minhasenha123@redis:6379
```

### 3. Inicie os containers com Docker Compose

```bash
docker-compose up --build
```

> **Nota**: Use `--build` na primeira execução ou quando houver mudanças no código para reconstruir a imagem.

Para rodar em segundo plano (modo detached):

```bash
docker-compose up -d --build
```

### 4. Verifique se os containers estão rodando

```bash
docker ps
```

Você deve ver dois containers:
- `meu-container-app` (na porta 3000)
- `meu-container-redis` (na porta 6379)

### 5. Teste a aplicação

#### Salvar um nome no Redis (POST)

```bash
curl -X POST http://localhost:3000/save -H "Content-Type: application/json" -d "{\"name\":\"João\"}"
```

Resposta esperada:
```json
{"message":"Olá, João! Salvo no Redis com sucesso."}
```

#### Recuperar o nome do Redis (GET)

```bash
curl http://localhost:3000/get
```

Resposta esperada:
```json
{"name":"João"}
```

### 6. Parar os containers

```bash
docker-compose down
```

Para remover também os volumes:

```bash
docker-compose down -v
```

##  Comandos Úteis

| Comando | Descrição |
|---------|-----------|
| `docker-compose up` | Inicia os containers |
| `docker-compose up -d` | Inicia em segundo plano |
| `docker-compose up --build` | Reconstrói as imagens e inicia |
| `docker-compose down` | Para e remove os containers |
| `docker-compose logs` | Exibe os logs de todos os containers |
| `docker-compose logs app` | Exibe logs apenas do container app |
| `docker-compose ps` | Lista os containers do projeto |
| `docker-compose exec app sh` | Acessa o terminal do container app |
| `docker-compose restart` | Reinicia os containers |

##  Troubleshooting

### Erro de conexão com Redis
- Verifique se as variáveis de ambiente estão corretas
- Certifique-se de que a senha no `REDIS_PASSWORD` e `REDIS_URL` são iguais

### Porta já em uso
Se a porta 3000 ou 6379 já estiver em uso, edite o `docker-compose.yml`:

```yaml
ports:
  - "3001:3000"  # Muda a porta do host para 3001
```

### Container não inicia
- Verifique os logs: `docker-compose logs`
- Reconstrua as imagens: `docker-compose up --build`

##  Estrutura de Arquivos

```
app/
├── .env                  # Variáveis de ambiente (não versionar!)
├── .gitignore           # Arquivos ignorados pelo Git
├── docker-compose.yml   # Orquestração dos containers
├── dockerfile           # Instruções para construir a imagem Node
├── index.js             # Código da aplicação
├── package.json         # Dependências do Node.js
└── README.md            # Este arquivo
```

##  Vídeo no YouTube

Confira o vídeo completo no YouTube para entender melhor como funciona o Docker e esta aplicação!
[Ir para o vídeo](https://youtu.be/awy84PMD6yw)

Se quiser aprender mais sobre Docker, leia meu artigo na Medium [Ir para o artigo](https://medium.com/@marcelomatheusbr/docker-o-manual-que-voc%C3%AA-deveria-ter-lido-no-primeiro-dia-de-aprendizado-5ae9d29abc2e)

---