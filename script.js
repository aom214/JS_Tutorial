
function t() {
  let text = document.getElementsByTagName('h1')[0].innerText
  x = 10
  console.log(text)
  for (let i = 0; i < 10; i++) {
    text += i.toString()
  }

  document.getElementsByTagName('h1')[0].innerText = text
}
function demo() {
  d = 7;
}

demo();
console.log(d);



s = `cmkc ${35345} `

console.log(s)
a = 200
ar = {
  a: 100,
  f: arrow = () => {
    console.log("inside arrow fucntion:- ", this.a);
  }
}
ab = {
  a: 100,
  f: function f() {
    console.log("inside arrow fucntion:- ", this.a);
  }
}
ab.f()  //return 100
ar.f()  //return 200




l = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

console.log(l.length)

let f = () => { console.log('element:- ', 1) }


divs = document.getElementsByTagName('div')
let i = 0
for (let elem of divs) {
  i = i + 1;
  let index = i
  elem.addEventListener('click', f)
  console.log(elem, i)
}


setTimeout(() => {
  divs[0].removeEventListener('click', f)
}, 2000)








// COOKIES , LOCAL STORAGE AND SESSION STORAGE:---

localStorage.setItem('name', 'aom')
console.log(localStorage.getItem('name'))
for (let index = 0; index < localStorage.length; index++) {
  key = localStorage.key(index);
  item = localStorage.getItem(key);
  console.log(key, item)
}

document.cookie ='name=aom; expires='+new Date(2026,3,1).toUTCString();
// for (let index in localStorage) {                 //we cannot use for of loop on objects because they are not iterable while we use it for array because they dont give me prototypes which for in loops gives us
//   console.log(index, localStorage.getItem(index))
// }

console.log(localStorage.removeItem('name'))
// console.log(localStorage.removeItem('aom'))
const cookies = document.cookie.split("; ");
console.log(cookies)


a={name:'aom'}

b= Object.create(a)

console.log(a.__proto__)
console.log(b.__proto__)

s = new Set([['a',10]])
console.log(s)
console.log(s.__proto__)








// logger:--


const createLogger = function (prefix){
    logs=[]
    return {
        add(func,message){
        console.log([func.name,`$(message+prefix)`])
        logs.push([func.name,`$(message+prefix)`])
        console.log(logs)},
        remove(){
            if(logs.length>0){
                console.log(logs.pop())
            }
            else{
              console.log("not possible")
            }
        }
    }
}

let fu = function hello(){
    console.log("This is hello fucntion how are you!")
}


logger = createLogger('zoho-1:-')
logger.add(f,'m1')
logger.remove()





//callback hell

function func1(callback){
  console.log('fucntion 1 gets executed')
  callback()
}

function fucn2(callback){
  console.log('fucntion 2 gets executed')
  callback()
}

function func3(){
  console.log("fucntion 3 gets executed")
}


func1(()=>{
  fucn2(()=>{
    func3()
  })
})




function userLogin(username,email,callback){
    user = username+email
    console.log(`user:- ${user}`)
    callback(user)}
function getProfile(user,callback){
    console.log("user details")
    order = user+"order1"
    callback(order)
}
function orderDetails(order){
    console.log(`order:- ${order}`)
}



userLogin('aomK','aom.kapadia@simformsolutions.com',()=>{
    getProfile(user,()=>{
        orderDetails(order)
    })
})




//promises:--



function getCustomer(username,email){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
          console.log('hello')
          console.log(username)
            if(!(username=='aom' || username=='kom')){
                reject()}
            // resolve(`user:-${username}, email:- ${email}`)
        },1000)
    })
}

function getOrders(user){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
          console.log('hello2')
            if(user.slice(0,7)!='user:-a'){
                console.log(user.slice(0,7))
                reject()}
            resolve('correct order')
        },1000)
    })
}

function orderDetails(order){
    return new Promise((resolve,reject)=>{
        console.log('order confirmed')
    })
}

getCustomer('aom','aom.k@ahduni.edu.in').then(getOrders).then(orderDetails).catch(()=>{console.log('dsdbjb')})
