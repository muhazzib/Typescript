// // Statically Typed Language
// // I cannot do like this in statically type language
// // int age = 10;
// // age = 'muhazzib'

// // Dynamically Types Language
// // I can do like this in Dynamically type language
// // let age = 10;
// // age = '10'; 


// // Advantages(PROS) of Typescript
// // 1- Early bug detection
// // 2- Self documentation code
// // 3- Superior IDE Tooling
// // 4- Scalibity for large Teams

// // Disadvantages(CONS) of Typescript
// // 1- Required Compilation Step
// // 2- Slower upfront coding
// // 3- No runtime Protection

// const studentAge: number = 20;
// const campus: string = 'gulshan';
// const isActive: boolean = true;

// function greetUser(message: any) {
//     console.log(message);
// }

// // console.log(studentAge, campus, isActive)
// // console.log(greetUser(234234234))


// // Arrays
// const rollNumbers: number[] = [14, 5245, 24342, 123];
// rollNumbers[4] = 83497
// rollNumbers.forEach((rollNumber) => rollNumber.toFixed())

// Tuples
// let user: [number, string] = [12, 'gulshan'];
// Cannot add directly third element
// user[2] = 324;

// Can add 3rd value using push which is a drawback of ts
// user.push(5457)


// Enums
// enum Priority {
//     High = 'high',
//     Medium = 'medium',
//     Low = 'low'
// };

// const priority:Priority = Priority.Low;
// console.log(priority)


// Functions
// const calculateTax = (income: number, taxYear: number = 2022) : number => {
//     if(taxYear < 2022) {
//         return income * 0.5
//     };

//     return income * 1.5;
// }

// console.log(calculateTax(100000))



// Objects
// const employee: {
//     id: number,
//     name: string
// } = {
//     id: 87234,
//     name: 'muhazzib'
// };
// console.log(employee)

// Example of optional property
// const employee2: {
//     id: number,
//     name?: string
// } = {
//     id: 87234,
// };

// console.log(employee2)



// Example of readonly property in TS
// const employee3: {
//     readonly id: number,
//     name?: string
// } = {
//     id: 87234,
// };

// // I cannot do this if the property is readonly
// employee3.id = 48708567;
// console.log(employee3)





// Example of methods type in TS
// const employee4: {
//     readonly id: number,
//     name?: string,
//     retire: (date: Date) => void
// } = {
//     id: 35635435,
//     retire: (date: Date) => {
//         console.log(date)
//     }
// };



// Advance Types
// Type Aliases
// Union and Intersections
// Type narrowing
// The unknown type
// The never type



// Type Aliases Example
// type Employee = {
//     readonly id: number,
//     name?: string,
//     retire: (date: Date) => void
// };

// const employee5:Employee = {
//     id: 87234,
//     retire: (date: Date) => {
//         console.log(date)
//     }
// };

// console.log(employee5)


// Union in Typescript
// const kgToLbs = (weight: number | string): number => {
//     if(typeof weight === 'number') {
//         return weight * 2.2
//     };

//     return parseInt(weight) * 2.2
// }

// console.log(kgToLbs(45))


// Example of intersection in TS
// type Dragable = {
//     drag: () => void
// }

// type Resizable = {
//     resize: () => void
// }

// type UIWidget = Dragable & Resizable

// let textBox: UIWidget = {
//     drag: () => {},
//     resize: () => {}
// }



// Literal(exact, specific)
// type Cities = 'Karachi' | 'Hyderabad';
// type Metric = 'cm' | 'inch';
// type Quantiy = 50 | 100;

// const quantity:Quantiy = 100;
// const distance:Metric = 'inch';



// // Nullable Types
// const greetUser = (name: string | null | undefined) => {
//     if(name) {
//         console.log(name);
//     } else {
//         console.log('Good Morning')
//     }
// };

// console.log(greetUser(undefined))





// Personal Expense Tracker - Mini Project in TS

// Task 1: 
// create Enum of Categories i.e  Food, Transport, Bills, Entertainment
// define type aliase Expense
// type Expense = {
//     id: number,
//     title: string,
//     amount: number,
//     category: Categories,
//     notes: string
// }


// Task 2:
// 1) Create constant array expenses containing 5 sample expenses across different
// categories i.e 'Biryani', 'Bus Fare', 'Electric Bill'

// 2) Write a function addExpense that returns a new array containing the 
// existing expenses and the new one

// const expesnse = [{}, {}, {}]

// const addNewExpense = (prevExpense, newExpense) => {

// }

// addNewExpense(expesnse, {})

// Optional Chaining i.e Objects
// type User = {
//     address?: {
//         city?: string
//     }
// }
// const user: User = {
//     address: {}
// };

// console.log(user.address?.city?.charAt(0))



// Optional Chaining i.e Array
// type User = {
//     name: string
// };

// const users: User[] | undefined = [{ name: '22' }]

// console.log(users?.[0]?.name)




// Optional Chaining i.e Method Calls
type Logger = {
    log?: (msg: string) => void
}

const logger: Logger = {
    log: (msg) => {
        console.log(msg)
    }
}

logger.log?.('Hello World')

