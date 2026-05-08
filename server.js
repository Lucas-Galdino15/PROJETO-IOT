const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let historicoSensores = [
    {id:1,temperatura:10,umidade:900,hora:"13:30"},
    {id:2,temperatura:6767,umidade:809,hora:"14:30"},
    {id:3,temperatura:67,umidade:4999,hora:"15:30"}
]

app.get('/api/dados', (req,res) => {
    res.json(historicoSensores);
});

app.get('/api/dados/:id', (req,res) => {
    const id = parseInt(req.params.id);
    const dadosId = historicoSensores.find(s => s.id === id);

    if (!dadosId){
        return res.status(404).json({mensagem:"ID não encontrado"});
    }
    res.json(dadosId);
});

app.post('/api/dados', (req,res) =>{
    const{temperatura,umidade,hora} = req.body;

    if(!temperatura || !umidade || !hora){
        return res.status(400).json({mensagem:"Dados incompletos! Verifique e tente novamente!"});
    }

    const novosDados = {
        id: historicoSensores.length + 1,
        temperatura,
        umidade,
        hora
    }

    historicoSensores.push(novosDados);
    res.status(201).json({mensagem:"Dados enviados com sucesso!",dados:novosDados})
})

app.delete('/api/dados:id', (req,res) => {
    const id = (req.params.id);
    const index = historicoSensores.findIndex (s => s.id === id);

    if(index === -1){
        return res.status(404).json({mensagem:"Não é possivel excluir um dado inexistente!"})
    }

    historicoSensores.splice(index,1);
    res.json({mensagem:"Dados excluídos com sucesso!"});

})

app.put('/api/dados/:id', (req,res) => {
    const id = parseInt(req.params.id);
    const index = historicoSensores.findIndex(s => s.id === id);

    if (index === -1){
        return res.status(404).json({mensagem:"Não é possivel atualizar um dado inexistente"})
    }

    const{temperatura,umidade,hora}=req.body
    historicoSensores[index] = {temperatura,umidade,hora};
    res.json({mensagem:"Dados atualizados com sucesso!"})
})



const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
    
})