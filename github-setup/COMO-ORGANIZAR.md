# Organizar o GitHub (@Andr3stt)

Siga na ordem. Cada passo leva poucos minutos.

## 1. Perfil (foto + texto)

Em [github.com/settings/profile](https://github.com/settings/profile):

| Campo | Sugestão |
|--------|-----------|
| **Name** | André Barbosa |
| **Bio** | Product Owner · ClickDesk (chamados + IA) · ADS @ UNIP · SJC |
| **Location** | São José dos Campos, Brazil |
| **Website** | https://playful-halva-c8802a.netlify.app |
| **Pronouns** | (opcional) |

Marque **Available for hire** se quiser aparecer para recrutadores.

---

## 2. README do perfil (aparece em cima dos repos)

Você já tem o repo **Andr3stt/Andr3stt**. Substitua o `README.md` pelo arquivo desta pasta:

`github-setup/README.md`

**Pelo site:**

1. Abra https://github.com/Andr3stt/Andr3stt  
2. Clique no `README.md` → lápis (Edit)  
3. Cole o conteúdo de `github-setup/README.md`  
4. Commit  

**Pelo Git (se quiser):**

```bash
cd "c:\Users\André\Desktop\Portifólio - André\github-setup"
git clone https://github.com/Andr3stt/Andr3stt.git
copy README.md Andr3stt\README.md
cd Andr3stt
git add README.md
git commit -m "Atualiza README do perfil"
git push
```

---

## 3. Fixar 6 repositórios (pins)

Em https://github.com/Andr3stt → **Customize your pins**

Sugestão (ordem):

1. **ClickDesk**
2. **CLI-Books-Finder**
3. **Projeto-de-Codificador**
4. **API-for-forum**
5. **Portfólio** (crie o repo depois — ver passo 6)
6. Deixe vazio ou um projeto forte; **não** fixe lixo de estudo

---

## 4. Descrição e topics em cada repo principal

Em cada repo → ⚙️ **Settings** não — na página do repo, engrenagem ao lado **About** → ✏️

### ClickDesk

- **Description:** Sistema de chamados multiplataforma (web, desktop, mobile) com IA — PIM IV / TCC UNIP  
- **Topics:** `java` `spring-boot` `csharp` `react-native` `sql-server` `helpdesk` `scrum`

### CLI-Books-Finder

- **Description:** CLI para buscar livros via Gutendex API  
- **Topics:** `cli` `api` `rest` `books`

### Projeto-de-Codificador

- **Description:** Aplicação para codificar e decodificar texto  
- **Topics:** `encoding` `javascript` ou a stack real do projeto

### API-for-forum

- **Description:** API REST para fórum (backend)  
- **Topics:** `api` `rest` `backend`

Repos **sem** README bonito: adicione um `README.md` mínimo (título, o que faz, como rodar, link do portfólio).

---

## 5. Limpar a bagunça (arquivar, não apagar)

Repos antigos de exercício (**Challenges-One**, **Backend** vazio, duplicatas de fórum) → **Settings** → final da página → **Archive this repository**.

Arquivado some do perfil principal mas continua no seu histórico.

**Não apague** se tiver dúvida; arquivar é reversível.

---

## 6. (Opcional) Repo do portfólio no GitHub

Crie **Andr3stt/portfolio** ou **Andr3stt/portfolio-andre** e suba a pasta do site (sem `node_modules`).

Isso deixa o código versionado além do Netlify.

---

## 7. Checklist rápido

- [ ] Bio + link do portfólio no perfil  
- [ ] README.md em Andr3stt/Andr3stt atualizado  
- [ ] 4–6 pins escolhidos  
- [ ] About + topics nos 4 projetos do portfólio  
- [ ] Repos velhos arquivados  
- [ ] README mínimo nos repos pinned sem documentação  

Depois disso o perfil fica **coerente com o portfólio** que você já mandou pra sua namorada.