create database estplusers;

show tables;

describe users;
use estplusers;

create table users(
	id INT auto_increment PRIMARY KEY,
    name varchar(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT current_timestamp
);

select * from users;