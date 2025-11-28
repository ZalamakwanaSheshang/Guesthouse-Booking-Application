Perfect 👍 thanks for sharing the \*SOW file\* (Statement of Work) for your Guest House Booking App project. Since this is your internship’s major \*Full Stack Developer project\* with \*.NET + Angular + SQL Server (SSMS)\* as the tech stack, let’s break this into a \*step-by-step roadmap\* so you know exactly where to start, what R\\\&D you need, and how to integrate everything together.



---



\# 🛠 Step-by-Step Guidance for Guest House Booking App



\## 1. 📖 Understand Requirements (from SOW + R\\\&D)



\* Go through the \*SOW Excel file\* (I can help you summarize key features if you want).

\* Identify \*core modules\*:



  \* User Registration/Login

  \* Search Rooms (filters: date, location, price, facilities)

  \* Booking Flow (room selection → confirm booking → payment placeholder)

  \* Admin Module (manage rooms, availability, bookings, users)

  \* Reports (daily/monthly booking summary, revenue, etc.)

\* \*R\\\&D references\*:



  \* \[Booking.com](https://www.booking.com/) (look at flow)

  \* \[OYO Rooms](https://www.oyorooms.com/)

  \* Sample GitHub apps:



    \* \[Hotel Management App (Angular + .NET)](https://github.com/topics/hotel-booking-system?l=c%23)

    \* \[Room Booking System Demo](https://github.com/smitpatelx/Hotel-Booking-System)



👉 Spend 1–2 days just exploring \*flows and features\*.



---



\## 2. 📊 Database Design (SQL Server – SSMS)



Draw \*ERD (Entity Relationship Diagram)\* first.



\### Core Tables:



\* Users (UserID, Name, Email, PasswordHash, Role \\\[Admin/User])

\* Rooms (RoomID, RoomType, Price, Capacity, Status)

\* Bookings (BookingID, UserID, RoomID, CheckInDate, CheckOutDate, Status)

* GuestHous
* Bed
* log

\* Payments (PaymentID, BookingID, Amount, Mode, Status)

\* Feedback/Reviews (ReviewID, UserID, RoomID, Rating, Comment)



\### Diagram Steps:



1\. Draw ERD in \*dbdiagram.io\* or \*draw\\.io\*.

2\. Map \*1-to-many relationships\*:



   \* One user → many bookings.

   \* One room → many bookings.

   \* One booking → one payment.

3\. Create \*SQL tables\* in SSMS.



---



\## 3. 🎨 Frontend (Angular)



\### Angular Project Setup:



\* Create with ng new guesthouse-booking.

\* Use Angular Material for UI (cards, dialogs, tables).

\* Setup Routing (User vs Admin).



\### User Module (UI):



\* Login/Register

\* Room Search + Filters

\* Booking Confirmation

\* View My Bookings



\### Admin Module (UI):



\* Dashboard (No. of bookings, revenue)

\* Add/Edit Rooms

\* Manage Users

\* Reports



👉 Use \*role-based routing\* (AuthGuard) to separate \*User vs Admin\*.



---



\## 4. ⚙ Backend (.NET 6/7 Web API)



\### API Setup:



\* Create new \*ASP.NET Core Web API project\*.

\* Connect to \*SQL Server\* using Entity Framework (EF Core).

\* Create Models (User, Room, Booking, Payment).

\* Controllers:



  \* AuthController → Login/Register

  \* RoomController → CRUD for rooms

  \* BookingController → Create/view bookings

  \* AdminController → Reports



\### Authentication:



\* Use \*JWT Authentication\* (for login sessions).

\* Store token in Angular localStorage.



---



\## 5. 🔗 Integration (Frontend + Backend)



\* Angular calls \*.NET APIs\* via HttpClient.

\* Example:



  ts

  this.http.post('https://localhost:5001/api/booking', bookingData);

 

\* Admin and User UIs consume same API but restricted by \*role-based auth\*.



---



\## 6. 🚀 Deployment Plan



\* Host \*SQL DB\* on your local SSMS or Azure SQL.

\* Host \*.NET API\* in IIS or Azure App Service.

\* Host \*Angular\* on Netlify or Azure Static Web Apps.



---



\## 7. 📑 Documentation \& Deliverables



\* ER Diagram

\* API Documentation (Swagger in .NET)

\* UI Screenshots

\* Final Demo Video



---



✅ Suggested Workflow:



1\. \*Week 1:\* R\\\&D + Database ERD + Basic SQL Tables.

2\. \*Week 2:\* Setup .NET backend with Authentication + Room APIs.

3\. \*Week 3:\* Build Angular User module (search, book, view bookings).

4\. \*Week 4:\* Build Angular Admin module + Reports.

5\. \*Week 5:\* Testing + Deployment + Documentation.



---



Would you like me to \*summarize the SOW file\* you uploaded into a \*feature list + scope\* before we move into ERD design? That way, we’ll make sure your project includes exactly what your internship expects.

