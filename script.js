function calcular(){

    let area = Number(document.getElementById("area").value);
    
    let consumo = Number(document.getElementById("cultura").value);
    
    let dias = Number(document.getElementById("dias").value);
    
    if(area<=0 || dias<=0){
    
    alert("Preencha todos os campos corretamente.");
    
    return;
    
    }
    
    let total = area * consumo * dias;
    
    let mensagem = "";
    
    if(total < 100000){
    
    mensagem = "✅ Excelente! Seu consumo está baixo.";
    
    }
    else if(total < 300000){
    
    mensagem = "⚠ Consumo moderado. Considere sistemas de irrigação eficientes.";
    
    }
    else{
    
    mensagem = "🚨 Consumo elevado. Avalie o uso de gotejamento, sensores de umidade e captação de água da chuva.";
    
    }
    
    document.getElementById("resultado").innerHTML =
    
    `
    <h3>Resultado</h3>
    
    <p><strong>Consumo estimado:</strong></p>
    
    <h2>${total.toLocaleString()} litros</h2>
    
    <br>
    
    <p>${mensagem}</p>
    
    <hr>
    
    <h3>Dicas Sustentáveis 🌎</h3>
    
    <ul style="text-align:left">
    
    <li>💧 Utilize irrigação por gotejamento.</li>
    
    <li>🌱 Preserve as matas ciliares.</li>
    
    <li>🌦 Aproveite a água da chuva.</li>
    
    <li>🚜 Faça manutenção dos equipamentos.</li>
    
    <li>🌍 Evite desperdícios.</li>
    
    </ul>
    
    `;
    
    }