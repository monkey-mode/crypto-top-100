**Lab Exercise: Build a Full-Stack Web Application for Cryptocurrency Market Data**

**APIs to Use:**
- Coin Details API https://docs.coingecko.com/v3.0.1/reference/coins-id
- Coin Markets API https://docs.coingecko.com/v3.0.1/reference/coins-markets

**Objective:**  
Develop a full-stack web application to fetch and display cryptocurrency market data using the provided APIs.

### **Application Requirements:**

1. **Backend:**
   - Create an API service to handle requests to the CoinGecko API.
   - Implement endpoints to:
     1. Retrieve the top 100 cryptocurrencies by market capitalization.
     2. Fetch detailed information about a specific cryptocurrency.
   - Use caching to optimize API calls and reduce redundant requests.

2. **Frontend:**
   - Build a user-friendly interface to display the data fetched from the backend.
   - Include two main pages:
     1. **Market List Page:**
        - Display a table or grid showing the top 100 cryptocurrencies with the following information: name, symbol, price, and market rank.
        - Include a search bar to filter cryptocurrencies by name or symbol.
     2. **Detail Page:**
        - Show detailed information about the selected cryptocurrency, such as description, historical data, and external links.
   - Ensure responsive design for accessibility across devices.
   - Theme Support (Dark Mode & Light Mode).

3. **Integration:**
   - The frontend should communicate with the backend to fetch data.
   - Use modern frameworks like Angular, React, or Vue.js for the frontend and Node.js or Python (e.g., Flask/Django) for the backend.

### **Additional Requirements:**
- Use a database (e.g., MongoDB, MySQL) if necessary to store user preferences or application state.
- Ensure proper error handling for API calls and user interactions.
- Include basic documentation on how to run the application.