###### E-Commerce Product Management System 


### 1. How did you implement TypeScript features and OOP principles?

In this project, I used TypeScript to develop an e-commerce product management system using the DummyJSON Products API. I implemented interfaces, classes, type annotations, and modules to improve code organization and type safety. I created a `ProductData` interface to define product properties and a `Product` class to represent products. I applied object-oriented programming (OOP) principles through constructors, properties, and methods such as `displayDetails()`, `getPriceWithDiscount()`, and `getFinalPriceWithTax()`. I also demonstrated inheritance by creating custom error classes that extend the built-in `Error` class.

### 2. What challenges did you encounter, and how did you overcome them?

One challenge I encountered was configuring TypeScript modules and ensuring imports worked correctly between files. I resolved this by using `.js` extensions and configuring TypeScript for Node.js modules. Another challenge was constructing the correct API endpoints. I corrected the API URL and used the `limit=3` parameter to retrieve three products. I also added input validation to prevent negative prices and invalid discount percentages. These improvements helped me understand debugging and the importance of writing reliable code.

### 3. How did you handle asynchronous operations and error management?

I handled asynchronous operations using the Fetch API, Promises, and `async/await` to retrieve product information. I used `try/catch` blocks to catch errors during API requests. I created custom `ApiError` and `ValidationError` classes to handle API failures and invalid inputs. The `handleError()` function displays meaningful error messages when problems occur. I also included a test using a nonexistent product ID to demonstrate error handling.

Overall, this project improved my understanding of TypeScript, OOP, API integration, asynchronous programming, and error management.