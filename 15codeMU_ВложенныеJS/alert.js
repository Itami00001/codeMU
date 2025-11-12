function test(func1, func2, func3) {
	console.log( func1() + func2() + func3());
}
console.log(test(
	function() {return 1;},
	function() {return 2;},
	function() {return 3;} 
));


console.log('Следущее задание')


function test(funcA, funcB, funcC) {
	return funcA() + funcB() + funcC();
}
let func1 = function() {return 1;};
let func2 = function() {return 2;};
let func3 = function() {return 3;};
console.log(test(func1, func2, func3)); 

function funca() {
	return 1;
}
function funcb() {
	return 2;
}
function funcC() {
	return 3;
}
console.log(test(funca, funcb, funcC)); 

funcA = function() {return 1;};
funcB = function() {return 2;};
funcC = function() {return 3;};
console.log(test(funcA, funcB, funcC));


console.log('Следущее задание')


function test(func) {
	console.log( func(3) );
}
test(function(num) {
	return num * num * num;
}); 

function func(num) {
	return num * num * num;
}
test(func); 

func = function(num) {
	return num * num * num;
};
test(func); 

function test(func) {
	console.log( func(2, 3) );
}
func = function(num1, num2) {
	return num1 + num2;
};
test(func); 


console.log('Следущее задание')


function test123(num, func1, func2) {
	return func1(num) + func2(num);
}
console.log(test123(3,
	function(num) { return num * num; }, 
	function(num) { return num * num * num; } 
));
console.log(test123(3,
	function(num) { return num * num; },
	function(num) { return num * num * num; } 
));


console.log('Следущее задание')


function test123321(arr, func) {
	for (let i = 0; i < arr.length; i++) {
		arr[i] = func(arr[i]);
	}
	
	return arr;
}
let result = test123321(
	[1, 2, 3],
	function(num) {return num * num * num;}
);
console.log(result); 

function test32(arr, func) {
	for (let i = 0; i < arr.length; i++) {
		arr[i] = func(arr[i]);
	}
	
	return arr;
}
result = test32([1, 2, 3], function(num) { return num * num * num });
console.log(result); 


console.log('Следущее задание')


function func1233(num1, num2) {
	function square(num) {
		return num * num;
	}
	function cube(num) {
		return num * num * num;
	}
	return square(num2) + square(num1);
}
console.log(func1233(2, 3));


console.log('Следущее задание')


function func12() {
	return function() {
		return 1;
	};
}
console.log( func12()() );

function func23() {
	return function() {
		return 2;
	};
}
console.log( func23()() );

let result1 = func12()();
let result2 = func23()();
console.log( result1 + result2 );


console.log('Следущее задание')


function func7() {
	return function f() {
		return function g() {
			return function h() {
				return function i() {
					return function j() {
						return '!';
					};
				};
			};
		};
	};
}
console.log( func7()()()()()());


console.log('Следущее задание')


function func256(num1) {
  return function(num2) {
    return function(num3) {
      return num1 + num2 + num3;
    };
  };
}
console.log(func256(2)(3)(4));


console.log('Следущее задание')


function each(arr, callback) {
	let result = [];
	for (let elem of arr) {
		result.push( callback(elem) ); 
	}
	return result;
}
result = each([1, 2, 3, 4, 5], function(num) {
	return num * 2;
});
console.log(result)

result = each(['Start', 'stop', 'finish'], function(str) {
	return str[0].toUpperCase() + str.slice(1);
});
console.log(result);


console.log('Следущее задание')


function cube(num) {
	return num * num * num;
}
result = each([1, 2, 3], cube);
console.log(result);


console.log('Следущее задание')


function filter(arr, callback) {
  let res = [];
  for (let elem of arr) {
    if (callback(elem)) { 
      res.push(elem);
    }
  }
  return res;
}
result = filter([1, 2, 3, 4, 5], elem => elem > 0);
console.log(result);