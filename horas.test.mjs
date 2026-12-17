import {test} from 'node:test'
import assert from 'node:assert/strict'
import {percentUsed, budgetStatus} from './horas.js'
import {validate, example} from './server/domain.mjs'

test('El porcentaje usado compara los minutos registrados con el presupuesto en horas', () => {
  assert.equal(percentUsed(30, 10), 5)      // 30 min de 10 h
  assert.equal(percentUsed(600, 10), 100)   // 10 h de 10 h
  assert.equal(percentUsed(90, 0.5), 300)   // supera el presupuesto
  assert.equal(percentUsed(0, 8), 0)
  assert.equal(percentUsed(10, 0), 0)       // presupuesto inválido: no divide entre cero
})

test('Una sesión debe pertenecer a un proyecto existente y durar entre 1 y 1440 minutos', () => {
  assert.equal(validate(structuredClone(example)), undefined)
  const sinProyecto = structuredClone(example)
  sinProyecto.sessions[0].projectId = 'inexistente'
  assert.match(validate(sinProyecto), /proyecto/)
  const largo = structuredClone(example)
  largo.sessions[0].minutes = 1441
  assert.match(validate(largo), /duración/)
})

test('El estado del presupuesto avisa desde el 80 % y marca como excedido al pasar el 100 %', () => {
  assert.equal(budgetStatus(0), 'ok')
  assert.equal(budgetStatus(79), 'ok')
  assert.equal(budgetStatus(80), 'alerta')
  assert.equal(budgetStatus(100), 'alerta')
  assert.equal(budgetStatus(101), 'excedido')
})
