const express = require("express")
const clubes = require("./dados.json")

const mostrarClubes = (req, res) => {
    const clubesComEstatisticas = clubes.map(clube => {
        const v = parseInt(clube.vitorias) || 0
        const e = parseInt(clube.empates) || 0
        const d = parseInt(clube.derrotas) || 0

        return {
            id: clube.id,
            nome: clube.nome,
            vitorias: v,
            empates: e,
            derrotas: d,
            jogos: v + e + d,
            pontos: (v * 3) + e
        }
    })
    res.json(clubesComEstatisticas)
}

const novoClube = (req, res) => {
    if(req.body){
        res.send("Nome do clube recebido, em análise")
        clubes.push(req.body)
    }else{
        res.send("Erro ao receber nome do clube")
    }
}

const app = express()
app.use(express.urlencoded({extended:true}))
const porta = 3000

app.post("/", novoClube)
app.get("/", mostrarClubes)

app.listen(porta, () => {
    console.log(`Cliente: http://127.0.0`)
    console.log(`Servidor: http://127.0.0.1:${porta}`)
})
