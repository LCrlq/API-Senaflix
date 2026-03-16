//Primeiro precisamos criar o app usando express
const express = require("express")
const app = express()

//Permitir aceitar JSON na requisição
app.use(express.json())

const filmes = [
    {
        id: 1,
        title: "O Poderoso Chefão",
        genre: "Crime/Ficção policial",
        description: "O filme segue a história de Vito Corleone, o chefe de uma família mafiosa da América.",
        anoLancamento: "1972",
        image: "https://br.web.img3.acsta.net/medias/nmedia/18/90/93/20/20120876.jpg"
    },
]

const series = [
    {
        id: 2,
        title: "Breaking Bad",
        genre: "Drama",
        description: "Walter White, um professor de química que vive uma vida simples em Albuquerque, New Mexico, é diagnosticado com câncer terminal. Ele decide usar seu conhecimento para fabricar metanfetamina e garantir o futuro financeiro de sua família.",
        anoLancamento: "2008",
        image: "https://m.media-amazon.com/images/M/MV5BMzU5ZGYzNmQtMTdhYy00OGRiLTg0NmQtYjVjNzliZTg1ZGE4XkEyXkFqcGc@._V1_.jpg"
    }
]

// --------- FILMES ----------

//Retornar todos os filmes
app.get("/filmes", (req, res) => {
    const genre = req.query.genre

    if (genre) {
        const filtrados = filmes.filter(f => f.genre === genre)
        return res.json(filtrados)
    }

    res.json(filmes)
})

//Buscar filme por id
app.get("/filmes/:id", (req, res) => {
    const id = parseInt(req.params.id)

    const filme = filmes.find(f => f.id === id)

    if (!filme) {
        return res.status(404).json({ mensagem: "Filme não encontrado" })
    }

    res.json(filme)
})

//Criar filme
app.post("/filmes", (req, res) => {

    const { title, genre, description, image, anoLancamento } = req.body

    if (!title || !genre || !description || !image || !anoLancamento) {
        return res.status(400).json({ mensagem: "Todos os campos são obrigatórios" })
    }

    const novoFilme = {
        id: filmes.length + 1,
        title,
        genre,
        description,
        image,
        anoLancamento
    }

    filmes.push(novoFilme)

    res.status(201).json(novoFilme)
})

// ---------- SERIES -----------

//Retornar todas as séries
app.get("/series", (req, res) => {

    const genre = req.query.genre

    if (genre) {
        const filtrados = series.filter(s => s.genre === genre)
        return res.json(filtrados)
    }

    res.json(series)
})

//Buscar série por id
app.get("/series/:id", (req, res) => {

    const id = parseInt(req.params.id)

    const serie = series.find(s => s.id === id)

    if (!serie) {
        return res.status(404).json({ mensagem: "Série não encontrada" })
    }

    res.json(serie)
})

//Criar série
app.post("/series", (req, res) => {

    const { title, genre, description, image, anoLancamento } = req.body

    if (!title || !genre || !description || !image || !anoLancamento) {
        return res.status(400).json({ mensagem: "Todos os campos são obrigatórios" })
    }

    const novaSerie = {
        id: series.length + 1,
        title,
        genre,
        description,
        image,
        anoLancamento
    }

    series.push(novaSerie)

    res.status(201).json(novaSerie)
})

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000")
})