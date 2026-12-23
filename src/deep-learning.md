# vectors | Vectors, matrices and linear maps | Dot products, projections, hyperplanes, matrix products and shapes

> A neural network layer is a matrix multiplication, a vector addition and a simple nonlinear function. This chapter makes the first two completely familiar.

## Vectors, length and angle

A vector $x\in\mathbb R^n$ is an ordered list of $n$ real numbers. We treat vectors as **columns**, so $x^\top$ is a row. In deep learning a vector holds the features of one example, the activations of one layer, or the weights of one neuron.

:::def Dot product and norms
For $x,y\in\mathbb R^n$ the **dot product** is $x^\top y=\sum_{i=1}^n x_iy_i$. The **Euclidean norm** is $\|x\|=\sqrt{x^\top x}$. Two other norms appear often: $\|x\|_1=\sum_i|x_i|$ and $\|x\|_\infty=\max_i|x_i|$.
:::

:::thm Cauchy–Schwarz
For all $x,y\in\mathbb R^n$, $|x^\top y|\le\|x\|\,\|y\|$, with equality exactly when one vector is a multiple of the other.
:::

:::proof
If $y=0$ both sides are $0$. Otherwise, for every real $t$,
$$0\le\|x-ty\|^2=\|x\|^2-2t\,x^\top y+t^2\|y\|^2 .$$
Choose the $t$ that minimises the right side, $t=x^\top y/\|y\|^2$. This gives $0\le\|x\|^2-(x^\top y)^2/\|y\|^2$, which rearranges to the claim. Equality forces $x-ty=0$.
:::

Because of this inequality the ratio $x^\top y/(\|x\|\|y\|)$ always lies in $[-1,1]$, so we may define the angle $\theta$ between $x$ and $y$ by

$$\cos\theta=\frac{x^\top y}{\|x\|\,\|y\|}.$$

So a dot product measures **alignment**: positive when vectors point the same way, zero when they are perpendicular, negative when they oppose. A neuron computes $w^\top x+b$, so it reports how well its input matches the pattern $w$.

:::thm Orthogonal projection
Let $u\ne0$. The point on the line $\{tu\}$ closest to $x$ is $\hat x=\dfrac{u^\top x}{u^\top u}\,u$, and the error $x-\hat x$ is perpendicular to $u$.
:::

:::proof
Minimise $g(t)=\|x-tu\|^2=\|x\|^2-2t\,u^\top x+t^2u^\top u$. This is an upward parabola in $t$ with minimum at $t=u^\top x/u^\top u$. Then $u^\top(x-\hat x)=u^\top x-\frac{u^\top x}{u^\top u}u^\top u=0$.
:::

## Hyperplanes and linear classifiers

The set $\{x:w^\top x+b=0\}$ with $w\neq0$ is a **hyperplane**: a line in $\mathbb R^2$, a plane in $\mathbb R^3$. It splits space into the side where $w^\top x+b>0$ and the side where it is negative.

:::prop Distance to a hyperplane
The signed distance from $x_0$ to $\{x:w^\top x+b=0\}$ is $\dfrac{w^\top x_0+b}{\|w\|}$, positive on the side that $w$ points to.
:::

:::proof
Move from $x_0$ along the unit normal: $x=x_0-d\,w/\|w\|$. Requiring $w^\top x+b=0$ gives $w^\top x_0-d\|w\|+b=0$, so $d=(w^\top x_0+b)/\|w\|$. The shortest path to the hyperplane is along the normal, by the projection theorem.
:::

:::use
A perceptron outputs the sign of $w^\top x+b$. Its decision boundary is this hyperplane, $w$ is the normal to the boundary, and $b$ shifts it. The distance formula reappears as the *margin* in the perceptron convergence theorem (chapter 9).
:::

## Matrices as linear maps

:::def Linear map
$f:\mathbb R^n\to\mathbb R^m$ is **linear** if $f(\alpha x+\beta y)=\alpha f(x)+\beta f(y)$ for all vectors $x,y$ and scalars $\alpha,\beta$.
:::

:::thm Linear maps are matrices
Every linear $f:\mathbb R^n\to\mathbb R^m$ has the form $f(x)=Ax$ for exactly one $A\in\mathbb R^{m\times n}$. Column $j$ of $A$ is $f(e_j)$, the image of the $j$-th basis vector.
:::

:::proof
Write $x=\sum_jx_je_j$. By linearity $f(x)=\sum_jx_jf(e_j)$, which is the combination of the columns $f(e_j)$ with weights $x_j$, that is $Ax$. If $Ax=Bx$ for all $x$, then taking $x=e_j$ shows the columns agree.
:::

:::fig linmap A 2 × 2 matrix moves the whole plane
Set the four entries, or pick a preset and press Animate. The blue arrow is the image of $e_1$ (first column), the pink arrow the image of $e_2$ (second column). The determinant is the signed area of the shaded square's image.
:::

### Four ways to read the product $AB$

Let $A$ be $m\times n$ and $B$ be $n\times p$. The product $C=AB$ is $m\times p$ and can be read four ways. All four are used in deep learning.

| View | Formula | Used for |
| --- | --- | --- |
| Entries | $C_{ij}=(\text{row }i\text{ of }A)\cdot(\text{column }j\text{ of }B)$ | Attention scores $QK^\top$ |
| Columns | column $j$ of $C$ is $A$ times column $j$ of $B$ | Applying a layer to many inputs |
| Rows | row $i$ of $C$ is (row $i$ of $A$) times $B$ | Mini-batches stored as rows |
| Outer products | $C=\sum_{k=1}^n a_kb_k^\top$, with $a_k$ the columns of $A$ and $b_k^\top$ the rows of $B$ | Gradients, SVD, low-rank models |

Matrix multiplication is associative and distributive but **not commutative**. Multiplying $m\times n$ by $n\times p$ costs $mnp$ multiplications, so the order of bracketing matters: with $A$ and $B$ both $d\times d$ and $x$ a vector, $A(Bx)$ costs $2d^2$ while $(AB)x$ costs $d^3+d^2$. This is exactly why backpropagation runs from the loss backwards (chapter 4).

Transposes reverse order: $(AB)^\top=B^\top A^\top$.

:::prop Stacked linear layers collapse
A composition of affine maps $x\mapsto W_2(W_1x+b_1)+b_2$ is again affine: $x\mapsto(W_2W_1)x+(W_2b_1+b_2)$.
:::

So depth without a nonlinear function between layers adds no representational power. The nonlinearity is what makes a network more than linear regression.

## Rank, null space and invertibility

:::def Column space, null space, rank
For $A\in\mathbb R^{m\times n}$, the **column space** is $\{Ax\}$, the **null space** is $\{x:Ax=0\}$, and the **rank** is the dimension of the column space. A set of vectors is **linearly independent** if no non-trivial combination of them is zero.
:::

:::thm Rank–nullity
$\operatorname{rank}(A)+\dim\operatorname{null}(A)=n$, and $\operatorname{rank}(A)=\operatorname{rank}(A^\top)$.
:::

:::proof First statement
Let $v_1,\dots,v_k$ be a basis of $\operatorname{null}(A)$ and extend it to a basis $v_1,\dots,v_n$ of $\mathbb R^n$. The vectors $Av_{k+1},\dots,Av_n$ span the column space because $Av_i=0$ for $i\le k$. They are independent: if $\sum_{i>k}c_iAv_i=0$ then $\sum_{i>k}c_iv_i$ lies in the null space, so it equals a combination of $v_1,\dots,v_k$, and independence of the full basis forces every $c_i=0$. So the rank is $n-k$.
:::

A square matrix is **invertible** when its rank is $n$, equivalently $\det A\ne0$, equivalently its null space is $\{0\}$. If a layer maps $\mathbb R^{784}$ to $\mathbb R^{32}$, its null space has dimension at least $752$: information is lost. An autoencoder's bottleneck forces the network to choose which information to keep.

## Shapes in real code

Libraries store a **mini-batch** with one example per *row*: $X\in\mathbb R^{B\times d}$. A layer with $h$ units then computes

$$Z=XW+\mathbf 1b^\top,\qquad W\in\mathbb R^{d\times h},\ b\in\mathbb R^h,\ Z\in\mathbb R^{B\times h}.$$

Textbooks usually write $z=Wx+b$ for a single column vector, with $W\in\mathbb R^{h\times d}$. The two weight matrices are transposes of each other. Write the shape under every symbol whenever you derive something: most errors show up as a shape mismatch.

:::trap
Treating $x^\top y$ and $xy^\top$ as similar. The first is a number, the second is an $n\times n$ matrix of rank one. The gradient of a loss with respect to a weight matrix is always of the second kind, for one example.
:::

:::quiz
A layer takes a batch $X$ of shape $64\times100$ and outputs shape $64\times20$, using $Z=XW+\mathbf 1b^\top$. How many parameters does it have?
- [ ] $2000$ :: That counts $W$ only. The bias has one entry per output unit.
- [x] $2020$ :: Correct: $W$ is $100\times20$ and $b$ has $20$ entries. The batch size never affects the parameter count.
- [ ] $128\,020$ :: Parameters are shared by all 64 examples, so the batch size does not enter.
:::

:::quiz
If $w=(3,4)$ and $b=-5$, how far is the origin from the line $w^\top x+b=0$?
- [x] $1$ :: Correct: $|0-5|/\|w\|=5/5=1$.
- [ ] $5$ :: You need to divide by $\|w\|=5$.
- [ ] $0$ :: The origin gives $w^\top0+b=-5\neq0$, so it is not on the line.
:::

:::prob
Show that $\|x+y\|\le\|x\|+\|y\|$ (the triangle inequality) using Cauchy–Schwarz.
---
Square the left side: $\|x+y\|^2=\|x\|^2+2x^\top y+\|y\|^2\le\|x\|^2+2\|x\|\|y\|+\|y\|^2=(\|x\|+\|y\|)^2$. Take square roots.
:::

:::prob
Let $A=\sum_{k=1}^{r}a_kb_k^\top$ with $a_k\in\mathbb R^m$, $b_k\in\mathbb R^n$. Show $\operatorname{rank}(A)\le r$. How many numbers do you need to store $A$ in this factored form, compared with $mn$?
---
$Ax=\sum_k a_k(b_k^\top x)$ is always a combination of $a_1,\dots,a_r$, so the column space has dimension at most $r$. The factors need $r(m+n)$ numbers. For $m=n=1000$ and $r=10$ that is $20\,000$ instead of $1\,000\,000$.
:::

# svd | Eigenvalues, SVD and PCA | Symmetric matrices, singular values, best low-rank approximation

> Every matrix is a rotation, a stretch and another rotation. PCA keeps the directions with the largest stretch, and a linear autoencoder learns the same subspace.

## Eigenvectors and symmetric matrices

:::def Eigenvalue and eigenvector
$v\neq0$ is an **eigenvector** of a square matrix $A$ with **eigenvalue** $\lambda$ if $Av=\lambda v$. Eigenvalues are the roots of $\det(A-\lambda I)=0$.
:::

If $A$ has $n$ independent eigenvectors as the columns of $V$, then $A=V\Lambda V^{-1}$ and $A^k=V\Lambda^kV^{-1}$. So repeated multiplication by $A$ grows like $|\lambda_{\max}|^k$. That single fact explains exploding and vanishing gradients in recurrent networks (chapter 11).

:::thm Spectral theorem
A real symmetric matrix $A=A^\top$ has real eigenvalues and an orthonormal basis of eigenvectors: $A=Q\Lambda Q^\top$ with $Q^\top Q=I$.
:::

:::proof Two of the three parts
**Eigenvalues are real.** If $Av=\lambda v$ with $v$ possibly complex, then $\bar v^\top Av=\lambda\|v\|^2$. The left side equals its own complex conjugate because $A$ is real symmetric, so $\lambda$ is real.

**Eigenvectors for different eigenvalues are orthogonal.** $\lambda\,u^\top v=(Au)^\top v=u^\top Av=\mu\,u^\top v$. If $\lambda\neq\mu$ then $u^\top v=0$.

**A full basis exists.** By induction: take one unit eigenvector $q_1$. If $x\perp q_1$ then $q_1^\top Ax=\lambda_1q_1^\top x=0$, so $A$ maps the subspace $q_1^\perp$ into itself, and it is still symmetric there. Apply the result in dimension $n-1$.
:::

:::def Positive semidefinite
A symmetric $A$ is **positive semidefinite** (PSD, $A\succeq0$) if $x^\top Ax\ge0$ for all $x$, equivalently if all its eigenvalues are $\ge0$. It is **positive definite** if the inequality is strict for $x\ne0$.
:::

Matrices of the form $M^\top M$ are always PSD because $x^\top M^\top Mx=\|Mx\|^2$. Covariance matrices and Hessians at minima are PSD.

:::thm Rayleigh quotient
For symmetric $A$ with largest eigenvalue $\lambda_1$, $\displaystyle\max_{\|x\|=1}x^\top Ax=\lambda_1$, attained at the matching eigenvector.
:::

:::proof
Write $x=\sum_ic_iq_i$ in the eigenbasis, with $\sum c_i^2=1$. Then $x^\top Ax=\sum_i\lambda_ic_i^2$ is a weighted average of the eigenvalues, so it is at most $\lambda_1$, with equality when $x=q_1$.
:::

## Singular value decomposition

:::thm SVD
Every $A\in\mathbb R^{m\times n}$ of rank $r$ can be written
$$A=U\Sigma V^\top=\sum_{i=1}^r\sigma_iu_iv_i^\top,\qquad\sigma_1\ge\dots\ge\sigma_r>0,$$
where the $u_i\in\mathbb R^m$ are orthonormal and the $v_i\in\mathbb R^n$ are orthonormal. The $\sigma_i$ are the **singular values**.
:::

:::proof
$A^\top A$ is symmetric PSD, so it has an orthonormal eigenbasis $v_1,\dots,v_n$ with eigenvalues $\sigma_1^2\ge\dots\ge\sigma_r^2>0=\dots=0$. Define $u_i=Av_i/\sigma_i$ for $i\le r$. These are orthonormal: $u_i^\top u_j=v_i^\top A^\top Av_j/(\sigma_i\sigma_j)=\sigma_j^2v_i^\top v_j/(\sigma_i\sigma_j)$, which is $1$ if $i=j$ and $0$ otherwise. For $i>r$, $\|Av_i\|^2=v_i^\top A^\top Av_i=0$. So $A$ and $\sum\sigma_iu_iv_i^\top$ agree on every basis vector $v_j$, hence they are equal.
:::

:::fig svdsteps Rotate, stretch, rotate
Drag the slider or press Play to apply $V^\top$, then $\Sigma$, then $U$ to a circle and a grid. The two arrows start as the right singular vectors $v_1,v_2$ and finish as $\sigma_1u_1,\sigma_2u_2$.
:::

Consequences you will use:

- The **spectral norm** $\|A\|_2=\max_{\|x\|=1}\|Ax\|$ equals $\sigma_1$.
- The **Frobenius norm** $\|A\|_F=\sqrt{\sum_{ij}A_{ij}^2}$ equals $\sqrt{\sum_i\sigma_i^2}$.
- The **condition number** of an invertible matrix is $\kappa=\sigma_1/\sigma_n$. Large $\kappa$ makes gradient descent slow (chapter 7).

:::thm Eckart–Young
Among all matrices $B$ of rank at most $k$, the truncated SVD $A_k=\sum_{i=1}^k\sigma_iu_iv_i^\top$ minimises $\|A-B\|_F$, and the minimum is $\sqrt{\sum_{i>k}\sigma_i^2}$.
:::

:::proof
Let $B$ have rank at most $k$, and let $P$ be the orthogonal projection onto its column space. For each column, the best approximation inside that space is the projection, so $\|A-B\|_F^2\ge\|A-PA\|_F^2=\|A\|_F^2-\|PA\|_F^2$. It remains to show $\|PA\|_F^2\le\sum_{i\le k}\sigma_i^2$. With $p_1,\dots,p_k$ an orthonormal basis of the space,
$$\|PA\|_F^2=\sum_{j=1}^kp_j^\top AA^\top p_j=\sum_i\sigma_i^2c_i,\qquad c_i=\sum_{j=1}^k(p_j^\top u_i)^2 .$$
Each $c_i\le1$, since it is the squared length of a projection of the unit vector $u_i$, and $\sum_ic_i\le k$. A weighted sum of decreasing values under these limits is largest when $c_1=\dots=c_k=1$. Taking $B=A_k$ attains the bound.
:::

## Principal component analysis

Take data points $x_1,\dots,x_N\in\mathbb R^d$ with mean zero (subtract the mean first) and stack them as rows of $X$. The sample covariance is $S=\frac1NX^\top X$.

**Maximum variance view.** The variance of the data along a unit direction $w$ is $\frac1N\sum_i(w^\top x_i)^2=w^\top Sw$. By the Rayleigh quotient theorem the best direction is the top eigenvector of $S$, and the variance along it is $\lambda_1$.

**Minimum reconstruction view.** Projecting onto $w$ and back gives $\hat x_i=(w^\top x_i)w$, with error
$$\frac1N\sum_i\|x_i-\hat x_i\|^2=\frac1N\sum_i\|x_i\|^2-w^\top Sw .$$
The first term is fixed, so minimising the error is the *same problem* as maximising the variance.

Both views extend to $k$ directions: the answer is the top $k$ eigenvectors of $S$, which are the top $k$ right singular vectors of $X$, with $\lambda_i=\sigma_i^2/N$.

:::fig pca Drag the points and watch the first principal component
The blue line is the direction of most variance. Pink segments are the reconstruction errors. Pull one point far away to see how strongly PCA reacts to outliers.
:::

:::thm Linear autoencoders learn the PCA subspace
Consider $\hat x=W_2W_1x$ with $W_1\in\mathbb R^{k\times d}$, $W_2\in\mathbb R^{d\times k}$, trained to minimise $\|X^\top-W_2W_1X^\top\|_F^2$ on centred data with $\operatorname{rank}(X)\geq k$ and $\sigma_k>\sigma_{k+1}$. At the optimum, $W_2W_1$ acts on the data as the orthogonal projection onto the span of the top $k$ principal components.
:::

:::proof
$W_2W_1X^\top$ has rank at most $k$, so by Eckart–Young the error is at least that of the truncated SVD of $X^\top$. The truncated SVD is attained by $W_1=V_k^\top$, $W_2=V_k$, because $V_kV_k^\top X^\top$ is exactly the rank-$k$ truncation. When $\sigma_k>\sigma_{k+1}$ the best rank-$k$ matrix is unique, so every optimum reproduces it on the data.
:::

:::trap
The theorem gives the *subspace*, not the components. For any invertible $M$, the pair $W_1'=MW_1$, $W_2'=W_2M^{-1}$ gives the same output. So the hidden units of a linear autoencoder need not be the principal components, nor even orthogonal.
:::

:::use
"Relation to PCA" is a named topic in the autoencoder unit. Adding a nonlinear activation, a sparsity penalty or input noise is what moves an autoencoder beyond PCA.
:::

:::quiz
A data matrix has singular values $6,3,2$. What fraction of the total variance do the first two components keep?
- [ ] $9/11$ :: Variances are proportional to the *squares* of the singular values.
- [x] $45/49$ :: Correct: $(36+9)/(36+9+4)=45/49\approx92\%$.
- [ ] $2/3$ :: Components do not share the variance equally.
:::

:::prob
Find the eigenvalues and eigenvectors of $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, and use them to compute $A^{10}\begin{pmatrix}1\\0\end{pmatrix}$.
---
$\det(A-\lambda I)=(2-\lambda)^2-1=0$ gives $\lambda=3$ with $q_1=\frac1{\sqrt2}(1,1)$ and $\lambda=1$ with $q_2=\frac1{\sqrt2}(1,-1)$. Since $(1,0)=\frac1{\sqrt2}(q_1+q_2)$, we get $A^{10}(1,0)^\top=\frac12\left(3^{10}+1,\;3^{10}-1\right)=(29525,\,29524)$. The result is almost exactly along $q_1$: the largest eigenvalue takes over.
:::

:::prob
Show that $\|Ax\|\le\sigma_1\|x\|$ and deduce $\|AB\|_2\le\|A\|_2\|B\|_2$.
---
Write $x=\sum_ic_iv_i$. Then $\|Ax\|^2=\sum_i\sigma_i^2c_i^2\le\sigma_1^2\sum c_i^2=\sigma_1^2\|x\|^2$. Then $\|ABx\|\le\|A\|_2\|Bx\|\le\|A\|_2\|B\|_2\|x\|$. This inequality bounds how much a gradient can grow through a chain of layers.
:::

# calculus | Calculus with many variables | Gradients, Jacobians, the chain rule, Hessians and matrix derivatives

> A derivative is the best linear approximation to a function near a point. With that one definition, gradients, Jacobians and backpropagation are all the same idea.

## The derivative is a linear map

:::def Differentiability and the Jacobian
$f:\mathbb R^n\to\mathbb R^m$ is **differentiable** at $x$ if there is a matrix $J\in\mathbb R^{m\times n}$ with
$$f(x+h)=f(x)+Jh+o(\|h\|)\quad\text{as }h\to0 .$$
Then $J=\dfrac{\partial f}{\partial x}$ is the **Jacobian**, with $J_{ij}=\dfrac{\partial f_i}{\partial x_j}$.
:::

The notation $o(\|h\|)$ means an error that shrinks faster than $\|h\|$. When $m=1$ the Jacobian is a row, and its transpose is the **gradient** $\nabla f(x)\in\mathbb R^n$, a column with the same shape as $x$. So $f(x+h)\approx f(x)+\nabla f(x)^\top h$.

**Convention used here:** the gradient of a scalar with respect to any array has the same shape as that array.

:::thm The gradient points uphill
For a unit vector $u$, the rate of change of $f$ at $x$ in direction $u$ is $D_uf(x)=\nabla f(x)^\top u$. It is largest for $u=\nabla f/\|\nabla f\|$, where it equals $\|\nabla f(x)\|$, and most negative in the opposite direction.
:::

:::proof
Put $h=tu$ in the definition: $\frac{f(x+tu)-f(x)}t=\nabla f(x)^\top u+\frac{o(t)}t\to\nabla f(x)^\top u$. By Cauchy–Schwarz, $|\nabla f^\top u|\le\|\nabla f\|\|u\|=\|\nabla f\|$, with equality when $u$ is parallel to $\nabla f$.
:::

:::fig gradfield The gradient and directional derivatives
Click or drag on the map to move the point. The pink arrow is $\nabla f$, always perpendicular to the contour line. Turn the direction $u$ and compare the slope along $u$ with $\|\nabla f\|\cos\theta$.
:::

## The chain rule

:::thm Chain rule
If $g:\mathbb R^n\to\mathbb R^m$ is differentiable at $x$ and $f:\mathbb R^m\to\mathbb R^p$ is differentiable at $g(x)$, then
$$\frac{\partial(f\circ g)}{\partial x}=\frac{\partial f}{\partial g}\,\frac{\partial g}{\partial x},$$
a product of a $p\times m$ and an $m\times n$ matrix.
:::

:::proof
$g(x+h)=g(x)+J_gh+o(\|h\|)$. Put $k=J_gh+o(\|h\|)$. Then $f(g(x)+k)=f(g(x))+J_fk+o(\|k\|)=f(g(x))+J_fJ_gh+o(\|h\|)$, since $\|k\|\le C\|h\|$ for small $h$. The matrix multiplying $h$ is $J_fJ_g$.
:::

In coordinates, with $y=g(x)$ and scalar $L=f(y)$:
$$\frac{\partial L}{\partial x_j}=\sum_i\frac{\partial L}{\partial y_i}\frac{\partial y_i}{\partial x_j}.$$
Read it as: **sum over every path** by which $x_j$ influences $L$. For gradients as columns it reads $\nabla_xL=J_g^\top\nabla_yL$.

## Derivatives you should be able to derive

| Function | Gradient or Jacobian | Reason |
| --- | --- | --- |
| $a^\top x$ | $a$ | linear in $x$ |
| $Ax$ | Jacobian $A$ | it is its own linear part |
| $x^\top Ax$ | $(A+A^\top)x$ | product rule |
| $\frac12\|Ax-b\|^2$ | $A^\top(Ax-b)$ | chain rule |
| $\sigma(x)$ elementwise | Jacobian $\operatorname{diag}(\sigma'(x))$ | $y_i$ depends only on $x_i$ |
| $L(Wx)$ with $\delta=\nabla_zL$, $z=Wx$ | $\nabla_WL=\delta x^\top$ | shown below |

:::ex Gradient with respect to a weight matrix
Let $z=Wx$ and $L=L(z)$ with $\delta=\nabla_zL$. Only $z_i$ depends on $W_{ij}$, and $\partial z_i/\partial W_{ij}=x_j$. So $\partial L/\partial W_{ij}=\delta_ix_j$, which is entry $(i,j)$ of the outer product $\delta x^\top$. Shapes agree: $W$ is $m\times n$, $\delta$ is $m\times1$, $x^\top$ is $1\times n$.
:::

:::ex Quadratic form from the definition
$(x+h)^\top A(x+h)=x^\top Ax+h^\top Ax+x^\top Ah+h^\top Ah=x^\top Ax+\big((A+A^\top)x\big)^\top h+O(\|h\|^2)$. The vector multiplying $h$ is the gradient. For symmetric $A$ it is $2Ax$.
:::

Derivatives of the common activations:

$$\sigma(z)=\frac1{1+e^{-z}},\quad\sigma'=\sigma(1-\sigma);\qquad\tanh'(z)=1-\tanh^2(z);\qquad\mathrm{ReLU}'(z)=\begin{cases}1&z>0\\0&z<0.\end{cases}$$

At $z=0$ ReLU has no derivative. Libraries use $0$ there, which is a valid *subgradient*.

## Second derivatives

:::def Hessian
The **Hessian** of $f:\mathbb R^n\to\mathbb R$ is $H_{ij}=\dfrac{\partial^2f}{\partial x_i\partial x_j}$. If the second derivatives are continuous, $H$ is symmetric.
:::

:::thm Second-order Taylor expansion
If $f$ has continuous second derivatives, $f(x+h)=f(x)+\nabla f(x)^\top h+\tfrac12h^\top H(x)h+o(\|h\|^2)$.
:::

At a **critical point** $\nabla f=0$, so the Hessian decides the local shape through its eigenvalues:

- all positive: a strict local minimum;
- all negative: a strict local maximum;
- both signs: a **saddle point**, downhill in some directions and uphill in others;
- some zero: the test is inconclusive.

:::use
Second-order training methods (Newton, Gauss–Newton, L-BFGS) use $H$ or an approximation to it. A network with $n$ parameters has an $n\times n$ Hessian, which cannot be stored for $n=10^6$. That is why first-order methods dominate.
:::

:::quiz
$f(x)=\|x\|^2$. What is $\nabla f(x)$?
- [ ] $2\|x\|$ :: This is a number. The gradient must have the same shape as $x$.
- [x] $2x$ :: Correct: it is $x^\top Ax$ with $A=I$, so $(I+I)x=2x$.
- [ ] $2x^\top$ :: That is the Jacobian, a row. With our convention the gradient is a column.
:::

:::quiz
At a critical point the Hessian has eigenvalues $4$ and $-0.1$. The point is
- [ ] a local minimum, because the positive eigenvalue is larger :: One negative eigenvalue is enough to give a downhill direction.
- [x] a saddle point :: Correct. Moving along the second eigenvector decreases $f$, slowly.
- [ ] undecided :: The test is only inconclusive when an eigenvalue is zero and the others share one sign.
:::

:::prob
Derive the gradient of $L(w)=\frac12\|Xw-y\|^2+\frac\lambda2\|w\|^2$ and solve $\nabla L=0$.
---
$\nabla L=X^\top(Xw-y)+\lambda w$. Setting it to zero gives $(X^\top X+\lambda I)w=X^\top y$. For $\lambda>0$ the matrix is positive definite, since $v^\top(X^\top X+\lambda I)v=\|Xv\|^2+\lambda\|v\|^2>0$, so it is invertible and $w=(X^\top X+\lambda I)^{-1}X^\top y$. This is ridge regression.
:::

:::prob
Let $z=XW$ where $X$ is $B\times d$ and $W$ is $d\times h$, and let $G=\partial L/\partial Z$ have shape $B\times h$. Show that $\partial L/\partial W=X^\top G$.
---
$Z_{bk}=\sum_jX_{bj}W_{jk}$, so $\partial Z_{bk}/\partial W_{jk}=X_{bj}$. Summing over paths, $\partial L/\partial W_{jk}=\sum_bG_{bk}X_{bj}=(X^\top G)_{jk}$. Shapes: $(d\times B)(B\times h)=d\times h$. The sum over $b$ is the sum over the mini-batch.
:::

# backprop | Computational graphs and backpropagation | Reverse-mode differentiation, by hand and in code

> Backpropagation is the chain rule evaluated in the cheapest order. One forward pass and one backward pass give the derivative with respect to every parameter.

## A function as a graph

Break a computation into elementary steps. Each step is a node, and arrows show which values feed which. For one sigmoid neuron with squared loss:

$$p=wx,\quad z=p+b,\quad a=\sigma(z),\quad L=\tfrac12(a-y)^2 .$$

For each node $v$ define its **adjoint** $\bar v=\partial L/\partial v$. Start with $\bar L=1$ and move backwards. Each node passes to its parents its own adjoint times the local derivative.

:::fig backprop Step through one forward and one backward pass
Values appear above each node in the forward pass, gradients below it in the backward pass. Change an input and step again. With $w=0.5$, $x=2$, $b=-1$, $y=1$ you can check every number by hand.
:::

:::ex The default numbers by hand
Forward: $p=1$, $z=0$, $a=0.5$, $L=\frac12(-0.5)^2=0.125$.

Backward: $\bar a=a-y=-0.5$. Then $\bar z=\bar a\,a(1-a)=-0.5\cdot0.25=-0.125$. The addition node copies the gradient: $\bar p=\bar b=-0.125$. The product node swaps its inputs: $\bar w=\bar p\,x=-0.25$ and $\bar x=\bar p\,w=-0.0625$.

A gradient step with rate $0.1$ gives $w\leftarrow0.5+0.025$ and $b\leftarrow-1+0.0125$. Both move $a$ up towards $y=1$.
:::

Three local rules cover most of a network:

- **Add** copies the incoming gradient to every input.
- **Multiply** sends each input the gradient times the *other* input.
- **Max or ReLU** sends the gradient to the active input only.

If a value is used in several places, its adjoint is the **sum** of what comes back along each path. Weight sharing in CNNs and RNNs relies on this.

## Why backwards?

Suppose $L=f_K\circ\dots\circ f_1(x)$ with Jacobians $J_1,\dots,J_K$. The gradient is $J_1^\top J_2^\top\cdots J_K^\top\cdot1$. Associativity lets us choose the order of multiplication.

- **Reverse mode** starts from the scalar loss. Every intermediate result is a *vector*, so each step is a matrix–vector product.
- **Forward mode** starts from the input. It needs one pass *per input dimension*, or carries whole matrices.

:::thm Cost of reverse mode
If $L:\mathbb R^n\to\mathbb R$ is computed by a graph of elementary operations with at most two inputs each, all $n$ partial derivatives can be computed with a number of operations that is at most a small constant times the cost of computing $L$, independent of $n$.
:::

:::proof
Process nodes in reverse topological order. When node $v$ is reached, every consumer of $v$ has already added its contribution, so $\bar v$ is complete. Node $v$ then sends $\bar v\cdot\partial v/\partial u$ to each of its at most two parents $u$, which costs a constant number of operations. Each node is processed once, so the total is proportional to the number of nodes, which is the cost of the forward pass.
:::

For a network with $10^7$ parameters, forward mode or finite differences would need $10^7$ passes. Reverse mode needs one. The price is memory: the forward values must be stored until the backward pass uses them.

## Backpropagation for a multilayer perceptron

For layers $\ell=1,\dots,K$ with $a^{0}=x$:

$$z^{\ell}=W^{\ell}a^{\ell-1}+b^{\ell},\qquad a^{\ell}=\phi(z^{\ell}).$$

Define the **error signal** $\delta^\ell=\partial L/\partial z^\ell$.

:::thm Backpropagation equations
$$\delta^K=\nabla_{a^K}L\odot\phi'(z^K),\qquad\delta^\ell=\big(W^{\ell+1}\big)^\top\delta^{\ell+1}\odot\phi'(z^\ell),$$
$$\frac{\partial L}{\partial W^\ell}=\delta^\ell\,(a^{\ell-1})^\top,\qquad\frac{\partial L}{\partial b^\ell}=\delta^\ell .$$
Here $\odot$ is the elementwise product.
:::

:::proof
The Jacobian of $z^{\ell+1}=W^{\ell+1}\phi(z^\ell)+b^{\ell+1}$ with respect to $z^\ell$ is $W^{\ell+1}\operatorname{diag}(\phi'(z^\ell))$. The chain rule in gradient form gives $\delta^\ell=\operatorname{diag}(\phi'(z^\ell))(W^{\ell+1})^\top\delta^{\ell+1}$, which is the second equation. The first is the same step for the last activation. The weight gradient is the outer-product result from chapter 3 applied to $z^\ell=W^\ell a^{\ell-1}+b^\ell$, and $\partial z^\ell/\partial b^\ell=I$.
:::

Look at the recursion for $\delta^\ell$. Going back through each layer multiplies by $\phi'(z)$ and by $W^\top$. If those factors are typically below one the signal dies out, and if above one it blows up. Initialisation, normalisation and residual connections all exist to control this product.

## Write it once in NumPy

```python
import numpy as np
rng = np.random.default_rng(0)

def forward(X, W1, b1, W2, b2):
    Z1 = X @ W1 + b1            # (B, h)
    A1 = np.tanh(Z1)
    Z2 = A1 @ W2 + b2           # (B, 1), a linear output
    return Z1, A1, Z2

def loss_and_grads(X, y, W1, b1, W2, b2):
    B = X.shape[0]
    Z1, A1, Z2 = forward(X, W1, b1, W2, b2)
    L = 0.5 * np.mean((Z2 - y) ** 2)
    d2 = (Z2 - y) / B                    # dL/dZ2
    gW2, gb2 = A1.T @ d2, d2.sum(0)
    d1 = (d2 @ W2.T) * (1 - A1 ** 2)     # dL/dZ1
    gW1, gb1 = X.T @ d1, d1.sum(0)
    return L, (gW1, gb1, gW2, gb2)

# gradient check on one weight
X, y = rng.normal(size=(8, 3)), rng.normal(size=(8, 1))
W1, b1 = rng.normal(size=(3, 5)), np.zeros(5)
W2, b2 = rng.normal(size=(5, 1)), np.zeros(1)
_, g = loss_and_grads(X, y, W1, b1, W2, b2)
eps = 1e-5
Wp, Wm = W1.copy(), W1.copy(); Wp[1, 2] += eps; Wm[1, 2] -= eps
num = (loss_and_grads(X, y, Wp, b1, W2, b2)[0]
     - loss_and_grads(X, y, Wm, b1, W2, b2)[0]) / (2 * eps)
print(num, g[0][1, 2])   # should agree to about 1e-9
```

:::prop Central differences are second order
If $f$ has a continuous third derivative, $\dfrac{f(x+\epsilon)-f(x-\epsilon)}{2\epsilon}=f'(x)+O(\epsilon^2)$.
:::

:::proof
Expand both terms by Taylor: $f(x\pm\epsilon)=f\pm\epsilon f'+\frac{\epsilon^2}2f''\pm O(\epsilon^3)$. Subtracting cancels $f$ and $f''$, and dividing by $2\epsilon$ leaves $f'+O(\epsilon^2)$.
:::

:::trap
Making $\epsilon$ as small as possible in a gradient check. Below about $10^{-6}$ in double precision, subtracting two nearly equal numbers loses more digits than the smaller $\epsilon$ gains. Use $10^{-5}$ and float64.
:::

:::quiz
In a graph, $x$ feeds both $u=x^2$ and $v=3x$, and $L=u+v$. What is $\bar x$ at $x=2$?
- [ ] $4$ :: That is only the path through $u$.
- [x] $7$ :: Correct: the paths add, $2x+3=7$.
- [ ] $12$ :: Contributions along different paths are added, not multiplied.
:::

:::prob
Derive the backward pass for $L=\frac12\|W_2\,\mathrm{ReLU}(W_1x)-y\|^2$ with $W_1=\begin{pmatrix}1&-1\\2&0\end{pmatrix}$, $W_2=(1\ \ 1)$, $x=(1,2)^\top$, $y=0$.
---
Forward: $z=W_1x=(-1,2)^\top$, $a=(0,2)^\top$, output $2$, $L=2$.

Backward: $\delta_2=2$. $\partial L/\partial W_2=\delta_2a^\top=(0\ \ 4)$. $\delta_1=W_2^\top\delta_2\odot(0,1)^\top=(0,2)^\top$. $\partial L/\partial W_1=\delta_1x^\top=\begin{pmatrix}0&0\\2&4\end{pmatrix}$.

The first hidden unit is inactive, so its weights get no gradient at all from this example.
:::

:::prob
A network has input size $n$, output size $m$ and equal layer widths in between. When is forward-mode differentiation cheaper than reverse mode for the full Jacobian?
---
Forward mode needs one pass per input, so $n$ passes. Reverse mode needs one per output, so $m$ passes. Forward mode wins when $n<m$. Training has $m=1$ (the loss) and huge $n$ (the parameters), the best case for reverse mode.
:::

# probability | Probability and random vectors | Expectation, covariance, Gaussians, sampling and mini-batches

> Data are samples from an unknown distribution, and a mini-batch gradient is a random estimate of the true gradient. Both statements need this chapter.

## Random variables and expectation

A **discrete** random variable has a mass function $p(x)=P(X=x)$ with $\sum_xp(x)=1$. A **continuous** one has a density $p(x)\ge0$ with $\int p(x)\,dx=1$ and $P(X\in A)=\int_Ap(x)\,dx$. A density can exceed $1$: it is probability *per unit length*.

:::def Expectation, variance, covariance
$\mathbb E[g(X)]=\sum_xg(x)p(x)$ or $\int g(x)p(x)\,dx$. $\operatorname{Var}(X)=\mathbb E[(X-\mathbb EX)^2]=\mathbb E[X^2]-(\mathbb EX)^2$. $\operatorname{Cov}(X,Y)=\mathbb E[(X-\mathbb EX)(Y-\mathbb EY)]$.
:::

Rules used constantly:

- $\mathbb E[aX+bY]=a\mathbb EX+b\mathbb EY$ **always**, even without independence.
- $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$.
- If $X,Y$ are independent, $\mathbb E[XY]=\mathbb EX\,\mathbb EY$ and $\operatorname{Var}(X+Y)=\operatorname{Var}X+\operatorname{Var}Y$.

## Joint, marginal, conditional

$$p(x)=\sum_yp(x,y),\qquad p(y\mid x)=\frac{p(x,y)}{p(x)},\qquad p(x_1,\dots,x_n)=\prod_{t=1}^np(x_t\mid x_1,\dots,x_{t-1}).$$

The last identity is the **chain rule of probability**. It needs no assumption, and it is what a language model computes one word at a time.

:::thm Bayes' theorem
If $P(B)>0$ then $P(A\mid B)=\dfrac{P(B\mid A)P(A)}{P(B)}$, where $P(B)=\sum_iP(B\mid A_i)P(A_i)$ over any partition $\{A_i\}$.
:::

:::ex Why a good test can still be wrong most of the time
A defect affects $1\%$ of parts. A detector flags $95\%$ of defective parts and $5\%$ of good ones. Given a flag, the probability of a defect is
$$\frac{0.95\cdot0.01}{0.95\cdot0.01+0.05\cdot0.99}=\frac{0.0095}{0.059}\approx0.16 .$$
With rare classes, accuracy is a poor measure. This is why precision and recall exist (chapter 8).
:::

## Random vectors and the Gaussian

For a random vector $X\in\mathbb R^d$ with mean $\mu$, the **covariance matrix** is $\Sigma=\mathbb E[(X-\mu)(X-\mu)^\top]$.

:::prop Linear transformations
$\Sigma$ is symmetric PSD. If $Y=AX+b$ then $\mathbb EY=A\mu+b$ and $\operatorname{Cov}(Y)=A\Sigma A^\top$.
:::

:::proof
$v^\top\Sigma v=\mathbb E[(v^\top(X-\mu))^2]\ge0$. And $\operatorname{Cov}(Y)=\mathbb E[A(X-\mu)(X-\mu)^\top A^\top]=A\Sigma A^\top$ by linearity.
:::

:::def Gaussian distribution
In one dimension $\mathcal N(x;\mu,\sigma^2)=\dfrac1{\sqrt{2\pi\sigma^2}}\exp\!\Big(-\dfrac{(x-\mu)^2}{2\sigma^2}\Big)$. In $d$ dimensions, with positive definite $\Sigma$,
$$\mathcal N(x;\mu,\Sigma)=\frac1{(2\pi)^{d/2}|\Sigma|^{1/2}}\exp\!\Big(-\tfrac12(x-\mu)^\top\Sigma^{-1}(x-\mu)\Big).$$
:::

The level sets are ellipsoids. Their axes are the eigenvectors of $\Sigma$ and their half-lengths are proportional to $\sqrt{\lambda_i}$. To sample, draw $\epsilon\sim\mathcal N(0,I)$ and output $\mu+A\epsilon$ with $AA^\top=\Sigma$.

:::fig gauss2 A two-dimensional Gaussian
Change the two standard deviations and the correlation. The ellipses hold about 39% and 86% of the points. The brown line is the average of $x_2$ for each value of $x_1$.
:::

## Averages settle down

:::thm Chebyshev and the law of large numbers
If $X_1,\dots,X_n$ are independent with mean $\mu$ and variance $\sigma^2$, the average $\bar X_n$ satisfies $\mathbb E\bar X_n=\mu$, $\operatorname{Var}\bar X_n=\sigma^2/n$ and
$$P(|\bar X_n-\mu|\ge t)\le\frac{\sigma^2}{nt^2}\to0 .$$
:::

:::proof
The mean and variance follow from the rules above. For any random variable $Z\ge0$ and $c>0$, $\mathbb EZ\ge c\,P(Z\ge c)$ (Markov's inequality), because $Z\ge c\,\mathbf 1[Z\ge c]$. Apply it to $Z=(\bar X_n-\mu)^2$ with $c=t^2$.
:::

:::thm Central limit theorem
Under the same assumptions with $\sigma^2<\infty$ and identically distributed $X_i$, $\dfrac{\bar X_n-\mu}{\sigma/\sqrt n}$ converges in distribution to $\mathcal N(0,1)$.
:::

:::fig clt Averages of almost anything look Gaussian
Pick a distribution and increase the number of terms averaged. Bars show 6000 standardised averages and the curve is the standard normal density. Skewed distributions need more terms.
:::

## The mini-batch gradient

The training loss is an average $L(\theta)=\frac1N\sum_{i=1}^N\ell_i(\theta)$. Pick $B$ indices uniformly at random with replacement and use $g=\frac1B\sum_{b}\nabla\ell_{i_b}(\theta)$.

:::prop Mini-batch gradients are unbiased
$\mathbb E[g]=\nabla L(\theta)$, and $\mathbb E\|g-\nabla L\|^2=\sigma^2/B$ where $\sigma^2=\frac1N\sum_i\|\nabla\ell_i-\nabla L\|^2$.
:::

:::proof
Each term has expectation $\frac1N\sum_i\nabla\ell_i=\nabla L$, so the average does too. The $B$ terms are independent, so the variances add and dividing by $B$ leaves $\sigma^2/B$.
:::

The error in the gradient shrinks only like $1/\sqrt B$. Four times the computation halves the noise. That is why small batches are efficient early in training.

:::quiz
$X$ has mean $0$ and variance $1$. What is the variance of $w_1X_1+\dots+w_nX_n$ for independent copies $X_i$?
- [ ] $\sum_iw_i$ :: Variance scales with the square of each coefficient.
- [x] $\sum_iw_i^2$ :: Correct. With $\operatorname{Var}(w_i)=1/n$ the total stays near $1$, which is the idea behind Xavier initialisation.
- [ ] $(\sum_iw_i)^2$ :: This would hold if all the $X_i$ were the same variable.
:::

:::prob
Let $X\sim\mathcal N(0,\Sigma)$ with $\Sigma=Q\Lambda Q^\top$, $\Lambda$ positive. Show that $Y=\Lambda^{-1/2}Q^\top X$ has covariance $I$. What is this operation called?
---
$\operatorname{Cov}(Y)=\Lambda^{-1/2}Q^\top(Q\Lambda Q^\top)Q\Lambda^{-1/2}=\Lambda^{-1/2}\Lambda\Lambda^{-1/2}=I$. It is called **whitening**. Batch normalisation is a cheap version that rescales each coordinate separately.
:::

:::prob
Let $q,k\in\mathbb R^d$ have independent entries with mean $0$ and variance $1$. Find the mean and variance of $q^\top k$.
---
$\mathbb E[q_ik_i]=0$ and $\operatorname{Var}(q_ik_i)=\mathbb E[q_i^2]\mathbb E[k_i^2]=1$. Summing $d$ independent terms gives mean $0$ and variance $d$, so typical size $\sqrt d$. This is the reason for dividing by $\sqrt d$ in scaled dot-product attention (chapter 11).
:::

# likelihood | Likelihood, entropy and loss functions | Where squared error, cross-entropy and softmax come from

> Loss functions are not arbitrary. Squared error and cross-entropy are both the negative log-likelihood of a probabilistic model.

## Maximum likelihood

Given independent data $x_1,\dots,x_N$ and a model $p_\theta$, the **likelihood** is $\prod_ip_\theta(x_i)$. The **maximum likelihood estimate** (MLE) maximises it, equivalently minimises the average **negative log-likelihood**

$$\mathrm{NLL}(\theta)=-\frac1N\sum_{i=1}^N\log p_\theta(x_i).$$

The logarithm turns products into sums and avoids numerical underflow. It is increasing, so the maximiser does not change.

:::ex Coin flips
With $k$ heads in $N$ flips and $P(\text{head})=\theta$, $\mathrm{NLL}=-\frac1N\big[k\log\theta+(N-k)\log(1-\theta)\big]$. Setting the derivative to zero, $\frac k\theta=\frac{N-k}{1-\theta}$, so $\hat\theta=k/N$.
:::

:::thm Squared error is Gaussian likelihood
If $y=f_\theta(x)+\varepsilon$ with $\varepsilon\sim\mathcal N(0,\sigma^2)$ and fixed $\sigma$, then maximising the conditional likelihood of the outputs is the same as minimising $\sum_i(y_i-f_\theta(x_i))^2$.
:::

:::proof
$-\log p(y_i\mid x_i)=\frac{(y_i-f_\theta(x_i))^2}{2\sigma^2}+\frac12\log(2\pi\sigma^2)$. Sum over $i$. The second term does not depend on $\theta$ and the factor $1/2\sigma^2$ does not move the minimiser.
:::

## Entropy and divergence

:::def Entropy, cross-entropy, KL divergence
For distributions $p,q$ on a finite set, with $0\log0=0$:
$$H(p)=-\sum_xp(x)\log p(x),\quad H(p,q)=-\sum_xp(x)\log q(x),\quad D_{\mathrm{KL}}(p\|q)=\sum_xp(x)\log\frac{p(x)}{q(x)} .$$
:::

With base-2 logarithms the unit is the bit. $H(p)$ is the average number of bits needed to encode samples from $p$ with the best code, and $H(p,q)$ is the cost when the code was designed for $q$. The difference is the KL divergence:

$$H(p,q)=H(p)+D_{\mathrm{KL}}(p\|q).$$

:::thm Gibbs' inequality
$D_{\mathrm{KL}}(p\|q)\ge0$, with equality exactly when $p=q$.
:::

:::proof
Use $\log t\le t-1$, with equality only at $t=1$. Summing over $x$ with $p(x)>0$,
$$-D_{\mathrm{KL}}(p\|q)=\sum p(x)\log\frac{q(x)}{p(x)}\le\sum p(x)\Big(\frac{q(x)}{p(x)}-1\Big)=\sum q(x)-\sum p(x)\le1-1=0 .$$
Equality needs $q(x)=p(x)$ wherever $p(x)>0$.
:::

So for fixed $p$, minimising cross-entropy over $q$ drives $q$ to $p$. Maximum likelihood is the special case where $p$ is the empirical distribution of the data.

:::fig entropy Drag the bars of two distributions
Blue is $p$, pink is $q$. Heights are renormalised so that each set sums to one. Make $q$ tiny where $p$ is large and compare the two KL divergences: they are not symmetric.
:::

## Softmax and its gradient

A network produces real-valued scores (**logits**) $z\in\mathbb R^K$. The softmax turns them into probabilities:

$$p_i=\operatorname{softmax}(z)_i=\frac{e^{z_i}}{\sum_je^{z_j}} .$$

Adding a constant to every logit changes nothing. Dividing by a **temperature** $\tau<1$ sharpens the distribution, and $\tau>1$ flattens it. For $K=2$ it reduces to the sigmoid of $z_1-z_2$.

:::thm Gradient of softmax with cross-entropy
Let $L=-\sum_iy_i\log p_i$ with $p=\operatorname{softmax}(z)$ and $\sum_iy_i=1$. Then $\nabla_zL=p-y$.
:::

:::proof
$\log p_i=z_i-\log\sum_je^{z_j}$, so $L=-\sum_iy_iz_i+\log\sum_je^{z_j}$, using $\sum y_i=1$. The derivative of the last term with respect to $z_k$ is $e^{z_k}/\sum_je^{z_j}=p_k$. Hence $\partial L/\partial z_k=p_k-y_k$.
:::

The gradient is "prediction minus target". It does not vanish when the network is confidently wrong, which is the main reason to prefer cross-entropy to squared error for classification.

:::fig softmax Logits, probabilities, loss and gradient
Move the logits and pick the true class. The lower bars are the gradient $p-y$. Make the network confidently wrong and see that the loss grows and the gradient stays large.
:::

:::trap Compute from logits, not from probabilities
`log(softmax(z))` fails when a probability underflows to zero. Use the identity $\log\sum_je^{z_j}=m+\log\sum_je^{z_j-m}$ with $m=\max_jz_j$. Library functions such as `CrossEntropyLoss` in PyTorch take raw logits and do this for you, so do not apply softmax first.
:::

## Priors and regularisation

Bayesian reasoning puts a prior $p(\theta)$ on the parameters. The **maximum a posteriori** (MAP) estimate minimises $-\sum_i\log p_\theta(x_i)-\log p(\theta)$.

:::prop Weight decay is a Gaussian prior
With $\theta\sim\mathcal N(0,\tau^2I)$ the extra term is $\frac1{2\tau^2}\|\theta\|^2$ plus a constant. A Laplace prior gives a multiple of $\|\theta\|_1$.
:::

:::use
Sparse autoencoders add $\sum_jD_{\mathrm{KL}}(\rho\,\|\,\hat\rho_j)$, a KL divergence between a target activation rate and the measured one. BERT is trained with softmax cross-entropy over the vocabulary at each masked position.
:::

:::quiz
A model gives the correct class probability $0.5$ on every example. What is its cross-entropy loss with natural logarithms?
- [ ] $0.5$ :: The loss is $-\log$ of the probability.
- [x] $\ln2\approx0.693$ :: Correct. For $K$ equally likely classes the starting loss should be near $\ln K$, a useful check when training begins.
- [ ] $1$ :: That is the value in bits, with base-2 logarithms.
:::

:::prob
With a sigmoid output $a=\sigma(z)$ and target $y=1$, compare $\partial L/\partial z$ for squared error $\frac12(a-1)^2$ and for cross-entropy $-\log a$ when $z=-10$.
---
Squared error: $(a-1)\,a(1-a)\approx-1\cdot4.5\times10^{-5}\cdot1$, almost zero although the prediction is completely wrong. Cross-entropy: $a-1\approx-1$. The factor $\sigma'(z)$ cancels, so learning proceeds at full speed.
:::

:::prob
Show that among distributions on $K$ outcomes the uniform one has the largest entropy, $\log K$.
---
Let $u$ be uniform. $0\le D_{\mathrm{KL}}(p\|u)=\sum p\log p+\log K=\log K-H(p)$. So $H(p)\le\log K$, with equality only when $p=u$.
:::

# optim | Optimisation | Convexity, gradient descent, momentum, Adam and second-order methods

> Training means minimising a loss. The step size you can take is set by the steepest curvature, and the time you need is set by the ratio of the steepest to the flattest.

## Convex functions

:::def Convexity
$f$ is **convex** if $f(tx+(1-t)y)\le tf(x)+(1-t)f(y)$ for all $x,y$ and $t\in[0,1]$. For twice differentiable $f$ this is equivalent to $H(x)\succeq0$ everywhere.
:::

:::thm Local minima of convex functions are global
If $f$ is convex and differentiable, then $f(y)\ge f(x)+\nabla f(x)^\top(y-x)$ for all $x,y$. Hence $\nabla f(x)=0$ implies that $x$ is a global minimum.
:::

:::proof
Convexity gives $f(x+t(y-x))\le f(x)+t(f(y)-f(x))$, so $\frac{f(x+t(y-x))-f(x)}t\le f(y)-f(x)$. Let $t\to0$: the left side tends to $\nabla f(x)^\top(y-x)$. If the gradient is zero then $f(y)\ge f(x)$ for all $y$.
:::

Linear regression and logistic regression have convex losses. Neural networks do not, because swapping two hidden units gives a different parameter vector with the same loss, among other reasons. The convex theory still describes the behaviour near a minimum.

## Gradient descent

$$x_{t+1}=x_t-\eta\,\nabla f(x_t),\qquad\eta>0\text{ the learning rate.}$$

:::def Smoothness
$f$ is **$L$-smooth** if $\|\nabla f(x)-\nabla f(y)\|\le L\|x-y\|$. For twice differentiable $f$ this means every eigenvalue of the Hessian lies in $[-L,L]$.
:::

:::thm Descent lemma
If $f$ is $L$-smooth, then one step of gradient descent satisfies $f(x_{t+1})\le f(x_t)-\eta\big(1-\tfrac{L\eta}2\big)\|\nabla f(x_t)\|^2$. So the loss decreases whenever $0<\eta<2/L$ and $\nabla f(x_t)\neq0$.
:::

:::proof
Smoothness implies $f(y)\le f(x)+\nabla f(x)^\top(y-x)+\frac L2\|y-x\|^2$. To see this, write $f(y)-f(x)=\int_0^1\nabla f(x+s(y-x))^\top(y-x)\,ds$, subtract $\nabla f(x)^\top(y-x)$, and bound the integrand by $Ls\|y-x\|^2$. Now put $y=x-\eta\nabla f(x)$.
:::

Note that this holds without convexity. It says training can always make progress if the step is small enough, until the gradient vanishes.

:::fig eta1d One dimension: what the learning rate does
Here $f(x)=\frac12x^2$, so $L=1$ and each step multiplies $x$ by $1-\eta$. Find the rate that converges in one step, the range that oscillates, and the value where it starts to diverge.
:::

:::thm Rate on a quadratic
Let $f(x)=\frac12x^\top Ax$ with eigenvalues of $A$ in $[\mu,L]$, $\mu>0$. Then $\|x_t\|\le\rho^t\|x_0\|$ with $\rho=\max(|1-\eta\mu|,|1-\eta L|)$. The best choice $\eta=\frac2{L+\mu}$ gives $\rho=\frac{\kappa-1}{\kappa+1}$, where $\kappa=L/\mu$ is the condition number.
:::

:::proof
$x_{t+1}=(I-\eta A)x_t$. In the eigenbasis of $A$ each coordinate is multiplied by $1-\eta\lambda_i$, and $|1-\eta\lambda|$ is convex in $\lambda$, so its maximum over $[\mu,L]$ is at an endpoint. The two endpoint values are equal in size when $1-\eta\mu=\eta L-1$, which gives $\eta=2/(L+\mu)$ and $\rho=(L-\mu)/(L+\mu)$.
:::

With $\kappa=1000$ the error shrinks by only $0.2\%$ per step. This is the reason for normalising inputs, for batch normalisation, and for the methods below.

## Momentum and adaptive methods

**Stochastic gradient descent (SGD)** replaces $\nabla f$ by a mini-batch estimate $g_t$. With a constant rate it does not settle at the minimum but wanders around it, so the rate is decreased over time.

**Momentum** keeps a running sum of gradients:
$$v_{t+1}=\beta v_t+g_t,\qquad x_{t+1}=x_t-\eta v_{t+1}.$$
Components that keep their sign build up, by a factor of up to $1/(1-\beta)$. Components that alternate cancel. On quadratics, well-tuned momentum improves the rate from about $1-\frac2\kappa$ to about $1-\frac2{\sqrt\kappa}$.

**RMSProp** divides each coordinate by a running estimate of its size:
$$s_{t+1}=\beta_2s_t+(1-\beta_2)g_t^2,\qquad x_{t+1}=x_t-\eta\,\frac{g_t}{\sqrt{s_{t+1}}+\epsilon}\quad\text{(elementwise)}.$$

**Adam** combines both, with a correction for starting at zero:
$$m_t=\beta_1m_{t-1}+(1-\beta_1)g_t,\quad s_t=\beta_2s_{t-1}+(1-\beta_2)g_t^2,\quad\hat m_t=\frac{m_t}{1-\beta_1^t},\ \hat s_t=\frac{s_t}{1-\beta_2^t},\quad x_t=x_{t-1}-\eta\frac{\hat m_t}{\sqrt{\hat s_t}+\epsilon}.$$

:::prop Why Adam divides by $1-\beta^t$
If the gradients have constant mean $g$, then $\mathbb E[m_t]=(1-\beta_1^t)\,g$.
:::

:::proof
Unrolling the recursion from $m_0=0$ gives $m_t=(1-\beta_1)\sum_{i=1}^t\beta_1^{t-i}g_i$. Taking expectations, the geometric sum is $(1-\beta_1)\frac{1-\beta_1^t}{1-\beta_1}=1-\beta_1^t$.
:::

:::fig descent Four optimisers on the same surface
Click the map to choose a starting point. On the narrow valley, raise the learning rate until plain gradient descent zigzags. On the two-basin map, find starting points where momentum ends in a different valley.
:::

## Second-order methods

Minimise the second-order Taylor model instead of the first-order one. Setting its derivative to zero gives **Newton's method**:
$$x_{t+1}=x_t-H(x_t)^{-1}\nabla f(x_t).$$
On a positive definite quadratic it reaches the minimum in *one* step whatever the condition number, because $x-A^{-1}Ax=0$. Near a minimum with positive definite Hessian it converges quadratically: the number of correct digits roughly doubles each step.

Its difficulties in deep learning are the cost (storing $H$ needs $n^2$ numbers and solving needs about $n^3$ operations) and saddle points: where $H$ has a negative eigenvalue, Newton's step can move *towards* the saddle. Practical variants:

- **Gauss–Newton and Levenberg–Marquardt** replace $H$ by $J^\top J$ or $J^\top J+\lambda I$, which is never indefinite.
- **Conjugate gradient** needs only products $Hv$, which cost about as much as one extra gradient.
- **BFGS and L-BFGS** build an approximation to $H^{-1}$ from recent gradients.

## Constraints and Lagrange multipliers

To minimise $f(x)$ subject to $g(x)=0$, look for points where $\nabla f(x)=\lambda\nabla g(x)$ for some number $\lambda$. If this failed, $\nabla f$ would have a component along the constraint surface, and moving against it would reduce $f$ while staying on the surface to first order.

:::ex PCA again
Maximise $w^\top Sw$ subject to $w^\top w=1$. The condition is $2Sw=2\lambda w$, so $w$ is an eigenvector of $S$ and the value is $w^\top Sw=\lambda$. The best choice is the top eigenvector.
:::

:::trap
Reading a flat loss curve as "converged". It can also mean a saddle point, saturated activations, or a learning rate far too small. Plot the gradient norm as well as the loss.
:::

:::quiz
The largest Hessian eigenvalue near a minimum is $50$. Which learning rate makes plain gradient descent diverge there?
- [ ] $0.01$ :: The factor is $1-0.5=0.5$. This converges.
- [ ] $0.03$ :: The factor is $1-1.5=-0.5$. It oscillates but converges.
- [x] $0.05$ :: Correct: $2/L=0.04$, and $|1-0.05\cdot50|=1.5>1$.
:::

:::prob
For $f(x)=\frac12(x_1^2+100x_2^2)$, find the best fixed learning rate and the number of steps needed to reduce the distance to the minimum by a factor of $1000$.
---
$\mu=1$, $L=100$, so $\eta=2/101\approx0.0198$ and $\rho=99/101\approx0.980$. We need $\rho^t\le10^{-3}$, so $t\ge\ln1000/\ln(101/99)\approx6.908/0.0200\approx345.4$, that is 346 steps. Newton's method needs one.
:::

:::prob
Show that $f(w)=\sum_i\log(1+e^{-y_iw^\top x_i})$ with $y_i=\pm1$ is convex.
---
Let $h(s)=\log(1+e^{-s})$. Then $h'(s)=-\sigma(-s)$ and $h''(s)=\sigma(s)\sigma(-s)>0$. The Hessian of the sum is $\sum_ih''(s_i)\,x_ix_i^\top$ (since $y_i^2=1$), a non-negative combination of PSD matrices, hence PSD.
:::

# learning | Machine learning essentials | Generalisation, bias and variance, regularisation and evaluation

> The goal is low error on data the model has not seen. Training error alone cannot tell you whether you have that.

## The supervised learning setup

Data $(x_i,y_i)$ are drawn independently from an unknown distribution $\mathcal D$. For a model $f$ and loss $\ell$ define

$$\text{risk}\ R(f)=\mathbb E_{(x,y)\sim\mathcal D}\,\ell(f(x),y),\qquad\text{empirical risk}\ \hat R(f)=\frac1N\sum_{i=1}^N\ell(f(x_i),y_i).$$

We want small $R$ but can only compute $\hat R$. The difference $R-\hat R$ is the **generalisation gap**. For a fixed $f$, $\hat R(f)$ is an unbiased estimate of $R(f)$. For the $f$ chosen by *minimising* $\hat R$ it is too optimistic, because the choice adapted to the noise in this particular sample.

So split the data three ways:

- **Training set:** fit the parameters.
- **Validation set:** choose hyperparameters (depth, learning rate, when to stop).
- **Test set:** used once, at the end, to report performance.

:::trap Data leakage
Computing the mean and standard deviation for normalisation on the full dataset before splitting lets test information into training. Compute them on the training set only and reuse the same numbers for validation and test.
:::

## Linear and logistic regression

**Linear regression** predicts $f(x)=w^\top x$ and minimises $\frac1{2N}\|Xw-y\|^2$. Setting the gradient to zero gives the **normal equations** $X^\top Xw=X^\top y$. Geometrically, $Xw$ is the orthogonal projection of $y$ onto the column space of $X$.

**Logistic regression** predicts $P(y=1\mid x)=\sigma(w^\top x+b)$ and minimises the cross-entropy. By the softmax result its gradient is $\frac1N\sum_i(p_i-y_i)x_i$. It is exactly a neural network with no hidden layer, and its decision boundary is a hyperplane.

## Bias and variance

Suppose $y=f^*(x)+\varepsilon$ with $\mathbb E\varepsilon=0$ and $\operatorname{Var}\varepsilon=\sigma^2$. Let $\hat f_S$ be the model trained on a random training set $S$, and $\bar f(x)=\mathbb E_S\hat f_S(x)$.

:::thm Bias–variance decomposition
At any fixed input $x$, for a new observation $y$ independent of $S$,
$$\mathbb E_{S,\varepsilon}\big[(y-\hat f_S(x))^2\big]=\underbrace{\sigma^2}_{\text{noise}}+\underbrace{\big(f^*(x)-\bar f(x)\big)^2}_{\text{bias}^2}+\underbrace{\mathbb E_S\big[(\hat f_S(x)-\bar f(x))^2\big]}_{\text{variance}} .$$
:::

:::proof
Write $y-\hat f_S=\varepsilon+(f^*-\bar f)+(\bar f-\hat f_S)$ and square. The three squared terms give the three parts. The cross terms vanish: $\varepsilon$ has mean zero and is independent of $S$, the middle term is a constant, and $\mathbb E_S[\bar f-\hat f_S]=0$.
:::

A model that is too simple **underfits** (high bias, both errors high). A model that is too flexible **overfits** (high variance, training error low, validation error high).

:::fig polyfit Fit a polynomial to noisy points
Raise the degree with no regularisation and watch the training error fall while the test error first falls and then climbs. Then keep a high degree and increase $\lambda$.
:::

Very large networks often generalise well even when they fit the training data exactly. This does not contradict the decomposition, which always holds. It shows that parameter count is a poor measure of the variance of the *trained* model, because the optimiser prefers some solutions to others.

## Regularisation

**L2 (weight decay).** Add $\frac\lambda2\|w\|^2$. A gradient step becomes $w\leftarrow(1-\eta\lambda)w-\eta\nabla L$: the weights shrink a little each step.

:::prop What ridge regression does in the SVD basis
If $X=U\Sigma V^\top$, the solution of $\min\|Xw-y\|^2+\lambda\|w\|^2$ is $w=\sum_i\dfrac{\sigma_i}{\sigma_i^2+\lambda}(u_i^\top y)\,v_i$.
:::

:::proof
$(X^\top X+\lambda I)w=X^\top y$ becomes $(\sigma_i^2+\lambda)(v_i^\top w)=\sigma_i(u_i^\top y)$ in the basis $\{v_i\}$.
:::

Without regularisation the factor is $1/\sigma_i$, which explodes for directions with little data. Ridge leaves large $\sigma_i$ almost unchanged and suppresses small ones.

**L1.** Adding $\lambda\|w\|_1$ sets many weights exactly to zero. In one dimension, minimising $\frac12(w-a)^2+\lambda|w|$ gives $w=\operatorname{sign}(a)\max(|a|-\lambda,0)$: anything smaller than $\lambda$ becomes zero.

**Early stopping.** Stop when the validation loss stops improving. Starting from zero weights, gradient descent fits the large-$\sigma$ directions first, so stopping early acts much like ridge.

**Dropout.** During training set each activation to zero with probability $p$ and divide the rest by $1-p$, so the expected value is unchanged. At test time use every unit.

**More data and augmentation.** Random crops, flips and noise reduce variance directly.

## Measuring a classifier

With true positives TP, false positives FP and false negatives FN:

$$\text{precision}=\frac{TP}{TP+FP},\qquad\text{recall}=\frac{TP}{TP+FN},\qquad F_1=\frac{2\cdot\text{precision}\cdot\text{recall}}{\text{precision}+\text{recall}} .$$

A model that always says "negative" on data with $1\%$ positives has $99\%$ accuracy and zero recall.

:::quiz
Training loss is $0.02$ and validation loss is $0.9$. What should you try first?
- [ ] A larger network :: The network already fits the training data. More capacity is unlikely to help.
- [x] More data, augmentation, weight decay or dropout :: Correct. This is a large generalisation gap, so reduce variance.
- [ ] A higher learning rate :: Optimisation is working: the training loss is already very low.
:::

:::prob
Show that for a fixed model $f$ and $N$ independent test examples with 0–1 loss, the test error has standard deviation at most $\frac1{2\sqrt N}$. How many examples do you need to know the error to within about $\pm1\%$ (two standard deviations)?
---
Each loss is a Bernoulli variable with variance $r(1-r)\le\frac14$. The average has variance at most $\frac1{4N}$. Two standard deviations equal $1/\sqrt N$, so $1/\sqrt N\le0.01$ needs $N\ge10\,000$.
:::

:::prob
Derive the one-dimensional L1 solution $w=\operatorname{sign}(a)\max(|a|-\lambda,0)$.
---
For $w>0$ the derivative is $w-a+\lambda$, zero at $w=a-\lambda$, valid only if $a>\lambda$. For $w<0$ we get $w=a+\lambda$, valid only if $a<-\lambda$. If $|a|\le\lambda$, the function decreases as $w$ approaches $0$ from both sides, so the minimum is at $w=0$.
:::

# mlp | From perceptrons to deep networks | Convergence theorem, XOR, activations, universal approximation, initialisation

> A single neuron can only draw a straight boundary. One hidden layer can, in principle, represent any continuous function.

## The perceptron

The perceptron predicts $\hat y=\operatorname{sign}(w^\top x)$ with labels $y\in\{-1,+1\}$. Include the bias by adding a constant feature $x_0=1$.

:::alg Perceptron learning rule
Start with $w=0$. Go through the examples repeatedly. Whenever $y_i\,w^\top x_i\le0$ (a mistake), set $w\leftarrow w+y_ix_i$. Stop after a full pass with no mistakes.
:::

:::thm Perceptron convergence (Novikoff)
Suppose $\|x_i\|\le R$ for all $i$ and some unit vector $w^*$ satisfies $y_i\,w^{*\top}x_i\ge\gamma>0$ for all $i$. Then the algorithm makes at most $(R/\gamma)^2$ mistakes.
:::

:::proof
Let $w_k$ be the weights after $k$ mistakes. Two facts:

**Progress.** $w^{*\top}w_k=w^{*\top}w_{k-1}+y_i\,w^{*\top}x_i\ge w^{*\top}w_{k-1}+\gamma$, so $w^{*\top}w_k\ge k\gamma$.

**Slow growth.** $\|w_k\|^2=\|w_{k-1}\|^2+2y_i\,w_{k-1}^\top x_i+\|x_i\|^2\le\|w_{k-1}\|^2+R^2$, because the middle term is $\le0$ on a mistake. So $\|w_k\|^2\le kR^2$.

By Cauchy–Schwarz, $k\gamma\le w^{*\top}w_k\le\|w_k\|\le\sqrt k\,R$. Hence $k\le(R/\gamma)^2$.
:::

:::fig perceptron Each mistake rotates the boundary
The ringed point is the current mistake. Compare the number of updates with the bound $(R/\gamma)^2$. Then switch to the XOR data, where no line works and the algorithm never stops.
:::

:::prop XOR is not linearly separable
No $w_1,w_2,b$ satisfy $\operatorname{sign}(w_1x_1+w_2x_2+b)=+1$ on $(0,1),(1,0)$ and $-1$ on $(0,0),(1,1)$.
:::

:::proof
The positive points require $w_2+b>0$ and $w_1+b>0$, so $w_1+w_2+2b>0$. The negative points require $b<0$ and $w_1+w_2+b<0$, so $w_1+w_2+2b<0$. Contradiction.
:::

Two hidden threshold units fix it: $h_1=[x_1+x_2>0.5]$ (OR), $h_2=[x_1+x_2>1.5]$ (AND), output $[h_1-h_2>0.5]$.

:::fig mlp Train a small network in your browser
Colour shows the network's output at each point. Try zero hidden layers on XOR, then one layer with 4 units. On the spiral compare ReLU with tanh, and one layer with two.
:::

## Representation power

:::thm Universal approximation
Let $\phi$ be a continuous function that is not a polynomial. For every continuous $f$ on a compact set $K\subset\mathbb R^n$ and every $\varepsilon>0$ there is a network with one hidden layer, $g(x)=\sum_{j=1}^mc_j\,\phi(w_j^\top x+b_j)$, with $\sup_{x\in K}|f(x)-g(x)|<\varepsilon$.
:::

:::proof Idea in one dimension with sigmoid units
A steep sigmoid $\sigma(k(x-s))$ approximates a step at $s$. The difference of two steps is a bump. A continuous function on $[a,b]$ is uniformly continuous, so a sum of narrow bumps with the right heights approximates it closely. The general proof (Cybenko 1989; Leshno and others 1993) uses functional analysis.
:::

:::trap What the theorem does not say
It does not say how many units are needed (possibly exponentially many in $n$), nor that gradient descent will find the weights, nor that the result will generalise. Depth helps with the first issue: some functions computed by a deep network of modest size need exponentially many units with one hidden layer.
:::

## Activation functions

| Function | Range | Derivative | Behaviour |
| --- | --- | --- | --- |
| Sigmoid $\sigma(z)$ | $(0,1)$ | $\sigma(1-\sigma)\le\frac14$ | Saturates, outputs not centred on zero |
| $\tanh z$ | $(-1,1)$ | $1-\tanh^2z\le1$ | Saturates, but centred |
| ReLU $\max(0,z)$ | $[0,\infty)$ | $0$ or $1$ | Cheap, does not saturate for $z>0$, can "die" |
| Leaky ReLU | $\mathbb R$ | $\alpha$ or $1$ | Avoids dead units |
| GELU $z\,\Phi(z)$ | about $[-0.17,\infty)$ | smooth | Used in BERT |

:::fig activ How saturation kills a gradient
Pick an activation and an input $z$. The number at the bottom is $\phi'(z)^{L}$, the factor a gradient picks up from the activations alone across $L$ layers.
:::

## Initialisation

If all weights start equal, every hidden unit computes the same thing and receives the same gradient, so they stay equal forever. Random initialisation breaks this symmetry. The scale matters too.

:::prop Variance through a linear layer
Let $z=\sum_{j=1}^{n}w_ja_j$ with independent zero-mean $w_j$ of variance $\sigma_w^2$, independent of the $a_j$. Then $\operatorname{Var}(z)=n\,\sigma_w^2\,\mathbb E[a^2]$ when all $a_j$ have the same second moment.
:::

:::proof
$\mathbb Ez=0$ and $\mathbb E[z^2]=\sum_{j,k}\mathbb E[w_jw_k]\mathbb E[a_ja_k]=\sum_j\sigma_w^2\mathbb E[a_j^2]$, since $\mathbb E[w_jw_k]=0$ for $j\ne k$.
:::

- **Xavier/Glorot** (tanh): near zero $\tanh z\approx z$, so keep the variance constant with $n_{\text{in}}\sigma_w^2=1$. The same argument for gradients asks for $n_{\text{out}}\sigma_w^2=1$. The compromise is $\sigma_w^2=\frac2{n_{\text{in}}+n_{\text{out}}}$.
- **He** (ReLU): if $z$ is symmetric about zero, $\mathbb E[\mathrm{ReLU}(z)^2]=\frac12\operatorname{Var}(z)$. To compensate, $\sigma_w^2=\frac2{n_{\text{in}}}$.

:::use
"Training tricks" in CS 635 covers this section together with batch normalisation, dropout, learning-rate schedules and gradient clipping. Each one controls the size of activations or gradients.
:::

:::quiz
A 20-layer network uses sigmoid activations. Ignoring the weights, what is the largest possible factor the activations contribute to the first layer's gradient?
- [ ] $1$ :: The sigmoid derivative never exceeds $1/4$.
- [x] $4^{-20}\approx10^{-12}$ :: Correct. This is the vanishing gradient problem.
- [ ] $20/4$ :: The factors multiply. They do not add.
:::

:::prob
A dataset has all points within distance $R=2$ of the origin and margin $\gamma=0.1$. What is the mistake bound? What happens to it if every point is scaled by $10$?
---
$(2/0.1)^2=400$. Scaling multiplies both $R$ and $\gamma$ by $10$, so the bound does not change. The perceptron does not depend on the overall scale of the data.
:::

:::prob
Prove that $\mathbb E[\mathrm{ReLU}(z)^2]=\frac12\mathbb E[z^2]$ when $z$ has a density symmetric about zero.
---
$\mathbb E[\mathrm{ReLU}(z)^2]=\int_0^\infty z^2p(z)\,dz=\frac12\int_{-\infty}^\infty z^2p(z)\,dz$, because $z^2p(z)$ is an even function.
:::

# conv | Convolution | Filters, output sizes, weight sharing and receptive fields

> A convolutional layer is a linear layer with two restrictions: each output looks at a small patch, and every patch uses the same weights.

## Discrete convolution

:::def Convolution and cross-correlation
For sequences $x$ and $k$, the **convolution** is $(x*k)[n]=\sum_mx[n-m]\,k[m]$. The **cross-correlation** is $(x\star k)[n]=\sum_mx[n+m]\,k[m]$.
:::

They differ only by flipping the kernel. Deep learning libraries compute cross-correlation and call it convolution. Since the kernel is learned, the flip makes no difference to what can be represented. In two dimensions a layer computes

$$y[i,j]=\sum_{u=0}^{k-1}\sum_{v=0}^{k-1}x[i+u,\,j+v]\;w[u,v]+b .$$

:::fig conv Slide a filter over an image
Click input cells to draw. Press Play to move the window. The output cell being computed is highlighted, and the sum below the grids shows the arithmetic. Change stride and padding and check the size formula.
:::

:::prop Output size
With input length $n$, kernel $k$, padding $p$ on each side and stride $s$, the output length is $\left\lfloor\dfrac{n+2p-k}s\right\rfloor+1$.
:::

:::proof
The padded input has length $n+2p$. The window starts at positions $0,s,2s,\dots$ and must satisfy $\text{start}+k\le n+2p$. The number of multiples of $s$ in $[0,n+2p-k]$ is $\lfloor(n+2p-k)/s\rfloor+1$.
:::

"Same" padding for stride $1$ and odd $k$ is $p=(k-1)/2$.

## Why it is a linear layer

Flatten $x\in\mathbb R^5$ and use the kernel $(a,b,c)$. Then

$$y=\begin{pmatrix}a&b&c&0&0\\0&a&b&c&0\\0&0&a&b&c\end{pmatrix}x .$$

This is an ordinary matrix with most entries zero (**local connectivity**) and the same three numbers repeated (**weight sharing**). So backpropagation needs nothing new: the backward pass multiplies by the transpose of this matrix, which is what a *transposed convolution* computes. The gradient of a shared weight is the sum over every place it is used.

:::thm Translation equivariance
Let $(S_ax)[n]=x[n-a]$ be a shift. Then $(S_ax)\star k=S_a(x\star k)$.
:::

:::proof
$((S_ax)\star k)[n]=\sum_mx[n+m-a]\,k[m]=(x\star k)[n-a]$.
:::

If a cat moves ten pixels to the right, its feature map moves ten pixels to the right. (At the image border, and with stride greater than one, this holds only approximately.) Pooling then adds some *invariance*: small shifts leave the pooled value unchanged.

## Channels, parameters and cost

A layer with $C_{\text{in}}$ input channels, $C_{\text{out}}$ filters and a $k\times k$ kernel has weights of shape $C_{\text{out}}\times C_{\text{in}}\times k\times k$:

$$\text{parameters}=C_{\text{out}}\,(C_{\text{in}}\,k^2+1),\qquad\text{multiplications}=H_{\text{out}}W_{\text{out}}\,C_{\text{out}}\,C_{\text{in}}\,k^2 .$$

:::ex Convolution against a dense layer
Input $32\times32\times3$, output $32\times32\times64$. A dense layer needs $3072\times65\,536\approx2.0\times10^8$ weights. A $3\times3$ convolution needs $64\,(3\cdot9+1)=1792$ parameters.
:::

A **$1\times1$ convolution** mixes channels at each pixel without looking at neighbours. It is used to change the number of channels cheaply.

## Receptive field

The **receptive field** of a unit is the set of input pixels that can affect it. For layers with kernels $k_\ell$ and strides $s_\ell$ its side length is

$$r_L=1+\sum_{\ell=1}^L(k_\ell-1)\prod_{i<\ell}s_i .$$

:::proof Why this holds
Two neighbouring units in layer $\ell-1$ are $\prod_{i<\ell}s_i$ input pixels apart. A kernel of size $k_\ell$ spans $k_\ell-1$ such gaps, so it widens the field by $(k_\ell-1)\prod_{i<\ell}s_i$.
:::

Two $3\times3$ layers see $5\times5$ pixels with $18$ weights instead of $25$ (per channel pair) and have an extra nonlinearity between them. This was the main design idea of VGG.

:::quiz
Input $224\times224$, kernel $7$, stride $2$, padding $3$. What is the output side length?
- [x] $112$ :: Correct: $\lfloor(224+6-7)/2\rfloor+1=\lfloor111.5\rfloor+1=112$.
- [ ] $111$ :: Do not forget the $+1$ for the first window position.
- [ ] $109$ :: That leaves out the padding.
:::

:::prob
Compute the parameters and output size for: input $28\times28\times1$; conv $5\times5$, 6 filters, padding 2; max-pool $2\times2$ stride 2; conv $5\times5$, 16 filters, no padding; max-pool $2\times2$ stride 2; dense layer to 120 units.
---
Conv 1: output $28\times28\times6$, parameters $6(25+1)=156$. Pool: $14\times14\times6$. Conv 2: output $10\times10\times16$, parameters $16(6\cdot25+1)=2416$. Pool: $5\times5\times16=400$. Dense: $400\cdot120+120=48\,120$ parameters. This is the start of a LeNet-5 style network. Most parameters sit in the dense layer.
:::

:::prob
Find the receptive field after four $3\times3$ convolutions where the second and fourth have stride 2.
---
Strides $1,2,1,2$. $r=1+2\cdot1+2\cdot1+2\cdot2+2\cdot2=13$. The products of the earlier strides are $1,1,2,2$.
:::

# sequence | Sequences, recurrence and attention | Unrolling, exploding gradients, embeddings and scaled dot-product attention

> A recurrent network reuses one matrix at every time step. Attention replaces the long chain with a direct, weighted lookup.

## Modelling a sequence

By the chain rule of probability, $p(w_1,\dots,w_T)=\prod_tp(w_t\mid w_1,\dots,w_{t-1})$. A **language model** estimates each factor. Its quality is reported as **perplexity**, $\exp\big(-\frac1T\sum_t\log p(w_t\mid w_{<t})\big)$, the exponential of the cross-entropy. A perplexity of $50$ means the model is as unsure as if it were choosing uniformly among 50 words.

**Embeddings.** Represent word $i$ by a one-hot vector $e_i\in\{0,1\}^V$. Multiplying by a matrix $E\in\mathbb R^{V\times d}$ gives $e_i^\top E$, which is row $i$ of $E$. So an embedding layer is a linear layer implemented as a table lookup.

## Recurrence and backpropagation through time

A simple recurrent network computes

$$h_t=\tanh(W_hh_{t-1}+W_xx_t+b),\qquad\hat y_t=W_yh_t .$$

Drawn over time, this is an ordinary deep network with one layer per time step and the *same* weights in every layer. **Backpropagation through time** is backpropagation on this unrolled graph, adding up the gradient contributions of the shared weights:

$$\frac{\partial L_T}{\partial W_h}=\sum_{t=1}^T\frac{\partial L_T}{\partial h_T}\left(\prod_{k=t+1}^T\frac{\partial h_k}{\partial h_{k-1}}\right)\frac{\partial^+h_t}{\partial W_h},\qquad\frac{\partial h_k}{\partial h_{k-1}}=\operatorname{diag}\big(\tanh'(\cdot)\big)W_h .$$

Here $\partial^+$ means the derivative treating $h_{t-1}$ as a constant.

:::thm Vanishing gradients
If $\|W_h\|_2\le s$ and $|\phi'|\le\gamma$, then $\left\|\dfrac{\partial h_T}{\partial h_t}\right\|_2\le(\gamma s)^{T-t}$. In particular the gradient decays exponentially when $\gamma s<1$.
:::

:::proof
Each factor has norm at most $\|\operatorname{diag}(\phi')\|_2\|W_h\|_2\le\gamma s$, and the spectral norm of a product is at most the product of the norms (problem in chapter 2).
:::

When the largest singular value is large enough the product can instead grow exponentially, giving **exploding gradients**.

:::fig rnngrad How far back does the gradient reach?
Set the size of the recurrent matrix and the average activation derivative. The vertical axis is logarithmic, so a straight line means exponential growth or decay.
:::

Remedies:

- **Gradient clipping** for explosion: if $\|g\|>c$, replace $g$ by $c\,g/\|g\|$. The direction is kept.
- **Gated units** for vanishing. An LSTM updates a cell state by $c_t=f_t\odot c_{t-1}+i_t\odot\tilde c_t$. With the gates held fixed, $\partial c_t/\partial c_{t-1}=\operatorname{diag}(f_t)$. When the forget gate $f_t$ is near $1$, the gradient passes almost unchanged.
- **Residual connections** use the same idea in depth: $h_{\ell+1}=h_\ell+F(h_\ell)$ has Jacobian $I+J_F$.

## Attention

In an **encoder–decoder** model the encoder compresses the input sentence into one vector, and the decoder generates from it. For long inputs that vector is a bottleneck. Attention lets the decoder look back at every encoder state.

:::def Scaled dot-product attention
Given a query $q\in\mathbb R^d$, keys $k_1,\dots,k_n\in\mathbb R^d$ and values $v_1,\dots,v_n$,
$$\alpha_i=\frac{\exp(q^\top k_i/\sqrt d)}{\sum_j\exp(q^\top k_j/\sqrt d)},\qquad\text{output}=\sum_i\alpha_iv_i .$$
For many queries at once, $\operatorname{Attention}(Q,K,V)=\operatorname{softmax}\!\big(QK^\top/\sqrt d\big)V$, with softmax along each row.
:::

It is a **soft dictionary lookup**: compare the query with every key, turn the scores into weights, and average the values. Since $\alpha_i\ge0$ and $\sum\alpha_i=1$, the output is always inside the convex hull of the values.

:::fig attn Drag the query
Dots are keys, and here each value equals its key. The bars show the attention weights. The output (brown) is the weighted average. Scaling the scores up makes the weights approach a hard choice.
:::

:::prop Why divide by $\sqrt d$
If the entries of $q$ and $k$ are independent with mean $0$ and variance $1$, then $q^\top k$ has variance $d$. Dividing by $\sqrt d$ restores variance $1$.
:::

Without the division, scores for $d=512$ would typically differ by tens. The softmax would then be almost one-hot, and its Jacobian $\operatorname{diag}(\alpha)-\alpha\alpha^\top$ would be nearly zero, so gradients would vanish.

**Self-attention** takes $Q,K,V$ from the same sequence: $Q=XW_Q$, $K=XW_K$, $V=XW_V$ with $X\in\mathbb R^{T\times d_{\text{model}}}$.

- **Shapes:** $QK^\top$ is $T\times T$, so cost and memory grow like $T^2$.
- **Masking:** for next-word prediction set the scores of future positions to $-\infty$ before the softmax. BERT does not mask the future. It hides random input words and predicts them from both sides.
- **Multi-head:** run $h$ attentions with dimension $d_{\text{model}}/h$ each and concatenate them.

:::prop Self-attention ignores order
If $P$ is a permutation matrix, applying self-attention to $PX$ gives $P$ times the result for $X$.
:::

:::proof
$PXW_Q(PXW_K)^\top=P(QK^\top)P^\top$. Softmax along rows commutes with permuting rows and columns, so the output is $P\operatorname{softmax}(\cdot)P^\top PV=P\cdot\text{output}$, because $P^\top P=I$.
:::

So a transformer needs **positional encodings** added to $X$. The sinusoidal version uses pairs $\big(\sin\omega_it,\cos\omega_it\big)$ with $\omega_i=10000^{-2i/d}$. A shift from $t$ to $t+s$ is then a fixed rotation of each pair, independent of $t$:

$$\begin{pmatrix}\sin\omega(t+s)\\\cos\omega(t+s)\end{pmatrix}=\begin{pmatrix}\cos\omega s&\sin\omega s\\-\sin\omega s&\cos\omega s\end{pmatrix}\begin{pmatrix}\sin\omega t\\\cos\omega t\end{pmatrix}.$$

:::quiz
A sequence has length $T=1000$ with 8 attention heads. How many attention weights does one self-attention layer compute per sequence?
- [ ] $8000$ :: Every position attends to every other position.
- [x] $8\times10^6$ :: Correct: $T^2=10^6$ weights in each head. This quadratic cost limits context length.
- [ ] $10^6$ :: That is one head only.
:::

:::prob
An RNN has $W_h=0.9\,Q$ with $Q$ orthogonal, and suppose $\tanh'\approx1$. By what factor does the gradient shrink over 50 steps? What if $W_h=1.1\,Q$?
---
$\|W_h^{50}\|=0.9^{50}\approx0.0052$, and $1.1^{50}\approx117$. A change of $0.2$ in scale changes the result by a factor of over twenty thousand.
:::

:::prob
Compute attention by hand for $q=(1,0)$, keys $k_1=(1,0)$, $k_2=(0,1)$, values $v_1=10$, $v_2=20$, with $d=2$.
---
Scores: $1/\sqrt2\approx0.707$ and $0$. $e^{0.707}\approx2.028$, so $\alpha_1=2.028/3.028\approx0.670$, $\alpha_2\approx0.330$. Output $\approx0.670\cdot10+0.330\cdot20=13.3$.
:::

# code | Python, NumPy and PyTorch | Shapes, broadcasting, numerics, autograd and the training loop

> Most bugs in deep learning code are shape errors or silent numerical problems. This chapter gives you the rules that prevent both.

## Arrays and shapes

```python
import numpy as np
X = np.zeros((64, 100))      # 64 examples, 100 features
W = np.random.randn(100, 20) * 0.1
b = np.zeros(20)
Z = X @ W + b                # (64, 20): b is broadcast over the rows

X.sum(axis=0).shape          # (100,)   sums away axis 0
X.sum(axis=1, keepdims=True).shape   # (64, 1)  keeps it with size 1
X.reshape(64, 10, 10)        # same data, new shape; the product must match
X.T.shape                    # (100, 64)
```

`*` is elementwise and `@` is matrix multiplication. Indexing with a slice returns a *view* that shares memory. Indexing with a list or a Boolean mask returns a copy.

## Broadcasting

:::alg The broadcasting rule
Line up the two shapes from the **right**. Two sizes are compatible if they are equal or one of them is $1$. Missing sizes on the left count as $1$. The result takes the larger size in each position.
:::

:::fig broadcast Check any two shapes
Type shapes as numbers separated by commas. Choose elementwise operations or matrix multiplication and see how the axes line up.
:::

:::trap The silent (N,) versus (N, 1) bug
If `pred` has shape `(64, 1)` and `y` has shape `(64,)`, then `pred - y` has shape `(64, 64)`. The mean squared error is still a number and training still runs, but it is wrong. Check `pred.shape == y.shape` before computing a loss.
:::

## Vectorise

A Python loop over examples can be a hundred times slower than one matrix product. The usual trick is to rewrite sums as products. For all pairwise squared distances between rows of $X$ and rows of $Y$:

$$\|x_i-y_j\|^2=\|x_i\|^2+\|y_j\|^2-2x_i^\top y_j .$$

```python
def sqdist(X, Y):
    return (X**2).sum(1)[:, None] + (Y**2).sum(1)[None, :] - 2 * X @ Y.T
```

## Floating-point numbers

A float32 has about 7 significant decimal digits and a largest value near $3.4\times10^{38}$. So $e^{89}$ overflows, and $1+10^{-8}$ equals $1$. Three habits:

- Work with logarithms of probabilities and use log-sum-exp.
- Add a small $\epsilon$ inside square roots and denominators.
- Subtract nearly equal numbers only when you must.

```python
def log_softmax(z):                       # stable for any size of z
    m = z.max(axis=-1, keepdims=True)
    return z - m - np.log(np.exp(z - m).sum(axis=-1, keepdims=True))
```

## Autograd

PyTorch records the computational graph during the forward pass. `loss.backward()` runs reverse mode and **adds** the result to `.grad` of each leaf tensor.

```python
import torch
w = torch.tensor(0.5, requires_grad=True)
b = torch.tensor(-1.0, requires_grad=True)
x, y = torch.tensor(2.0), torch.tensor(1.0)
loss = 0.5 * (torch.sigmoid(w * x + b) - y) ** 2
loss.backward()
print(w.grad, b.grad)        # -0.25 and -0.125, as in chapter 4
```

Because gradients accumulate, you must clear them at every step. Use `torch.no_grad()` for evaluation so that no graph is stored, and `.detach()` to cut a tensor out of the graph.

## The training loop

```python
import torch
from torch import nn
torch.manual_seed(0)

X = torch.rand(2000, 2) * 2 - 1
y = (X[:, 0] * X[:, 1] > 0).long()          # an XOR-like problem
Xtr, ytr, Xva, yva = X[:1600], y[:1600], X[1600:], y[1600:]

model = nn.Sequential(nn.Linear(2, 32), nn.ReLU(), nn.Linear(32, 2))
opt = torch.optim.Adam(model.parameters(), lr=1e-2, weight_decay=1e-4)
loss_fn = nn.CrossEntropyLoss()             # takes raw logits

for epoch in range(30):
    model.train()
    for idx in torch.randperm(len(Xtr)).split(64):
        opt.zero_grad()                     # 1. clear old gradients
        loss = loss_fn(model(Xtr[idx]), ytr[idx])   # 2. forward
        loss.backward()                     # 3. backward
        opt.step()                          # 4. update
    model.eval()
    with torch.no_grad():
        acc = (model(Xva).argmax(1) == yva).float().mean()
    print(epoch, loss.item(), acc.item())
```

:::alg A debugging order that works
1. Check that the initial loss is about $\ln K$ for $K$ balanced classes.
2. Overfit a single batch of 10 examples to near-zero loss. If you cannot, there is a bug.
3. Check shapes, and print the gradient norm of every layer.
4. Only then train on all the data, and tune the learning rate first, on a logarithmic scale.
:::

:::quiz
You forget `opt.zero_grad()`. What happens?
- [ ] PyTorch raises an error :: It does not. Accumulating is a feature, used to simulate larger batches.
- [x] Each step uses the sum of all gradients so far :: Correct. Training behaves like uncontrolled momentum and often diverges.
- [ ] The gradients are averaged automatically :: Nothing is averaged. They are added.
:::

:::quiz
What is the shape of `A + B` when `A` is `(8, 1, 6)` and `B` is `(7, 1)`?
- [x] `(8, 7, 6)` :: Correct: from the right, 6 with 1, then 1 with 7, then 8 with a missing axis.
- [ ] An error :: Every aligned pair is equal or contains a 1.
- [ ] `(8, 7, 1)` :: The last axis takes the larger size, 6.
:::

:::prob
Write the shape of every array in batched multi-head attention with batch $B$, length $T$, model size $D$, $h$ heads, and $D=h\,d$.
---
$X:(B,T,D)$. After the linear maps $Q,K,V:(B,T,D)$. Reshape and swap axes to $(B,h,T,d)$. Scores $QK^\top:(B,h,T,T)$. The softmax over the last axis keeps the shape. Times $V$: $(B,h,T,d)$. Swap back and reshape to $(B,T,D)$. A final linear map keeps $(B,T,D)$.
:::

:::prob
Show that `log_softmax` above returns the same value for $z$ and $z+c$, and explain why subtracting the maximum prevents overflow.
---
Replacing $z$ by $z+c$ replaces $m$ by $m+c$, so $z-m$ is unchanged and so is the result. After subtracting the maximum every exponent is at most $0$, so every exponential is at most $1$ and at least one equals $1$. The sum lies in $[1,K]$, and its logarithm is safe.
:::
