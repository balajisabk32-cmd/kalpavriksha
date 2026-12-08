---
title: "Operations Research - Exercise 10.3"
source: https://www.saranextgen.com/freematerialpdf/Chapter-10-Operations-Research-12th-Maths-Guide-Guide-Samacheer-Kalvi-Solutions/6246/
---

## Chapter 10 Operations Research - Exercise 10.3

**Miscellaneous Problems

Question 1.
The following table summarizes the supply, demand and cost information for four factors $S_1, S_2$, $\mathrm{S}_3, \mathrm{~S}_4$ shipping goods to three warehouses $\mathrm{D}_1, \mathrm{D}_2, \mathrm{D}_3$.

![](./assets/image_43513_.png)

Find an initial solution by using the north-west corner rule. What is the total cost of this solution?

Solution:
Let ' $a_i$ ' denote the supply and ${ }^{\prime} \mathrm{b}_{\mathrm{j}}$ ' denote the demand.

Then total supply $=5+8+7+14=34$ and Total demand $=7+9+18=34$

$\Sigma \mathrm{a}_{\mathrm{i}}=\Sigma \mathrm{b}_{\mathrm{j}}$. So the problem is a balanced transportation problem and we can find a basic feasible solution, by North-west comer rule.

First allocation:

![](./assets/image_43514_.png)

Second allocation:

![](./assets/image_43515_.png)

Third allocation:

![](./assets/image_43516_.png)

Fourth allocation:

![](./assets/image_43517_.png)

Fifth allocation:

![](./assets/image_43518_.png)

We first allot 4 units to cell $\left(\mathrm{S}_3, \mathrm{D}_3\right)$ and then the balance 14 units to cell $\left(\mathrm{S}_4, \mathrm{D}_3\right)$. Thus we get the following allocations:

![](./assets/image_43519_.png)

The transportation schedule:

$$
\begin{aligned} & \mathrm{S}_1 \rightarrow \mathrm{D}_1, \mathrm{~S}_2 \rightarrow \mathrm{D}_1, \mathrm{~S}_2 \rightarrow \mathrm{D}_2, \mathrm{~S}_3 \rightarrow \mathrm{D}_2, \mathrm{~S}_3 \rightarrow \mathrm{D}_3, \mathrm{~S}_4 \rightarrow \mathrm{D}_3 \\ & \text { (i.e) } \mathrm{x}_{11}=5, \mathrm{x}_{21}=2, \mathrm{x}_{22}=6, \mathrm{x}_{32}=3, \mathrm{x}_{33}=4, \mathrm{x}_{43}=14 \\ & \text { Total cost }=(5 \times 2)+(2 \times 3)+(6 \times 3)+(3 \times 4)+(4 \times 7)+(14 \times 2) \\ & =10+6+18+12+28+28 \\ & =102 \end{aligned}
$$

Thus the initial basic solution is got by NWC method and minimum cost is Rs. 102 .

Question 2.
Consider the following transportation problem

![](./assets/image_43520_.png)

Determine an initial basic feasible solution using
(a) Least cost method
(b) Vogel's approximation method

Solution:
Let ' $a_i$ ' denote the availability and ' $b_j$ ' denote the requirement. Then, $\Sigma \mathrm{a}_{\mathrm{i}}=30+50+20=100$ and $\Sigma \mathrm{b}_{\mathrm{j}}=30+40+20+10=100$

Since $\Sigma a_i=\Sigma b_j$. the given problem is a balanced transportation problem and we can get an initial basic feasible solution.
(a) Least Cost Method (LCM)

First allocation:

![](./assets/image_43521_.png)

Second allocation:

![](./assets/image_43522_.png)

Third allocation:

![](./assets/image_43523_.png)

Fourth allocation:

![](./assets/image_43524_.png)

Fifth allocation:

![](./assets/image_43525_.png)

We first allocate 10 units to cell $\left(\mathrm{O}_2, \mathrm{D}_2\right)$. Since it has a minimum cost. Then we allocate the balance 10 units to cell $\left(\mathrm{O}_1, \mathrm{D}_2\right)$. Thus we get the final allocation table as given below.

![](./assets/image_43526_.png)

Transportation schedule:

$$
\begin{aligned} & \mathrm{O}_1 \rightarrow \mathrm{D}_2, \mathrm{O}_1 \rightarrow \mathrm{D}_3, \mathrm{O}_2 \rightarrow \mathrm{D}_1, \mathrm{O}_2 \rightarrow \mathrm{D}_2, \mathrm{O}_2 \rightarrow \mathrm{D}_4, \mathrm{O}_3 \rightarrow \mathrm{D}_2 \\ & \text { (i.e) } \mathrm{x}_{12}=10, \mathrm{x}_{13}=20, \mathrm{x}_{21}=30, \mathrm{x}_{22}=10, \mathrm{x}_{24}=10, \mathrm{x}_{32}=20 \\ & \text { The total cost is }=(10 \times 8)+(20 \times 3)+(30 \times 4)+(10 \times 5)+(10 \times 4)+(20 \times 2) \\ & =80+60+120+50+40+40 \\ & =390 \end{aligned}
$$

Thus the LCM, we get the minimum cost for the transportation problem as Rs. 390.
(b) Vogel's approximation method:

First allocation:

![](./assets/image_43527_.png)

The largest penalty $=3$. So allocate 20 units to the cell $\left(\mathrm{O}_3, \mathrm{D}_2\right)$ which has the least cost in column $\mathrm{D}_2$

Second allocation:

![](./assets/image_43528_.png)

Largest penalty $=4$. So allocate $\min (20,30)$ units to the cell $\left(O_1, D_3\right)$ which has the least cost in column $\mathrm{D}_3$

Third allocation:

![](./assets/image_43529_.png)

The largest penalty is 3 . So allocate $\min (20,50)$ to the cell $\left(\mathrm{O}_2, \mathrm{D}_2\right)$ which has the least cost in column $\mathrm{D}_2$.

Fourth allocation:

![](./assets/image_43530_.png)

Largest penalty $=2$. So allocate $\min (10,30)$ to cell $\left(\mathrm{O}_2, \mathrm{D}_4\right)$ which has the least cost in column $\mathrm{D}_4$

Fifth allocation:

![](./assets/image_43531_.png)

Largest penalty $=1$. Allocate $\min (30,20)$ to cell $\left(\mathrm{O}_2, \mathrm{D}_1\right)$ which has the least cost in column $\mathrm{D}_1$. Finally allot the balance 10 units to cell $\left(\mathrm{O}_1, \mathrm{D}_1\right)$ We get the final allocation table as follows.

![](./assets/image_43532_.png)

Transportation schedule:

$$
\begin{aligned} & \mathrm{O}_1 \rightarrow \mathrm{D}_1, \mathrm{O}_1 \rightarrow \mathrm{D}_3, \mathrm{O}_2 \rightarrow \mathrm{D}_1, \mathrm{O}_2 \rightarrow \mathrm{D}_2, \mathrm{O}_2 \rightarrow \mathrm{D}_4, \mathrm{O}_3 \rightarrow \mathrm{D}_2 \\ & \text { (i.e) } \mathrm{x}_{11}=10, \mathrm{x}_{13}=20, \mathrm{x}_{21}=20, \mathrm{x}_{22}=20, \mathrm{x}_{24}=10, \mathrm{x}_{32}=20 \\ & \text { Total cost is given by }=(10 \times 5)+(20 \times 3)+(20 \times 4)+(20 \times 5)+(10 \times 4)+(20 \times 2) \\ & =50+60+80+100+40+40 \\ & =370 \end{aligned}
$$

Hence the minimum cost by YAM is Rs. 370 .

Question 3.
Determine an initial basic feasible solution to the following transportation problem by using (i) North-West Corner rule (ii) least-cost method.

![](./assets/image_43533_.png)

Solution:
Total supply $=25+35+40=100=\sum \mathrm{a}_{\mathrm{i}}$

Total requirement $=30+25+45=100=\Sigma \mathrm{b}_{\mathrm{j}}$

Since $\Sigma \mathrm{a}_{\mathrm{i}}=\Sigma \mathrm{b}_{\mathrm{j}}$ the given transportation problem is balanced and we can find an initial basic feasible solution.

(i) North West Corner Rule

First allocation:

![](./assets/image_43534_.png)

Second allocation:

![](./assets/image_43535_.png)

Third allocation:

![](./assets/image_43536_.png)

Fourth allocation:

![](./assets/image_43537_.png)

We first allot 5 units to cell $\left(S_2, \mathrm{D}_3\right)$. Then balance 40 units we allot to cell $\left(\mathrm{S}_3, \mathrm{D}_3\right)$. The final allotment is given as follows

![](./assets/image_43538_.png)

Transportation schedule:

$$
\begin{aligned} & \mathrm{S}_1 \rightarrow \mathrm{D}_1, \mathrm{~S}_2 \rightarrow \mathrm{D}_1, \mathrm{~S}_2 \rightarrow \mathrm{D}_2, \mathrm{~S}_2 \rightarrow \mathrm{D}_3, \mathrm{~S}_3 \rightarrow \mathrm{D}_3 \\ & \text { (i.e) } \mathrm{x}_{11}=25, \mathrm{x}_{21}=5, \mathrm{x}_{22}=25, \mathrm{x}_{23}=5, \mathrm{x}_{33}=40 \\ & \text { Total cost is }(25 \times 9)+(5 \times 6)+(25 \times 8)+(5 \times 4)+(40 \times 9) \\ & =225+30+200+20+360 \\ & =835 \end{aligned}
$$

Hence the minimum cost is Rs. 835 by NWC method.

(ii) Least cost method (LCM)

First allocation:

![](./assets/image_43539_.png)

Second allocation:

![](./assets/image_43540_.png)

Third allocation:

![](./assets/image_43541_.png)

Fourth allocation:

![](./assets/image_43542_.png)

We first allot 15 units to cell $\left(\mathrm{S}_3, \mathrm{D}_1\right)$ since it has the least cost. Then we allot the balance 15 units to cell $\left(\mathrm{S}_1, \mathrm{D}_1\right)$.

The final allotment is given as follows

![](./assets/image_43543_.png)

Transportation schedule:

$$
\begin{aligned} & S_1 \rightarrow D_1, S_1 \rightarrow D_3, S_2 \rightarrow D_3, S_3 \rightarrow D_1, S_3 \rightarrow D_2 \\ & \text { (i.e) } x_{11}=15, x_{13}=10, x_{23}=35, x_{31}=15, x_{32}=25 \\ & \text { Total cost is }=(15 \times 9)+(10 \times 5)+(35 \times 4)+(15 \times 7)+(25 \times 6) \\ & =136+50+140+105+150 \\ & =580 \end{aligned}
$$

The optimal cost by LCM is Rs. 580 .

Question 4.
Explain Vogel's approximation method by obtaining an initial basic feasible solution to the following transportation problem.

Destination

![](./assets/image_43544_.png)

Solution:
Total supply $\left(\mathrm{a}_{\mathrm{i}}\right)=6+1+10=17$

Total demand $\left(\mathrm{b}_{\mathrm{j}}\right)=7+5+3+2=17$

$\Sigma \mathrm{a}_{\mathrm{i}}=\Sigma \mathrm{b}_{\mathrm{j}}$. So given transportation problem is a balanced problem and hence we can find a basic feasible solution by VAM.

First allocation:

![](./assets/image_43545_.png)

The largest penalty is 6 . So allot min $(2,1)$ to the cell $\left(\mathrm{O}_2, \mathrm{D}_4\right)$ which has the least cost in column $\mathrm{D}_4$.

Second allocation:

![](./assets/image_43546_.png)

The largest penalty is 5 . So allot min $(5,6)$ to the cell $\left(\mathrm{O}_1, \mathrm{D}_2\right)$ which has the least cost in column $\mathrm{D}_2$.

Third allocation:

![](./assets/image_43547_.png)

The largest penalty is 5 . So allot min $(7,1)$ to the cell $\left(\mathrm{O}_1, \mathrm{D}_1\right)$ which has the least cost in row $\mathrm{O}_1$.

Fourth allocation:

![](./assets/image_43548_.png)

Largest penalty $=4$. So allocate $\min (6,10)$ to the cell $\left(\mathrm{O}_3, \mathrm{D}_1\right)$ which has the least cost in row $\mathrm{O}_3$ Fifth allocation:

![](./assets/image_43549_.png)

The largest penalty is 6 . So allot min $(1,4)$ to the cell $\left(\mathrm{O}_3, \mathrm{D}_4\right)$ which has the least cost in row $\mathrm{O}_3$. The balance 3 units is allotted to the cell $\left(\mathrm{O}_3, \mathrm{D}_3\right)$. We get the final allocation as given below.

![](./assets/image_43550_.png)

Transportation schedule:

$$
\begin{aligned} & \mathrm{O}_1 \rightarrow \mathrm{D}_1, \mathrm{O}_1 \rightarrow \mathrm{D}_2, \mathrm{O}_2 \rightarrow \mathrm{D}_4, \mathrm{O}_3 \rightarrow \mathrm{D}_1, \mathrm{O}_3 \rightarrow \mathrm{D}_3, \mathrm{O}_3 \rightarrow \mathrm{D}_4 \\ & \text { (i.e) } \mathrm{x}_{11}=1, \mathrm{x}_{12}=5, \mathrm{x}_{24}=1, \mathrm{x}_{31}=6, \mathrm{x}_{33}=3, \mathrm{x}_{34}=1 \end{aligned}
$$

Total cost is given by $=(1 \times 2)+(5 \times 3)+(1 \times 1)+(6 \times 5)+(3 \times 15)+(1 \times 9)$

$$
\begin{aligned} & =2+15+1+30+45+9 \\ & =102 \end{aligned}
$$

Thus the optimal (minimal) cost of the given transportation problem by Vogel's approximation method is Rs. 102.

Question 5.
A car hire company has one car at each of five depots a, b, c, $d$ and e. A customer in each of the fine towers A, B, C, D and E requires a car. The distance (in miles) between the depots (origins) and the towers (destinations) where the customers are given in the following distance matrix.

![](./assets/image_43551_.png)

How should the cars be assigned to the customers so as to minimize the distance travelled?

Solution:
In the given assignment problem, the number of rows equals the number of columns. So the problem is balanced and we can get an optimal solution.

Step 1:

![](./assets/image_43552_.png)

We have subtracted the minimum distance of each row from all elements of that row.

Step 2:

![](./assets/image_43553_.png)

We have subtracted the minimum distance of each column from all elements of that column.

Step 3: (Assignment)

![](./assets/image_43554_.png)

We are not able to assign depots for $\mathrm{C}$ and $\mathrm{E}$. So we proceed as below.

![](./assets/image_43555_.png)

We have drawn a minimum number of lines to cover all zeros. Now 15 is the smallest element from all uncovered elements. Subtract this from all uncovered elements and add to the elements which lie at the intersection of two lines. Thus we obtain the following reduced matrix for fresh assignment.

![](./assets/image_43556_.png)

Assignment Schedule

![](./assets/image_43557_.png)

Thus the minimum distance is 570 miles.

Question 6.
A natural truck-rental service has a surplus of one truck in each of the cities 1,2,3,4,5 and 6 and a deficit of one truck in each of the cities 7, 8, 9,10,11 and 12. The distance (in kilometres) between the cities with a surplus and the cities with a deficit are displayed below:

![](./assets/image_43558_.png)

How should the truck be dispersed so as to minimize the total distance travelled?

Solution:
The number of rows equals the number of columns. So the problem is a balanced assignment problem and we can get an optimal solution.

Step 1: Subtract the minimum element of each row from all elements of that row.

![](./assets/image_43559_.png)

Step 2: Subtract the least element of each column from all elements of that column.

![](./assets/image_43560_.png)

Step 3: (Assignment)

![](./assets/image_43561_.png)

We are not able to assign city for starting place 4. We proceed as follows. Draw a minimum number of lines to cover all the zeros of the matrix. Subtract the smallest element from all uncovered elements and add to the elements which lie at the intersection of two lines.

![](./assets/image_43562_.png)

Then we obtain a new reduced matrix for fresh assignment.

![](./assets/image_43563_.png)

Final dispersal

![](./assets/image_43564_.png)

Thus the minimum total distance the trucks should travel is $125 \mathrm{~km}$.

Question 7.
A person wants to invest in one of three alternative investment plans: Stock, Bonds and Debentures. It is assumed that the person wishes to invest all of the funds in a plan. The pay-off matrix based on three potential economic conditions is given in the following table:

![](./assets/image_43565_.png)

Determine the best investment plan using each of the following criteria (i) Maximin (ii) Minimax

Solution:
(i) Maximin rule

![](./assets/image_43566_.png)

$\operatorname{Max}(3000,1000,6000)=6000$. Since the maximum value is 6000 , he must invest in debentures by the maximin criteria.

(ii) Minimax rule

![](./assets/image_43567_.png)

$\operatorname{Min}(10000,8000,6000)=6000$. Since the minimum value is 6000 , he must invest in debentures by the minimax criteria.
