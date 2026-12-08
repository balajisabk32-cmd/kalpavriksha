---
title: "Probability Distributions - Exercise 7.1"
source: https://www.saranextgen.com/freematerialpdf/Chapter-7-Probability-Distributions-12th-Maths-Guide-Guide-Samacheer-Kalvi-Solutions/6243/
---

## Chapter 7 Probability Distributions - Exercise 7.1

**Probability Distributions

Ex $7.1$

Question 1.
Define Binomial distribution.

Solution:
A random variable $\mathrm{X}$ is said to follow a binomial distribution with parameter ' $n$ ' and ' $\mathrm{p}$ ' if it assumes only non-negative value and its probability mass function is given by

$$
\mathrm{P}(\mathrm{X}=x)=p(x)=\left\{\begin{array}{c} { }^n \mathrm{C}_x p^x q^{n-x}, x=0,1,2, \ldots n, q=1-p \\ 0, \text { otherwise } \end{array}\right.
$$

Question 2.
Define Bernoulli trials.

Solution:
A random experiment whose outcomes are of two types namely success $S$ and failure $F$, occurring with probabilities $\mathrm{p}$ and $\mathrm{q}$, is called a Bernoulli trial.

Example 1, Tossing of a coin (Head or Tail)

Example 2, Writing an exam (Pass or Fail)

Question 3.
Derive the mean and variance of binomial distribution.

Solution:
Let $\mathrm{X}$ be a random variable with the Binomial distribution.

The probability function of $\mathrm{X}$ is

$$
\begin{aligned} p(x)=\left(\begin{array}{l} n \\ x \end{array}\right) p^x q^{n-x} \text {. Then } \mathrm{E}(\mathrm{X}) & =\sum_{x=0}^n x\left(\begin{array}{c} n \\ x \end{array}\right) p^x q^{n-x} \\ & =\sum_{x=0}^n x \frac{n !}{(n-x) ! x !} p^x q^{n-x} \\ & =\sum_{x=1}^n \frac{n !}{(x-1) !(n-x) !} p^x q^{n-x} \end{aligned}
$$

(Since the $x=0$ term vanishes)

$$
\begin{aligned} \mathrm{E}(\mathrm{X}) & =\sum_{x=1}^n \frac{n(n-1) !}{(x-1) !(n-x) !}(p) p^{x-1} q^{n-x} \\ & =n p \sum_{x=1}^n \frac{(n-1) !}{(x-1) !(n-x) !} p^{x-1} q^{n-x} \\ & =n p \sum_{x=1}^n \frac{(n-1) !}{(x-1) ![(n-1)-(x-1)] !} p^{x-1} q^{n-x} \end{aligned}
$$

$$
\begin{aligned} & =n p \sum_{x=1}^n\left(\begin{array}{c} n-1 \\ x-1 \end{array}\right) p^{n-1} q^{n-x} \\ & =n p\left[{ }^{n-1} \mathrm{C}_0 q^{n-1}+{ }^{n-1} \mathrm{C}_1 p q^{n-2}+{ }^{n-1} \mathrm{C}_2 p^2 q^{n-3}+\ldots .+{ }^{n-1} \mathrm{C}_{n-1} p^{n-1}\right] \\ & =n p\left[\text { This is a blnomial expansion of }(p+q)^{n-1}\right] . \end{aligned}
$$

$=n p[p+q]^{n-1}$

But we know that $p+q=1$

So $\mathrm{E}(\mathrm{X})=n p(1)^{n-1}=n p$

Thus the mean of binomial distribution is $n p$.

Now $\operatorname{Var}(\mathrm{X})=\mathrm{E}\left(\mathrm{X}^2\right)-[\mathrm{E}(\mathrm{X})]^2$

$$
\begin{aligned} \mathrm{E}\left(\mathrm{X}^2\right) & =\sum_{x=0}^n x^2\left(\begin{array}{l} n \\ x \end{array}\right) p^x q^{n-x} \\ & =\sum_{x=0}^n[x(x-1)+x]\left(\begin{array}{l} n \\ x \end{array}\right) p^x q^{n-x} \\ & =\sum_{x=0}^n[x(x-1)]\left(\begin{array}{l} n \\ x \end{array}\right) p^x q^{n-x}+\sum_{x=0}^n x\left(\begin{array}{l} n \\ x \end{array}\right) p^x q^{n-x} \\ & =\sum_{x=2}^n \frac{x(x-1) n !}{(n-x) ! x(x-1)(x-2) !} p^x q^{n-x}+n p \\ & =n(n-1) p^2 \sum_{x=2}^n \frac{(n-2) !}{(x-2) !(n-x) !} p^{x-2} q^{n-x}+n p \\ & =n(n-1) p^2 \sum_{x=2}^n \frac{(n-2) !}{(x-2) ![(n-2)-(x-2)] !} p^{x-2} q^{n-x}+n p \\ & =n(n-1) p^2 \sum_{x=2}^n\left(\begin{array}{l} n-2 \\ x-2 \end{array}\right) p^{x-2} q^{n-x}+n p \\ & =n(n-1) p^2\left[{ }^{n-2} \mathrm{C}_0 q^{n-2}+{ }^{n-2} \mathrm{C}_1 p q^{n-3}+\ldots+{ }^{n-2} \mathrm{C}_{n-2} p^{n-2}\right]+n p \\ & =n(n-1) p^2\left[(p+q)^{n-2}\right]+n p \end{aligned}
$$

Since $p+q=1$, we have

$\mathrm{E}\left(\mathrm{X}^2\right)=n(n-1) p^2+n p$

Using this,

$$
\begin{aligned} \operatorname{Var}(\mathrm{X}) & =n(n-1) p^2+n p-(n p)^2 \\ & =n^2 p^2-n p^2+n p-n^2 p^2 \\ & =n p(1-p)=n p q \end{aligned}
$$

Hence the variance of binomial distribution is $n p q$.

Question 4.
Write down the conditions for which the binomial distribution can be used.

Solution:
The binomial distribution can be used under the following conditions:

- The number of trials (or) observations ' $n$ ' is fixed (finite).

- Each observation is independent of each other.

- In every trial, there are only two possible outcomes - success or failure.

- The probability of success ' $p$ ' is the same for each outcome.

Question 5.
Mention the properties of the binomial distribution.

Solution:
Property 1:

The binomial distribution is symmetrical when the probability of success ' $p$ ' is $0.5$ (or) when a number of trials ' $n$ ' is very large. In other words, if $p=q=1 / 2$, the distribution is symmetric about the median. If $\mathrm{p} \neq \mathrm{q}$, then it is skewed distribution, $(\mathrm{p}<0.5 \rightarrow$ positively skewed, $\mathrm{p}>0.5 \rightarrow$ negatively skewed)

Property 2:

The variance is less than mean $(i, e) n p q<,n p$

Question 6.
If $5 \%$ of the items produced turn out to be defective, then find out the probability that out 10 items selected at random there are

(i) exactly three defectives

(ii) at least two defectives

(iii) exactly 4 defectives

(iv) find the mean and variance

Solution:
Let $p$ be the probability of a defective item.

Given that, $\mathrm{p}=5 \%=\frac{5}{100}=0.05$

So $\mathrm{q}=1-\mathrm{p}=1-0.05=0.95$. Also $\mathrm{n}=10$.

Let $X$ be the random variable which follows the binomial distribution. Then $X \sim B(10,0.05)$

(i) $\mathrm{P}$ (exactly three defectives $)=\mathrm{P}(\mathrm{X}=3)$

$$
\begin{aligned} \mathrm{P}(\mathrm{X}=x) & ={ }^{10} \mathrm{C}_x(0.05)^x(0.95)^{10-x} \\ \mathrm{P}(\mathrm{X}=3) & ={ }^{10} \mathrm{C}_3(0.05)^3(0.95)^7 \\ & =\frac{10 \times 9 \times 8}{3 \times 2}(0.05)^3(0.95)^7 \\ & =(120)(0.000125)(0.6983) \\ \mathrm{P}(\mathrm{X}=3) & =0.0105 \end{aligned}
$$

(ii) $\mathrm{P}$ (atleast two defectives $)=\mathrm{P}(\mathrm{X} \geq 2)=1-\mathrm{P}(\mathrm{X}<2)$

$=1-[\mathrm{P}(\mathrm{X}=1)+\mathrm{P}(\mathrm{X}=0)]$

$$
\begin{aligned} & =1-\left[{ }^{10} \mathrm{C}_1(0.05)^1(0.95)^9+{ }^{10} \mathrm{C}_0(0.05)^0(0.95)^{10}\right] \\ & =1-\left[10(0.05)(0.95)^9+(0.95)^{10}\right] \\ & =1-[(0.5)(0.6302)+0.5987] \\ & =1-[0.3151+0.5987] \\ & =0.0862 \end{aligned}
$$

$$
\text { (iii) } \begin{aligned} & \mathrm{P}(\text { exactly } 4 \text { defectives })=\mathrm{P}(\mathrm{X}=4) \\ = & { }^{10} \mathrm{C}_4(0.05)^4(0.95)^6 \\ = & \frac{10 \times 9 \times 8 \times 7}{4 \times 3 \times 2}(0.05)^4(0.95)^6 \\ = & (210)\left(625 \times 10^{-8}\right)(0.7351) \\ = & 0.00096 \end{aligned}
$$

(iv) We know that mean $=\mathrm{np}=(10)(0.05)=0.5$

Variance $=n p q=(10)(0.05)(0.95)=0.475$

Question 7.
In a particular university, $40 \%$ of the students are having newspaper reading habit. Nine university students are selected to find their views on reading habit. Find the probability that

(i) none of those selected has newspaper reading habit

(ii) all those selected have newspaper reading habit

(iii) at least two-third have newspaper reading habit.

Solution:
Let $\mathrm{X}$ be the binomial random variable which denotes the number of students having newspaper reading habit.

It is given that $40 \%$ of students have reading habit.

$$
\mathrm{p}=\frac{40}{100}=0.4 \text { and } \mathrm{q}=1-0.4=0.6
$$

(i) $\mathrm{P}$ (none of selected have newspaper reading habit $)=\mathrm{P}(\mathrm{X}=0)$

Now $\mathrm{X} \sim \mathrm{B}(9,0.4)$

The p.m. $\mathrm{f}$ is given by $\mathrm{P}(\mathrm{X}=\mathrm{x})=\mathrm{p}(\mathrm{x})={ }^9 \mathrm{C}_x(0.4)^x(0.6)^{9-x}$

$\mathrm{P}(\mathrm{X}=0)={ }^9 \mathrm{C}_0(0.4)^0(0.6)^9=(0.6)^9=0.01008$ (using calculator)

(ii) $\mathrm{P}$ (all selected have newspaper reading habit)

$=\mathrm{P}(\mathrm{X}=9)$

$={ }^9 \mathrm{C}_9(0.4)^9(0.6)^0$

$=(0.4)^9$

$=0.000262$ (using calculator)

(iii) $P$ (at least two third have newspaper reading habit) $=P(X \geq 6)$

$\left\{9\right.$ students are selected. Two third of them means $\left.\frac{2}{3}(9)=6\right\}$

Now $P(X \geq 6)=P(X=6)+P(X=7)+P(X=8)+P(X=9)$

$$
\begin{aligned} & ={ }^9 \mathrm{C}_6(0.4)^6(0.6)^3+{ }^9 \mathrm{C}_7(0.4)^7(0.6)^2+{ }^9 \mathrm{C}_8(0.4)^8(0.6)+{ }^9 \mathrm{C}_9(0.4)^9 \\ & =\frac{9 \times 8 \times 7}{3 \times 2}(0.4)^6(0.6)^3+\frac{9 \times 8}{2}(0.4)^7(0.6)^2+9(0.4)^8(0.6)+(0.4)^9 \\ & =(84)(0.004096)(0.216)+36(0.0016384)(0.36)+9(0.00065536)(0.6)+0.000262 \\ & =0.074318+0.021234+0.003539+0.000262 \\ & =0.099353 \end{aligned}
$$

Question 8.
In a family of 3 children, what is the probability that there will be exactly 2 girls?

Solution:
Let $\mathrm{X}$ denote the binomial variable which denotes the number of girls.

Given that $\mathrm{n}=3$ and $\mathrm{p}=\mathrm{q}=\frac{1}{2}$

The p.m.f is $\mathrm{P}(\mathrm{X}=x)={ }^3 \mathrm{C}_x\left(\frac{1}{2}\right)^x\left(\frac{1}{2}\right)^{3-x}$

$$
\begin{aligned} & \Rightarrow \quad \mathrm{P}(\mathrm{X}=x) \quad={ }^3 \mathrm{C}_x\left(\frac{1}{2}\right)^3 \\ & ={ }^3 \mathrm{C}_x\left(\frac{1}{8}\right) \\ & \text { We want } \mathrm{P}(\mathrm{X}=2) \quad={ }^3 \mathrm{C}_2\left(\frac{1}{8}\right)=\frac{3}{8}=0.375 \\ & \end{aligned}
$$

Hence the probability that there will be exactly 2 girls is. $0.375$.

Question 9.
Defects in yarn manufactured by a local mill can be approximated by a distribution with a mean of $1.2$ defects for every 6 metres of length. If lengths of 6 metres are to be inspected, find the probability of fewer than 2 defects.

Solution:
Given mean $\mathrm{np}=1.2$ and $\mathrm{n}=6$

$\mathrm{p}=\frac{1.2}{6}=0.2, \mathrm{q}=1-0.2=0.8$

Let $\mathrm{X}$ be a binomial variable denoting the number of defects, (i.e,) $\mathrm{X} \sim \mathrm{B}(6,0.2)$

p.m.f is given by $\mathrm{P}(\mathrm{X}=\mathrm{x})={ }^6 \mathrm{C}_x(0.2)^x(0.8)^{6-x}$

We want $\mathrm{P}(\mathrm{X}<2)=\mathrm{P}(\mathrm{X}=0)+\mathrm{P}(\mathrm{X}=1)$

$$
\begin{aligned} & ={ }^6 \mathrm{C}_0(0.2)^0(0.8)^6+{ }^6 \mathrm{C}_1(0.2)^1(0.8)^5 \\ & =(0.8)^6+6(0.2)(0.8)^5 \\ & =0.262144+0.393216 \\ & =0.65536 \end{aligned}
$$

Thus if lengths of 6 metres are to be inspected, the probability of less than 2 defects is $0.65536$.

Question 10.
If $18 \%$ of the bolts produced by a machine are defective, determine the probability that out of the 4 bolts chosen at random

(i) exactly one will be defective

(ii) none will be defective

(iii) at most 2 will be defective

Solution:
Let $\mathrm{X}$ be the random variable denoting the number of defective bolts.

The probability of defective bolts $\mathrm{p}=\frac{18}{100}=0.18 \Rightarrow \mathrm{q}=0.82$.

Also $\mathrm{n}=4$

The p.m.f is $\mathrm{P}(\mathrm{X}=\mathrm{x})={ }^4 \mathrm{C}_x(0.18)^x(0.82)^{4-x}$

(i) $\mathrm{P}$ (exactly one defective $)=\mathrm{P}(\mathrm{X}=1)$

$$
\begin{aligned} & ={ }^4 \mathrm{C}_1(0.18)^1(0.82)^3 \\ & =4(0.18)(0.82)^3 \\ & =0.3969 \end{aligned}
$$

(ii) $\mathrm{P}$ (no defective $)=\mathrm{P}(\mathrm{X}=0)$

$$
\begin{aligned} & ={ }^4 \mathrm{C}_0(0.18)^0(0.82)^4 \\ & =(0.82)^4 \\ & =0.45212 \\ & \text { (iii) } \mathrm{P}(\text { atmost } 2 \text { defective })=\mathrm{P}(\mathrm{X} \leq 2) \\ & =\mathrm{P}(\mathrm{X}=2)+\mathrm{P}(\mathrm{X}=1)+\mathrm{P}(\mathrm{X}=0) \\ & ={ }^4 \mathrm{C}_2(0.18)^2(0.82)^2+0.3969+0.45212 \\ & =0.1307+0.3969+0.45212 \\ & =0.97972 \end{aligned}
$$

Question 11.
If the probability of success is $0.09$, how many trials are needed to have a probability of at least one success as $1 / 3$ or more?

Solution:
Given $p=0.09$ (success)

$\mathrm{q}=0.91$ (failure)

We have to find number of trials ' $n$.'

According to the problem,

$\mathrm{P}(\mathrm{X} \geq 1)>\frac{1}{3}$

(We must have atleast one success)

$$
\begin{aligned} & 1-\mathrm{P}(\mathrm{X}<1)>\frac{1}{3} \\ & 1-\mathrm{P}(\mathrm{X}=0)>\frac{1}{3} \\ & \text { (or) } \mathrm{P}(\mathrm{X}=0)<\frac{2}{3} \end{aligned}
$$

Using p.m.f, we have,

$$
\begin{aligned} & { }^n \mathrm{C}_0(0.09)^0(0.91)^n<\frac{2}{3} \\ & (0.91) \mathrm{n}<\frac{2}{3} \end{aligned}
$$

we can use log tables to calculate (or) by trial method try for $\mathrm{n}=1,2, \ldots \ldots$ using calculator.

We observe that $(0.91) 5<\frac{2}{3}$. Thus we need minimum 5 trial or more.

Question 12.
Among 28 professors of a certain department, 18 drive foreign cars and 10 drive locally made cars. If 5 of these professors are selected at random, what is the probability that at least 3 of them drive foreign cars?

Solution:
Here $\mathrm{n}=5, \mathrm{p}=\frac{18}{28}=\frac{9}{14}, \mathrm{q}=\frac{10}{28}=\frac{5}{14}$

(i.e.) the probability of professors driving foreign cars $p=\frac{9}{14}$, and those who drive local cars $q=\frac{5}{14}$.

Let $\mathrm{X}$ be the Binomial random variable denoting persons who drive foreign cars.

Then the p.m.f of $\mathrm{X}$ is given by $\mathrm{P}(\mathrm{X}=\mathrm{x})={ }^5 \mathrm{C}_x\left(\frac{9}{14}\right)^x\left(\frac{5}{14}\right)^{5-x}$

We want $P(X \geq 3)=P(X=3)+P(X=4)+P(X=5)$

$$
\begin{aligned} & ={ }^5 C_3\left(\frac{9}{14}\right)^3\left(\frac{5}{14}\right)^2+{ }^5 C_4\left(\frac{9}{14}\right)^4\left(\frac{5}{14}\right)+{ }^5 C_5\left(\frac{9}{14}\right)^5 \\ & =\frac{10(729)(25)}{(14)^5}+\frac{5(6561) 5}{(14)^5}+\frac{59049}{(14)^5} \\ & =\frac{182250+164025+59049}{537824} \\ & =\frac{405324}{537824}=0.7536 \end{aligned}
$$

Question 13.
Out of 750 families with 4 children each, how many families would be expected to have

(i) at least one boy

(ii) at most 2 girls

(iii) and children of both sexes?

Assume equal probabilities for boys and girls.

Solution:
Given that 750 families are considered each with 4 children. We will find the probabilities for one particular family and then multiply by 750 .

In other words, $\mathrm{n}=4, \mathrm{p}=\mathrm{q}=\frac{1}{2}$ (since boy and girl child have equal probability).

Let $\mathrm{X}$ denote the binomial random variable which denotes the number of boys in the family.

Then $\mathrm{X} \sim \mathrm{B}\left(4, \frac{1}{2}\right)$. The p.m.f is given by $\mathrm{P}(\mathrm{X}=x)={ }^4 \mathrm{C}_x\left(\frac{1}{2}\right)^x\left(\frac{1}{2}\right)^{4-x}$ $\Rightarrow \mathrm{P}(\mathrm{X}=x)={ }^4 \mathrm{C}_x\left(\frac{1}{2}\right)^4$

$$
\text { (i) } \begin{aligned} \mathrm{P}(\text { at least one boy }) & =\mathrm{P}(\mathrm{X} \geq 1)=1-\mathrm{P}(\mathrm{X}<1) \\ & =1-\mathrm{P}(\mathrm{X}=0) \\ & =1-{ }^4 \mathrm{C}_0\left(\frac{1}{2}\right)^4=1-\left(\frac{1}{2}\right)^4 \\ & =1-\frac{1}{16}=\frac{15}{16} \end{aligned}
$$

So out of 750 families the number of families would be expected to have atleast one boy is $\frac{15}{16} \times 750=$ 703

(ii) $\mathrm{P}($ atmost 2 girls $)=\mathrm{P}(2 \mathrm{G}, 2 \mathrm{~B})+\mathrm{P}(1 \mathrm{G}, 3 \mathrm{~B})+\mathrm{P}(0 \mathrm{G}, 4 \mathrm{~B})$

$=\mathrm{P}(\mathrm{X}=2)+\mathrm{P}(\mathrm{X}=3)+\mathrm{P}(\mathrm{X}=4)$

$={ }^4 \mathrm{C}_2\left(\frac{1}{2}\right)^4+{ }^4 \mathrm{C}_3\left(\frac{1}{2}\right)^4+{ }^4 \mathrm{C}_4\left(\frac{1}{2}\right)^4$

$=\frac{1}{16}[6+4+1]=\frac{11}{16}$

$=750 \times \frac{11}{16} \simeq 516$

Thus out of 750 families, 516 families would be expected to have atmost 2 girls.

(iii) $\mathrm{P}$ (children of both sexes) $=\mathrm{P}$ (both boys and girls)

Out of 4 children the sample space is given by $\{B G G G, B B G G, B B B G\}$ and each case in any order.

So we require $\mathrm{P}(1 \mathrm{~B}, 3 \mathrm{G})+\mathrm{P}(2 \mathrm{~B}, 2 \mathrm{G})+\mathrm{P}(3 \mathrm{~B}, 1 \mathrm{G})$

(i.e,) $\mathrm{P}(\mathrm{X}=1)+\mathrm{P}(\mathrm{X}=2)+\mathrm{P}(\mathrm{X}=3)$

$={ }^4 \mathrm{C}_1\left(\frac{1}{2}\right)^4+{ }^4 \mathrm{C}_2\left(\frac{1}{2}\right)^4+{ }^4 \mathrm{C}_3\left(\frac{1}{2}\right)^4$

$=\frac{1}{16}[4+6+4]=\frac{14}{16}=\frac{7}{8}$

$=750 \times \frac{7}{8} \simeq 656$

Thus out of 750 families, 656 families would be expected to have children of both sexes.

Question 14.
Forty percent of business travellers carry a laptop. In a sample of 15 business travelers

(i) what is the probability that 3 will have a laptop?

(ii) what is the probability that 12 of the travelers will not have a laptop?

(iii) what is the probability that atleast three of the travelers have a laptop?

Solution:
Let $\mathrm{X}$ be the binomial variables which denotes the number of business travellers having a laptop.

Given that $\mathrm{n}=15$ and $\mathrm{P}=40 \%=0.4$. So $\mathrm{q}=1-0.4=0.6$. Thus $\mathrm{X} \sim \mathrm{B}(15,0.4)$.

The p.m.f of $\mathrm{X}$ is given by $\mathrm{P}(\mathrm{X}=\mathrm{x})={ }^{15} \mathrm{C}_x(0.4)^x(0.6)^{15-x}$

(i) $\mathrm{P}(3$ travellers will have a laptop $)=\mathrm{P}(\mathrm{X}=3)$

$\begin{aligned} & ={ }^{15} \mathrm{C}_3(0.4)^3(0.6)^{12} \\ & =\frac{15 \times 14 \times 13}{3 \times 2}(0.064)(0.6)^{12} \\ & =455(0.064)(0.6)^{12} \\ \text { Now }(0.6)^{12} & =\left[(0.6)^6\right]^2=[0.046656]^2 \\ & =0.002177\end{aligned}$

Note: The calculation can be done by method of logarithms also.

$\mathrm{P}(\mathrm{X}=3)=455(0.064)(0.002177)=0.0634$

(ii) $\mathrm{P}(12$ of the travellers will not have a laptop)

$=\mathrm{P}(15-12=3$ will have a laptop $)$

$=\mathrm{P}(\mathrm{X}=3)=0.0634$ (from the previous subdivision)

(iii) $\mathrm{P}$ (atleast three of the travellers have a laptop)

$$
\begin{aligned} \mathrm{P}(\mathrm{X} \geq 3) & =1-\mathrm{P}(\mathrm{X}<3) \\ & =1-[\mathrm{P}(\mathrm{X}=2)+\mathrm{P}(\mathrm{X}=1)+\mathrm{P}(\mathrm{X}=0)] \\ & =1-\left[{ }^{15} \mathrm{C}_2(0.4)^2(0.6)^{13}+{ }^{15} \mathrm{C}_1(0.4)^1(0.6)^{14}+{ }^{15} \mathrm{C}_0(0.4)^0(0.6)^{15}\right] \\ & =1-\left[105(0.16)(0.6)^{13}+15(0.4)(0.6)^{14}+(0.6)^{15}\right] \\ & =1-(0.6)^{12}\left[105(0.16)(0.6)+15(0.4)(0.6)^2+(0.6)^3\right] \end{aligned}
$$

Using $(0.6)^{12}=0.002177$ from the previous subdivision, we have

$$
\begin{aligned} & =1-(0.002177)[10.08+2.16+0.216] \\ & =1-(0.002177)(12.456) \\ & =1-0.02712 \\ & =0.9729 \end{aligned}
$$

Question 15.
A pair of dice is thrown 4 times. If getting a doublet is considered a success, find the probability of 2 successes.

Solution:
Let $p$ be the probability of getting a doublet, (i.e,) probability of success. When we throw a pair of dice there are 36 possibilities. The number of doublets is $6[(1,1)(2,2),(3,3)(4,4)(5,5)(6,6)]$.

So $\mathrm{p}=\frac{6}{36}=\frac{1}{6}$

$\mathrm{q}=1-\frac{1}{6}=\frac{5}{6}$

Let $X$ be the random variable denoting the number of doublet in 4 throws.

Then $\mathrm{X} \sim \mathrm{B}(4, \backslash \operatorname{frac}\{1\}\{6\}[/$ latex $)]$

The p.m.f is given by $\mathrm{P}(\mathrm{X}=x)={ }^4 \mathrm{C}_x\left(\frac{1}{6}\right)^x\left(\frac{5}{6}\right)^{4-x}$

We want $\mathrm{P}(\mathrm{X}=2)$

$$
\begin{aligned} & ={ }^4 \mathrm{C}_2\left(\frac{1}{6}\right)^2\left(\frac{5}{6}\right)^2 \\ & =6\left(\frac{1}{36}\right)\left(\frac{25}{36}\right)=\frac{25}{216} \end{aligned}
$$

Hence the probability of 2 successes is [latex] frac $\{25\}\{216\} \backslash)$

Question 16.
The mean of a binomial distribution is 5 and the standard deviation is 2 . Determine the distribution.

Solution:
Given mean $=5$ and standard deviation $=2$

(i.e,) $\mathrm{np}=5$ and $\sqrt{\mathrm{npq}}=2 \Rightarrow \mathrm{npq}=4$

$5 \mathrm{q}=4 \Rightarrow \mathrm{q}=\frac{4}{5}, \mathrm{p}=1-\frac{4}{5}=\frac{1}{5}$

Again $\mathrm{np}=5$ gives $\frac{n}{5}=5 \Rightarrow \mathrm{n}=25$

So the p.m. $\mathrm{f}$ of the distribution is given by $\mathrm{P}(\mathrm{X}=\mathrm{x})=\left(\begin{array}{c}25 \\ x\end{array}\right)\left(\frac{1}{5}\right)^x\left(\frac{4}{5}\right)^{25-x}$

Question 17.
Determine the binomial distribution for which the mean is 4 and variance 3 . Also find $P(X=15)$

Solution:
Given mean $=4$ and variance is 3 .

(i.e,) $n p=4$ and $n p q=3$

$$
\begin{aligned} & 4 q=3, \text { (or) } q=\frac{3}{4} ; p=1-\frac{3}{4}=\frac{1}{4} \\ & n\left(\frac{1}{4}\right)=4 \Rightarrow n=16 \end{aligned}
$$

Hence the p.m.f of the binomial distribution is given by

$$
\begin{aligned} \mathrm{P}(\mathrm{X}=x) & =\left(\begin{array}{c} 16 \\ x \end{array}\right)\left(\frac{1}{4}\right)^x\left(\frac{3}{4}\right)^{16-x} \\ \mathrm{P}(\mathrm{X}=15) & =\left(\begin{array}{l} 16 \\ 15 \end{array}\right)\left(\frac{1}{4}\right)^{15}\left(\frac{3}{4}\right)^1 \\ & =(16) \frac{(3)}{(4)^{16}}=\frac{3}{4^{14}} \end{aligned}
$$

Question 18.
Assume that a drug causes a serious side effect at a rate of three patients per one hundred. What is the probability that at least one person will have side effects in a random sample of ten patients taking the drug?

Solution:
According to the problem, $\mathrm{n}=10, \mathrm{p}=\frac{3}{100}=0.03$ where $\mathrm{p}$ is the probability that a drug causes side effect. Now $\mathrm{X} \sim \mathrm{B}(10,0.03)$. The p.m.f is given by

$$
\begin{aligned} & \begin{aligned} \mathrm{P}(\mathrm{X}=x)=\left(\begin{array}{c} 10 \\ x \end{array}\right) & (0.03)^x(0.97)^{10-x} \\ \text { We want } \mathrm{P}(\mathrm{X} \geq 1) & =1-\mathrm{P}(\mathrm{X}<1)=1-\mathrm{P}(\mathrm{X}=0) \\ & =1-{ }^{10} \mathrm{C}_0(0.03)^0(0.97)^{10-0} \\ & =1-(0.97)^{10} \end{aligned} \end{aligned}
$$

$$
\begin{aligned} & =1-\left[(0.97)^5\right]^2 \\ & =1-[0.8587]^2 \\ & =1-0.7374=0.2626 \end{aligned}
$$

Thus the probability that at least one person will have side effects is $0.2626$.

Question 19.
Consider five mice from the same litter, all suffering from Vitamin A deficiency. They are fed a certain dose of carrots. The positive reaction means recovery from the disease. Assume that the probability of recovery is $0.73$. What is the probability that at least 3 of the 5 mice recover?

Solution:
Given $\mathrm{n}=5$ and the probability of recovery $p=0.73$.

So $\mathrm{q}=1-0.73=0.27 . \mathrm{X} \sim \mathrm{B}(5,0.73)$.

The p.m.f of $\mathrm{X}$ is given by

$$
\begin{aligned} & \mathrm{P}(\mathrm{X}=x)=\left(\begin{array}{l} 5 \\ x \end{array}\right)(0.73)^x(0.27)^{5-x} \\ & \text { We want } \mathrm{P}(\text { atleast } 3 \text { mice recover })=\mathrm{P}(\mathrm{X} \geq 3) \\ &=\mathrm{P}(\mathrm{X}=3)+\mathrm{P}(\mathrm{X}=4)+\mathrm{P}(\mathrm{X}=5) \\ &={ }^5 \mathrm{C}_3(0.73)^3(0.27)^2+{ }^5 \mathrm{C}_4(0.73)^4(0.27)^1+{ }^5 \mathrm{C}_5(0.73)^5(0.27)^0 \\ &=10(0.73)^3(0.27)^2+5(0.73)^4(0.27)+(0.73)^5 \\ &=(0.73)^3+\left[10(0.27)^2+5(0.73)(0.27)+(0.73)^2\right] \\ &=(0.389)[0.729+0.9855+0.5329] \\ &=(0.389)(2.2474)=0.8743 \end{aligned}
$$

Thus the probability that at least 3 of the 5 mice recover is $0.8743$.

Question 20.
An experiment succeeds twice as often as it fails, what is the probability that in the next five trials there will be

(i) three successes and

(ii) at least three successes.

Solution:
Given a number of trials $n=5$.

Let $P$ be the probability of success and $q$ be the probability of failure. It is given that $p=2 q$.

We know that $p+q=1 \Rightarrow 2 q+q=1 \Rightarrow q=\frac{1}{3}$ and $p=\frac{2}{3}$. So $\mathrm{X} \sim \mathrm{B}\left(5, \frac{2}{3}\right)$

The p.m.f is $\mathrm{P}(\mathrm{X}=x)=\left(\begin{array}{l}5 \\ x\end{array}\right)\left(\frac{2}{3}\right)^x\left(\frac{1}{3}\right)^{5-x}$

(i) $\mathrm{P}$ (three successes)

$$
\begin{aligned} & =\mathrm{P}(\mathrm{X}=3) \\ & ={ }^5 \mathrm{C}_3\left(\frac{2}{3}\right)^3\left(\frac{1}{3}\right)^2 \\ & =10\left(\frac{8}{27}\right)\left(\frac{1}{9}\right)=\frac{80}{243} \end{aligned}
$$

$$
\text { (ii) } \begin{aligned} \mathrm{P}(\text { atleast three successes }) & =\mathrm{P}(\mathrm{X} \geq 3)=1-\mathrm{P}(\mathrm{X}<3) \\ & =1-[\mathrm{P}(\mathrm{X}=2)+\mathrm{P}(\mathrm{X}=1)+\mathrm{P}(\mathrm{X}=0)] \\ & =1-\left[{ }^5 \mathrm{C}_2\left(\frac{2}{3}\right)^2\left(\frac{1}{3}\right)^3+{ }^5 \mathrm{C}_1\left(\frac{2}{3}\right)^1\left(\frac{1}{3}\right)^4+{ }^5 \mathrm{C}_0\left(\frac{2}{3}\right)^0\left(\frac{1}{3}\right)^5\right] \\ & =1-\left[10\left(\frac{4}{9}\right)\left(\frac{1}{27}\right)+5\left(\frac{2}{3}\right)\left(\frac{1}{81}\right)+\frac{1}{243}\right] \\ & =1-\left[\frac{40+10+1}{243}\right]=1-\frac{51}{243}=\frac{192}{243} \end{aligned}
$$

Thus the probability of atleast three successes in five trials will be $\frac{192}{243}$

### **Download Chapter 7 Probability Distributions Ex 7.1 Free pdf for Download**

### **Download Chapter 7 Probability Distributions Ex 7.2 Free pdf for Download**

### **Download Chapter 7 Probability Distributions Ex 7.3 Free pdf for Download**

### **Download Chapter 7 Probability Distributions Ex 7.4 Free pdf for Download**

### **Download Chapter 7 Probability Distributions Miscellaneous Problems Free pdf for Download**

### **Download Chapter 7 Probability Distributions Additional Problems Free pdf for Download**
