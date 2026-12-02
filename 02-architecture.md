# BU Ride: 02 – Architecture

## Section 1: Shape of the system

The BU ride system would include the users, who are the students, drivers and the admin.

The system would make use of a monolith backend because the BU ride is only operating in the school and restricted to a small fixed group of users, making it easier to build and manage.

The frontend for both students and drivers would be developed within the same app but with different screens for each user. The student side would have screens for registration, login, viewing the home page, selecting pickup and destination points, confirming bookings, viewing active rides and checking ride history. The driver side would have screens for viewing incoming ride requests, accepting rides, navigation, updating ride status and viewing completed trips. Students would be matched with available drivers based on location, availability and proximity. The administrator would also use the same backend and database as everyone else. They would be able to log into their own separate page and view, manage users, drivers, set and manage fares, manage campus locations and monitor rides. This one codebase is easier to build and maintain.

The interaction would be done when the app sends requests to the backend through API (Application Programming Interface). This would include going online (drivers' end), finding and requesting a ride (student), accepting (driver's end) and payment.

In order to make it easier for drivers to easily locate students for pickup, we would make use of Supabase Realtime, where they would be able to track/update location in real time.

## Section 2: Database and hosting

We would also make use of the relational SQL because it gives us a PostgreSQL where the data is connected, since the ride links both drivers and students together at the same time (database/login/sign up and real time feature in one place).

It would be easier to use because it has an inbuilt login, real time features and a free plan.

We would also be hosting using Supabase, which gives login and real time features in one place and can accommodate the number of people we are planning on working with. However, updates can be made.

For the backend hosting, we would make use of Supabase Edge Functions within the same Supabase project. This would allow us to run our backend code without having to host and maintain a separate server. We chose Supabase Edge Functions because they are fast and only run when a request arrives, meaning there is no server that needs to be kept running or awake when idle.

We would initially make use of the Supabase Free Plan, which would help reduce hosting costs during the development and initial operation of the system. This means students would not have to pay separately for backend hosting. However, Supabase may pause free projects after seven days of inactivity, meaning the project would need to be restarted before it can be used again. This makes the free plan suitable for development and initial testing.

If the number of users and traffic increases beyond the resources available on the free plan, the team would upgrade to a paid plan to accommodate the growing demands of the system.

## Section 3: Buy vs build

### Buying

As mentioned earlier, we would be using Supabase Auth because it is secured and already a part of Supabase with a free plan that would cover the number of students we are dealing with.

The app would be using Paystack as the payment method since the school is already familiarized with that payment system. It was co-founded by a Babcock University student alumni and the school uses it as their payment system for school fees.

The app would also be buying Google Maps but with little adjustments made, since Google Maps only has landmark areas covered and we would build by adding some other/extra locations that are unique to Babcock University to make it easier for drivers to know where they are to drop off.

For notifications, we are buying Supabase Realtime, which is already part of Supabase, but students and drivers would not be able to receive alerts and notifications when the app is closed. For a possible later upgrade, push notifications would be added.

### Building

We would also be building a fixed fare (200 naira) per person and (500 naira) if the students would be transporting with luggage within the school. Students would be able to select pickup and destination points, view fares and request rides, they would also be able to cancel bookings, with appropriate cancellation rules and status updates.

### Registration and login

SMS verifications would be done only once, and that is for new users who are registering using Termii SMS provider because it can be connected to Supabase Auth through a custom integration and it is a sustainable architecture with the number of people we will be working with.

For login verifications, the student must enter and confirm their correct Babcock University email and create a password, while drivers would be verified and approved by the admin.