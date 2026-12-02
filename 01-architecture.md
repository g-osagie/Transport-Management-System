# BABCOCK KEKE TRANSPORTATION APP

## 01 – Architecture Layer and Steps

### 1. Architectural Layer and Design

The Babcock Keke Transportation App will adopt a **Three-Tier Architecture**. This architecture separates the application into three main layers: the Presentation, Layer and Data Layer

#### 1. Presentation Layer

This is the mobile application interface through which students and keke drivers interact with the system. It allows users to log in, request rides, check driver availability and make payments. Simplified, this is the part the users and drivers see and interact with.

#### 2. Application Layer

This is the backend of the application. It handles user authentication, ride requests, driver availability and payment operations. It will be developed using JavaScript, Node.js and Express.js.
Javascript is the programming language used to write the code for the app. Node.js will run the code written on Javascript on the server. Express.js helps us to organize how the backend will receive and respond to reuests form the users.

#### 3. Data Layer

This layer stores and manages important information required by the application, including student records, driver details, ride history and payment records.

The three layers communicate with one another to ensure that information is processed and delivered correctly.

This architecture is suitable because it separates the responsibilities of the application, making the system easier to maintain, manage and update.

### 2. Backend Components
The backend is the part of the application users don't directly see. It handles the behind-the-scenes instructions and operations that make the app work.

The backend of our Babcock Keke Transportation App will consist of the following components:

**1. Server:** Receives and processes requests from the mobile application and sends responses. It runs the backend code.

**2. API (Application Programming Interface):** Enables communication between the mobile application and the backend. It sends the requests to backend.

**3. Authentication System:** Verifies student and drivers login details and controls access to user accounts, so that only authorised users can access their accounts.

**4. Ride Management System:** Handles ride requests and connects students with available drivers and updates ride status.

**5. Database Connection:** Allows the backend to save, retrieve and update both the user and the drivers information.

**6. Payment System:** Connects the application to an external payment service to process and verify electronic payments.

These components work together to ensure that the application operates properly and provides its transportation services perfectly.

### 3. Technology Selection 

JavaScript was selected as the backend programming language for the Babcock Keke Transportation App, not only beacuse it's the current programming language we are discssing in class but because it's really efficient for the job. The backend will use Node.js as its runtime environment and Express.js as its framework.

The reasons for choosing these technologies include:

-JavaScript can be used for both frontend and backend development.

-Node.js supports asynchronous operations, which are useful when handling multiple requests from students and drivers.

-Node.js and Express.js provide tools that can support the growth of the application as more users join.

-JavaScript has a large developer community and many available libraries and development resources.

-Efficient Development:
Express.js provides features for creating and organising backend routes and APIs, reducing the amount of code developers need to write from scratch.

Therefore, JavaScript, Node.js and Express.js are suitable choices for developing the backend of the Babcock Keke Transportation App.