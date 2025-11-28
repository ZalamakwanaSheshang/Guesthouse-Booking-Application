-- 2. New Database
CREATE DATABASE GuestHouseBookingAppDb
USE GuestHouseBookingAppDb

select name from sys.tables

select * From __EFMigrationsHistory;

-- [UserTable, Audit, GuestHouse, Room, Bed, Booking]
Select * From UserTable
Select * From GuestHouse
Select * From Room
Select * From Bed
Select * From Booking
Select * From AuditLog


-- Delete From GuestHouse

TRUNCATE TABLE Booking;
TRUNCATE TABLE Bed;
TRUNCATE TABLE Room;
TRUNCATE TABLE GuestHouse;
TRUNCATE TABLE Audit;
------ Drop tables (when needed) -------
/*
Drop table UserTable;
Drop table GuestHouse;
Drop table Room;
Drop table Bed;
Drop table Booking;
Drop table Audit;
*/

DELETE FROM Booking;
DBCC CHECKIDENT ('Booking', RESEED, 0);

DELETE FROM Bed;
DBCC CHECKIDENT ('Bed', RESEED, 0);

DELETE FROM Room;
DBCC CHECKIDENT ('Room', RESEED, 0);

DELETE FROM GuestHouse;
DBCC CHECKIDENT ('GuestHouse', RESEED, 0);
