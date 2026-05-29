import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();
app.use(cors())
app.use(express.json());

let idAtual = 1 ;

const livros = [
    {
        id: 1,
        titulo: "crepusculo",
        genero: "romance",
        autor: "Stafanie Mayer",
        ano: 2000,
    },
    {
    id: 2,
    titulo: "lua nova",
    genero: "romance",
    autor: "Stephenie Meyer",
    ano: 2006,
    },
{
    id: 3,
    titulo: "eclipse",
    genero: "romance",
    autor: "Stephenie Meyer",
    ano: 2007,
},
{
    id: 4,
    titulo: "amanhecer",
    genero: "romance",
    autor: "Stephenie Meyer",
    ano: 2008,
},
{
    id: 5,
    titulo: "harry potter e a pedra filosofal",
    genero: "fantasia",
    autor: "J.K. Rowling",
    ano: 1997,
},
{
    id: 6,
    titulo: "harry potter e a câmara secreta",
    genero: "fantasia",
    autor: "J.K. Rowling",
    ano: 1998,
},
{
    id: 7,
    titulo: "harry potter e o prisioneiro de azkaban",
    genero: "fantasia",
    autor: "J.K. Rowling",
    ano: 1999,
},
{
    id: 8,
    titulo: "o senhor dos aneis: a sociedade do anel",
    genero: "fantasia",
    autor: "J.R.R. Tolkien",
    ano: 1954,
},
{
    id: 9,
    titulo: "o senhor dos aneis: as duas torres",
    genero: "fantasia",
    autor: "J.R.R. Tolkien",
    ano: 1954,
},
{
    id: 10,
    titulo: "o senhor dos aneis: o retorno do rei",
    genero: "fantasia",
    autor: "J.R.R. Tolkien",
    ano: 1955,
},
{
    id: 11,
    titulo: "o hobbit",
    genero: "fantasia",
    autor: "J.R.R. Tolkien",
    ano: 1937,
},
{
    id: 12,
    titulo: "orgulho e preconceito",
    genero: "romance",
    autor: "Jane Austen",
    ano: 1813,
},
{
    id: 13,
    titulo: "dom casmurro",
    genero: "drama",
    autor: "Machado de Assis",
    ano: 1899,
},
{
    id: 14,
    titulo: "memorias postumas de bras cubas",
    genero: "drama",
    autor: "Machado de Assis",
    ano: 1881,
},
{
    id: 15,
    titulo: "a culpa é das estrelas",
    genero: "romance",
    autor: "John Green",
    ano: 2012,
},
{
    id: 16,
    titulo: "jogos vorazes",
    genero: "distopia",
    autor: "Suzanne Collins",
    ano: 2008,
},
{
    id: 17,
    titulo: "em chamas",
    genero: "distopia",
    autor: "Suzanne Collins",
    ano: 2009,
},
{
    id: 18,
    titulo: "a esperanca",
    genero: "distopia",
    autor: "Suzanne Collins",
    ano: 2010,
},
{
    id: 19,
    titulo: "1984",
    genero: "distopia",
    autor: "George Orwell",
    ano: 1949,
},
{
    id: 20,
    titulo: "admiravel mundo novo",
    genero: "distopia",
    autor: "Aldous Huxley",
    ano: 1932,
}
];

app.get("/", (request, response) => {
    response.send("API Rodando");
});

/** GET todos */
app.get("/livros", (request, response) => {
    response.status(200).json(livros);
});

/** GET por ID */
app.get("/livros/:id", (request, response) => {
    const id = parseInt(request.params.id);

    const livro = livros.find(j => j.id == id);

    if (!livro) {
        return response.status(404).json({
            mensagem: "livro nao encontrado"
        });
    }

    response.status(200).json(livro);
}); 

/** POST */
app.post("/livros", (request, response) => {
    const { titulo, genero, autor,  } = request.body;
    const ano = parseInt(request.params.ano)

    if (!titulo || !genero || !autor || !ano) {
        return response.status(400).json({
            mensagem: "Dados não informados"
        });
    }

    const novoLivro = {
        id: idAtual++,
        titulo,
        genero,
        autor,
        ano
    };

    livros.push(novoLivro);

    response.status(201).json(novoLivro);
});
/**PUT */
app.put("livros/:id", (request, response)=>{
    const id = perseInt(request.params.id);
    const { titulo, genero, autor,  } = request.body;
    const ano = parseInt(request.params.ano)
   
    const indexLivros = Livros.findIndex(u => u.id === id);
    
    if (indexLivros=== -1){
       return response.status(404)
       .json({
           mensagem: "livro nao encontrado"
       })
    }
   })
/**Patch */
   app.patch("/livros/:id",(request, response)=>{
    const id = parseInt(request.params.id);
    const livro= livros.find(u => u.id=== id);

    if(!livro){
        return response.status(404)
         .json({
            mensagem: "livro nao encontrado!"
         });
    }
    const titulo= request.body.titulo;

    if(titulo){
        livro.titulo=titulo;
    }
    response.status(200).json(usuario);
 });
 app.delete("/livros/:id",(request,response)=>{
    const id = parseInt(request.params.id);

    const indiceLivro = livros.findIndex(u => u.id ===id);

    if( indiceLivro === -1){
        return response.status(404)
        .json({
            mensagem: "livro nao encontrado "
        });
    }

    livros.splice(indiceLivro,1);

    response.status(200).json({
        mensagem:"Livro removido com sucesso"
    })
 })
 

app.listen(process.env.PORTA, () => {
    console.log(`servidor rodando: http://127.0.0.1:${process.env.PORTA}`);
});
