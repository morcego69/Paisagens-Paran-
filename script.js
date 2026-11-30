
function mostrarCuriosidade() {

    const curiosidades = [
        "As Cataratas do Iguaçu estão localizadas no Parque Nacional do Iguaçu, no Paraná!",

        "O Parque Estadual de Vila Velha é conhecido por suas formações rochosas, como a famosa Taça!",

        "A Ilha do Mel é uma das áreas naturais mais conhecidas do litoral paranaense!",

        "A Mata Atlântica abriga uma enorme diversidade de espécies de plantas e animais!",

        "O Paraná possui paisagens naturais que vão do litoral até regiões de campos e florestas!"
    ];

    const numero = Math.floor(Math.random() * curiosidades.length);

    document.getElementById("mensagem").innerHTML =
        "🌎 " + curiosidades[numero];
}
