function calcularDesconto(valorDaCompra, desconto){

    const valorFinalDaCompra = valorDaCompra - (valorDaCompra * (desconto / 100));

    return valorFinalDaCompra;

}

module.exports={
    calcularDesconto
}