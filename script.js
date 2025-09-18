const display = document.getElementById('result')
const historyEl = document.getElementById('history')
const keys = document.querySelector('.keys')

let exp = '0'

function show() {
	display.value = exp
}

function setDigit(d) {
	if (exp === '0') exp = d
	else exp += d
	show()
}

function setDecimal() {
	exp += '.'
	show()
}

function setOperator(op) {
	const last = exp.slice(-1)
	if ('+-*/'.includes(last)) exp = exp.slice(0, -1) + op
	else exp += op
	historyEl.textContent = exp
	show()
}

function clearAll() {
	exp = '0'
	historyEl.textContent = ''
	show()
}

function delOne() {
	if (exp.length <= 1) exp = '0'
	else exp = exp.slice(0, -1)
	show()
}

function equals() {
	try {
		const val = Function(`"use strict";return (${exp})`)()
		if (!Number.isFinite(val)) {
			exp = 'Error'
			show()
			return
		}
		historyEl.textContent = exp + ' ='
		exp = String(val)
		show()
	} catch (e) {
		exp = 'Error'
		show()
	}
}

function percent() {
	try {
		const val = Function(`"use strict";return (${exp})`)()
		exp = String(val / 100)
		show()
	} catch (e) {}
}

function sign() {
	try {
		const val = Function(`"use strict";return (${exp})`)()
		exp = String(-val)
		show()
	} catch (e) {}
}

keys.addEventListener('click', (e) => {
	const btn = e.target.closest('button')
	if (!btn) return
	const action = btn.getAttribute('data-action')
	const value = btn.getAttribute('data-value')
	if (action === 'digit') setDigit(value)
	else if (action === 'decimal') setDecimal()
	else if (action === 'operator') setOperator(value)
	else if (action === 'equals') equals()
	else if (action === 'clear') clearAll()
	else if (action === 'delete') delOne()
	else if (action === 'percent') percent()
	else if (action === 'sign') sign()
})

window.addEventListener('keydown', (e) => {
	const k = e.key
	if (/^[0-9]$/.test(k)) setDigit(k)
	else if (k === '.') setDecimal()
	else if (['+', '-', '*', '/'].includes(k)) setOperator(k)
	else if (k === 'Enter' || k === '=') { e.preventDefault(); equals() }
	else if (k === 'Backspace') delOne()
	else if (k.toLowerCase() === 'c') clearAll()
	else if (k === '%') percent()
})

show()

