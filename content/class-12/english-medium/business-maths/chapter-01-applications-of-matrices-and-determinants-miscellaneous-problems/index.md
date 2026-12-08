---
title: "Applications of Matrices and Determinants Miscellaneous Problems"
source: https://www.saranextgen.com/freematerialpdf/Chapter-1-Applications-of-Matrices-and-Determinants-12th-Maths-Guide-Guide-Samacheer-Kalvi-Solutions/6237/
---

## Chapter 1 Applications of Matrices and Determinants Miscellaneous Problems

**Ex $1.3$

Question 1.
The subscription department of a magazine sends out a letter to a large mailing list inviting subscriptions for the magazine. Some of the people receiving this letter already subscribe to the magazine while others do not. From this mailing list, $45 \%$ of those who already subscribe will subscribe again while $30 \%$ of those who do not now subscribe will subscribe. On the last letter, it was found that $40 \%$ of those receiving it ordered a subscription. What per cent of those receiving the current letter can be expected to order a subscription?

Solution:
Let $\mathrm{X}$ represent people who subscribe for the magazine and $\mathrm{Y}$ represent persons who do not subscribe for the magazine.

Now there are four cases,

$(\mathrm{X}, \mathrm{X}) \Rightarrow$ those who already subscribed will subscribe again.

$(\mathrm{X}, \mathrm{Y}) \Rightarrow$ those who already subscribed will not subscribe again.

$(\mathrm{Y}, \mathrm{X}) \Rightarrow$ those who have not subscribed will do it now.

$(Y, Y) \Rightarrow$ those who have not subscribed will not do it now also.

From the problem, we can see that

$$
\begin{aligned} & (\mathrm{X}, \mathrm{X})=45 \%=0.45 \\ & (\mathrm{X}, \mathrm{Y})=100-45=55 \%=0.55 \\ & (\mathrm{Y}, \mathrm{X})=30 \%=0.3 \\ & (\mathrm{Y}, \mathrm{Y})=(100-30)=70 \%=0.7 \end{aligned}
$$

The transition probability matrix is given by

![](./assets/image_43075_.png)

The values of $\mathrm{X}$ and $\mathrm{Y}$ are given as $\mathrm{X}=40 \%=0.4 ; \mathrm{Y}=(100-40)=60 \%=0.6$

We have to predict the value of $X$ and $Y$ after the current letter is sent. It is done as below

![](./assets/image_43076_.png)

That is $\mathrm{X}=36 \%$ and $\mathrm{Y}=64 \%$

Thus $36 \%$ of those receiving the current letter can be expected to order a subscription.

Question 2.
A new transit system has just gone into operation in Chennai. Of those who use the transit system this year, $30 \%$ will switch over to using the metro train next year and $70 \%$ will continue to use the transit system. Of those who use metro train this year, $70 \%$ will continue to use metro train next year and $30 \%$ will switch over to the transit system. Suppose the population of Chennai city remains constant and that $60 \%$ of the commuters use the transit system and $40 \%$ of the commuters use metro train this year.

(i) What per cent of commuters will be using the transit system after one year?

(ii) What per cent of commuters will be using the transit system in the long run?

Solution:
Let $T$ denote transit system and $M$ denote metro train. Here again, there are four cases.

$(\mathrm{T} \mathrm{T}) \Rightarrow$ those who use the transit system will continue to use the transit system.

$(\mathrm{T} M) \Rightarrow$ those who use the transit system will switch over to the metro train.

$(\mathrm{M}) \Rightarrow$ those who use metro train will change to the transit system.

$(M M) \Rightarrow$ those who use metro train will continue to use the metro train.

From the question,

$(\mathrm{T} \mathrm{T})=70 \%=0.7$

$(\mathrm{T} \mathrm{M})=30 \%=0.3$

$(\mathrm{M} \mathrm{T})=30 \%=0.3$

$(\mathrm{M} \mathrm{M})=70 \%=0.7$

The transition probability matrix is given by

![](./assets/image_43077_.png)

The current position is given by $\mathrm{T}=60 \%$ and $\mathrm{M}=40 \%$

![](./assets/image_43078_.png)

We have to predict the values of $\mathrm{T}$ and $\mathrm{M}$ after one year.

(i) $\left(\begin{array}{ll}0.6 & 0.4\end{array}\right)\left(\begin{array}{ll}0.7 & 0.3 \\ 0.3 & 0.7\end{array}\right)$

$$
\begin{aligned} & =(0.42+0.12 \quad 0.18+0.28) \\ & =\left(\begin{array}{ll} 0.54 & 0.46 \end{array}\right) \\ & \end{aligned}
$$

i.e, $\mathrm{T}=0.54=54 \%$

$M=0.46=46 \%$

So after one year, $54 \%$ of commuters will use the transit system and $46 \%$ of commuters will use the metro train.

(ii) At equilibrium which will be reached in the long run, $T+M=1$

We have,

![](./assets/image_43079_.png)

By matrix multiplications,

$(0.7 \mathrm{~T}+0.3 \mathrm{M} 0.3 \mathrm{~T}+0.7 \mathrm{M})=(\mathrm{T} \mathrm{M})$

Equating the corresponding elements,

$0.7 \mathrm{~T}+0.3 \mathrm{M}=\mathrm{T}$

$0.7 \mathrm{~T}+0.3(1-\mathrm{T})=\mathrm{T}($ Using $\mathrm{T}+\mathrm{M}=1)$

$0.7 \mathrm{~T}+0.3-0.3 \mathrm{~T}=\mathrm{T}$

$0.3=0.6 \mathrm{~T}$

$\mathrm{T}=0.5$

$\mathrm{T}=50 \%$

Thus in the long run, $50 \%$ of the commuters will be using transit system and $50 \%$ will be using metro train.

Question 3.
Two types of soaps A and B are in the market. Their present market shares are $15 \%$ for A and $85 \%$ for B. Of those who bought A the previous year, $65 \%$ continue to buy it again while $35 \%$ switch over to B. Of those who bought B the previous year, $55 \%$ buy it again and $45 \%$ switch over to $\mathrm{A}$. Find their market shares after one year and when is the equilibrium reached?

Solution:
A and B are the two types of soaps. The current market shares are $15 \%$ and $85 \%$.

This is represented as

(A B)

$(0.150 .85)$

(A A) $\Rightarrow$ those who bought A previous year will again buy $\mathrm{A}=65 \%=0.65$

(A B) $\Rightarrow$ those who bought A previous year will buy soap B now $=35 \%=0.35$

(B A) $\Rightarrow$ those who bought B previous year will buy A now $=45 \%=0.45$

(B B) $\Rightarrow$ those who bought $B$ previous year will buy it again $=55 \%=0.55$

The transition probability matrix is

![](./assets/image_43080_.png)

(i) Their market shares after one year is given by

![](./assets/image_43081_.png)

So after one-year market shares of soap A will be $48 \%$ and soap B will be $52 \%$

(ii) At equilibrium, $\mathrm{A}+\mathrm{B}=1$

We have

![](./assets/image_43082_.png)

By matrix multiplication,

$(0.65 \mathrm{~A}+0.45 \mathrm{~B} 0.35 \mathrm{~A}+0.55 \mathrm{~B})=(\mathrm{A} \mathrm{B})$

Equating the corresponding elements,

$0.65 \mathrm{~A}+0.45 \mathrm{~B}=\mathrm{A}$

$0.65 \mathrm{~A}+0.45 \mathrm{~A}(1-\mathrm{A})=\mathrm{A}($ Using $\mathrm{A}+\mathrm{B}=1)$

$0.65 \mathrm{~A}+0.45-0.45 \mathrm{~A}=\mathrm{A}$

$0.45=0.8 \mathrm{~A}$

$\mathrm{A}=0.5625$ (or) $\mathrm{A}=56.25 \%$

$\mathrm{B}=100-56.25=43.75 \%$

The equilibrium is reached when the market share of soap A is $56.25 \%$ and the market share of soap B is $43.75 \%$

Question 4.
Two products A and B currently share the market with shares $50 \%$ and $50 \%$ each respectively. Each week some brand switching takes place. Of those who bought A the previous week, $60 \%$ buy it again whereas $40 \%$ switch over to B. Of those who bought B the previous week, $80 \%$ buy it again whereas $20 \%$ switch over to A. Find their shares after one week and after two weeks. If the price war continues, when is the equilibrium reached?

Solution:
Given that two products $A$ and $B$ have shared $50 \%$ and $50 \%$ respectively.

$(\mathrm{A} A) \Rightarrow$ those who bought $A$ the previous week will buy it again $=60 \%=0.6$

(A B) $\Rightarrow$ those who bought A the previous week will buy B now $=40 \%=0.4$

(B A) $\Rightarrow$ those who bought $\mathrm{B}$ the previous week will switch to $\mathrm{A}=20 \%=0.2$

(B B) $\Rightarrow$ those who bought B will again buy $\mathrm{B}=80 \%=0.8$

The transition probability matrix is given by

![](./assets/image_43083_.png)

The current position of $\mathrm{A}$ and $\mathrm{B}$ in the market is

![](./assets/image_43084_.png)

After one week

The shares of $\mathrm{A}$ and $\mathrm{B}$ are given by

![](./assets/image_43085_.png)

So after one week the market share of $\mathrm{A}$ is $\frac{0.4}{100} \times 100=40 \%$ and that of $\mathrm{B}$ is $\frac{0.6}{100} \times 100=60 \%$ After two weeks

The shares of $\mathrm{A}$ and $\mathrm{B}$ are given by

![](./assets/image_43086_.png)

Thus after two weeks, A will have $36 \%$ of shares and B will have $64 \%$ of shares. As time goes, equilibrium will be reached in the long run. At this point $\mathrm{A}+\mathrm{B}=1$ We have

![](./assets/image_43087_.png)

By matrix multiplication, $(0.6 \mathrm{~A}+0.2 \mathrm{~B} 0.4 \mathrm{~A}+0.8 \mathrm{~B})=(\mathrm{A} \mathrm{B})$ Equating the corresponding elements,

$$
\begin{aligned} & 0.6 \mathrm{~A}+0.2 \mathrm{~B}=\mathrm{A} \\ & 0.6 \mathrm{~A}+0.2(1-\mathrm{A})=\mathrm{A}(\text { using } \mathrm{A}+\mathrm{B}=1) \\ & 0.6 \mathrm{~A}+0.2-0.2 \mathrm{~A}=\mathrm{A} \\ & 0.2=\mathrm{A}-0.4 \mathrm{~A} \\ & \mathrm{~A}=\frac{0.2}{0.6}=0.33=33 \% \\ & \mathrm{~B}=1-0.33=0.67=67 \% \end{aligned}
$$

Thus the equilibrium is reached when the share of $\mathrm{A}$ is $33 \%$ and share of $\mathrm{B}$ is $67 \%$.
