-- 1. Old Database
-- CREATE DATABASE Guest_House_Booking_App_Database
-- USE Guest_House_Booking_App_Database

-- 2. New Database
CREATE DATABASE GuestHouseBookingAppDb
USE GuestHouseBookingAppDb

/*-------------------------------------------------------------------------
		Creating Tables Required To Create Guest House Booking App
-------------------------------------------------------------------------*/

-- UserTable Table --------------------------------------------------------
Create table UserTable(
User_ID int Primary Key identity(1,1),
Username varchar(150) Not null,
Password_Hash varchar(255) Not null,
Password_Sault varchar(255) Not null,
Email_ID varchar(255) Not null check(Email_ID like '%@%'),
Contact_Number int,
First_Name varchar(100) Not null,
Last_Name varchar(100) Not null,
Role varchar(20) check(Role in ('Admin','User','Guest')),
Created_Date date default getdate(),
Created_By int,
Modification_Date date,
Modified_By int,
Active_Status varchar(20) check(Active_Status in ('Active','Closed'))
);

-- GuestHouse Table -------------------------------------------------------
Create table GuestHouse(
Guest_House_ID int primary key identity,
Guest_House_Name varchar(255) Not Null,
Guest_House_Address varchar(255) Not Null,
Contact_Email varchar(255) Not Null check(Contact_Email like '%@%'),
Contact_Number int,
Created_Date date default getdate(),
Created_By int foreign key references UserTable(User_Id),
Modification_Date date,
Modified_By int foreign key references UserTable(User_Id),
Active_Status varchar(20) check(Active_Status in ('Active','Closed'))
);

-- Room Table --------------------------------------------------------------
Create table Room(
Room_ID int Primary Key Identity,
Guest_House_Id int not null Foreign Key References GuestHouse(Guest_House_Id),
Room_Number varchar(10) Not Null,
Room_Type varchar(50),
Total_Bed int check(Total_Bed > 0),
Created_Date date default getdate(),
Created_By int Foreign Key References UserTable(User_ID),
Modification_Date date,
Modified_By int Foreign Key References UserTable(User_ID)
);

-- Bed Table ---------------------------------------------------------------
Create table Bed (
Bed_Id int Primary Key Identity,
Room_Id int Foreign Key References Room(Room_ID),
Bed_Number varchar(50),
Created_Date date default getdate(),
Created_By int Foreign Key References UserTable(User_ID),
Modification_Date date,
Modified_By int Foreign key References USerTable(User_ID)
);

-- Booking Table -----------------------------------------------------------
Create table Booking (
Booking_ID int Primary Key Identity,
User_Id int Foreign Key References UserTable(User_ID),
Guest_House_ID int Foreign Key References GuestHouse(Guest_House_ID),
Room_ID int Foreign Key References Room(Room_ID),
Bed_Id int Foreign Key References Bed(Bed_ID),
Booking_Date date default getdate(),
Start_Date date,
End_Date date,
Booking_Status varchar(50) check(Booking_Status in ('Approved','Pending','Rejected','Expired')),
Processed_By int Foreign Key References UserTable(User_ID),
Modification_Date date,
Modified_By int Foreign Key References UserTable(User_ID),
User_Note text
);

-- Audit Table -----------------------------------------------------------
Create table Audit (
Audit_ID int Primary Key Identity,
User_ID int not null Foreign key References UserTable(User_ID),
Audit_Type varchar(100) not null,
Entity_Type varchar(150) not null,
Entity_ID int not null,
Created_Date date default getdate(),
Audit_Note text
);


select name from sys.tables

select * From __EFMigrationsHistory;

-- [UserTable, Audit, GuestHouse, Room, Bed, Booking]
Select * From UserTable
Select * From Audit
Select * From GuestHouse
Select * From Room
Select * From Bed
Select * From Booking

------ Drop tables (when needed) -------
Drop table UserTable;
Drop table GuestHouse;
Drop table Room;
Drop table Bed;
Drop table Booking;
Drop table Audit;