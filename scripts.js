/*              
    Algoritimo ex: Receita de um bolo, ou seja o passo a passo
    Lógica de Programação ex: Faazer o bolo, ou seja saber os passos para fazer algo

    // Algoritimo do meu sistema 
    // Lógica de programção

    [ ] Saber quem é o botão
    [ ] Saber quando o botão foi clicado
    [ ] Saber quem é o textarea
    [ ] Pegar o que tem dentro dele 
    [ ] Enviar para a IA
    [ ] Pegar a resposta da IA e colocar na tela  
    [ ] Estilizar a resposta 
    fetch - ferramenta do JS para se comunicar com o servidor mas aqui será para se comunicar com 
    a IA
*/

//descobrir quem é o botão
let botao = document.querySelector(".botao-gerar")
let chave = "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"
let endereco = "https://api.groq.com/openai/v1/chat/completions"

//criação da função que será chamada quando clicar o botão
async function gerarCodigo() {
    
    let textoUsuario = document.querySelector(".caixa-texto").value
    let blocoCodigo = document.querySelector(".bloco-codigo")
    let resultadoCodigo = document.querySelector(".resultado-codigo")

    let resposta = await fetch(endereco, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer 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"
        },
        body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [
                {
                    role: "system",
                    content: "Você é um gerador de código HTML e CSS. Responda SOMENTE com código puro. NUNCA use crases, markdown ou explicações. Formato: primeiro <style> com o CSS, depois o HTML. Siga EXATAMENTE o que o usuário pedir. Se pedir algo quicando, use translateY no @keyframes. Se pedir algo girando, use rotate."
                },
                {
                    role: "user",
                    content: textoUsuario
                }
            ]
        })

    })
    let dados = await resposta.json()
    let resultado = dados.choices[0].message.content
    
    blocoCodigo.textContent = resultado
    resultadoCodigo.srcdoc = resultado
}




//ficar de olho no botão, quando clicado chamar o gerarCodigo
botao.addEventListener("click", gerarCodigo)



// vizinho curioso (addEventListener)
// adicionar ouvintes de eventos








