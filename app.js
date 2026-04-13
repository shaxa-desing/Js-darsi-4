// // function

// // arrow function
// // function expration
// // const hiFunc = function() {
// // 	console.log('Salom JS function')
// // }

// // hiFunc()
 
// const sumNum = function(a,b) {
//   return(a + b)
// }
// // const oneNum = sumNum(5,8)
// // console.log(oneNum)
// // console.log(sumNum(3,5));


// // methods -> forEach()
// // bek
// // const mehmon = Null

// const mehmonlar = ['Kamron', 'Farrux', 'Suxrob', 'Nor', 'Adham', 'Sevinch']
// // const party = () => {
// // for(let i=0; i < mehmonlar.length; i++) {
// // 	console.log(mehmonlar[i] + 'bek')
// // 	}
// // }

// // party()

// // forEach()

// // mehmonlar.forEach((mehmon) => { 
// // 	console.log(mehmon + 'bek')
// // })


// // function 
// // function declaration
// hiFunction()

// function hiFunction() {
// 	console.log('Hi function')
// }

// // function expration
// const funcExprt = function() {
// 	console.log('functionExpr')
// }

// funcExprt()
// // arrow function

// const arrowFunct = () => {
//   console.log('arrowFunct')
// }

// arrowFunct()



// ikki sonni qabul qilib yig`indisini qaytaruvchi function yozing
const a = Number(prompt('Birinchi sonni kiritng'))
const b = Number(prompt('Ikkinchi sonni kiritng'))
const numTwo = (a, b) => {
 return a + b
}
const result = numTwo(a,b)
console.log(result)