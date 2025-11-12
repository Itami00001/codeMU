let num = 1;	
function aaafunc() {
	console.log(num);
}
aaafunc();

num = 1;	
function aabfunc() {
	console.log(num);
}
num = 2;
aabfunc();

function aacfunc() {
	console.log(num);
}
num;
num = 1;
aacfunc();
num = 2;
aacfunc();

console.log("Следущее задание")

function aafunc() {
	let num = 5;
	return num;
}
console.log(aafunc());

function abfunc() {
	let num = 5;
	return num;
}
console.log(num);

console.log('Следущее задание')

num = 1;
function aadfunc() {
	num = 2;
}
aadfunc();
console.log(num);

num = 1; 
function aaefunc() {
	let num = 2;
}
aaefunc();
console.log(num);

console.log('Следущее задание')

num = 1;
function func() {
	num = 2;
}
func();
console.log(num);

num = 1;
function func() {
	num = 2;
}
console.log(num);

num = 1;
function func() {
	let num = 2;
}
func();
console.log(num);

num = 1;
function func() {
	let num = 2;
}
console.log(num);
func();

num = 1;

function func() {
	num = 2;
}
console.log(num);
func();

num = 1;

function func() {
	num++;
}
func();
func();
func();
console.log(num);

function func() {
	num = 2;
}
num = 1;
console.log(num);
func();

function func() {
	num = 2;
}
num = 1;
func();
console.log(num);

console.log('Следущее задание')

function func(localNum) {
	console.log(localNum);
}
func(1);

function func(localNum) {
	console.log(localNum);
}
num = 1;
func(num);

function func(localNum) {
	console.log(localNum);
}
num = 1;
func(num);
num = 2;

num = 1;
function func(localNum) {
	console.log(localNum);
}
num = 2;
func(num);

function func(localNum) {
	localNum = 2;
}
num = 1;
func(num);
console.log(num);

function func(localNum) {
	num = 2;
}
num = 1;
func(num);
console.log(num);

function func(localNum) {
	let num = 2;
}
num = 1;
func(num);
console.log(num);

console.log('Следущее задание')

function func(num) {
	num = 2;
}
num = 1;
func(num);
console.log(num);

function func() {
	num = 2;
}
num = 1;
func();
console.log(num);

function func() {
	let num = 2;
}
num = 1;
func();
console.log(num);

console.log('Следущее задание')

function func(obj) {
	obj.a = '!';
}
let obj = {a: 1, b: 2, c: 3};
func(obj);
console.log(obj);


function func(arg) {
	arg = '!';
}
obj = {a: 1, b: 2, c: 3};
func(obj.a);
console.log(obj);


function func(obj) {
	obj = '!';
}
obj = {a: 1, b: 2, c: 3};
func(obj.a);
console.log(obj);

console.log('Следущее задание')