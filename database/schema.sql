CREATE DATABASE IF NOT EXISTS task_manager;
USE task_manager;

CREATE TABLE IF NOT EXISTS tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    status ENUM('Pending', 'In Progress', 'Completed') NOT NULL DEFAULT 'Pending',
    priority ENUM('Low', 'Medium', 'High') NOT NULL DEFAULT 'Medium',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO tasks (title, description, status, priority)
SELECT 'Learn Node.js', 'Understand Node.js basics and modules', 'In Progress', 'High'
WHERE NOT EXISTS (SELECT 1 FROM tasks WHERE title = 'Learn Node.js');

INSERT INTO tasks (title, description, status, priority)
SELECT 'Practice SQL', 'Practice SELECT, INSERT, UPDATE and DELETE', 'Pending', 'Medium'
WHERE NOT EXISTS (SELECT 1 FROM tasks WHERE title = 'Practice SQL');

INSERT INTO tasks (title, description, status, priority)
SELECT 'Build Task Manager API', 'Create REST APIs using Express and MySQL', 'Pending', 'High'
WHERE NOT EXISTS (SELECT 1 FROM tasks WHERE title = 'Build Task Manager API');
