// cada posição é um produto
let valorTotal = [0,0]
let valorProduto = [49.90, 79.90]
let qtd = [0,0]

function adicionarItem(item){
    let quantidade = document.getElementById('quantidade'+ item)
    let total = document.getElementById('total' + item)
    qtd[item] +=1
    valorTotal[item] = Number.parseFloat(valorProduto[item] * qtd[item])
    quantidade.innerHTML = qtd[item]    
    total.innerHTML = valorTotal[item].toFixed(2)
    atualizarValorCompra()
}

function removerItem(item){
    if(qtd[item] > 0){
        qtd[item] -= 1
        let quantidade = document.getElementById('quantidade'+ item)
        let total = document.getElementById('total' + item)
        quantidade.innerHTML = qtd[item]
        valorTotal[item] = Number.parseFloat(valorProduto[item] * qtd[item])
        total.innerHTML = valorTotal[item].toFixed(2)
    }
    atualizarValorCompra()
}

function atualizarValorCompra(){
    let valorTotalCompra = document.getElementById('valorTotalCompra')
    let valor = 0

    for(let i=0; i < valorTotal.length; i++){
        valor += valorTotal[i]
    }

    valorTotalCompra.innerHTML = `R$`+ valor.toFixed(2)
}
