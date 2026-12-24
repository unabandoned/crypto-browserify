'use strict';

var test = require('./tape.js');
var BN = require('bn.js');
var randomBytes = require('crypto').randomBytes;
var findPrime = require('../vendor/dh/generate-prime');

function sieveSeparately(num, half) {
	return findPrime.simpleSieve(half) && findPrime.simpleSieve(num);
}

test('safe prime sieve matches sieving num and (num - 1) / 2 in turn', function (t) {
	// 16 to 22 bits covers values that are themselves sieving primes.
	[16, 18, 20, 21, 22, 24, 32, 64, 192].forEach(function (bits) {
		t.test(String(bits), function (st) {
			st.plan(1);
			var mismatches = [];
			for (var i = 0; i < 1000; i++) {
				var num = new BN(randomBytes(Math.ceil(bits / 8)));
				while (num.bitLength() > bits) num.ishrn(1);
				num.setn(bits - 1, 1);
				var half = num.shrn(1);
				if (num.isEven()) num.iaddn(1);
				if (findPrime.safePrimeSieve(num, half) !== sieveSeparately(num, half)) mismatches.push(num.toString());
			}
			st.equal(mismatches.join(), '', 'same verdict');
		});
	});
});

test('safe prime sieve accepts a known safe prime', function (t) {
	t.plan(1);
	var num = new BN(require('../vendor/dh/primes.json').modp5.prime, 16);
	t.equal(findPrime.safePrimeSieve(num, num.shrn(1)), true);
});
