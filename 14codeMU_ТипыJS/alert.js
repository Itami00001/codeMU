function func() {
	return '!';
}
console.log(func()); // выведет '!'
console.log(func); // увидим код функции

console.log('Следущее задание')

function func() {
	return 'Hello, World!';
}

console.log(func()); // выведет 'Hello, World!'

console.log(func);

console.log(func = 123); // выведет 123

console.log('Следущее задание')

function func1() {
	return 3;
}
let func2 = func1; 

console.log(func1() + func2()); // выведет 6

let func3 = function() {
	return 3;
}
console.log(func1() + func2()); // выведет 6
console.log(func3()); // выведет 3

console.log('Следущее задание')

func1 = function() {
	return 1;
};

func2 = function() {
	return 2;
};

alert(func1() + func2()); // выведет 3

console.log('Следущее задание')

function func() {
	console.log('!');
}

func = function() {
	console.log('!');
}

console.log('Следущее задание')

func(); // выведет '!'
function func() {
	console.log('!');
}

func = function() {
	console.log('!');
};
func(); // выведет ошибку

console.log('Следущее задание')

func1 = function() { console.log('!'); };
func2 = function() {
	console.log('!');
};
function func31() {
	console.log('!');
}

console.log('Следущее задание')

function func() {
	console.log('!');
}

func = function() {
	console.log('!');
}

+function() {
	console.log('!');
}

!function func() {
	console.log('!');
}

-function func() {
	console.log('!');
}

1 + function func() {
	console.log('!');
}

(function func() {
	console.log('!');
})

console.log(
	function() {
		console.log('!');
	}
);

console.log('Следущее задание')

let test = function func() {
	console.log('!');
}

console.log(
	function func() {
		console.log('!');
	}
);

+function func() {
	console.log('!');
}

function func() {
	console.log('!');
}

console.log('Следущее задание')

-
function func() {
	console.log('!');
}

-1;
function func() {
	console.log('!');
}

-1
function func() {
	console.log('!');
}

1
function func() {
	console.log('!');
}

-1-
function func() {
	console.log('!');
}

console.log('Следущее задание')

function func() {
	console.log('!');
}
+1;

function func() {
	console.log('!');
} + 1;

+function func() {
	console.log('!');
} + 1;

+
function func() {
	console.log('!');
} + 1;

+ 1
function func() {
	console.log('!');
} + 1;

function func() {
	console.log('!');
} + console.log('!');

console.log('Следущее задание')

let arr = [
	function() {return 1;},
	function() {return 2;},
	function() {return 3;}
];

console.log(arr[2]()); // выведет 3

let sum = arr[0]() + arr[1]() + arr[2]();
console.log(sum); // выведет 6

for (let func of arr) {
	console.log(func());
}

console.log('Следущее задание')

let obj = {
	func1: function() {return 1;},
	func2: function() {return 2;},
	func3: function() {return 3;}
};
console.log(obj.func1() + obj.func2() + obj.func3()); 

for (let key in obj) {
	let func = obj[key];
	console.log(func());
}

console.log('Следущее задание')

let math = {
	sum: function(arr) {return arr.reduce((a, b) => a + b, 0);},
	squareSum: function(arr) {return arr.reduce((a, b) => a + b * b, 0);},
	cubeSum: function(arr) {return arr.reduce((a, b) => a + b * b * b, 0);}
};

arr = [1, 2, 3];
console.log(math.sum(arr)); // выведет 6
console.log(math.squareSum(arr)); // выведет 14
console.log(math.cubeSum(arr)); // выведет 36

console.log('Программа закончена')