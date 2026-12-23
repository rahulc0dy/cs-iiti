# toolkit | Functions, proofs, counting and bits | Bijections, induction, pigeonhole, key spaces, hexadecimal and XOR

> A cipher is a family of reversible functions, one for each key. Most of this chapter is about what "reversible" and "how many keys" mean exactly.

## Functions and ciphers

:::def Injective, surjective, bijective
Let $f:A\to B$. It is **injective** if $f(a)=f(a')$ implies $a=a'$. It is **surjective** if every $b\in B$ equals $f(a)$ for some $a$. It is **bijective** if both hold, and then it has an inverse $f^{-1}:B\to A$. A bijection from a set to itself is a **permutation**.
:::

:::prop On finite sets of equal size, one half is enough
If $|A|=|B|$ is finite, then $f:A\to B$ is injective if and only if it is surjective.
:::

:::proof
If $f$ is injective, its image has $|A|=|B|$ elements, so the image is all of $B$. If $f$ is surjective but $f(a)=f(a')$ with $a\ne a'$, then the image has at most $|A|-1<|B|$ elements, a contradiction.
:::

:::def Cryptosystem
A cryptosystem consists of finite sets of plaintexts $\mathcal P$, ciphertexts $\mathcal C$ and keys $\mathcal K$. Each key $k$ gives an encryption function $e_k:\mathcal P\to\mathcal C$ and a decryption function $d_k:\mathcal C\to\mathcal P$ with $d_k(e_k(x))=x$ for every $x\in\mathcal P$.
:::

The condition forces every $e_k$ to be injective: if two plaintexts had the same ciphertext, no decryption function could return both. When $\mathcal P=\mathcal C$, each $e_k$ is therefore a permutation. A block cipher with 128-bit blocks picks, for each key, one permutation of a set with $2^{128}$ elements.

**Kerckhoffs's principle:** assume the attacker knows the whole system except the key. The security must rest on the key alone.

## Four proof methods you will meet

**Direct.** If $a\mid b$ and $a\mid c$ then $a\mid b+c$: write $b=am$, $c=an$, so $b+c=a(m+n)$.

**Contrapositive.** To prove "if $n^2$ is even then $n$ is even", prove "if $n$ is odd then $n^2$ is odd": $(2k+1)^2=2(2k^2+2k)+1$.

**Contradiction.** Assume the statement is false and derive something impossible. Euclid's proof that there are infinitely many primes (chapter 4) works this way.

**Induction.** Prove the case $n=1$, then prove that case $n$ implies case $n+1$.

:::ex Induction: the largest $n$-bit number
Claim: $1+2+4+\dots+2^{n-1}=2^n-1$. For $n=1$ both sides are $1$. If it holds for $n$, adding $2^n$ gives $2^n-1+2^n=2^{n+1}-1$. So $n$ bits represent the numbers $0$ to $2^n-1$, which is $2^n$ values.
:::

:::trap Reversing an implication
"If $n$ is prime then $n$ passes the test" does not say that a number passing the test is prime. This exact mistake is the difference between Fermat's little theorem and a proof of primality (chapter 7).
:::

## Counting keys

If a choice has $m$ options and, for each, a second choice has $n$ options, there are $mn$ combinations. So there are $26^m$ words of length $m$ and $n!$ orderings of $n$ objects.

| Cipher | Number of keys | In bits |
| --- | --- | --- |
| Shift cipher | $26$ | $4.7$ |
| Affine cipher | $12\cdot26=312$ | $8.3$ |
| Vigenère, key length 8 | $26^8\approx2.1\times10^{11}$ | $37.6$ |
| Substitution cipher | $26!\approx4.0\times10^{26}$ | $88.4$ |
| DES | $2^{56}\approx7.2\times10^{16}$ | $56$ |
| AES-128 | $2^{128}\approx3.4\times10^{38}$ | $128$ |

The substitution cipher has more keys than DES and yet can be broken by hand. **A large key space is necessary but not sufficient.**

:::thm Pigeonhole principle
If more than $n$ objects are put into $n$ boxes, some box contains at least two objects.
:::

:::cor Collisions always exist
If $h:X\to Y$ and $|X|>|Y|$, there are $x\neq x'$ with $h(x)=h(x')$.
:::

:::use
A hash function maps arbitrarily long messages to, say, 256 bits, so collisions *must* exist. "Collision resistant" can therefore only mean that nobody can *find* one with a feasible amount of work.
:::

## Bits, hexadecimal and XOR

A **byte** is 8 bits, a number from $0$ to $255$. One hexadecimal digit stands for 4 bits, so a byte is two hex digits: $10110111_2=\mathtt{b7}_{16}=11\cdot16+7=183$.

:::def XOR
For bits, $a\oplus b=1$ exactly when $a\ne b$. For bit strings of equal length XOR acts position by position. It is addition modulo $2$ without carries.
:::

XOR is commutative and associative, $a\oplus0=a$, and $a\oplus a=0$. So $(m\oplus k)\oplus k=m$: **the same operation encrypts and decrypts**.

:::fig xor Encrypt a word with a key, bit by bit
Click any key bit to flip it and watch the ciphertext. Then use the same key for a second word and look at the last row.
:::

:::ex Never use a key stream twice
If $c_1=m_1\oplus k$ and $c_2=m_2\oplus k$, then $c_1\oplus c_2=m_1\oplus m_2$. The key has disappeared. An attacker who guesses part of $m_1$ immediately reads the same part of $m_2$.
:::

:::quiz
A function $f:\{0,1\}^{8}\to\{0,1\}^{8}$ is injective. Which statement must be true?
- [ ] $f$ is linear :: Nothing about linearity follows. AES's S-box is a counterexample.
- [x] $f$ is a permutation :: Correct: the sets are finite and have equal size, so injective implies bijective.
- [ ] $f(x)=x$ for some $x$ :: Not necessarily. Many permutations have no fixed point, for example $x\oplus1$.
:::

:::prob
How many keys does an affine cipher $e(x)=ax+b\bmod26$ have, given that $a$ must be invertible modulo $26$?
---
$a$ must share no factor with $26=2\cdot13$. The odd numbers from $1$ to $25$ are 13 in number. Removing $13$ leaves 12. With 26 choices for $b$ the total is $12\cdot26=312$.
:::

:::prob
Prove that a hash function with 256-bit output has some output value with infinitely many preimages, if messages may be arbitrarily long.
---
There are infinitely many messages and only $2^{256}$ outputs. If every output had finitely many preimages, the total number of messages would be a finite sum of finite numbers, hence finite. Contradiction.
:::

# euclid | Divisibility and Euclid's algorithm | Division, gcd, Bézout coefficients and why the algorithm is fast

> The extended Euclidean algorithm finds modular inverses. It is over two thousand years old, and every RSA key generation still runs it.

## Division with remainder

:::def Divisibility
For integers $a,b$ we write $a\mid b$ ("$a$ divides $b$") if $b=ak$ for some integer $k$.
:::

If $d\mid a$ and $d\mid b$ then $d\mid xa+yb$ for all integers $x,y$. This small fact is used in nearly every proof below.

:::thm Division theorem
For integers $a$ and $n>0$ there are unique integers $q,r$ with $a=qn+r$ and $0\le r<n$. We write $r=a\bmod n$.
:::

:::proof
**Existence.** The set $\{a-kn:k\in\mathbb Z,\ a-kn\ge0\}$ is not empty, so it has a smallest element $r=a-qn$. If $r\ge n$ then $r-n=a-(q+1)n\ge0$ would be smaller, a contradiction.

**Uniqueness.** If $qn+r=q'n+r'$ then $r-r'=(q'-q)n$ is a multiple of $n$ with $|r-r'|<n$, so it is $0$.
:::

## The greatest common divisor

$\gcd(a,b)$ is the largest integer dividing both. If $\gcd(a,b)=1$ then $a$ and $b$ are **coprime**.

:::lem The step behind Euclid's algorithm
For $b>0$, $\gcd(a,b)=\gcd(b,\,a\bmod b)$.
:::

:::proof
Write $a=qb+r$. Any common divisor of $a$ and $b$ divides $r=a-qb$. Any common divisor of $b$ and $r$ divides $a=qb+r$. So the two pairs have the same common divisors, and hence the same greatest one.
:::

:::alg Euclid's algorithm
While $b\ne0$, replace $(a,b)$ by $(b,\,a\bmod b)$. When $b=0$, output $a$.
:::

:::ex
$252=1\cdot198+54$, then $198=3\cdot54+36$, then $54=1\cdot36+18$, then $36=2\cdot18+0$. So $\gcd(252,198)=18$.
:::

:::thm It is fast
After any two steps the larger number has been more than halved. So the algorithm makes at most $2\log_2a+1$ steps, a number proportional to the *length* of $a$ in bits.
:::

:::proof
Let $a\ge b$ and $r=a\bmod b$. If $b\le a/2$ then $r<b\le a/2$. If $b>a/2$ then the quotient is $1$ and $r=a-b<a/2$. Either way $r<a/2$, and two steps take the larger number from $a$ to $r$.
:::

The worst case is a pair of consecutive Fibonacci numbers, where every quotient is $1$. For 2048-bit numbers the algorithm needs a few thousand divisions at most. Finding the *factors* of such numbers is believed to be infeasible. Public-key cryptography lives in this gap.

## Bézout and the extended algorithm

:::thm Bézout's identity
For integers $a,b$ not both zero there are integers $s,t$ with $sa+tb=\gcd(a,b)$. Moreover $\gcd(a,b)$ is the smallest positive integer of the form $xa+yb$.
:::

:::proof
Let $d=sa+tb$ be the smallest positive value of $xa+yb$. Divide: $a=qd+r$ with $0\le r<d$. Then $r=a-q(sa+tb)=(1-qs)a+(-qt)b$ also has this form, so $r=0$ by minimality. Hence $d\mid a$, and in the same way $d\mid b$. Any common divisor $c$ of $a$ and $b$ divides $sa+tb=d$, so $c\le d$. Therefore $d=\gcd(a,b)$.
:::

The proof does not say how to find $s$ and $t$. The algorithm does: keep each remainder written as a combination of the original $a$ and $b$.

:::alg Extended Euclid
Keep rows $(r_i,s_i,t_i)$ with $r_i=s_ia+t_ib$. Start with $(a,1,0)$ and $(b,0,1)$. At each step set $q=\lfloor r_{i-1}/r_i\rfloor$ and subtract $q$ times the current row from the previous one. Stop when the remainder is $0$. The row above holds $\gcd(a,b)$, $s$ and $t$.
:::

The invariant $r_i=s_ia+t_ib$ holds for the two starting rows, and subtracting a multiple of one true equation from another gives a true equation. So it holds in every row.

:::fig euclid Extended Euclid, one row at a time
Each row satisfies $r=s\cdot a+t\cdot b$. The rectangle has sides $a$ and $b$ and is filled with the largest squares that fit: the quotients count the squares, and the last square has side $\gcd(a,b)$.
:::

```python
def egcd(a, b):
    r0, s0, t0, r1, s1, t1 = a, 1, 0, b, 0, 1
    while r1:
        q = r0 // r1
        r0, r1 = r1, r0 - q * r1
        s0, s1 = s1, s0 - q * s1
        t0, t1 = t1, t0 - q * t1
    return r0, s0, t0          # gcd, s, t with s*a + t*b == gcd
```

## What Bézout gives you

:::lem Euclid's lemma
If $n\mid ab$ and $\gcd(n,a)=1$, then $n\mid b$. In particular, if a prime $p$ divides $ab$ then $p\mid a$ or $p\mid b$.
:::

:::proof
Write $sn+ta=1$ and multiply by $b$: $snb+tab=b$. Both terms on the left are divisible by $n$. For a prime $p\nmid a$ we have $\gcd(p,a)=1$, because the only positive divisors of $p$ are $1$ and $p$.
:::

:::use
The RSA private exponent is $d=e^{-1}\bmod\varphi(n)$. It is computed with the extended algorithm: from $se+t\varphi(n)=1$ we read $d=s\bmod\varphi(n)$.
:::

:::quiz
Extended Euclid on $(a,b)=(240,46)$ gives $-9\cdot240+47\cdot46=2$. What does this tell you?
- [x] $\gcd(240,46)=2$, so $46$ has no inverse modulo $240$ :: Correct. An inverse exists only when the gcd is 1.
- [ ] $47$ is the inverse of $46$ modulo $240$ :: That would need $47\cdot46$ to leave remainder 1. It leaves 2.
- [ ] $240$ and $46$ are coprime :: Coprime means gcd 1.
:::

:::prob
Use the extended algorithm to find $17^{-1}\bmod3120$.
---
$3120=183\cdot17+9$, $17=1\cdot9+8$, $9=1\cdot8+1$. Working back: $1=9-8=9-(17-9)=2\cdot9-17=2(3120-183\cdot17)-17=2\cdot3120-367\cdot17$. So $17^{-1}\equiv-367\equiv2753\pmod{3120}$. Check: $17\cdot2753=46801=15\cdot3120+1$.
:::

:::prob
Show that $ax+by=c$ has an integer solution if and only if $\gcd(a,b)\mid c$.
---
If $x,y$ is a solution, $d=\gcd(a,b)$ divides $ax+by=c$. Conversely, if $c=dk$, take $sa+tb=d$ and multiply by $k$: $x=sk$, $y=tk$.
:::

# modular | Modular arithmetic | Congruences, inverses, linear equations and fast exponentiation

> Clock arithmetic: after $n-1$ comes $0$. Every public-key algorithm in the course computes in such a finite number system.

## Congruence

:::def Congruence
For $n\ge1$, $a\equiv b\pmod n$ means $n\mid a-b$. Equivalently, $a$ and $b$ leave the same remainder when divided by $n$.
:::

This is an **equivalence relation**: reflexive, symmetric and transitive. (For the last: if $n\mid a-b$ and $n\mid b-c$ then $n$ divides their sum $a-c$.) It splits the integers into $n$ classes, represented by $\mathbb Z_n=\{0,1,\dots,n-1\}$.

:::thm Arithmetic is compatible with congruence
If $a\equiv a'$ and $b\equiv b'\pmod n$, then $a+b\equiv a'+b'$ and $ab\equiv a'b'\pmod n$.
:::

:::proof
Write $a=a'+kn$, $b=b'+ln$. Then $a+b=a'+b'+(k+l)n$, and $ab=a'b'+(a'l+b'k+kln)n$.
:::

So you may **reduce at any point** in a calculation. This keeps numbers small: to multiply a hundred 2048-bit numbers modulo $n$, no intermediate result ever needs more than 4096 bits.

:::trap Division is not allowed in general
$2\cdot3\equiv2\cdot8\pmod{10}$, but $3\not\equiv8$. You can cancel a factor only if it is invertible, that is, coprime to $n$.
:::

:::trap Negative numbers in code
In Python, `-3 % 26` is `23`. In C, Java and JavaScript it is `-3`. When porting a cipher, add $n$ before reducing.
:::

## Inverses

:::thm When does $a^{-1}$ exist?
There is an $x$ with $ax\equiv1\pmod n$ if and only if $\gcd(a,n)=1$. It is then unique modulo $n$.
:::

:::proof
If $\gcd(a,n)=1$, Bézout gives $sa+tn=1$, so $sa\equiv1$. Conversely, if $ax=1+kn$, any common divisor of $a$ and $n$ divides $ax-kn=1$. Uniqueness: if $ax\equiv ay\equiv1$ then $x\equiv x(ay)=(xa)y\equiv y$.
:::

The set of invertible elements is written $\mathbb Z_n^*$. For a prime $p$, $\mathbb Z_p^*=\{1,\dots,p-1\}$.

:::fig clock The map $x\mapsto ax+b$ on a clock with $n$ hours
Arrows show where each $x$ goes. When $\gcd(a,n)=1$ every point receives exactly one arrow, so the map is a permutation and can be undone. Otherwise several inputs collide.
:::

:::thm Linear congruences
Let $d=\gcd(a,n)$. The congruence $ax\equiv b\pmod n$ has no solution if $d\nmid b$, and exactly $d$ solutions modulo $n$ if $d\mid b$.
:::

:::proof
$ax\equiv b$ means $ax+ny=b$ for some $y$, which is solvable exactly when $d\mid b$. In that case divide by $d$: $\frac adx\equiv\frac bd\pmod{\frac nd}$, where $\frac ad$ is now invertible. So $x$ is unique modulo $\frac nd$, which gives $d$ values modulo $n$: $x_0,\ x_0+\frac nd,\ \dots,\ x_0+(d-1)\frac nd$.
:::

:::ex Breaking an affine cipher
Suppose $e(x)=ax+b\bmod26$ and we guess that E ($4$) became R ($17$) and T ($19$) became K ($10$). Subtract $4a+b\equiv17$ from $19a+b\equiv10$: $15a\equiv-7\equiv19\pmod{26}$. Since $15\cdot7=105\equiv1$, $15^{-1}=7$ and $a\equiv133\equiv3$. Then $b\equiv17-12=5$. The key is $(3,5)$. Two known letters are enough.
:::

## Fast exponentiation

Computing $a^e\bmod n$ by multiplying $e$ times is impossible when $e$ has 2048 bits. Read the exponent in binary instead.

:::alg Square and multiply (left to right)
Let $e=(e_{k-1}\dots e_1e_0)_2$. Start with $z=1$. For each bit from the left: set $z\leftarrow z^2\bmod n$, and if the bit is $1$ also set $z\leftarrow z\cdot a\bmod n$. Output $z$.
:::

:::thm Correctness and cost
After processing the leading bits that form the number $j$, $z\equiv a^j\pmod n$. The algorithm uses at most $2k$ multiplications for a $k$-bit exponent.
:::

:::proof
Induction on the number of bits. Before any bit, $j=0$ and $z=1$. Reading a new bit $c$ changes $j$ to $2j+c$, and the algorithm changes $z$ to $z^2a^c\equiv a^{2j+c}$. Each bit costs one squaring and at most one multiplication.
:::

:::ex
$7^{13}\bmod11$, with $13=1101_2$. Bit 1: $z=1^2\cdot7=7$. Bit 1: $z=49\cdot7\equiv5\cdot7\equiv2$. Bit 0: $z=4$. Bit 1: $z=16\cdot7\equiv5\cdot7\equiv2$. So $7^{13}\equiv2$.
:::

:::fig sqm Square and multiply, bit by bit
Compare the number of multiplications used with the exponent itself.
:::

:::use A leak you will meet again
The multiply step happens only for $1$-bits of the exponent. If an attacker can measure time or power use, the pattern reveals the private key. Real implementations do the same work for every bit.
:::

:::quiz
How many solutions does $6x\equiv9\pmod{15}$ have modulo $15$?
- [ ] One :: $\gcd(6,15)=3$ is not 1, so 6 is not invertible.
- [x] Three :: Correct: $\gcd(6,15)=3$ divides $9$. The solutions are $4$, $9$ and $14$.
- [ ] None :: That would happen if $3$ did not divide $9$.
:::

:::prob
Decrypt the affine cipher with key $(a,b)=(3,5)$: find the formula for $d(y)$ and decrypt the letter Q ($16$).
---
$3^{-1}\bmod26=9$ because $27\equiv1$. So $d(y)=9(y-5)\bmod26=9y-45\equiv9y+7$. For $y=16$: $144+7=151\equiv151-130=21$, the letter V. Check: $3\cdot21+5=68\equiv16$.
:::

:::prob
A decimal number is divisible by $9$ exactly when the sum of its digits is. Prove it with congruences.
---
$10\equiv1\pmod9$, so $10^i\equiv1$ and $\sum_id_i10^i\equiv\sum_id_i\pmod9$. The number and its digit sum leave the same remainder.
:::

# primes | Primes, Euler's theorem and the CRT | Unique factorisation, Fermat, Euler's totient, the Chinese remainder theorem, why RSA decrypts

> Exponents live in a different clock from the numbers themselves: modulo $\varphi(n)$ instead of $n$. That one sentence is the core of RSA.

## Unique factorisation

:::thm Fundamental theorem of arithmetic
Every integer $n>1$ is a product of primes, and the product is unique up to the order of the factors.
:::

:::proof
**Existence** by strong induction: if $n$ is prime we are done. Otherwise $n=ab$ with $1<a,b<n$, and both are products of primes.

**Uniqueness.** Suppose $p_1\cdots p_r=q_1\cdots q_s$. By Euclid's lemma $p_1$ divides some $q_j$, and since both are prime, $p_1=q_j$. Cancel it and repeat with the shorter products.
:::

:::thm Euclid
There are infinitely many primes.
:::

:::proof
Suppose $p_1,\dots,p_k$ were all of them. Let $N=p_1\cdots p_k+1$. Some prime divides $N$, but no $p_i$ does, because each leaves remainder $1$. Contradiction.
:::

## Euler's totient

:::def Euler's $\varphi$
$\varphi(n)$ is the number of integers in $\{1,\dots,n\}$ coprime to $n$. So $\varphi(n)=|\mathbb Z_n^*|$ for $n\geq2$.
:::

- For a prime $p$: $\varphi(p)=p-1$.
- For a prime power: $\varphi(p^k)=p^k-p^{k-1}$, removing the multiples of $p$.
- For coprime $m,n$: $\varphi(mn)=\varphi(m)\varphi(n)$. This follows from the Chinese remainder theorem below.

Together: $\varphi(n)=n\prod_{p\mid n}\left(1-\frac1p\right)$. For example $\varphi(60)=60\cdot\frac12\cdot\frac23\cdot\frac45=16$. For $n=pq$ with distinct primes, $\varphi(n)=(p-1)(q-1)$.

:::thm Euler's theorem
If $\gcd(a,n)=1$ then $a^{\varphi(n)}\equiv1\pmod n$. For a prime $p\nmid a$ this is **Fermat's little theorem**, $a^{p-1}\equiv1\pmod p$.
:::

:::proof
Let $x_1,\dots,x_m$ be the elements of $\mathbb Z_n^*$, $m=\varphi(n)$. Multiplication by $a$ maps $\mathbb Z_n^*$ to itself and is injective because $a$ is invertible. So $ax_1,\dots,ax_m$ is the same list in another order. Multiply everything:
$$a^m\,x_1\cdots x_m\equiv x_1\cdots x_m\pmod n .$$
The product $x_1\cdots x_m$ is invertible. Cancel it.
:::

:::cor Exponents can be reduced
If $\gcd(a,n)=1$ and $e\equiv f\pmod{\varphi(n)}$, then $a^e\equiv a^f\pmod n$.
:::

:::trap
Reducing the exponent modulo $n$ instead of modulo $\varphi(n)$. For example $2^{7}\bmod7$ is $2$, not $2^0=1$.
:::

## The Chinese remainder theorem

:::thm CRT
Let $m,n$ be coprime. For any $a,b$ the system $x\equiv a\pmod m$, $x\equiv b\pmod n$ has exactly one solution modulo $mn$.
:::

:::proof
**Existence.** Bézout gives $sm+tn=1$. Then $tn\equiv1\pmod m$ and $sm\equiv1\pmod n$, so $x=a\,tn+b\,sm$ satisfies both.

**Uniqueness.** If $x,y$ are both solutions then $m\mid x-y$ and $n\mid x-y$. Write $x-y=mk$. Since $n\mid mk$ and $\gcd(m,n)=1$, Euclid's lemma gives $n\mid k$, so $mn\mid x-y$.
:::

So $x\mapsto(x\bmod m,\,x\bmod n)$ is a bijection $\mathbb Z_{mn}\to\mathbb Z_m\times\mathbb Z_n$, and it respects addition and multiplication. Computing modulo $mn$ is the same as computing modulo $m$ and modulo $n$ separately. An element is invertible modulo $mn$ exactly when both parts are, which proves $\varphi(mn)=\varphi(m)\varphi(n)$.

:::fig crt Walking diagonally through a grid
Row is $x\bmod m$, column is $x\bmod n$. Counting up from $0$ moves one step down and one step right, wrapping round. With coprime moduli the walk visits every cell once. Try a pair that is not coprime.
:::

:::ex Three congruences
$x\equiv2\ (3)$, $x\equiv3\ (5)$, $x\equiv2\ (7)$. Combine the first two: numbers $\equiv3\pmod5$ are $3,8,13,\dots$ and $8\equiv2\pmod3$, so $x\equiv8\pmod{15}$. Then $8,23,\dots$ and $23\equiv2\pmod7$. So $x\equiv23\pmod{105}$.
:::

## Why RSA decryption works

:::thm RSA correctness
Let $n=pq$ with distinct primes, and $ed\equiv1\pmod{\varphi(n)}$. Then $m^{ed}\equiv m\pmod n$ for **every** integer $m$.
:::

:::proof
By the CRT it is enough to check modulo $p$ and modulo $q$. Modulo $p$: if $p\mid m$ both sides are $0$. Otherwise write $ed=1+k(p-1)(q-1)$. By Fermat, $m^{ed}=m\cdot(m^{p-1})^{k(q-1)}\equiv m$. The same argument works modulo $q$.
:::

Euler's theorem alone would only cover $m$ coprime to $n$. The CRT removes that restriction. It also makes decryption about four times faster in practice: compute modulo $p$ and $q$ with numbers of half the length, then combine.

:::quiz
What is $5^{402}\bmod11$?
- [ ] $5$ :: $402\bmod10=2$, not 1.
- [x] $3$ :: Correct: $5^{10}\equiv1$, so $5^{402}\equiv5^2=25\equiv3$.
- [ ] $4$ :: Reduce the exponent modulo $10$, not modulo $11$.
:::

:::prob
Compute $3^{1000}\bmod77$ with the CRT.
---
Modulo $7$: $3^6\equiv1$ and $1000\equiv4\pmod6$, so $3^{1000}\equiv81\equiv4$. Modulo $11$: $3^{10}\equiv1$ and $1000\equiv0\pmod{10}$, so $3^{1000}\equiv1$. Numbers $\equiv1\pmod{11}$: $1,12,23,34,45,56,67$. Of these $67\equiv4\pmod7$. Answer: $67$.
:::

:::prob
Show that anyone who knows $n=pq$ and $\varphi(n)$ can factor $n$ at once.
---
$\varphi(n)=(p-1)(q-1)=n-(p+q)+1$, so $p+q=n+1-\varphi(n)=:S$. Then $p,q$ are the roots of $x^2-Sx+n=0$, that is $\frac{S\pm\sqrt{S^2-4n}}2$. So computing $\varphi(n)$ is as hard as factoring $n$.
:::

# groups | Groups and discrete logarithms | Orders, Lagrange's theorem, generators, Diffie–Hellman, quadratic residues

> A group is a set with one operation that can always be undone. Diffie–Hellman works in any group where exponentiation is easy and its inverse is hard.

## Definition and examples

:::def Group
A **group** is a set $G$ with an operation $\cdot$ such that: the operation is associative; there is an identity $e$ with $eg=ge=g$; every $g$ has an inverse $g^{-1}$ with $gg^{-1}=g^{-1}g=e$. If also $gh=hg$ for all $g,h$ the group is **abelian**. The **order** $|G|$ is the number of elements.
:::

| Group | Operation | Identity | Order |
| --- | --- | --- | --- |
| $\mathbb Z_n$ | addition mod $n$ | $0$ | $n$ |
| $\mathbb Z_n^*$ | multiplication mod $n$ | $1$ | $\varphi(n)$ |
| $\{0,1\}^k$ | XOR | $0\dots0$ | $2^k$ |
| Permutations of $k$ objects | composition | do nothing | $k!$ |

The last group is not abelian for $k\ge3$: doing two shuffles in the other order usually gives a different result.

## Order of an element

:::def Order, generated subgroup
In a finite group the **order** of $g$, $\operatorname{ord}(g)$, is the smallest $k\ge1$ with $g^k=e$. The powers $\langle g\rangle=\{e,g,\dots,g^{k-1}\}$ form a subgroup with exactly $k$ elements.
:::

:::lem
$g^m=e$ if and only if $\operatorname{ord}(g)\mid m$.
:::

:::proof
Let $k=\operatorname{ord}(g)$ and $m=qk+r$ with $0\le r<k$. Then $g^m=(g^k)^qg^r=g^r$. This is $e$ exactly when $r=0$, because $k$ is the smallest positive exponent.
:::

:::thm Lagrange
If $H$ is a subgroup of a finite group $G$, then $|H|$ divides $|G|$. In particular $\operatorname{ord}(g)\mid|G|$, so $g^{|G|}=e$ for every $g$.
:::

:::proof
For $g\in G$ let $gH=\{gh:h\in H\}$. The map $h\mapsto gh$ is injective, so $|gH|=|H|$. Two such sets are equal or disjoint: if $gh=g'h'$ then $g=g'h'h^{-1}$, so $gH\subseteq g'H$, and by symmetry they are equal. Every $g$ lies in $gH$. So $G$ is cut into pieces of size $|H|$.
:::

With $G=\mathbb Z_n^*$ this is Euler's theorem again, now as a special case of a fact about all finite groups.

## Cyclic groups and generators

$G$ is **cyclic** if $G=\langle g\rangle$ for some **generator** $g$.

:::prop Testing a generator
Let $|G|=N$. Then $g$ generates $G$ if and only if $g^{N/q}\ne e$ for every prime $q\mid N$.
:::

:::proof
$\operatorname{ord}(g)$ divides $N$. If it is smaller than $N$, then $N/\operatorname{ord}(g)$ has a prime factor $q$, so $\operatorname{ord}(g)\mid N/q$ and $g^{N/q}=e$. The other direction is clear.
:::

:::lem Few roots
A nonzero polynomial of degree $d$ over $\mathbb Z_p$, $p$ prime, has at most $d$ roots in $\mathbb Z_p$.
:::

:::proof
Induction on $d$. If $c$ is a root, division gives $f(x)=(x-c)g(x)$ with $\deg g=d-1$. Another root $c'$ satisfies $(c'-c)g(c')\equiv0$, and since $p$ is prime and $c'\neq c$, $g(c')\equiv0$. By induction $g$ has at most $d-1$ roots.
:::

:::thm $\mathbb Z_p^*$ is cyclic
For every prime $p$ the group $\mathbb Z_p^*$ has a generator. In fact it has $\varphi(p-1)$ of them.
:::

:::proof
For $d\mid p-1$ let $\psi(d)$ be the number of elements of order $d$. If some $a$ has order $d$, then $1,a,\dots,a^{d-1}$ are $d$ different roots of $x^d-1$, so they are *all* its roots. Every element of order $d$ is a root, hence a power $a^i$, and $a^i$ has order $d$ exactly when $\gcd(i,d)=1$. So $\psi(d)$ is either $0$ or $\varphi(d)$.

Every element has some order dividing $p-1$, so $\sum_{d\mid p-1}\psi(d)=p-1$. Also $\sum_{d\mid N}\varphi(d)=N$ for every $N$: sort the fractions $\frac1N,\dots,\frac NN$ by their denominator $d$ in lowest terms, and there are $\varphi(d)$ of each. With $N=p-1$ the two sums agree, so $\psi(d)=\varphi(d)$ for every $d$. In particular $\psi(p-1)=\varphi(p-1)\ge1$.
:::

:::fig cyclic Powers of $g$ modulo a prime
Each arrow multiplies by $g$. A generator visits every point. Other elements close up early, and the length of the loop always divides $p-1$.
:::

## The discrete logarithm problem

:::def Discrete logarithm
In a cyclic group $\langle g\rangle$ of order $N$, the discrete logarithm of $h$ is the $x\in\{0,\dots,N-1\}$ with $g^x=h$.
:::

Computing $g^x$ takes about $2\log_2N$ multiplications. For well-chosen groups, no efficient method is known for the reverse direction.

**Diffie–Hellman key exchange.** Public: a group and a generator $g$. Alice picks a secret $a$ and sends $A=g^a$. Bob picks a secret $b$ and sends $B=g^b$. Both compute $K=B^a=A^b=g^{ab}$. An eavesdropper sees $g,A,B$ and must find $g^{ab}$.

:::fig dh Diffie–Hellman with small numbers
Move the two secrets. Eve sees only the values in the middle and has to search. The table compares her work with the work of Alice and Bob as the prime grows.
:::

:::alg Baby-step giant-step
To solve $g^x=h$ in a group of order $N$, let $m=\lceil\sqrt N\rceil$ and write $x=im+j$ with $0\le i,j<m$. Then $g^j=h\,(g^{-m})^i$. Store all $g^j$ ("baby steps") in a table. Then try $i=0,1,\dots$ ("giant steps") until $h(g^{-m})^i$ is in the table.
:::

This needs about $2\sqrt N$ operations instead of $N$. So a group must have order at least about $2^{256}$ for 128-bit security, even if no better attack exists. In $\mathbb Z_p^*$ there *are* better attacks (index calculus), which is why $p$ needs 3072 bits for the same level.

:::trap Diffie–Hellman alone does not tell you who you are talking to
Mallory, in the middle, can run one exchange with Alice and another with Bob. Signatures and certificates exist to stop this.
:::

## Quadratic residues

:::def Legendre symbol
For an odd prime $p$ and $p\nmid a$, $\left(\frac ap\right)=1$ if $a\equiv x^2\pmod p$ for some $x$ and $-1$ otherwise. If $p\mid a$ the symbol is $0$.
:::

:::thm Euler's criterion
$a^{(p-1)/2}\equiv\left(\frac ap\right)\pmod p$.
:::

:::proof
The case $p\mid a$ is clear. Otherwise write $a=g^k$ with $g$ a generator. Then $a^{(p-1)/2}=g^{k(p-1)/2}$. This is $1$ exactly when $(p-1)\mid k(p-1)/2$, that is, when $k$ is even, that is, when $a$ is a square. If $k$ is odd, the value is not $1$ but its square is $1$, so it is $-1$, the only other root of $x^2-1$.
:::

The **Jacobi symbol** extends this to odd $n=p_1^{e_1}\cdots p_r^{e_r}$ by $\left(\frac an\right)=\prod_i\left(\frac a{p_i}\right)^{e_i}$. It can be computed *without* factoring $n$, using these rules for odd coprime $m,n>0$:
$$\Big(\frac2n\Big)=(-1)^{(n^2-1)/8},\qquad\Big(\frac mn\Big)=\Big(\frac nm\Big)(-1)^{\frac{m-1}2\cdot\frac{n-1}2} .$$

:::use
The Solovay–Strassen primality test (chapter 7) compares the two sides of Euler's criterion. For composite $n$ they usually differ.
:::

:::quiz
$|G|=30$. Which of these cannot be the order of an element?
- [ ] $15$ :: 15 divides 30, so Lagrange allows it.
- [x] $12$ :: Correct: 12 does not divide 30.
- [ ] $1$ :: The identity always has order 1.
:::

:::prob
Solve $5^x\equiv3\pmod{23}$ with baby-step giant-step.
---
$5$ generates $\mathbb Z_{23}^*$, so $N=22$ and $m=5$. Baby steps $5^0,\dots,5^4$: $1,5,2,10,4$. $5^5\equiv20$ and $20^{-1}\equiv15$ because $300=13\cdot23+1$. Giant steps: $3$; $3\cdot15=45\equiv22$; $22\cdot15=330\equiv8$; $8\cdot15=120\equiv5$. The value $5$ is baby step $j=1$, found at $i=3$. So $x=3\cdot5+1=16$. Check: $5^{16}\equiv3$.
:::

:::prob
Let $p=2q+1$ with $p,q$ both prime (a "safe prime"). What orders can elements of $\mathbb Z_p^*$ have? Why is this useful?
---
Orders divide $2q$: they are $1,2,q,2q$. Only $1$ and $p-1$ have order $1$ or $2$. Every other element generates a subgroup of order at least $q$, so there are no small subgroups that would let an attacker solve the discrete logarithm piece by piece (the Pohlig–Hellman method).
:::

# fields | Finite fields and polynomials | Rings, fields, irreducible polynomials, GF(2⁸) and the arithmetic of AES

> AES treats a byte as a polynomial. Adding is XOR, multiplying is polynomial multiplication modulo a fixed polynomial of degree 8, and every nonzero byte has an inverse.

## Rings and fields

:::def Ring and field
A **commutative ring** has addition and multiplication, where addition forms an abelian group, multiplication is associative and commutative with identity $1$, and $a(b+c)=ab+ac$. A **field** is a commutative ring with $1\ne0$ in which every nonzero element has a multiplicative inverse.
:::

:::thm
$\mathbb Z_n$ is a field if and only if $n$ is prime.
:::

:::proof
If $n$ is prime, every $a\in\{1,\dots,n-1\}$ is coprime to $n$ and so invertible. If $n=ab$ with $1<a,b<n$, then $ab\equiv0$. If $a$ had an inverse, multiplying by it would give $b\equiv0$, which is false.
:::

So $\mathbb Z_{256}$ is *not* a field: even bytes have no inverse modulo 256. A field with 256 elements exists, but it needs a different multiplication.

## Polynomials over GF(2)

$\mathrm{GF}(2)=\{0,1\}$ with addition XOR and multiplication AND. A polynomial over $\mathrm{GF}(2)$ is a string of bits: $x^6+x^4+x^2+x+1$ is $01010111=\mathtt{57}$ in hex.

- **Adding** polynomials adds coefficients modulo 2, which is XOR. Subtraction is the same operation.
- **Multiplying** by $x$ shifts the bits one place left.
- **Division with remainder** works exactly as for integers, with degree in place of size.

:::def Irreducible polynomial
A polynomial of degree at least $1$ is **irreducible** if it is not a product of two polynomials of smaller positive degree. Irreducible polynomials play the role of primes.
:::

:::thm Building a field with $2^n$ elements
Let $f$ be irreducible over $\mathrm{GF}(2)$ of degree $n$. The polynomials of degree less than $n$, with addition and with multiplication modulo $f$, form a field with $2^n$ elements, written $\mathrm{GF}(2^n)$.
:::

:::proof
The ring laws are inherited from polynomials. For the inverse of $a\ne0$: the greatest common divisor of $a$ and $f$ divides $f$, so it is $1$ or $f$. It cannot be $f$ because $\deg a<\deg f$. The extended Euclidean algorithm for polynomials then gives $s,t$ with $sa+tf=1$, so $s\equiv a^{-1}\pmod f$.
:::

This is the same proof as for $\mathbb Z_p$, with polynomials instead of integers.

:::ex The field with 8 elements
Take $f=x^3+x+1$, so $x^3=x+1$. The powers of $x$ run through every nonzero element: $x^1=x$, $x^2=x^2$, $x^3=x+1$, $x^4=x^2+x$, $x^5=x^2+x+1$, $x^6=x^2+1$, $x^7=1$. As bits: $010,100,011,110,111,101,001$. To multiply two elements, add their exponents modulo $7$.
:::

## The AES field

AES uses $f=x^8+x^4+x^3+x+1$, written $\mathtt{11b}$ in hex.

:::alg Multiplying two bytes
To compute $a\cdot b$: start with result $0$. For each bit of $b$ from the lowest: if the bit is $1$, XOR the current $a$ into the result. Then double $a$: shift left by one, and if a ninth bit appears, XOR with $\mathtt{11b}$.
:::

The doubling step is called `xtime`. It is correct because $x^8\equiv x^4+x^3+x+1$ modulo $f$.

:::fig gf Multiply two bytes in the AES field
Each row handles one bit of $b$. Blue rows are added into the result. The example $\mathtt{57}\cdot\mathtt{83}=\mathtt{c1}$ is the one in the AES standard.
:::

:::use Three of the four AES steps
**SubBytes** replaces each byte by its inverse in this field (with $0\mapsto0$), followed by a fixed affine map on bits. For instance the inverse of $\mathtt{53}$ is $\mathtt{ca}$, and the S-box sends $\mathtt{53}$ to $\mathtt{ed}$. **MixColumns** multiplies each column by a fixed $4\times4$ matrix with entries $\mathtt{01},\mathtt{02},\mathtt{03}$. **AddRoundKey** is addition in the field, which is XOR.
:::

By Lagrange, the 255 nonzero elements satisfy $a^{255}=1$, so $a^{-1}=a^{254}$. Implementations that must run in constant time use this formula.

:::trap
Adding with carries. $\mathtt{57}+\mathtt{83}$ in this field is $\mathtt{57}\oplus\mathtt{83}=\mathtt{d4}$, not $\mathtt{da}$.
:::

:::quiz
What is $\mathtt{80}\cdot\mathtt{02}$ in the AES field?
- [ ] $\mathtt{00}$ :: The top bit does not disappear. It is reduced modulo $f$.
- [x] $\mathtt{1b}$ :: Correct: shifting gives $\mathtt{100}$, and $\mathtt{100}\oplus\mathtt{11b}=\mathtt{1b}$.
- [ ] $\mathtt{100}$ :: Results must fit in 8 bits. XOR with $\mathtt{11b}$.
:::

:::prob
In $\mathrm{GF}(2^3)$ with $x^3=x+1$, find the inverse of $x+1$ in two ways.
---
**Table:** $x+1=x^3$, so its inverse is $x^{7-3}=x^4=x^2+x$. **Direct check:** $(x+1)(x^2+x)=x^3+x^2+x^2+x=x^3+x=(x+1)+x=1$.
:::

:::prob
Show that $x^2+1$ is reducible over $\mathrm{GF}(2)$ but $x^2+x+1$ is not. What field does the second give?
---
$(x+1)^2=x^2+2x+1=x^2+1$ modulo 2. A quadratic that factors must have a root. For $x^2+x+1$, the value at $0$ is $1$ and at $1$ is $3\equiv1$, so there is no root and it is irreducible. It gives $\mathrm{GF}(4)=\{0,1,x,x+1\}$ with $x\cdot(x+1)=1$.
:::

# primality | Primality testing and factoring | Fermat and Miller–Rabin tests, Pollard's methods, difference of squares

> Deciding *whether* a 2048-bit number is prime takes well under a second. Finding the factors of a composite one is infeasible with known methods. RSA depends on both facts.

## How common are primes?

:::thm Prime number theorem
The number of primes up to $N$ satisfies $\pi(N)\sim\dfrac N{\ln N}$. So a random integer near $N$ is prime with probability about $1/\ln N$.
:::

For a random 1024-bit number, $\ln2^{1024}\approx710$. Testing only odd numbers, about one in $355$ is prime. So the way to generate a prime is simple: pick random odd numbers and test each until one passes. By the geometric distribution (chapter 8) this takes about 355 tries on average.

**Trial division** up to $\sqrt n$ finds a factor if there is one, but for a $k$-bit number that is up to $2^{k/2}$ divisions, exponential in the length.

## The Fermat test and its flaw

If $n$ is prime then $a^{n-1}\equiv1\pmod n$ for all $a$ not divisible by $n$. So if $a^{n-1}\not\equiv1$ for some such $a$, then $n$ is certainly composite, and $a$ is a **witness**.

:::prop
If at least one $a$ coprime to $n$ is a witness, then at least half of the elements of $\mathbb Z_n^*$ are witnesses.
:::

:::proof
The non-witnesses $\{a\in\mathbb Z_n^*:a^{n-1}\equiv1\}$ form a subgroup: products and inverses of non-witnesses are non-witnesses. It is not the whole group, so by Lagrange its size is at most $\frac12|\mathbb Z_n^*|$.
:::

But some composite numbers have *no* coprime witness. These are the **Carmichael numbers**, the smallest being $561=3\cdot11\cdot17$. The reason: $560$ is divisible by $2$, $10$ and $16$, so $a^{560}\equiv1$ modulo each prime factor.

## Miller–Rabin

:::lem Square roots of 1
If $p$ is an odd prime and $x^2\equiv1\pmod p$, then $x\equiv\pm1\pmod p$.
:::

:::proof
$p\mid(x-1)(x+1)$, so by Euclid's lemma $p\mid x-1$ or $p\mid x+1$.
:::

:::alg Miller–Rabin test of an odd $n>2$ with base $a$
Write $n-1=2^s m$ with $m$ odd. Compute $b_0=a^m$, $b_1=b_0^2$, $b_2=b_1^2$, and so on up to $b_{s-1}$, all modulo $n$. If $b_0\equiv1$ or some $b_i\equiv-1$, answer "probably prime". Otherwise answer "composite".
:::

:::thm
A prime always passes. If $n$ is an odd composite number, at most one quarter of the bases $a\in\{1,\dots,n-1\}$ pass.
:::

:::proof First statement
Let $n$ be prime. By Fermat $b_s=a^{n-1}\equiv1$. Look at the first $i$ with $b_i\equiv1$. If $i=0$ the test passes. Otherwise $b_{i-1}$ is a square root of $1$ that is not $1$, so by the lemma it is $-1$, and the test passes. The bound of one quarter for composites is due to Rabin and Monier. Its proof uses the CRT and counts the bases carefully.
:::

:::ex Catching a Carmichael number
$n=561$: $560=2^4\cdot35$. With $a=2$: $2^{35}\equiv263$, then $263^2\equiv166$, $166^2\equiv67$, and $67^2\equiv1$. No $-1$ appeared, so $561$ is composite. Moreover $67$ is a square root of $1$ other than $\pm1$, so $\gcd(67-1,561)=33$ is a factor.
:::

:::fig mr Which bases expose a composite number?
Every square is one base $a$. Red bases prove that $n$ is composite, pale ones are fooled. Compare $561$ with a prime such as $569$, and switch between the two tests.
:::

With $k$ independent random bases a composite number survives with probability at most $4^{-k}$. For $k=40$ this is about $10^{-24}$.

:::trap A subtle point about the error
"At most $4^{-k}$" is the probability that the test passes *given that $n$ is composite*. The probability that $n$ is composite *given that the test passed* also depends on how rare primes are (Bayes' theorem). For large random numbers it is in fact even smaller, but the two are not the same quantity.
:::

The **Solovay–Strassen** test checks $a^{(n-1)/2}\equiv\left(\frac an\right)\pmod n$ using the Jacobi symbol. It errs on composites with probability at most $\frac12$ per base. The AKS algorithm (2002) decides primality in polynomial time with no error, but it is too slow to be used.

## Factoring

:::thm Two square roots give a factor
If $x^2\equiv y^2\pmod n$ and $x\not\equiv\pm y\pmod n$, then $\gcd(x-y,n)$ is a non-trivial factor of $n$.
:::

:::proof
$n\mid(x-y)(x+y)$. If $\gcd(x-y,n)=1$, Euclid's lemma would give $n\mid x+y$, which is excluded. If $\gcd(x-y,n)=n$ then $x\equiv y$, also excluded.
:::

**Fermat's method** looks for $x^2-n=y^2$ starting at $x=\lceil\sqrt n\rceil$. For $n=5959$: $78^2-n=125$, $79^2-n=282$, $80^2-n=441=21^2$. So $n=(80-21)(80+21)=59\cdot101$. This is fast when the factors are close together, so RSA primes must not be.

**Pollard's $p-1$ method.** If $p-1$ divides $M=B!$, then $a^M\equiv1\pmod p$, so $p\mid\gcd(a^M-1,n)$. It works when $p-1$ has only small prime factors.

**Pollard's rho method.** Iterate $x_{i+1}=x_i^2+1\bmod n$. Modulo the unknown factor $p$ the sequence behaves like a random one, so by the birthday bound it repeats after about $\sqrt p$ steps. When $x_i\equiv x_j\pmod p$ but not modulo $n$, $\gcd(x_i-x_j,n)$ reveals $p$. Floyd's trick compares $x_i$ with $x_{2i}$, so nothing needs to be stored.

:::fig rho Why it is called rho
The sequence modulo the hidden factor $p$ has a tail and then a loop, the shape of the letter ρ. The slow and the fast pointer must meet inside the loop.
:::

**Sieve methods** (quadratic sieve, number field sieve) build many relations $x_i^2\equiv(\text{product of small primes})\pmod n$ and use linear algebra over $\mathrm{GF}(2)$ to combine them into $x^2\equiv y^2$. As of December 2026 the largest RSA challenge number factored in public is [RSA-896](https://postquantum.com/security-pqc/rsa-896-factored-claude-gpus/), with 896 bits, in September 2026. The 829-bit RSA-250 had held the record since February 2020. All of these used the number field sieve. A 2048-bit modulus is still far out of reach.

| Method | Approximate cost | Best when |
| --- | --- | --- |
| Trial division | $p$ | the smallest factor $p$ is tiny |
| Pollard rho | $\sqrt p$ | $p$ up to about 20 digits |
| Pollard $p-1$ | largest prime factor of $p-1$ | $p-1$ is smooth |
| Quadratic sieve | $e^{\sqrt{\ln n\ln\ln n}}$ | $n$ up to about 100 digits |
| Number field sieve | $e^{1.92(\ln n)^{1/3}(\ln\ln n)^{2/3}}$ | larger $n$ |

:::quiz
A number $n$ passes Miller–Rabin with base $2$. What can you conclude?
- [ ] $n$ is prime :: Some composites pass for base 2, for example $2047=23\cdot89$.
- [x] Nothing for certain, but with random bases a few more passes make compositeness extremely unlikely :: Correct. Failing is a proof of compositeness, passing is only evidence of primality.
- [ ] $n$ is composite :: Primes always pass.
:::

:::prob
Use Pollard's $p-1$ method with $a=2$ to factor $n=1403$.
---
Compute $2^{k!}$ step by step: $2^{1}=2$; $2^{2!}=4$; $2^{3!}=64$; $2^{4!}=64^4\bmod1403$. Now $64^2=4096\equiv1290$ and $1290^2=1\,664\,100\equiv142$. Then $142^5\bmod1403=794$ gives $2^{5!}$. $\gcd(794-1,1403)=\gcd(793,1403)=61$. So $1403=61\cdot23$. It worked because $61-1=60$ divides $5!=120$.
:::

:::prob
Explain why finding a square root modulo $n=pq$ is as hard as factoring $n$.
---
Suppose a device returns some square root $y$ of any square modulo $n$. Pick a random $x$ and give it $x^2$. By the CRT, $x^2$ has four square roots, and the device cannot know which one you started from. With probability $\frac12$ it returns $y\not\equiv\pm x$, and then $\gcd(x-y,n)$ is a factor. After a few tries you have factored $n$.
:::

# probability | Probability and the birthday bound | Independence, Bayes, uniform keys, collisions, negligible probabilities

> "Secure" always means "an attacker succeeds with very small probability". This chapter gives the exact tools for such statements.

## Basics

A finite probability space assigns to each outcome $\omega\in\Omega$ a probability $P(\omega)\ge0$, with total $1$. For events, $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$ when $P(B)>0$. Events are **independent** if $P(A\cap B)=P(A)P(B)$, equivalently $P(A\mid B)=P(A)$.

$$\text{Bayes:}\quad P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)},\qquad\text{total probability:}\quad P(B)=\sum_iP(B\mid A_i)P(A_i).$$

:::prop Union bound
$P(A_1\cup\dots\cup A_k)\le\sum_iP(A_i)$, whether or not the events are independent.
:::

:::ex Why intrusion alarms are mostly false
One event in $100\,000$ is an attack. The detector catches $99\%$ of attacks and raises a false alarm on $0.1\%$ of normal events. Given an alarm,
$$P(\text{attack}\mid\text{alarm})=\frac{0.99\cdot10^{-5}}{0.99\cdot10^{-5}+0.001\cdot0.99999}\approx0.0098 .$$
Fewer than one alarm in a hundred is real. This **base-rate fallacy** is the central difficulty of intrusion detection.
:::

:::prop Waiting time
If each independent trial succeeds with probability $p$, the expected number of trials until the first success is $1/p$.
:::

:::proof
Let $E$ be the expected number. One trial is always used, and with probability $1-p$ we start again: $E=1+(1-p)E$, so $E=1/p$.
:::

## The uniform distribution hides everything

:::thm XOR with a uniform key
Let $M$ be any random variable on $\{0,1\}^n$ and let $K$ be uniform on $\{0,1\}^n$ and independent of $M$. Then $C=M\oplus K$ is uniform and independent of $M$.
:::

:::proof
For all $m,c$: $P(C=c\mid M=m)=P(K=m\oplus c\mid M=m)=P(K=m\oplus c)=2^{-n}$. This does not depend on $m$. So $P(C=c)=\sum_mP(M=m)2^{-n}=2^{-n}$, and $C$ is independent of $M$.
:::

This is the whole security proof of the one-time pad. It works in any finite group: multiplying by a uniform group element gives a uniform element.

:::trap
Uniform on *what*? If $K$ is a random byte with values $0$ to $255$, then $K\bmod26$ is not uniform: the values $0$ to $21$ occur with probability $10/256$ and the others with $9/256$. Use rejection sampling or a library function.
:::

## Birthdays and collisions

:::thm Birthday bound
Draw $q$ values independently and uniformly from a set of size $N$. The probability $p$ of at least one repeated value satisfies
$$1-e^{-q(q-1)/2N}\ \le\ p\ \le\ \frac{q(q-1)}{2N} .$$
:::

:::proof
**Upper bound.** There are $\binom q2$ pairs and each collides with probability $1/N$. Use the union bound.

**Lower bound.** The probability of no collision is $\prod_{i=1}^{q-1}\left(1-\frac iN\right)$. Since $1-x\le e^{-x}$, it is at most $\exp\!\left(-\sum_{i=1}^{q-1}\frac iN\right)=e^{-q(q-1)/2N}$.
:::

Setting the lower bound equal to $\frac12$ gives $q\approx1.18\sqrt N$. For $N=365$ the exact threshold is $q=23$ people.

:::fig birthday Draw until something repeats
Each draw fills a random cell. The curve is the exact collision probability, and the marker shows where your run stopped. Repeat many runs and compare the average with $1.25\sqrt N$.
:::

:::use Consequences for sizes
A hash with $n$-bit output offers only $n/2$ bits of collision resistance: SHA-256 gives $128$. A block cipher with 64-bit blocks (DES, 3DES) starts to leak after about $2^{32}$ blocks under one key, which is only 32 GiB of data.
:::

## Small enough to ignore

:::def Negligible function
$f:\mathbb N\to[0,1]$ is **negligible** if for every polynomial $p$ there is an $N$ with $f(n)<1/p(n)$ for all $n>N$.
:::

$2^{-n}$ and $n^{-\log n}$ are negligible. $n^{-100}$ is not. If $f$ is negligible and $p$ is a polynomial, then $p\cdot f$ is negligible: repeating an attack a polynomial number of times does not help.

:::quiz
About how many random 128-bit values can you draw before a collision has probability about one half?
- [ ] $2^{127}$ :: That is half of the space. Collisions come much earlier.
- [x] $2^{64}$ :: Correct: about $1.18\sqrt{2^{128}}$.
- [ ] $2^{32}$ :: The square root of $2^{128}$ is $2^{64}$.
:::

:::prob
A system gives each user a random 32-bit identifier. With $10\,000$ users, how likely is a repeated identifier?
---
$q(q-1)/2N\approx10^8/(2\cdot4.29\times10^9)\approx0.0116$. The lower bound $1-e^{-0.0116}\approx0.0116$ is almost the same, so the probability is about $1.2\%$. With $100\,000$ users the exponent is $1.16$ and the probability is about $69\%$.
:::

:::prob
Two dice are thrown. Let $A$ be "the first die shows 6" and $B$ "the sum is 7". Are $A$ and $B$ independent? What if $B$ is "the sum is 8"?
---
Sum 7: $P(B)=6/36$, $P(A\cap B)=1/36=P(A)P(B)$, so they are independent. Sum 8: $P(B)=5/36$, $P(A\cap B)=1/36\neq\frac16\cdot\frac5{36}$, so they are not. The sum 7 is special because it is possible, with one completion, whatever the first die shows. That is the one-time pad argument in miniature.
:::

# secrecy | Secrecy, entropy and classical ciphers | Attack models, frequency analysis, perfect secrecy, Shannon entropy, unicity distance

> Letters in real text are not random, and that is what breaks classical ciphers. Shannon turned the idea around: measure the randomness, and you know when a cipher cannot be broken.

## Attack models

| Attack | What the attacker has |
| --- | --- |
| Ciphertext only | some ciphertexts |
| Known plaintext | pairs $(m,c)$ under the same key |
| Chosen plaintext | the ability to have messages of their choice encrypted |
| Chosen ciphertext | the ability to have ciphertexts of their choice decrypted |

Each is stronger than the one before. Modern ciphers are expected to resist all four.

## Statistics of English

The most frequent letters in English are E (about $12.7\%$), T ($9.1\%$), A ($8.2\%$), O ($7.5\%$), I ($7.0\%$), N ($6.7\%$). A substitution cipher renames the letters but keeps the *set* of frequencies, so it can be undone by matching them, then using common pairs such as TH, HE, IN.

:::def Index of coincidence
For a text of length $n$ in which letter $i$ occurs $f_i$ times, $I=\dfrac{\sum_if_i(f_i-1)}{n(n-1)}$. This is the probability that two randomly chosen positions hold the same letter.
:::

For English $I\approx\sum p_i^2\approx0.065$. For uniformly random letters it is $1/26\approx0.038$. A substitution cipher does not change $I$.

:::alg Breaking a Vigenère cipher
The Vigenère cipher shifts letter $i$ by key letter $i\bmod m$.
1. For $m=1,2,3,\dots$ split the ciphertext into $m$ columns (every $m$-th letter) and compute the average $I$ of the columns. At the true key length each column is a plain shift cipher, so $I$ jumps to about $0.065$.
2. For each column try all 26 shifts and keep the one whose letter frequencies fit English best.
:::

:::fig freq Break a Vigenère cipher yourself
First find the key length: move the slider until the index of coincidence jumps. Then, for each key position, shift the bars until they match the English outline. The text appears as you get letters right.
:::

## Perfect secrecy

:::def Perfect secrecy
A cryptosystem has **perfect secrecy** for a distribution on plaintexts if $P(M=m\mid C=c)=P(M=m)$ for all $m$ and all $c$ with $P(C=c)>0$. Seeing the ciphertext tells the attacker nothing.
:::

:::lem Equivalent form
Perfect secrecy holds for every plaintext distribution if and only if $P(e_K(m)=c)=P(e_K(m')=c)$ for all $m,m',c$.
:::

:::proof
$P(M=m\mid C=c)=\dfrac{P(e_K(m)=c)\,P(M=m)}{\sum_{m'}P(e_K(m')=c)P(M=m')}$ by Bayes, using that $K$ is independent of $M$. If $P(e_K(m')=c)$ is the same number for every $m'$, it cancels and leaves $P(M=m)$. Conversely, if two messages give different values, take a distribution that puts probability $\frac12$ on each. Then the posterior is not $\frac12$.
:::

:::thm Shannon: keys must be as numerous as messages
If a cryptosystem has perfect secrecy for a distribution in which every message has positive probability, then $|\mathcal K|\ge|\mathcal P|$.
:::

:::proof
Fix a ciphertext $c$ with $P(C=c)>0$. Let $D=\{d_k(c):k\in\mathcal K\}$ be all possible decryptions. If $|\mathcal K|<|\mathcal P|$ then $|D|<|\mathcal P|$, so some message $m\notin D$. For it $P(M=m\mid C=c)=0\ne P(M=m)$.
:::

The **one-time pad** $c=m\oplus k$ with uniform $k$ reaches this bound, by the XOR theorem of chapter 8. The price is a key as long as the message, used once. Every practical cipher gives up perfect secrecy and settles for *computational* security.

:::fig otp Does the ciphertext change the attacker's opinion?
Three messages are encrypted by adding a key modulo 3. Blue bars are the probabilities before seeing the ciphertext, red bars after. With uniform keys they are equal. Make the keys uneven and look again.
:::

## Entropy

:::def Entropy
$H(X)=-\sum_xP(X=x)\log_2P(X=x)$ bits. The **conditional entropy** is $H(X\mid Y)=\sum_yP(Y=y)\,H(X\mid Y=y)$, the uncertainty left about $X$ once $Y$ is known.
:::

Facts, all consequences of the concavity of the logarithm:

- $0\le H(X)\le\log_2|\mathcal X|$, with the maximum only for the uniform distribution.
- $H(X,Y)=H(Y)+H(X\mid Y)$.
- $H(X\mid Y)\le H(X)$, with equality exactly when $X$ and $Y$ are independent. So perfect secrecy says $H(M\mid C)=H(M)$.

:::thm Key equivocation
For a cryptosystem with key independent of the plaintext, $H(K\mid C)=H(K)+H(M)-H(C)$.
:::

:::proof
Compute $H(K,M,C)$ in two ways. Since $K$ and $M$ determine $C$, $H(K,M,C)=H(K,M)=H(K)+H(M)$ by independence. Since $K$ and $C$ determine $M$, $H(K,M,C)=H(K,C)=H(C)+H(K\mid C)$. Equate the two.
:::

**How much ciphertext identifies the key?** English carries only about $1.25$ bits per letter instead of $\log_226\approx4.7$, so its redundancy is $R\approx0.75$. The **unicity distance** is roughly
$$n_0\approx\frac{\log_2|\mathcal K|}{R\,\log_2|\mathcal P|} .$$
For the substitution cipher $n_0\approx88.4/(0.75\cdot4.7)\approx25$ letters. Beyond about 25 letters there is usually only one meaningful decryption.

:::quiz
A one-time pad key is generated by a pseudorandom generator from a 128-bit seed and used for a 1 MB message. Is this perfectly secret?
- [ ] Yes, because the pad looks random :: Perfect secrecy counts keys. There are only $2^{128}$ of them.
- [x] No, by Shannon's theorem :: Correct: there are far fewer keys than messages. It can still be *computationally* secure. This is a stream cipher.
- [ ] Yes, if it is used only once :: Using it once is necessary but not sufficient.
:::

:::prob
Compute the entropy of a biased coin with $P(\text{head})=0.9$. A 128-bit key is made from 128 such flips. How much entropy does it have, and what does this mean for security?
---
$H=-0.9\log_20.9-0.1\log_20.1\approx0.137+0.332=0.469$ bits. The key has $128\cdot0.469\approx60$ bits of entropy, so an attacker who tries likely keys first does far better than $2^{127}$ guesses. The length of a key is not its strength.
:::

:::prob
Prove that the shift cipher on a *single letter* with a uniform key is perfectly secret, but on two-letter messages it is not.
---
One letter: for every $m$ and $c$ exactly one key, $c-m\bmod26$, maps $m$ to $c$, so $P(e_K(m)=c)=\frac1{26}$ for all $m$. Two letters: there are $26$ keys and $676$ messages, so Shannon's theorem rules it out. Concretely, "AB" can never encrypt to "XX", but "AA" can.
:::

# linear | Linear algebra over finite fields | Matrices mod 26, the Hill cipher, GF(2) systems and shift registers

> Anything linear can be undone with a system of equations. This chapter shows how fast that works, which is why every real cipher contains something nonlinear.

## Matrices modulo $n$

Matrix addition and multiplication modulo $n$ work as usual, reducing every entry. The only new question is when a matrix has an inverse.

:::thm Invertibility modulo $n$
A square matrix $A$ over $\mathbb Z_n$ is invertible if and only if $\gcd(\det A,n)=1$. Then $A^{-1}=(\det A)^{-1}\operatorname{adj}(A)$.
:::

:::proof
The identity $A\operatorname{adj}(A)=\det(A)\,I$ holds for integer matrices, so it holds modulo $n$. If $\det A$ is invertible, multiply by its inverse. Conversely, $AB\equiv I$ gives $\det A\det B\equiv1$, so $\det A$ is invertible.
:::

For $2\times2$ matrices, $\operatorname{adj}\begin{pmatrix}a&b\\c&d\end{pmatrix}=\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.

:::ex Hill cipher
Encrypt pairs of letters by $c=Km\bmod26$ with $K=\begin{pmatrix}3&3\\2&5\end{pmatrix}$. Here $\det K=9$ and $9^{-1}\equiv3$, so
$$K^{-1}\equiv3\begin{pmatrix}5&-3\\-2&3\end{pmatrix}\equiv\begin{pmatrix}15&17\\20&9\end{pmatrix}\pmod{26} .$$
"HI" is $(7,8)$ and becomes $(3\cdot7+3\cdot8,\ 2\cdot7+5\cdot8)=(45,54)\equiv(19,2)$, that is "TC".
:::

:::prop Known-plaintext attack
If $m$ known plaintext blocks form the columns of an invertible matrix $P$ with ciphertexts $C=KP$, then $K=CP^{-1}$.
:::

The Hill cipher hides single-letter frequencies well, yet a few known pairs reveal the entire key, because encryption is linear in the plaintext.

## Linear systems over GF(2)

Over $\mathrm{GF}(2)$ Gaussian elimination needs no fractions: rows are bit strings, and the only operation is XOR of rows.

:::thm
A consistent system of linear equations in $n$ unknowns over $\mathrm{GF}(2)$ with rank $r$ has exactly $2^{n-r}$ solutions.
:::

:::proof
The solutions of $Ax=b$ are $x_0+N$, where $x_0$ is one solution and $N$ is the null space. By rank–nullity $N$ has dimension $n-r$, so it has $2^{n-r}$ elements.
:::

A random $n\times n$ matrix over $\mathrm{GF}(2)$ is invertible with probability $\prod_{i=1}^n(1-2^{-i})$, which is about $0.289$ for large $n$. (The $i$-th row must avoid the span of the earlier ones.) Solving 128 equations takes microseconds.

:::use
Sieve factoring algorithms finish with a huge sparse system over $\mathrm{GF}(2)$: each relation is a row of exponents modulo 2, and a dependency among rows gives a perfect square.
:::

## Linear feedback shift registers

:::def LFSR
An LFSR of length $n$ holds bits $z_i,\dots,z_{i+n-1}$. It outputs $z_i$, shifts, and inserts
$$z_{i+n}=c_0z_i\oplus c_1z_{i+1}\oplus\dots\oplus c_{n-1}z_{i+n-1} .$$
The constants $c_j\in\{0,1\}$ are the **taps**, with $c_0=1$.
:::

:::prop Period
The output is periodic with period at most $2^n-1$.
:::

:::proof
The next state depends only on the current state, and there are $2^n$ states. The all-zero state maps to itself. Because $c_0=1$ the step is invertible, so any other state never reaches zero and returns to itself after at most $2^n-1$ steps.
:::

The maximum is reached exactly when the polynomial $x^n+c_{n-1}x^{n-1}+\dots+c_1x+c_0$ is **primitive**, meaning that $x$ generates all nonzero elements of $\mathrm{GF}(2^n)$.

:::fig lfsr Run a shift register
Click the taps to connect or disconnect them. Find a setting that reaches the full period $2^n-1$, then one that falls into a short loop.
:::

A maximal LFSR has a long period and good statistics. As a key stream it is still worthless:

:::thm $2n$ bits break an LFSR
From $2n$ consecutive output bits of an LFSR with irreducible feedback polynomial of degree $n$ and a nonzero state, one can compute the taps, and hence all other output, by solving $n$ linear equations.
:::

:::proof
The bits give $z_{i+n}=\sum_jc_jz_{i+j}$ for $i=0,\dots,n-1$: $n$ linear equations for the $n$ unknowns $c_j$, with matrix $(z_{i+j})_{i,j}$. If this matrix were singular, the sequence would satisfy a shorter linear recurrence, so the minimal polynomial of the sequence would be a proper divisor of the feedback polynomial. That is impossible when the feedback polynomial is irreducible and the sequence is not zero.
:::

A known plaintext gives key-stream bits by XOR. So a stream cipher must combine LFSRs with nonlinear functions, or avoid them.

:::quiz
Which matrix is invertible modulo $26$?
- [ ] $\begin{pmatrix}2&1\\4&3\end{pmatrix}$ :: Its determinant is $2$, which shares the factor 2 with 26.
- [x] $\begin{pmatrix}1&2\\3&5\end{pmatrix}$ :: Correct: the determinant is $-1\equiv25$, coprime to 26.
- [ ] $\begin{pmatrix}5&3\\2&9\end{pmatrix}$ :: The determinant is $39$, which is divisible by 13.
:::

:::prob
An LFSR of length 3 outputs $1,0,0,1,1,1$. Find the taps and the next four bits.
---
$z_3=1=c_0\cdot1+c_1\cdot0+c_2\cdot0$ gives $c_0=1$. $z_4=1=c_0\cdot0+c_1\cdot0+c_2\cdot1$ gives $c_2=1$. $z_5=1=c_0\cdot0+c_1\cdot1+c_2\cdot1$ gives $c_1=0$. So $z_{i+3}=z_i\oplus z_{i+2}$. Then $z_6=z_3\oplus z_5=0$, $z_7=z_4\oplus z_6=1$, $z_8=z_5\oplus z_7=0$, $z_9=z_6\oplus z_8=0$. The period is 7.
:::

:::prob
Two Hill cipher pairs are known: $(1,0)\mapsto(3,2)$ and $(1,1)\mapsto(6,7)$. Find $K$.
---
$K(1,0)^\top$ is the first column, $(3,2)$. $K(1,1)^\top$ is the sum of the columns, so the second column is $(6,7)-(3,2)=(3,5)$. $K=\begin{pmatrix}3&3\\2&5\end{pmatrix}$, the key from the example.
:::

# complexity | Hardness and security definitions | Input size, one-way functions, reductions, pseudorandomness, security games, key sizes

> Modern security is a statement about computation: every efficient attacker has only a negligible advantage. A proof shows that breaking the scheme would also solve a problem believed to be hard.

## Count in bits

A number $n$ has length $k=\lfloor\log_2n\rfloor+1$ bits. **Efficient** means polynomial in $k$, not in $n$.

| Operation on $k$-bit numbers | Time (schoolbook methods) |
| --- | --- |
| Addition | $O(k)$ |
| Multiplication, division, gcd | $O(k^2)$ |
| Modular exponentiation | $O(k^3)$ |
| Miller–Rabin, one base | $O(k^3)$ |
| Trial division up to $\sqrt n$ | $O(2^{k/2}k^2)$ |

:::trap
Calling an algorithm "polynomial" because it runs in $O(n)$ or $O(\sqrt n)$ steps. For $n$ with 2048 bits, $\sqrt n$ is about $10^{308}$.
:::

## One-way functions

:::def One-way function (informal)
$f$ is **one-way** if it is computable in polynomial time, but every probabilistic polynomial-time algorithm that receives $f(x)$ for a random $x$ finds some $x'$ with $f(x')=f(x)$ only with negligible probability.
:::

A **trapdoor** one-way function becomes easy to invert with one extra piece of information.

| Easy direction | Hard direction | Trapdoor |
| --- | --- | --- |
| $(p,q)\mapsto pq$ | factoring | none by itself, but it supplies the trapdoor in the next row |
| $m\mapsto m^e\bmod n$ | $e$-th roots modulo $n$ | $d$, or the factors of $n$ |
| $x\mapsto g^x$ | discrete logarithm | none known in general |
| $m\mapsto\text{SHA-256}(m)$ | finding a preimage | none |

Nobody has *proved* that any one-way function exists. A proof would imply $\mathsf P\ne\mathsf{NP}$, because inverting an easily computed function is a search problem whose answers are easy to check. The reverse is not known: $\mathsf{NP}$-hardness is about the worst case, and cryptography needs problems that are hard for *random* inputs.

## Pseudorandomness

:::def Pseudorandom generator
A deterministic polynomial-time function $G:\{0,1\}^n\to\{0,1\}^{\ell(n)}$ with $\ell(n)>n$ is a **PRG** if for every probabilistic polynomial-time algorithm $D$,
$$\big|P(D(G(s))=1)-P(D(r)=1)\big|$$
is negligible, where $s$ is uniform on $\{0,1\}^n$ and $r$ uniform on $\{0,1\}^{\ell(n)}$.
:::

No efficient test can tell the output from true randomness, although it takes at most $2^n$ of the $2^{\ell(n)}$ possible values. A **pseudorandom function** (PRF) is a keyed function $F_k$ that cannot be told apart from a truly random function by an efficient algorithm that may query it. A good block cipher is modelled as a pseudorandom permutation.

## Security as a game

:::def IND-CPA
The challenger picks a random key $k$. The attacker may ask for encryptions of any messages. Then it submits two messages $m_0,m_1$ of equal length. The challenger picks a random bit $b$ and returns $e_k(m_b)$. The attacker may keep asking for encryptions and finally outputs a guess $b'$. The scheme is **IND-CPA secure** if every efficient attacker has $\left|P(b'=b)-\frac12\right|$ negligible.
:::

:::thm Deterministic encryption is never IND-CPA secure
If $e_k(m)$ is a fixed function of $k$ and $m$, there is an attacker that always wins.
:::

:::proof
Pick any $m_0\neq m_1$ of equal length. Ask for $e_k(m_0)$ first. Then submit $m_0,m_1$. If the challenge equals the earlier answer output $0$, otherwise output $1$. Since $e_k$ is injective this is always right.
:::

:::use
ECB mode encrypts equal blocks to equal blocks, so it fails this definition. CBC and CTR modes add a random or unique starting value to avoid it. RSA needs randomised padding for the same reason.
:::

## How a reduction proof works

:::thm A stream cipher built from a PRG
If $G$ is a PRG, then encrypting one message as $c=m\oplus G(k)$ hides which of two messages was encrypted from every efficient attacker who sees only $c$.
:::

:::proof A complete small reduction
Suppose an efficient attacker $A$ guesses $b$ with probability $\frac12+\varepsilon$. Build a distinguisher $D$ against $G$: on input $w$, run $A$ to get $m_0,m_1$, pick a random bit $b$, give $A$ the string $m_b\oplus w$, and output $1$ if $A$ guesses $b$ correctly.

If $w=G(k)$, then $A$ is playing exactly against the cipher, so $P(D=1)=\frac12+\varepsilon$. If $w$ is truly uniform, $m_b\oplus w$ is a one-time pad and carries no information about $b$, so $P(D=1)=\frac12$. The difference is $\varepsilon$. Because $G$ is a PRG, $\varepsilon$ must be negligible.
:::

Every proof in the course follows this shape: **if someone breaks the scheme, use them as a subroutine to break the assumption**.

## Concrete numbers

:::fig bits How long would a search take?
Choose the key length and the attacker's speed. Each extra bit doubles the work. Average cost is half of the key space.
:::

| Security level | Symmetric key | Hash output | RSA modulus | Elliptic curve |
| --- | --- | --- | --- | --- |
| 112 bits | 3-key 3DES | 224 | 2048 | 224 |
| 128 bits | AES-128 | 256 | 3072 | 256 |
| 256 bits | AES-256 | 512 | 15360 | 512 |

These equivalences follow the NIST recommendations (SP 800-57). The hash column is for collision resistance.

:::prop Meet in the middle
Encrypting twice with two independent $k$-bit keys, $c=e_{k_2}(e_{k_1}(m))$, can be broken with about $2^{k+1}$ encryptions and memory for $2^k$ values, given a few known pairs.
:::

:::proof
$e_{k_1}(m)=d_{k_2}(c)$. Compute $e_{k_1}(m)$ for all $k_1$ and store the results in a table. Compute $d_{k_2}(c)$ for all $k_2$ and look each up. Matches give candidate key pairs, and further known pairs remove the false ones.
:::

So double DES has not $112$ bits of security but about $57$. This is why triple DES was used instead.

:::quiz
An algorithm factors $n$ in $\sqrt[4]n$ steps. Is it efficient?
- [ ] Yes, it is much faster than trial division :: Faster, but still exponential in the length of $n$.
- [x] No: that is $2^{k/4}$ steps for a $k$-bit number :: Correct. This is the cost of Pollard rho when both factors have equal size.
- [ ] It depends on the computer :: Constant factors do not change exponential growth.
:::

:::prob
A machine tests $10^{12}$ keys per second. How long does it take on average to find a 56-bit key, and a 128-bit key?
---
56 bits: $2^{55}/10^{12}\approx3.6\times10^4$ seconds, about 10 hours. 128 bits: $2^{127}/10^{12}\approx1.7\times10^{26}$ seconds, about $5.4\times10^{18}$ years. The universe is about $1.4\times10^{10}$ years old.
:::

:::prob
Show that $G(s)=s\,\|\,(s_1\oplus s_2\oplus\dots\oplus s_n)$, which appends the parity bit, is not a PRG.
---
The distinguisher checks whether the last bit equals the XOR of the others. On $G(s)$ it always accepts. On a random string it accepts with probability $\frac12$. The advantage is $\frac12$, which is not negligible.
:::

# rounds | Boolean functions, rounds and Feistel networks | S-boxes, diffusion, invertible constructions, avalanche and iterated hashing

> Block ciphers and hash functions repeat a simple weak step many times. This chapter explains the parts of one round and why repeating them works.

## Boolean functions

A **Boolean function** $f:\{0,1\}^n\to\{0,1\}$ can be written uniquely as an XOR of ANDs, its **algebraic normal form**. For example OR is $a\oplus b\oplus ab$. The **degree** is the size of the largest AND term. Functions of degree at most $1$ are **affine**.

:::thm Affine ciphers are broken by linear algebra
If every step of a cipher on $n$-bit blocks is affine over $\mathrm{GF}(2)$, then for a fixed key $e_k(m)=Am\oplus b$ for some matrix $A$ and vector $b$. From $n+1$ suitable known pairs an attacker can decrypt everything encrypted under that key.
:::

:::proof
A composition of affine maps is affine. With known pairs $(m_0,c_0),\dots,(m_n,c_n)$ such that the differences $m_i\oplus m_0$ are linearly independent, $A(m_i\oplus m_0)=c_i\oplus c_0$ determines $A$, and then $b=c_0\oplus Am_0$. Invert $A$ to decrypt.
:::

XOR with a key, bit permutations, shifts and MixColumns are all affine. The **S-box** is the only part of DES and AES that is not. Everything depends on it.

## Confusion and diffusion

Shannon named the two goals. **Confusion:** the relation between key and ciphertext should be complicated, which is the job of S-boxes. **Diffusion:** each plaintext bit should influence many ciphertext bits, which is the job of the linear layer.

A **substitution–permutation network** alternates: XOR a round key, apply S-boxes to small pieces, mix the pieces with an invertible linear map. Decryption runs the inverse steps in reverse order, so every step must be invertible. AES has this form.

## Feistel networks

:::def Feistel round
Split the block into halves $(L,R)$. A round with function $F$ and round key $k$ maps $(L_{i-1},R_{i-1})$ to
$$L_i=R_{i-1},\qquad R_i=L_{i-1}\oplus F(R_{i-1},k_i) .$$
:::

:::thm A Feistel round is always invertible
Whatever function $F$ is, the round can be undone by $R_{i-1}=L_i$, $L_{i-1}=R_i\oplus F(L_i,k_i)$.
:::

:::proof
$R_{i-1}=L_i$ by definition. Then $R_i\oplus F(L_i,k_i)=L_{i-1}\oplus F(R_{i-1},k_i)\oplus F(R_{i-1},k_i)=L_{i-1}$.
:::

$F$ need not be invertible. This freedom is why DES could use S-boxes with 6 input bits and 4 output bits. Decryption is the same circuit with the round keys in reverse order (after swapping the halves).

:::fig feistel Encrypt and decrypt a byte with a toy Feistel cipher
Step through four rounds, then see the same circuit undo them. The round function here is deliberately not invertible.
:::

| | DES | AES |
| --- | --- | --- |
| Structure | Feistel network | Substitution–permutation network |
| Block size | 64 bits | 128 bits |
| Key size | 56 bits | 128, 192 or 256 bits |
| Rounds | 16 | 10, 12 or 14 |
| Nonlinear part | eight S-boxes, 6 to 4 bits | one S-box, 8 to 8 bits |

## The avalanche effect

After enough rounds, flipping one input bit should flip each output bit with probability about one half. So about half of all output bits change, and which ones looks random.

:::fig avalanche Change one letter and compare two SHA-256 hashes
Red cells are output bits that differ. The expected number is 128 out of 256, with a standard deviation of 8.
:::

## Iterating a compression function

A hash function must accept messages of any length, but a circuit has a fixed size. The usual solution is to chain a **compression function** $f:\{0,1\}^{n+b}\to\{0,1\}^n$. Pad the message, cut it into $b$-bit blocks $M_1,\dots,M_t$ and compute
$$H_0=\mathrm{IV},\qquad H_i=f(H_{i-1},M_i),\qquad h(M)=H_t .$$

:::thm Merkle–Damgård, the idea
If the padding includes the message length in the last block, then any collision for $h$ gives a collision for $f$.
:::

:::proof
Let $M\ne M'$ with $h(M)=h(M')$. If the lengths differ, the last blocks differ, so the last calls of $f$ have different inputs and the same output. If the lengths are equal, both have $t$ blocks. Compare from the end: if the inputs $(H_{t-1},M_t)$ and $(H'_{t-1},M'_t)$ differ we have a collision for $f$. If they are equal, then $H_{t-1}=H'_{t-1}$ and we go one step back. Since $M\ne M'$, some block differs, so we find a collision before running out of blocks.
:::

:::trap $h(k\,\|\,m)$ is not a safe authentication code
In an iterated hash the output is the final internal state. From $h(k\,\|\,m)$ and the length of $k$ anyone can continue the chain and compute the hash of $k\,\|\,m\,\|\,\text{padding}\,\|\,m'$ without knowing $k$. HMAC hashes twice to prevent this **length extension**.
:::

## Reading a mode of operation

You should be able to turn formulas into diagrams and back.

$$\text{CBC: }c_i=e_k(m_i\oplus c_{i-1}),\ c_0=\mathrm{IV};\qquad\text{CTR: }c_i=m_i\oplus e_k(\text{nonce}\,\|\,i) .$$

:::quiz
In CBC mode one bit of ciphertext block $c_5$ is flipped during transmission. Which plaintext blocks are affected after decryption?
- [ ] Only $m_5$ :: $c_5$ is also used to decrypt block 6.
- [x] $m_5$ is garbled and one bit of $m_6$ is flipped :: Correct: $m_5=d_k(c_5)\oplus c_4$ and $m_6=d_k(c_6)\oplus c_5$.
- [ ] $m_5$ and all later blocks :: From $m_7$ on, the decryption no longer uses $c_5$.
:::

:::prob
Show that a Feistel network with *two* rounds is easy to distinguish from a random permutation.
---
After two rounds $L_2=R_1=L_0\oplus F(R_0,k_1)$. Encrypt $(L_0,R_0)$ and $(L_0',R_0)$ with the same right half. Then $L_2\oplus L_2'=L_0\oplus L_0'$, whatever the key. For a random permutation this happens with probability about $2^{-n/2}$ for $n$-bit blocks.
:::

:::prob
Find the algebraic normal form of the majority function $\operatorname{maj}(a,b,c)$, which is used in SHA-256.
---
Majority is $1$ when at least two inputs are $1$. Try $ab\oplus ac\oplus bc$. With exactly two ones, exactly one product is $1$. With three ones, $1\oplus1\oplus1=1$. With at most one, all products are $0$. So $\operatorname{maj}=ab\oplus ac\oplus bc$, of degree 2.
:::

# networks | Computer networks for security | Layers, packets, TCP, DNS, email, and where each security protocol sits

> Every security protocol is defined by where it sits in the stack. That decides what is protected and what everyone on the path can still see.

## Layers and encapsulation

| Layer | Job | Examples | Address used |
| --- | --- | --- | --- |
| Application | meaning of the data | HTTP, SMTP, DNS | names, URLs |
| Transport | process to process | TCP, UDP | port numbers |
| Network | host to host across networks | IP, ICMP | IP address |
| Link | one hop on a local network | Ethernet, Wi-Fi | MAC address |
| Physical | bits on a wire or radio | | |

Each layer puts its own **header** in front of the data from the layer above. Minimum sizes: TCP 20 bytes, UDP 8, IPv4 20, Ethernet 14 plus a 4-byte checksum at the end.

:::fig packet What can someone on the path read?
Choose where the protection is applied. Red parts are encrypted, pale parts are readable by every router and every eavesdropper on the path.
:::

A router reads only the IP header. It lowers the time-to-live field by one, picks the next hop from its table, and writes a new link header. So **MAC addresses change at every hop, while IP addresses normally stay the same** from end to end. (Network address translation at your home router is the usual exception.)

## Addresses

An IPv4 address has 32 bits. In `203.0.113.40/24` the first 24 bits name the network, and the other 8 bits the host, so the network has $2^8=256$ addresses. The ranges `10.0.0.0/8`, `172.16.0.0/12` and `192.168.0.0/16` are private.

**ARP** finds the MAC address for a local IP address by broadcasting "who has this address?". Nothing checks the answer, so any machine on the local network can claim an address that is not its own. The source address in an IP packet is not verified either. **None of the original protocols authenticate anything.** That is the reason this part of the course exists.

## TCP

TCP turns unreliable packets into an ordered stream. Every byte has a **sequence number**, and the receiver acknowledges what has arrived.

:::fig tcp The three-way handshake
Step through an ordinary connection, then the case where the final message never comes.
:::

A server that stores data for each half-open connection can be exhausted by many first messages with false addresses. This is a **SYN flood**. With *SYN cookies* the server stores nothing. Instead it puts a keyed hash of the connection details into its sequence number and checks it when the reply arrives. That is a message authentication code at work.

UDP has no handshake, no ordering and no acknowledgement. DNS and video calls use it. Because there is no handshake, a false source address goes unnoticed.

## Names, web and email

**DNS** translates names into addresses. A resolver that accepts a forged answer sends users to the wrong machine and remembers the answer for later (*cache poisoning*). DNSSEC adds signatures to the records.

**HTTP** is a plain text request and response. HTTPS is HTTP inside TLS.

**Email** passes through several servers: your client hands the message to your server by SMTP, that server passes it on by SMTP, and the recipient fetches it by IMAP or POP. TLS may protect each hop, but every *server* sees the full text. Only end-to-end encryption (PGP or S/MIME) prevents that. SMTP itself does not check the sender's address.

## The security protocols, by layer

| Protocol | Sits at | Protects | Still visible |
| --- | --- | --- | --- |
| PGP, S/MIME | application | message body | sender, recipient, subject line in the usual setups |
| TLS | above TCP | application data | IP addresses, ports, sizes, timing |
| IPsec, transport mode | network | TCP segment | IP addresses |
| IPsec, tunnel mode (VPN) | network | whole inner packet | addresses of the two gateways |
| WPA2, WPA3 | link | one radio hop | everything after the access point |

:::ex TLS 1.3 in five lines, with the tool each step needs
1. Client sends supported algorithms and a Diffie–Hellman value (*chapter 5*).
2. Server replies with its own Diffie–Hellman value. Both derive shared keys with a hash-based function.
3. Server sends its certificate, encrypted (*public key infrastructure*).
4. Server signs everything exchanged so far, which proves it owns the certified key and that nobody altered the messages (*signatures, hash functions*).
5. Both confirm with a MAC over the whole conversation. Data follows under a symmetric cipher with authentication (*AES in GCM mode*).
:::

## Firewalls

A **packet filter** compares each packet with an ordered list of rules on addresses, ports and protocol. The first match decides. If nothing matches, the safe default is to refuse.

:::fig fw Test packets against a rule list
Pick a packet and see which rule fires. Then switch the default policy, or move the general rule to the top, and find the packet that is now treated wrongly.
:::

A **stateful** firewall also remembers connections, so it can let replies in without a permanent open rule. An **application proxy** understands the protocol and can look inside the content. A firewall cannot help with traffic that does not pass through it, or that it cannot read.

:::quiz
You open a website over HTTPS from a café. What can the café's network operator see?
- [ ] The pages you read and what you type :: TLS encrypts application data.
- [x] The server's IP address and how much data flows :: Correct, and usually the site's name too, from the DNS request or the start of the TLS handshake.
- [ ] Nothing at all :: The IP and TCP headers must be readable for the packets to be delivered.
:::

:::prob
How many usable host addresses does the network `172.16.8.0/22` have, and is `172.16.11.200` in it?
---
$32-22=10$ host bits give $1024$ addresses. Two are reserved (network and broadcast), leaving $1022$. The block covers `172.16.8.0` to `172.16.11.255`, so `172.16.11.200` belongs to it.
:::

:::prob
A 1000-byte HTTP message is sent in one segment over TCP, IPv4 and Ethernet with minimum headers. How many bytes go on the wire, and what fraction is overhead?
---
$1000+20+20+14+4=1058$ bytes. The overhead is $58/1058\approx5.5\%$. (Ethernet's preamble and gap between frames are not counted here.)
:::

# systems | Operating systems, access control and malware | Privileges, permissions, access matrices, Bell–LaPadula, kinds of malicious software

> Cryptography protects data in transit. On the machine itself, protection comes from the operating system deciding who may do what.

## Processes and privilege

A **process** is a running program with its own memory. The processor runs in **user mode** for ordinary programs and in **kernel mode** for the operating system. A program that needs a file or a network connection asks the kernel through a **system call**, and the kernel checks whether the request is allowed.

Every process runs on behalf of a user and has that user's rights. So a malicious program does not need to break anything to do harm: **it can already do whatever the person who started it can do**. The administrator account (root) bypasses most checks, which is why gaining it (*privilege escalation*) is the usual second step of an attack.

**Memory layout.** A process keeps its code, global data, a heap for dynamic data and a stack for function calls. The stack also holds return addresses. If a program writes past the end of an array on the stack, it can overwrite a return address. Checking lengths, non-executable memory, stack canaries and random address layout are the standard defences.

## Permissions

Unix gives each file an owner, a group and nine bits: read, write and execute for owner, group and others. In octal, $r=4$, $w=2$, $x=1$.

:::fig perm Permission bits and their octal form
Click the bits. Then answer: which settings let a stranger change your file?
:::

A program with the **setuid** bit runs with the rights of its *owner* instead of the person who starts it. `passwd` needs this to change a protected file. Every such program must be written with great care.

## Access control models

:::def Access matrix
Rows are subjects (users, processes), columns are objects (files, devices). Entry $M[s,o]$ is the set of rights of $s$ on $o$. Stored by column it is a set of **access control lists**. Stored by row it is a set of **capabilities**.
:::

- **Discretionary** control: the owner of an object decides who gets access. Unix permissions work this way.
- **Mandatory** control: a system-wide policy decides, and owners cannot override it.
- **Role-based** control: rights belong to roles, and people are assigned roles.

:::def Bell–LaPadula
Subjects and objects have security levels, for example Public < Confidential < Secret. **No read up:** a subject may read an object only if its own level is at least that of the object. **No write down:** a subject may write to an object only if the object's level is at least its own.
:::

:::thm Information flows only upwards
If every access obeys both rules, no sequence of reads and writes can move information from a level to a strictly lower one.
:::

:::proof
A read moves information from an object at level $\ell_o$ to a subject at level $\ell_s\ge\ell_o$. A write moves it from a subject at $\ell_s$ to an object at $\ell_o\ge\ell_s$. The level never decreases in a single access, so by induction it never decreases along a chain.
:::

:::fig blp No read up, no write down
Pick the levels of a person and a document. The rule that surprises people is the second: why may a Secret user not write to a Public file?
:::

The **Biba** model turns the arrows round (no read down, no write up) to protect *integrity* instead of secrecy.

A **reference monitor** is the part of a system that checks every access. It must be always invoked, protected from tampering, and small enough to verify. The term *trusted system* means one whose security rests on such a component.

## Malicious software

| Kind | How it spreads or hides |
| --- | --- |
| Virus | attaches itself to a program or document and runs when that is opened |
| Worm | spreads by itself from machine to machine over a network |
| Trojan horse | looks useful and hides a harmful function |
| Rootkit | changes the system so that its presence is hidden |
| Ransomware | encrypts files, usually with hybrid encryption, and demands payment |
| Bot | waits for remote commands, together with many others |

**Detection.** *Signature* scanning looks for known byte patterns or file hashes. It is precise but blind to new variants. *Anomaly* detection learns normal behaviour and reports deviations. It can catch new attacks but suffers from the base-rate problem of chapter 8.

:::thm No perfect virus detector exists (Cohen)
There is no algorithm that decides correctly, for every program, whether it ever behaves like a virus.
:::

:::proof
Suppose such an algorithm $D$ exists. Consider a program $P$ that runs $D$ on itself and then behaves like a virus exactly when $D$ says that it does not. If $D(P)$ says "virus", $P$ does nothing, so $D$ is wrong. If it says "not a virus", $P$ behaves like one, so $D$ is wrong again. This is the halting-problem argument.
:::

So every scanner makes errors of at least one kind. Security therefore relies on several independent layers.

:::quiz
Alice (level Secret) reads a Confidential report and wants to save a summary. Under Bell–LaPadula, which file may she write to?
- [ ] A Confidential file :: That is writing down. She might copy Secret knowledge into it.
- [x] A Secret file :: Correct: the object's level must be at least her own.
- [ ] Any file that she owns :: Ownership does not matter under mandatory control.
:::

:::prob
Translate `rwxr-x--x` to octal and explain what a member of the group can do.
---
Owner $4+2+1=7$, group $4+0+1=5$, others $0+0+1=1$: `751`. A group member can read and execute the file but not change it.
:::

:::prob
Ransomware encrypts files with a fast symmetric cipher. Explain why finding the program on the disk usually does not help to recover the files.
---
It generates a random symmetric key for the files, encrypts that key with the attacker's *public* key, which is stored in the program, and deletes the original key. The private key never touches the victim's machine. Recovery needs that private key, a mistake in the key generation, or a backup.
:::

# python | Python tools and a complete toy RSA | Big integers, bytes, safe randomness, hashing, and one worked example from end to end

> Python's integers have no size limit, so you can run every algorithm in the course with real key sizes and check your homework.

## Integers and bytes

```python
n = 2**2048 - 1942289           # integers of any size
pow(3, 10**50, n)               # fast modular exponentiation
pow(17, -1, 3120)               # 2753, the modular inverse (Python 3.8+)
(-3) % 26                       # 23, always between 0 and n-1

data = "attack".encode()        # text to bytes
data.hex()                      # '61747461636b'
int.from_bytes(data, "big")     # bytes to integer: 107152796640107
(107152796640107).to_bytes(6, "big")          # and back
bytes(a ^ b for a, b in zip(b"key!", b"text"))   # XOR two byte strings
```

## Randomness

```python
import secrets, random
key = secrets.token_bytes(16)   # 128 bits from the operating system
k = secrets.randbelow(26)       # uniform on 0..25, no modulo bias

random.seed(1)                  # fine for simulations
random.random()                 # NEVER for keys: predictable from its output
```

`random` uses the Mersenne Twister. Its internal state is linear over $\mathrm{GF}(2)$, so 624 consecutive 32-bit outputs reveal it completely. This is the shift-register attack of chapter 10 on a larger scale.

## Hashes and authentication codes

```python
import hashlib, hmac
hashlib.sha256(b"hello").hexdigest()[:16]     # '2cf24dba5fb0a30e'
tag = hmac.new(key, b"pay 100", hashlib.sha256).digest()
ok = hmac.compare_digest(tag, tag)            # constant-time comparison
```

Comparing tags with `==` can stop at the first wrong byte. The running time then tells an attacker how many bytes were right.

## Number theory in thirty lines

```python
import secrets

def is_probable_prime(n, rounds=40):
    if n < 2: return False
    for p in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29):
        if n % p == 0: return n == p
    s, m = 0, n - 1
    while m % 2 == 0: s, m = s + 1, m // 2
    for _ in range(rounds):
        a = secrets.randbelow(n - 3) + 2       # 2 .. n-2
        x = pow(a, m, n)
        if x in (1, n - 1): continue
        for _ in range(s - 1):
            x = x * x % n
            if x == n - 1: break
        else:
            return False                        # a proves n composite
    return True

def random_prime(bits):
    while True:                                 # top two bits set, odd
        p = secrets.randbits(bits) | (3 << (bits - 2)) | 1
        if is_probable_prime(p): return p

def rsa_keygen(bits=2048, e=65537):
    while True:
        p, q = random_prime(bits // 2), random_prime(bits // 2)
        phi = (p - 1) * (q - 1)
        if p != q and phi % e: break            # e is prime, so gcd(e, phi) = 1
    return (p * q, e), pow(e, -1, phi)

(n, e), d = rsa_keygen()
m = int.from_bytes(b"meet at noon", "big")
c = pow(m, e, n)
assert pow(c, d, n) == m
```

Each line uses one chapter: random numbers (8), Miller–Rabin (7), Bézout (2), square and multiply (3), Euler and the CRT (4).

:::fig rsa Toy RSA from key generation to attack
Choose two small primes. The figure computes every value, then plays the attacker and factors $n$ by trial division.
:::

:::trap Textbook RSA is not secure
The scheme above is deterministic, so it fails the IND-CPA game (chapter 11). It is also multiplicative: $c_1c_2$ is an encryption of $m_1m_2$. Real systems use randomised padding (OAEP for encryption, PSS for signatures) from a reviewed library. Never deploy your own implementation.
:::

:::ex Small exponent, small message
With $e=3$ and a message $m<n^{1/3}$, the ciphertext is $c=m^3$ without any reduction. Anyone can take an ordinary cube root. Padding prevents this.
:::

:::quiz
Why does the code set the top *two* bits of each prime?
- [ ] To make the primes easier to find :: It slightly reduces the choice. The density of primes stays about the same.
- [x] So that the product always has the full length :: Correct: each prime is at least $\frac34\cdot2^{b}$, and $\left(\frac34\right)^2>\frac12$, so $n$ has exactly $2b$ bits.
- [ ] To make sure that $p\neq q$ :: That is checked separately.
:::

:::prob
Generate RSA keys by hand with $p=11$, $q=17$, $e=3$. Encrypt $m=9$ and decrypt the result.
---
$n=187$, $\varphi=160$. $3d\equiv1\pmod{160}$: $3\cdot107=321=2\cdot160+1$, so $d=107$. Encrypt: $9^3=729=3\cdot187+168$, so $c=168$. Decrypt with the CRT: modulo $11$, $168\equiv3$ and $107\equiv7\pmod{10}$, $3^7=2187\equiv9$. Modulo $17$, $168\equiv15\equiv-2$ and $107\equiv11\pmod{16}$, $(-2)^{11}=-2048\equiv9$. Both give $9$, so $m=9$.
:::

:::prob
Two users share the modulus $n$ but have coprime exponents $e_1,e_2$. The same message is sent to both. Show how an eavesdropper recovers $m$ from $c_1=m^{e_1}$ and $c_2=m^{e_2}$ without factoring.
---
Bézout gives $s,t$ with $se_1+te_2=1$. Then $c_1^s\,c_2^t\equiv m^{se_1+te_2}=m\pmod n$. One exponent is negative, so an inverse modulo $n$ is needed. If it does not exist, the gcd has already revealed a factor of $n$. Never share a modulus.
:::
