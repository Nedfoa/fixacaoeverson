
import { somar, subtrair, multiplicar, dividir, potencia } from '../calculadora/operacoes.js'

// descrição   +   função que será executada
test("Testar a função somar", ()=>{
    // expectativa de retorno 15
    let resultado = somar(100, 5)
    expect(resultado).toBe(105)
} )

test ("testar função subtrair ", ()=> {
    let resultado = subtrair(80, 48)
    expect(resultado).toBe(32)
})

test("Testar a função multiplicar", ()=>{
    // expectativa de retorno 15
    let resultado = multiplicar(5, 5)
    expect(resultado).toBe(25)
} )

test("testar função dividir ", ()=> {
    let resultado = dividir(100, 50)
    expect(resultado).toBe(2)
})

test("testar função potencia ", ()=> {
    let resultado = potencia(2,3)
    expect(resultado).toBe(8)
})

