/**
 * Validador de Senhas EduTech
 * Regras: Letras minúsculas seguidas por número inteiro positivo (sem zero à esquerda).
 */

function validarSenha(senha) {
    if (!senha) return "invalida";

    let i = 0;
    let temLetra = false;
    let temNumero = false;

    // 1. Verifica a parte das letras (deve ser minúscula)
    while (i < senha.length && senha[i] >= 'a' && senha[i] <= 'z') {
        temLetra = true;
        i++;
    }

    // Se parou nas letras e não chegou no fim, o próximo deve ser número
    // Regra do Zero à Esquerda: O primeiro número não pode ser '0'
    if (i < senha.length && senha[i] === '0') {
        return "invalida";
    }

    // 2. Verifica a parte dos números
    while (i < senha.length && senha[i] >= '0' && senha[i] <= '9') {
        temNumero = true;
        i++;
    }

    // Se percorreu tudo, tem letras, tem números e não sobrou nada estranho
    if (temLetra && temNumero && i === senha.length) {
        return "valida";
    } else {
        return "invalida";
    }
}

// Simulação de entrada (Para testar no terminal)
const entradas = ["acesso15", "login007", "Lab10", "servico5"];

entradas.forEach(senha => {
    console.log(`${senha}: ${validarSenha(senha)}`);
});