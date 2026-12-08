alert("Bem Vindo a nossa Pizzaria!")

var nome 
nome = prompt("Informe o seu nome")
alert("Bem vindo " +  nome + "!")

var preço_tamanho = 0;
var nome_tamanho ="";

tamanho= parseInt(prompt("Digite o número 1- para o tamanho pequeno, 2- para o tamanho médio, 3- para o tamanho grande e 4- para o tamanho família."))

    switch(tamanho)
    { 
        case 1:
            {
                alert("tamanho escolhido: Pequeno R$30,00");
                preço_tamanho=30;
                nome_tamanho="Pequena";
                break;
            }
        
        case 2:
            {
                alert("Tamanho escolhido: Médio R$45,00");
                preço_tamanho=45;
                nome_tamanho="Média";
                break;
            }

        case 3:
            {
                alert("Tamanho escolhido: Grande R$60,00");
                preço_tamanho=60;
                nome_tamanho="Grande";
                break;
            }

        case 4:
            {
                alert("Tamanho escolhido: Família R$80,00");
                preço_tamanho=80;
                nome_tamanho="Família";
                break;
            }

        default:
            {
                alert("Opção inválida!")
                break
            }
    }

    var sabor 
    var escolha_sabor
    var nome_sabor =""

     alert("Escolha o sabor de sua preferencia!")

    sabor= parseInt (prompt("Digite 1- para Muçarela, 2- Calabresa, 3- Frango com Catupiry e 4- Portuguesa "))

    switch (sabor)
    {
        case 1:
            {
                alert("Sabor escolhido: Muçarela (sem acréscimo)");
                nome_sabor="Muçarela";
                break;
            }
        case 2:
            {
                alert("Sabor escolhido: Calabresa (sem acréscimo)");
                nome_sabor="Calabresa";
                break;
            }
        case 3:
            {
                alert("Sabor escolhido: Frango com catupiry ( + R$5,00)");
                nome_sabor="Frango com catupiry";
                preço_tamanho = preço_tamanho + 5; 
                break;
            }
        case 4:
            {
                alert("Sabor escolhido: Portuguesa (+ R$8,00)");
                nome_sabor="Portuguesa";
                preço_tamanho = preço_tamanho +  8;
                break;
            }
        default:
            {
                 alert("Opção inválida!")
                break
            }
            
    }

var subtotal_pizza = preço_tamanho;

var borda = confirm("Deseja adicionar borda recheada por R$ 10,00?");
var texto_borda =  "";

if (borda == true)
    {
    subtotal_pizza = subtotal_pizza + 10;
    texto_borda="sim";
    }
else{
    texto_borda="não";
    }

var refri = confirm("Deseja adicionar refrigerante por R$8,00?");
var texto_refri = "";

if (refri == true)
    {
        subtotal_pizza = subtotal_pizza + 8;
        texto_refri="sim";
    }
else
    {
        texto_refri="não";
    }

var recebimento = parseInt(prompt("Digite 1- para Retirada no estabelecimento (sem taxa) ou 2- para Entrega em domicílio (+ R$ 7,00)"));
var tipo_recebimento = "";
var endereço_cliente = "";

if (recebimento == 2)
    {
        tipo_recebimento = "Entrega";
        subtotal_pizza = subtotal_pizza + 7;
        endereço_cliente = prompt("Informe o endereço completo:");
    }
else
    {
        tipo_recebimento = "Retirada";
    }

var pagamento = parseInt(prompt("Digite 1- para pagamento por PIX (10% de desconto, 2- Dinheiro(5% de desconto, 3- Cartão de Débito(sem alteração) e 4- Cartão de Crédito(3% de acréscimo)"));

var nome_pagamento="";
var desconto_pedido= 0;
var acréscimo_pedido= 0;
var total_final=subtotal_pizza;

switch (pagamento)
{
    case 1:
        {
            nome_pagamento="PIX";
            desconto_pedido = subtotal_pizza * 0.10;
            total_final = subtotal_pizza - desconto_pedido;
            break;
        }
    case 2:
        {
            nome_pagamento = "Dinheiro";
            desconto_pedido = subtotal_pizza * 0.05;
            total_final = subtotal_pizza - desconto_pedido;
            break;
        }
    case 3:
        {
            nome_pagamento = "Cartão de débito";
            desconto_pedido = 0;
            total_final = subtotal_pizza;
            break;
        }
    case 4:
        {
            nome_pagamento = "Cartão de crédito";
            acréscimo_pedido = subtotal_pizza * 0.03;
            total_final = subtotal_pizza + acréscimo_pedido;
            break;
        }
    default:
        alert("Opção de pagamento inválida!");
        break;
         
}

var resumo_pedido =
    "Cliente: " + nome + "\n" +
    "Tamanho: " + nome_tamanho + "\n" +
    "Sabor: " + nome_sabor + "\n" +
    "Borda recheada: " + texto_borda + "\n" +
    "Refrigerante: " + texto_refri + "\n" +
    "Recebimento: " + tipo_recebimento + "\n";

if (tipo_recebimento == "Entrega") {
    resumo_pedido += "Endereço: " + endereço_cliente + "\n";
}

resumo_pedido +=
    "Pagamento: " + nome_pagamento + "\n" +
    "Subtotal: R$ " + subtotal_pizza + "\n" +
    "Desconto: R$ " + desconto_pedido + "\n";

if (acréscimo_pedido > 0) {
    resumo_pedido += "Acréscimo: R$ " + acréscimo_pedido + "\n";
}

resumo_pedido +=
    "Total: R$ " + total_final + "\n" +
    "Deseja confirmar o pedido?";

var confirmacao = confirm(resumo_pedido);

if (confirmacao == true)
     {
    alert("Pedido realizado com sucesso! Obrigado pela preferência, " + nome + "!");
}
else 
    {
    alert("Pedido cancelado.");
    }